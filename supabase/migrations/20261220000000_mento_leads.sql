-- Mento enquiries and private admin access.
--
-- Access model
--   anon           no access to anything here
--   authenticated  access only when the user has an active row in admin_users
--   service_role   used by the website server to save enquiries and limit abuse

create type public.lead_status as enum ('NEW', 'CONTACTED', 'CONSULTATION', 'QUOTED', 'CONVERTED', 'CLOSED');
create type public.lead_source as enum ('google_organic', 'google_paid', 'instagram', 'facebook', 'tiktok', 'whatsapp', 'direct', 'referral', 'other');

create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete restrict,
  full_name text not null check (char_length(full_name) between 1 and 100),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
comment on table public.admin_users is 'Staff allowed to use /admin. Managed with SQL only. Set active = false to remove access.';

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254),
  whatsapp text check (char_length(whatsapp) <= 25),
  message text not null check (char_length(message) between 10 and 2000),
  source public.lead_source, -- null means the source was not recorded
  source_detail text check (char_length(source_detail) <= 300),
  utm_source text check (char_length(utm_source) <= 150),
  utm_medium text check (char_length(utm_medium) <= 150),
  utm_campaign text check (char_length(utm_campaign) <= 150),
  landing_page text check (char_length(landing_page) <= 300),
  status public.lead_status not null default 'NEW',
  assigned_to uuid references public.admin_users (user_id) on delete set null,
  follow_up_at timestamptz,
  privacy_acknowledged_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  admin_user_id uuid not null default auth.uid() references public.admin_users (user_id) on delete restrict,
  note text not null check (char_length(note) between 1 and 4000),
  created_at timestamptz not null default now()
);

create table public.lead_status_history (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  admin_user_id uuid references public.admin_users (user_id) on delete restrict, -- null when the website created the lead
  previous_status public.lead_status,
  new_status public.lead_status not null,
  created_at timestamptz not null default now()
);

create table public.rate_limit_hits (
  id bigint generated always as identity primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);
comment on table public.rate_limit_hits is 'Short-lived keyed hashes used to slow down abuse. Rows older than a day are removed.';

create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_created_idx on public.leads (status, created_at desc);
create index leads_source_created_idx on public.leads (source, created_at desc);
create index leads_email_created_idx on public.leads (email, created_at desc);
create index leads_assigned_to_idx on public.leads (assigned_to) where assigned_to is not null;
create index leads_follow_up_idx on public.leads (follow_up_at) where follow_up_at is not null;
create index lead_notes_lead_idx on public.lead_notes (lead_id, created_at desc);
create index lead_status_history_lead_idx on public.lead_status_history (lead_id, created_at desc);
create index rate_limit_hits_bucket_idx on public.rate_limit_hits (bucket, created_at);

-- Triggers -----------------------------------------------------------------

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger leads_touch before update on public.leads
for each row execute function public.touch_updated_at();

-- History is written by the database, so staff cannot change a status without a record
-- and cannot edit the record afterwards.
create function public.record_lead_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.lead_status_history (lead_id, new_status) values (new.id, new.status);
  elsif new.status is distinct from old.status then
    insert into public.lead_status_history (lead_id, admin_user_id, previous_status, new_status)
    values (new.id, (select a.user_id from public.admin_users a where a.user_id = auth.uid()), old.status, new.status);
  end if;
  return null;
end $$;

create trigger leads_record_status after insert or update of status on public.leads
for each row execute function public.record_lead_status();

-- Access control -----------------------------------------------------------

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid() and active);
$$;

alter table public.admin_users enable row level security;
alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;
alter table public.lead_status_history enable row level security;
alter table public.rate_limit_hits enable row level security;

-- Supabase grants broad table rights by default. Remove them and add back only what is used.
revoke all on public.admin_users, public.leads, public.lead_notes, public.lead_status_history, public.rate_limit_hits
  from public, anon, authenticated;

grant select on public.admin_users, public.leads, public.lead_notes, public.lead_status_history to authenticated;
grant update (status, assigned_to, follow_up_at) on public.leads to authenticated;
grant insert (lead_id, note) on public.lead_notes to authenticated;

create policy "Staff can see staff" on public.admin_users for select to authenticated using ((select public.is_admin()));
create policy "Staff can see leads" on public.leads for select to authenticated using ((select public.is_admin()));
create policy "Staff can update leads" on public.leads for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Staff can see notes" on public.lead_notes for select to authenticated using ((select public.is_admin()));
create policy "Staff can add their own notes" on public.lead_notes for insert to authenticated
  with check ((select public.is_admin()) and admin_user_id = (select auth.uid()));
create policy "Staff can see status history" on public.lead_status_history for select to authenticated using ((select public.is_admin()));

