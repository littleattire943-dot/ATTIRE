# LittleAttire.pk — Build Plan

Status key: ✅ written · ⬜ left · 🧪 needs your test

## Phase 1 — Foundation and core admin (✅ written, 🧪 not yet built or tested)
- ✅ Next.js + Tailwind setup, brand colours and fonts
- ✅ Database for all phases, security rules, image storage (`supabase/schema.sql`)
- ✅ Admin login (admin role only)
- ✅ Dashboard: product count, order count, sales, recent orders
- ✅ Products: add, edit, delete, search, photos, sizes, stock, badges, featured, hide, SEO fields, description editor
- ✅ Categories: add, edit, delete, photo, position
- ✅ "Opening soon" home page, robots.txt, basic sitemap
- 🧪 First Vercel build and the test list in README.md

## Phase 2 — Storefront (⬜)
- Announcement bar, header, mega menu, search, footer
- All 14 homepage sections
- Shop All, category, New Arrivals, Best Sellers, Sale pages with filters
- Product detail page
- Admin: hero/banner and settings (free shipping amount, WhatsApp number)
- WhatsApp floating button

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

## Decisions needed
| Question | Needed by |
|---|---|
| Free shipping amount and normal delivery charge | Phase 2 |
| WhatsApp number, Instagram link | Phase 2 |
| Category list and size list | Phase 2 |
| Real customer reviews (no invented ones) | Phase 2 |
| Proof for "Organic", "BPA-Free", "Hypoallergenic" claims | Phase 2 |
| Real support hours (brief says 24/7) | Phase 2 |
| Replacement and return rules | Phase 4 |
