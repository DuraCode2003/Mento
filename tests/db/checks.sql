\set ON_ERROR_STOP on
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-000000000001', 'owner@test.local'),
  ('00000000-0000-0000-0000-000000000002', 'stranger@test.local'),
  ('00000000-0000-0000-0000-000000000003', 'former@test.local');
insert into public.admin_users (user_id, full_name, active) values
  ('00000000-0000-0000-0000-000000000001', 'Owner', true),
  ('00000000-0000-0000-0000-000000000003', 'Former', false);

create schema checks;
create function checks.expect(ok boolean, label text) returns void language plpgsql as $$
begin if ok is not true then raise exception 'FAILED: %', label; end if; raise notice 'ok: %', label; end $$;
create function checks.denied(stmt text, label text) returns void language plpgsql as $$
begin
  begin execute stmt; exception when insufficient_privilege then raise notice 'ok: %', label; return; end;
  raise exception 'FAILED: % was allowed', label;
end $$;
grant usage on schema checks to public;

set role service_role;
select checks.expect(public.submit_enquiry('{"full_name":"Test Student","email":"a@test.local","message":"Help with statistics","source":"instagram","utm_campaign":"c1","landing_page":"/pricing"}', 'b1') = 'created', 'website can save an enquiry');
select checks.expect(public.submit_enquiry('{"full_name":"Test Student","email":"a@test.local","message":"Help with statistics"}', 'b1') = 'duplicate', 'repeat enquiry is not saved twice');
select checks.expect(public.submit_enquiry('{"full_name":"No Source","email":"b@test.local","message":"100% sure, O''Brien_x"}', null) = 'created', 'enquiry without source or address is saved');
select public.submit_enquiry(jsonb_build_object('full_name', 'Many', 'email', 'm' || i || '@test.local', 'message', 'Message number ' || i), 'b1') from generate_series(1, 7) i;
select checks.expect(public.submit_enquiry('{"full_name":"Many","email":"m9@test.local","message":"One too many"}', 'b1') = 'rate_limited', 'ninth enquiry in an hour is slowed down');
reset role;
select checks.expect((select count(*) from public.leads) = 9, 'nine leads stored');
select checks.expect((select count(*) from public.lead_status_history where previous_status is null and new_status = 'NEW') = 9, 'each lead starts its history');

set role anon;
select checks.denied('select * from public.leads', 'visitor cannot read leads');
select checks.denied('insert into public.leads (full_name,email,message) values (''xx'',''x@y.zz'',''xxxxxxxxxx'')', 'visitor cannot insert leads directly');
select checks.denied('select * from public.lead_notes', 'visitor cannot read notes');
select checks.denied('select * from public.admin_users', 'visitor cannot read staff');
select checks.denied('select public.submit_enquiry(''{}'', null)', 'visitor cannot call submit_enquiry');
select checks.denied('select public.search_leads()', 'visitor cannot search');
reset role;

set role authenticated;
set request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000002"}';
select checks.expect((select count(*) from public.leads) = 0, 'signed-in non-staff user sees no leads');
select checks.expect((public.search_leads() ->> 'total')::int = 0, 'signed-in non-staff user searches nothing');
select checks.denied('insert into public.admin_users (user_id, full_name) values (auth.uid(), ''Me'')', 'user cannot make themselves staff');
select checks.denied('select public.submit_enquiry(''{}'', null)', 'signed-in user cannot call submit_enquiry');
set request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000003"}';
select checks.expect((select count(*) from public.leads) = 0, 'deactivated staff see no leads');

set request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000001"}';
select checks.expect((select count(*) from public.leads) = 9, 'staff see all leads');
update public.leads set status = 'CONVERTED' where email = 'a@test.local';
select checks.expect((select count(*) from public.lead_status_history where previous_status = 'NEW' and new_status = 'CONVERTED' and admin_user_id = auth.uid()) = 1, 'status change is recorded with the staff member');
insert into public.lead_notes (lead_id, note) select id, 'Called today' from public.leads where email = 'a@test.local';
select checks.expect((select admin_user_id from public.lead_notes) = auth.uid(), 'note is stamped with its author');
select checks.denied('insert into public.lead_notes (lead_id, note, admin_user_id) select id, ''x'', ''00000000-0000-0000-0000-000000000003'' from public.leads limit 1', 'staff cannot write notes as someone else');
select checks.denied('update public.leads set email = ''z@z.zz''', 'staff cannot rewrite contact details');
select checks.denied('delete from public.lead_status_history', 'staff cannot erase history');
select checks.denied('delete from public.leads', 'staff cannot delete leads');
select checks.expect((public.search_leads('100%') ->> 'total')::int = 1, 'search treats % as text');
select checks.expect((public.search_leads('brien_x') ->> 'total')::int = 1, 'search is case insensitive');
select checks.expect((public.search_leads(p_source => 'instagram') ->> 'total')::int = 1, 'filter by source');
select checks.expect((public.search_leads(p_source => 'unrecorded') ->> 'total')::int = 8, 'filter by missing source');
select checks.expect((public.search_leads(p_status => 'CONVERTED') ->> 'total')::int = 1, 'filter by status');
select checks.expect((public.search_leads(p_from => now() + interval '1 day') ->> 'total')::int = 0, 'filter by date');
select checks.expect(jsonb_array_length(public.search_leads(p_limit => 4, p_offset => 8) -> 'rows') = 1, 'paging');
select checks.expect(public.lead_status_counts() = '{"NEW":8,"CONVERTED":1}', 'status counts');
select checks.expect((public.lead_marketing_summary(now() - interval '1 day') -> 'campaigns' -> 0 ->> 'campaign') = 'c1', 'campaign summary');
reset role;
\echo ALL DATABASE CHECKS PASSED