-- Website server functions (service_role only) -------------------------------

create function public.hit_rate_limit(p_bucket text, p_limit int, p_window_seconds int) returns boolean
language plpgsql set search_path = '' as $$
declare
  recent int;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_bucket, 1));
  delete from public.rate_limit_hits where created_at < now() - interval '1 day';
  select count(*) into recent from public.rate_limit_hits
    where bucket = p_bucket and created_at > now() - make_interval(secs => p_window_seconds);
  if recent >= p_limit then return false; end if;
  insert into public.rate_limit_hits (bucket) values (p_bucket);
  return true;
end $$;

-- Returns 'created', 'duplicate' or 'rate_limited'.
create function public.submit_enquiry(p_lead jsonb, p_bucket text) returns text
language plpgsql set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(p_lead ->> 'email', 2));
  if exists (
    select 1 from public.leads
    where email = p_lead ->> 'email' and message = p_lead ->> 'message' and created_at > now() - interval '1 day'
  ) then
    return 'duplicate';
  end if;
  if p_bucket is not null and not public.hit_rate_limit(p_bucket, 8, 3600) then
    return 'rate_limited';
  end if;
  insert into public.leads (full_name, email, whatsapp, message, source, source_detail, utm_source, utm_medium, utm_campaign, landing_page)
  values (
    p_lead ->> 'full_name', p_lead ->> 'email', p_lead ->> 'whatsapp', p_lead ->> 'message',
    (p_lead ->> 'source')::public.lead_source, p_lead ->> 'source_detail',
    p_lead ->> 'utm_source', p_lead ->> 'utm_medium', p_lead ->> 'utm_campaign', p_lead ->> 'landing_page'
  );
  return 'created';
end $$;

-- Dashboard functions. These run as the signed-in user, so row level security applies.

create function public.search_leads(
  p_query text default null, p_status public.lead_status default null, p_source text default null,
  p_from timestamptz default null, p_to timestamptz default null, p_limit int default 25, p_offset int default 0
) returns jsonb
language sql stable security invoker set search_path = '' as $$
  with matches as (
    select l.*, a.full_name as assigned_name
    from public.leads l left join public.admin_users a on a.user_id = l.assigned_to
    where (p_query is null or strpos(lower(concat_ws(' ', l.full_name, l.email, l.whatsapp, l.message)), lower(p_query)) > 0)
      and (p_status is null or l.status = p_status)
      and (p_source is null or (p_source = 'unrecorded' and l.source is null) or l.source::text = p_source)
      and (p_from is null or l.created_at >= p_from)
      and (p_to is null or l.created_at < p_to)
  ), page as (
    select * from matches order by created_at desc, id limit least(greatest(p_limit, 1), 1000) offset greatest(p_offset, 0)
  )
  select jsonb_build_object(
    'total', (select count(*) from matches),
    'rows', coalesce((select jsonb_agg(to_jsonb(page) order by created_at desc, id) from page), '[]'::jsonb)
  );
$$;

create function public.lead_status_counts() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select coalesce(jsonb_object_agg(status, n), '{}'::jsonb)
  from (select status, count(*) as n from public.leads group by status) s;
$$;

create function public.lead_marketing_summary(p_from timestamptz) returns jsonb
language sql stable security invoker set search_path = '' as $$
  with l as (select * from public.leads where created_at >= p_from)
  select jsonb_build_object(
    'total', (select count(*) from l),
    'converted', (select count(*) from l where status = 'CONVERTED'),
    'sources', coalesce((select jsonb_agg(s order by s.leads desc, s.source) from (
      select source, count(*) as leads, count(*) filter (where status = 'CONVERTED') as converted from l group by source) s), '[]'::jsonb),
    'campaigns', coalesce((select jsonb_agg(c order by c.leads desc, c.campaign) from (
      select utm_campaign as campaign, utm_source as source, utm_medium as medium, count(*) as leads,
        count(*) filter (where status = 'CONVERTED') as converted
      from l where utm_campaign is not null group by 1, 2, 3 order by 4 desc limit 20) c), '[]'::jsonb),
    'landing_pages', coalesce((select jsonb_agg(p order by p.leads desc, p.path) from (
      select landing_page as path, count(*) as leads from l where landing_page is not null group by 1 order by 2 desc limit 10) p), '[]'::jsonb)
  );
$$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.is_admin(), public.lead_status_counts(), public.lead_marketing_summary(timestamptz),
  public.search_leads(text, public.lead_status, text, timestamptz, timestamptz, int, int) to authenticated;
grant execute on function public.submit_enquiry(jsonb, text), public.hit_rate_limit(text, int, int) to service_role;
grant select, insert, delete on public.rate_limit_hits to service_role;
grant select, insert on public.leads to service_role;
