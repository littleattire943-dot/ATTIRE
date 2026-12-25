-- LittleAttire.pk database. Run once in Supabase > SQL Editor.

-- ---------- Tables ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  image_path text,
  position int not null default 0,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  price int not null check (price >= 0),
  compare_at_price int check (compare_at_price is null or compare_at_price > price),
  category_id uuid references public.categories(id) on delete set null,
  stock int not null default 0 check (stock >= 0),
  badges text[] not null default '{}' check (badges <@ array['hot','new','sale']),
  is_featured boolean not null default false,
  is_active boolean not null default true,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.products (category_id);
create index on public.products (created_at desc);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  stock int not null default 0 check (stock >= 0),
  position int not null default 0,
  unique (product_id, size)
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  path text not null,
  position int not null default 0,
  unique (product_id, path)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity (start with 1001),
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  city text not null,
  notes text,
  subtotal int not null check (subtotal >= 0),
  shipping int not null default 0 check (shipping >= 0),
  total int not null check (total >= 0),
  status text not null default 'pending'
    check (status in ('pending','confirmed','shipped','delivered','cancelled')),
  payment_method text not null default 'cod',
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  size text,
  unit_price int not null,
  quantity int not null check (quantity > 0)
);
create index on public.order_items (order_id);

create table public.blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  content text not null default '',
  cover_path text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.banners (
  id uuid primary key default gen_random_uuid(),
  heading text not null,
  subheading text,
  cta_label text,
  cta_href text,
  image_path text,
  is_active boolean not null default true,
  position int not null default 0
);

create table public.settings (
  id int primary key default 1 check (id = 1),
  store_name text not null default 'LittleAttire.pk',
  whatsapp_number text,
  free_shipping_threshold int,
  shipping_fee int not null default 0
);
insert into public.settings (id) values (1);

-- ---------- Functions and triggers ----------
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

create trigger products_touch before update on public.products
for each row execute function public.touch_updated_at();

-- ---------- Security (Row Level Security) ----------
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.product_variants,
  public.product_images, public.blogs, public.banners, public.settings to anon;
grant select, insert, update, delete on public.categories, public.products,
  public.product_variants, public.product_images, public.orders, public.order_items,
  public.blogs, public.banners, public.settings to authenticated;
grant select on public.profiles to authenticated;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.blogs enable row level security;
alter table public.banners enable row level security;
alter table public.settings enable row level security;

create policy "own profile" on public.profiles for select to authenticated using (id = auth.uid());

create policy "public read" on public.categories for select using (true);
create policy "public read" on public.products for select using (is_active);
create policy "public read" on public.product_variants for select
  using (exists (select 1 from public.products p where p.id = product_id and p.is_active));
create policy "public read" on public.product_images for select
  using (exists (select 1 from public.products p where p.id = product_id and p.is_active));
create policy "public read" on public.blogs for select using (is_published);
create policy "public read" on public.banners for select using (is_active);
create policy "public read" on public.settings for select using (true);

do $$
declare t text;
begin
  foreach t in array array['categories','products','product_variants','product_images',
                           'orders','order_items','blogs','banners','settings'] loop
    execute format(
      'create policy "admin all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- ---------- Image storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('store-images', 'store-images', true, 5242880, array['image/jpeg','image/png','image/webp']);

create policy "admin manages store images" on storage.objects for all to authenticated
using (bucket_id = 'store-images' and public.is_admin())
with check (bucket_id = 'store-images' and public.is_admin());
