-- Phase 2. Run once in Supabase > SQL Editor, after schema.sql.
alter table public.settings
  add column if not exists instagram_url text,
  add column if not exists facebook_url text,
  add column if not exists contact_email text,
  add column if not exists support_hours text,
  add column if not exists announcement text;

-- Real customer reviews only, added by the admin.
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  city text,
  rating int not null check (rating between 1 and 5),
  body text not null,
  created_at timestamptz not null default now()
);
grant select on public.reviews to anon;
grant select, insert, update, delete on public.reviews to authenticated;
alter table public.reviews enable row level security;
create policy "public read" on public.reviews for select using (true);
create policy "admin all" on public.reviews for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
