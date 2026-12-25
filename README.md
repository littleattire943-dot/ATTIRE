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

## 2. Supabase
1. Create a project at supabase.com. Choose the region closest to Pakistan (Mumbai or Singapore).
2. SQL Editor: paste all of `supabase/schema.sql` and Run (once only).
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

## 5. Images
See `public/images/PUT-IMAGES-HERE.md`. To add them on GitHub: open `public/images`, Add file > Upload files, Commit. Vercel redeploys by itself.

## Known limits in Phase 1
- A photo uploaded on a form that you never save stays in Supabase storage. You can delete it there.
- Not built or run yet, because the package registry was unreachable when it was written.
