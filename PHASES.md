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

## Phase 3 — Cart, checkout and orders (✅ written, 🧪 needs your Vercel build and test)
- ✅ Add to Cart, cart page, Cash on Delivery checkout
- ✅ Database checks prices, stock and delivery charge
- ✅ Spam limits: hidden bot field, 3 orders per number per hour, 30 orders per 10 minutes overall
- ✅ Admin: orders list, details, status, WhatsApp confirm button; cancelling returns stock
- ✅ Track Your Order (order number + mobile number)
- 🧪 Test real orders after connecting Supabase

## Phase 4 — Content, SEO, analytics (✅ written, 🧪 needs your Vercel build and test)
- ✅ Blog pages and blog admin
- ✅ Contact page; Privacy, Shipping and Returns pages (drafts, editable in admin)
- ✅ Sitemap, canonical tags, Open Graph, product structured data
- ✅ Vercel Analytics, optional GA4 and GTM, events: add to cart, checkout, purchase, WhatsApp click
- 🧪 You: review policies, turn on analytics, run PageSpeed Insights

## Phase 5 — Launch (in progress)
- ✅ Full-width banner with separate phone and computer images (`supabase/phase5.sql`)
- ✅ Fixed: logo, hero, icon and share images could disappear on the live site
- ⬜ Fix build or test errors from your live site
- ⬜ Lighthouse fixes based on real scores
- ⬜ Real photos, products and content
- ⬜ Custom domain and Search Console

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
