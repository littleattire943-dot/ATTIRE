-- Sub-categories, "Boys/Girls" on products, and the starting category list.
-- Run in Supabase > SQL Editor. Safe to run again: existing categories are kept.
alter table public.categories
  add column if not exists parent_id uuid references public.categories(id) on delete set null;
alter table public.products
  add column if not exists gender text check (gender in ('boys','girls','both'));

insert into public.categories (name, slug, position) values
  ('Newborn Essentials', 'newborn-essentials', 10),
  ('Baby Boys', 'baby-boys', 20),
  ('Baby Girls', 'baby-girls', 30),
  ('Rompers & Bodysuits', 'rompers-bodysuits', 40),
  ('Clothing Sets', 'clothing-sets', 50),
  ('Sleepwear', 'sleepwear', 60),
  ('Everyday Wear', 'everyday-wear', 70),
  ('Winter Collection', 'winter-collection', 80),
  ('Accessories', 'accessories', 90),
  ('Blankets & Swaddles', 'blankets-swaddles', 100),
  ('Bedding & Carry Nests', 'bedding-carry-nests', 110),
  ('Baby Gift Collection', 'baby-gift-collection', 120)
on conflict (slug) do nothing;

insert into public.categories (name, slug, position, parent_id)
select v.name, v.slug, v.position, p.id
from (values
  ('newborn-essentials', 'Newborn Starter Sets', 'newborn-starter-sets', 1),
  ('newborn-essentials', 'Hospital Coming Home Sets', 'hospital-coming-home-sets', 2),
  ('rompers-bodysuits', 'Full Sleeve Bodysuits', 'full-sleeve-bodysuits', 1),
  ('rompers-bodysuits', 'Half Sleeve Bodysuits', 'half-sleeve-bodysuits', 2),
  ('rompers-bodysuits', 'Sleeveless Bodysuits', 'sleeveless-bodysuits', 3),
  ('rompers-bodysuits', 'Footed Rompers', 'footed-rompers', 4),
  ('rompers-bodysuits', 'Zip Rompers', 'zip-rompers', 5),
  ('rompers-bodysuits', 'Snap Button Rompers', 'snap-button-rompers', 6),
  ('rompers-bodysuits', 'Winter Rompers', 'winter-rompers', 7),
  ('clothing-sets', '2-Piece Sets', '2-piece-sets', 1),
  ('clothing-sets', '3-Piece Sets', '3-piece-sets', 2),
  ('clothing-sets', '4-Piece Sets', '4-piece-sets', 3),
  ('clothing-sets', '5-Piece Sets', '5-piece-sets', 4),
  ('clothing-sets', 'Boys Clothing Sets', 'boys-clothing-sets', 5),
  ('clothing-sets', 'Girls Clothing Sets', 'girls-clothing-sets', 6),
  ('sleepwear', 'Baby Pajama Sets', 'baby-pajama-sets', 1),
  ('sleepwear', 'Night Suits', 'night-suits', 2),
  ('sleepwear', 'Sleepsuits', 'sleepsuits', 3),
  ('sleepwear', 'Sleeping Rompers', 'sleeping-rompers', 4),
  ('sleepwear', 'Warm Pajama Sets', 'warm-pajama-sets', 5),
  ('everyday-wear', 'Baby Dresses', 'baby-dresses', 1),
  ('everyday-wear', 'Baby Frocks', 'baby-frocks', 2),
  ('everyday-wear', 'Tops & Shirts', 'tops-shirts', 3),
  ('everyday-wear', 'Trousers & Pants', 'trousers-pants', 4),
  ('everyday-wear', 'Shorts', 'shorts', 5),
  ('everyday-wear', 'Casual Outfits', 'casual-outfits', 6),
  ('winter-collection', 'Sweaters', 'sweaters', 1),
  ('winter-collection', 'Cardigans', 'cardigans', 2),
  ('winter-collection', 'Jackets', 'jackets', 3),
  ('winter-collection', 'Hoodies', 'hoodies', 4),
  ('accessories', 'Baby Socks', 'baby-socks', 1),
  ('accessories', 'Baby Booties', 'baby-booties', 2),
  ('accessories', 'Mittens', 'mittens', 3),
  ('accessories', 'Baby Caps', 'baby-caps', 4),
  ('accessories', 'Headbands', 'headbands', 5),
  ('accessories', 'Bibs', 'bibs', 6),
  ('blankets-swaddles', 'Baby Swaddles', 'baby-swaddles', 1),
  ('blankets-swaddles', 'Muslin Wraps', 'muslin-wraps', 2),
  ('blankets-swaddles', 'Receiving Blankets', 'receiving-blankets', 3),
  ('blankets-swaddles', 'Baby Blankets', 'baby-blankets', 4),
  ('blankets-swaddles', 'Sleeping Bags', 'sleeping-bags', 5),
  ('bedding-carry-nests', 'Baby Carry Nests', 'baby-carry-nests', 1),
  ('bedding-carry-nests', 'Baby Nests', 'baby-nests', 2),
  ('bedding-carry-nests', 'Baby Bedding Sets', 'baby-bedding-sets', 3),
  ('bedding-carry-nests', 'Changing Mats', 'changing-mats', 4),
  ('baby-gift-collection', 'Newborn Gift Sets', 'newborn-gift-sets', 1),
  ('baby-gift-collection', 'Newborn Gift Boxes', 'newborn-gift-boxes', 2),
  ('baby-gift-collection', 'Baby Gift Hampers', 'baby-gift-hampers', 3),
  ('baby-gift-collection', 'Baby Shower Gifts', 'baby-shower-gifts', 4)
) as v(parent, name, slug, position)
join public.categories p on p.slug = v.parent
on conflict (slug) do nothing;
