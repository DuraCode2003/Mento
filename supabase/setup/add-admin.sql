-- Gives an existing Supabase Auth user access to /admin.
-- 1. In Supabase: Authentication > Users > Add user. Use a strong, unique password.
-- 2. Change the two values below and run this in the SQL Editor.
do $$
declare
  staff_email text := 'REPLACE_WITH_STAFF_EMAIL';
  staff_name text := 'REPLACE_WITH_STAFF_NAME';
  staff_id uuid;
begin
  select id into staff_id from auth.users where lower(email) = lower(staff_email);
  if staff_id is null then
    raise exception 'No Auth user has the email %. Create the user first.', staff_email;
  end if;
  insert into public.admin_users (user_id, full_name) values (staff_id, staff_name)
  on conflict (user_id) do update set full_name = excluded.full_name, active = true;
end $$;

-- To remove someone's access later:
-- update public.admin_users set active = false
-- where user_id = (select id from auth.users where email = 'person@example.com');
