# LittleAttire.pk — Build Plan

Status key: ✅ written · ⬜ left · 🧪 needs your test

## Phase 1 — Foundation and core admin (✅ written, 🧪 needs your Vercel build and test)
- ✅ Next.js + Tailwind setup, brand colours and fonts
- ✅ Database for all phases, security rules, image storage (`supabase/schema.sql`)
- ✅ Admin login (admin role only)
- ✅ Dashboard: product count, order count, sales, recent orders
- ✅ Products: add, edit, delete, search, photos, sizes, stock, badges, featured, hide, SEO fields, description editor
- ✅ Categories: add, edit, delete, photo, position
- ✅ robots.txt, basic sitemap
- 🧪 First Vercel build and the test list in README.md

## Phase 2 — Storefront (✅ written, 🧪 needs your Vercel build and test)
- ✅ Announcement bar, header, mobile menu, mega menu, search, footer
- ✅ Homepage sections (the Instagram section shows a link, not a live photo feed)
- ✅ Shop All, category, New Arrivals, Best Sellers, Sale pages with filters and sort
- ✅ Product page with photos, sizes, WhatsApp order button
- ✅ Admin: homepage banner, reviews, settings
- ✅ WhatsApp floating button (appears once you save your number)
- ✅ Sample preview mode until Supabase is connected
- ✅ Sitemap includes categories and products
- 🧪 Layout previewed outside Next.js with sample data. Admin pages not previewed. No Lighthouse score yet.

## Phase 3 — Cart, checkout and orders (⬜)
- Cart and COD checkout (prices and stock checked by the database)
- Spam protection for order form
- Admin: orders list, details, status updates
- Track Your Order

## Phase 4 — Content, SEO, analytics, launch (⬜)
- Blog (pages and admin)
- Contact and policy pages
- Full dynamic sitemap, canonical tags, Open Graph, product structured data
- Vercel Analytics, GA4, optional GTM, event tracking
- Lighthouse testing and fixes, custom domain, Search Console

## Later (optional)
- Customer accounts and wishlist
- Online payments

## Needed from you
| Item | Where / when |
|---|---|
| Delivery charge, free shipping amount, WhatsApp, Instagram, support hours | Admin > Settings |
| Real categories and sizes | Admin |
| Real customer reviews | Admin > Reviews |
| Proof for "Organic", "BPA-Free", "Hypoallergenic" claims before we show them | Anytime |
| Replacement and return rules | Phase 4 |
