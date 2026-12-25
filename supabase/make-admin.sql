-- 1) First create your user: Supabase > Authentication > Users > Add user.
-- 2) Put that email below and run this in the SQL Editor.
insert into public.profiles (id, role)
select id, 'admin' from auth.users where email = 'YOUR-EMAIL@example.com'
on conflict (id) do update set role = 'admin';
