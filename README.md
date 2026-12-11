# Bass Carpentry

Marketing site for Bass Carpentry (Austin, TX): Next.js 14 (App Router), TypeScript, Tailwind, Framer Motion, GSAP + ScrollTrigger, Lenis. The only backend feature is the contact form, which inserts into Supabase.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Editing content

All business text (phone, email, hours, stats, services, projects, about copy, testimonials, cities) lives in **`src/content/site.ts`**. Anything marked `[PLACEHOLDER]` is sample text. Testimonials are intentionally placeholders; add only real client reviews.

To add a portrait, put a photo in `/public` and set `about.portraitSrc` (e.g. `"/portrait.jpg"`).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public **anon** key (never use the service-role key) |
| `NEXT_PUBLIC_SITE_URL` | Optional. Production URL for SEO, sitemap, Open Graph |

`.env.local` is git-ignored. Without the Supabase variables the site still works; the form shows a friendly error on submit.

## Supabase setup

1. Create a project at supabase.com.
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it. This creates `contact_submissions` with Row Level Security: the public (anon) can only **insert**, and cannot read submissions.
3. Copy the URL and anon key from **Project Settings → API** into `.env.local`.
4. View submissions in **Table Editor** (signed in to the Supabase dashboard).

## Deploy on Vercel

1. Push the repo to GitHub and import it in Vercel (framework is auto-detected, no config changes).
2. Add the environment variables above under **Project Settings → Environment Variables**.
3. Deploy. Then set `NEXT_PUBLIC_SITE_URL` to your real domain and redeploy.

## Notes

- Motion respects `prefers-reduced-motion`: no preloader, no smooth scroll, no pinning, no parallax; content shows immediately.
- The preloader shows once per browser session (`sessionStorage`).
- Placeholder photos are from Unsplash (`images.unsplash.com` is whitelisted in `next.config.mjs`). Replace with your own work.
- Replace `public/og.png` (social share image) with a real photo of your work.
