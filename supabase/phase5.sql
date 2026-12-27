-- Wide banner with separate phone and computer images. Run once in Supabase > SQL Editor.
alter table public.banners
  add column if not exists mobile_image_path text,
  add column if not exists show_text boolean not null default false;
