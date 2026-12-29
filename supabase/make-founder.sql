-- First create your login: Authentication → Users → Add user → Create new user (tick Auto Confirm User).
-- Then change the email below to that same email and run this once.
insert into public.staff (user_id, email, role)
select id, email, 'founder' from auth.users where lower(email) = lower('YOUR-EMAIL-HERE')
on conflict (user_id) do update set role = 'founder';
