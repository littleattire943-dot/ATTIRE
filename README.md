# LittleAttire.pk

Next.js 16 + Supabase + Vercel. See `PHASES.md` for progress.

## 1. Upload to GitHub (website)
1. **Unzip the file on your computer first.** GitHub does not unzip it for you.
2. On github.com create a new repository (Private is fine).
3. Click **uploading an existing file** (or Add file > Upload files).
4. Open the unzipped `littleattire` folder, select **everything inside it** and drag it into the page. Drag, do not use "choose your files", so folders are kept.
5. Click **Commit changes**.

Check that `package.json` is at the top level of the repository, next to the `app` folder.
If `.gitignore` is hidden on your computer and does not upload, that is fine for web uploads.

If Vercel says **"does not contain the requested branch or commit reference"**, the repository is still empty. Upload the files, press **Commit changes**, check that you can see them on the repository page, then import again.

To update to a new phase, upload the new files the same way into the same repository. Files with the same name are replaced.

## 2. Supabase
1. Create a project at supabase.com. Choose the region closest to Pakistan (Mumbai or Singapore).
2. SQL Editor: paste all of `supabase/schema.sql` and Run (once only). Then run `supabase/phase2.sql` the same way (once only), then `supabase/phase3.sql`, `supabase/phase4.sql` and `supabase/phase5.sql` (each once only).
3. Authentication > Users > Add user (your email and a strong password, auto-confirm).
4. SQL Editor: run `supabase/make-admin.sql` with your email in it. Do not commit your email to GitHub.
5. Authentication settings: turn off new user sign-ups.
6. Copy the Project URL and the **publishable** key.

## 3. Vercel
1. Add New > Project > import your GitHub repository.
2. Add the variables from `env.example`. For `NEXT_PUBLIC_SITE_URL` use your Vercel address.
3. Deploy. If you change a variable later, redeploy.
4. If the build fails, copy the red error text and send it to Claude.

## 4. Test Phase 1
- [ ] Home page opens on your phone
- [ ] `/admin` asks you to log in, and login works
- [ ] Add a category with a photo
- [ ] Add a product with 2 sizes, 2 photos and a formatted description
- [ ] Edit it: change main photo, remove a size, save
- [ ] Delete it
- [ ] `/robots.txt` and `/sitemap.xml` open

## 4b. Test Phase 2
- [ ] Home page, menu and category links work on your phone
- [ ] Search, filter and sort work on Shop All
- [ ] A product page shows photos and sizes
- [ ] Save your WhatsApp number in Admin > Settings; the order button works
- [ ] Change the banner in Admin > Banner

Without the two Supabase variables the site shows sample products (preview mode).
Shop pages can take about a minute to show admin changes.

## 4c. Test Phase 3
- [ ] Add a product to the cart and place a test order
- [ ] The order shows in Admin > Orders and stock goes down
- [ ] Track it with the order number and mobile number
- [ ] Cancel it; stock comes back

## 4d. Phase 4 setup
1. Supabase SQL Editor: run `supabase/phase4.sql` once.
2. Admin > Policies: read and edit all three drafts.
3. Vercel > your project > Analytics > Enable.
4. Optional Google Analytics: add `NEXT_PUBLIC_GA_ID` in Vercel, then redeploy. Use GA_ID or GTM_ID for GA4, not both, to avoid counting twice.
5. Search Console: add your site, choose "HTML tag", put only the code in `NEXT_PUBLIC_GOOGLE_VERIFICATION`, redeploy, verify, then submit `sitemap.xml`.
6. Test speed at pagespeed.web.dev and send Claude a screenshot of the mobile result.

## Banner
Run `supabase/phase5.sql` once, then Admin > Banner: upload a computer image (1920 x 800) and a phone image (1080 x 1350).

## Categories
Run `supabase/phase6.sql` once to add sub-categories, the Boys/Girls choice and the category list.

## 5. Images
See `public/images/PUT-IMAGES-HERE.md`. To add them on GitHub: open `public/images`, Add file > Upload files, Commit. Vercel redeploys by itself.

## Known limits
- A photo uploaded on a form that you never save stays in Supabase storage. You can delete it there.
- Not built with Next.js yet, because package downloads were blocked where it was written.
- Saving a product in admin overwrites its stock. Reopen the page before editing if new orders came in.
- Spam limits reduce fake orders but cannot stop all of them. Confirm on WhatsApp before shipping.
