# Janasagar Sahakari

Website for Janasagar Sahakari, built with Next.js 16 (App Router) and deployed to
Cloudflare Workers with [OpenNext](https://opennext.js.org/cloudflare).

Public pages: home, about, management, savings, notices, gallery, suggestions and contact.
An admin panel at `/admin` (login at `/login`) manages notices, gallery photos and testimonials.

## Stack

- **Next.js 16 / React 19**, Tailwind CSS 4, Framer Motion and GSAP for animation
- **Cloudflare D1** (`DB`): notices, gallery photos, testimonials, admin sessions, login attempts
- **Cloudflare R2** (`MEDIA`): images uploaded from the admin panel, served at `/media/*`
- **Resend**: sends the contact form email
- **Google Maps JavaScript API**: map on the contact page

## Prerequisites

- Node.js 20 or newer
- A Cloudflare account (for D1, R2 and deployment)
- A Resend API key and a Google Maps API key

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in the project root:

   ```bash
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-key
   NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID=your-map-id
   RESEND_API_KEY=your-resend-key
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   CONTACT_TO_EMAIL=you@example.com
   ```

   Until you verify a domain in Resend, keep `onboarding@resend.dev` as the sender.
   Resend then only delivers to the email address of the Resend account.

3. Create the admin login secrets. Copy `.dev.vars.example` to `.dev.vars`, then run:

   ```bash
   npm run admin:hash
   ```

   Enter the admin password (at least 12 characters) and paste the printed hash into
   `ADMIN_PASSWORD_HASH` in `.dev.vars`. Set `ADMIN_EMAIL` to the admin's email address.
   The password itself is never stored.

4. Create the local database:

   ```bash
   npm run db:migrate:local
   ```

5. Start the dev server and open http://localhost:3000:

   ```bash
   npm run dev
   ```

`.env.local` and `.dev.vars` are git-ignored. Never commit them.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build with Next.js |
| `npm run lint` | Run ESLint |
| `npm run preview` | Build for Cloudflare and run it locally in the Workers runtime |
| `npm run deploy` | Build for Cloudflare and deploy |
| `npm run db:migrate:local` | Apply D1 migrations to the local database |
| `npm run db:migrate:remote` | Apply D1 migrations to the production database |
| `npm run admin:hash` | Print a password hash for `ADMIN_PASSWORD_HASH` |

## Deploying to Cloudflare

Run these once:

```bash
npx wrangler login
npx wrangler d1 create janasagar-db          # paste the printed database_id into wrangler.jsonc
npx wrangler r2 bucket create janasagar-media
npm run db:migrate:remote
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put ADMIN_PASSWORD_HASH
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM_EMAIL
npx wrangler secret put CONTACT_TO_EMAIL
```

The `NEXT_PUBLIC_GOOGLE_MAPS_*` values are built into the browser code, so they must be in
`.env.local` (or the build environment) when you run `npm run deploy`. Restrict the Google Maps
key to your site's domain in Google Cloud Console, since anyone can read it in the browser.

After that, deploy with:

```bash
npm run deploy
```

## Updating savings and loan rates

Before the first production edit, run `npm run db:migrate:remote` from the
project root with the correct Cloudflare account. Migration 0007 adds the
rate overrides table without changing existing rates. Deploy the matching
Worker through the connected main-branch build or `npm run deploy`, not both.

1. Sign in and open **Interest rates** at `/admin/rates`.
2. Select **Savings** or **Loans**. Match the plan against its Nepali label.
3. Enter a number such as `11.25` or a savings range such as `4.50-6`.
   For the fixed deposit-backed loan, enter only the added margin.
4. Click **Save** on the edited row and check **Published**. Refresh
   `/savings` and select the plan to verify its public rate. No rebuild is needed.

Each save updates one plan. If another editor changed that same plan, reload
and check their rate before retrying. To undo an edit, save the previous value.

## Homepage slideshow

Apply migration 0008 with `npm run db:migrate:remote` before using the new panel.
The first ad stays below the heading. The old second placement is retired;
its files are retained but are not automatically published as slides.

Open **Admin → Hero slideshow** at `/admin/slideshow`. Select one or more
landscape images (16:9 recommended), click **Upload images**, and wait for
the upload to finish. Add alt text with **Save text** and use the arrows to
reorder slides. Changes are public on the next homepage load. With no images
the slideshow is hidden; one image is static. Multiple images loop every
two seconds, starting paused for visitors who prefer reduced motion.

## Updating photos

Original photos live in `public/ग्यालरी` (gallery) and `public/सज्चालक` (committee members).
The site serves optimized WebP copies, generated by these scripts:

```bash
node scripts/build-gallery-photos.cjs      # writes public/gallery and app/gallery/photos.ts
node scripts/build-management-photos.cjs   # writes public/management and app/management/members.ts
```

Re-run the matching script after adding, removing or replacing photos.

## Project layout

```
app/          Pages, layouts and components (App Router)
components/   Shared UI components
lib/          Helpers; lib/server holds auth, passwords, database content and R2 media
migrations/   D1 SQL migrations, applied in order
public/       Static files and generated images
scripts/      Photo conversion, seed SQL and password hash scripts
```
