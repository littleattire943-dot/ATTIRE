-- Phase 4. Run once in Supabase > SQL Editor, after the earlier setup.
alter table public.blogs add column if not exists seo_description text;

-- Editable policy pages. Until you save one, the website shows the built-in draft.
create table public.pages (
  slug text primary key check (slug in ('privacy','shipping','returns')),
  content text not null,
  updated_at timestamptz not null default now()
);
grant select on public.pages to anon;
grant select, insert, update, delete on public.pages to authenticated;
alter table public.pages enable row level security;
create policy "public read" on public.pages for select using (true);
create policy "admin all" on public.pages for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
