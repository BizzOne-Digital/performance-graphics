# PG INK Website and Admin Dashboard

Public website and content dashboard for Performance Graphics Ink Inc. (PG INK).

Built with Next.js (App Router), TypeScript, Tailwind CSS, MongoDB with Mongoose, Framer Motion, Zod and Nodemailer. Hosting target: Vercel with MongoDB Atlas.

## 1. Run it locally

Requires Node.js 20.9 or newer.

1. Install packages: `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (section 2).
3. No Atlas database yet? Run `npm run db:local` in a separate terminal and keep it open. Set `MONGODB_URI=mongodb://127.0.0.1:27018/pgink`.
4. Create the admin account and starter content: `npm run setup`
5. Start the site: `npm run dev`, then open http://localhost:3000

If port 3000 is busy, use `npm run dev -- -p 4731` and set `NEXT_PUBLIC_SITE_URL` to the same address.

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` and `npm start` | Production build and server |
| `npm run typecheck` / `npm run lint` | Code checks |
| `npm run setup` | Create the admin and starter content. Safe to repeat; never overwrites edits |
| `npm run setup -- --reset-password` | Reset the admin password from `.env.local` and sign out all devices |
| `npm run uploads:clean` | Remove stored images older than 24 hours that nothing uses |
| `npm run test:e2e` | Browser tests. Needs Google Chrome, a running build and a **test** database |

To run the browser tests against another port, set `BASE_URL`, for example `BASE_URL=http://localhost:4731`.

## 2. Environment variables

| Variable | Required | Notes |
|---|---|---|
| `MONGODB_URI` | Yes | Include the database name, for example `/pgink` |
| `AUTH_SECRET` | Yes | Random, 32+ characters. Generate with `openssl rand -base64 48`. Changing it signs everyone out |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Setup only | Password of 12+ characters. Not needed on Vercel |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public address, no trailing slash. Read at build time, so redeploy after a change |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | For email | Port 465 uses TLS; 587 uses STARTTLS |
| `CONTACT_EMAIL` | For email | Where requests go, unless a notification email is set in Settings |

Never commit `.env.local`. It is already in `.gitignore`.

## 3. Using the dashboard

Sign in at `/admin/login`. Sessions last 12 hours.

| Screen | What it controls |
|---|---|
| Dashboard | Totals, recent inquiries, email status warning |
| Inquiries | Search, filter, status, internal notes, private reference images, CSV export |
| Pages | Text and images on every public page |
| Services | Add, edit, reorder, publish or remove services |
| Gallery | Homepage project showcase |
| Testimonials | Approve, reject, edit or add reviews |
| Settings | Business details, logo, social links, search details, notification email |
| Profile | Admin name, email and password |

- Saved changes appear on the website right away. No redeploy is needed.
- Submitted reviews stay hidden until approved.
- Every inquiry is saved even when email fails. The inquiry shows whether its email was sent, failed or not configured.
- The automatic acknowledgement to customers is off by default. Turn it on in Settings.
- When a real project photo replaces a starter image, turn off **Illustrative image** so the label disappears.

## 4. Images

- Accepted: JPG, PNG, WebP and AVIF, up to 8 MB.
- Vercel limits request bodies to 4.5 MB, so larger files are compressed in the browser first. The server then checks and optimizes every file.
- Uploads are stored in MongoDB, not on the server disk, so they survive deployments. They count toward Atlas storage.
- Replaced or removed images are deleted after the change is saved.
- Customer reference images are private and need an admin session.

Recommended sizes:

| Use | Size in pixels |
|---|---|
| Homepage hero, desktop | 2400 x 870 |
| Homepage hero, mobile | 1080 x 1600 |
| Page banners | 2400 x 800 |
| Services and gallery | 1200 x 900 |
| Social sharing image | 1200 x 630 |

## 5. Deploy to Vercel

1. Create an Atlas cluster and a database user with read and write access to this database only.
2. Allow Vercel to connect in Atlas Network Access. Standard Vercel deployments have no fixed outgoing address, which normally means allowing `0.0.0.0/0` with a strong, unique password.
3. Put the production `MONGODB_URI`, `AUTH_SECRET` and admin details in a local `.env.local`, then run `npm run setup` once.
4. Import the repository into Vercel and add the variables from section 2, except the admin ones.
5. For the preview, set `NEXT_PUBLIC_SITE_URL` to the Vercel address.
6. Deploy, then complete the launch checks in section 7.
7. Delete the admin password from `.env.local`.

Use separate databases for preview and production.

## 6. Connect pgink.ca (GoDaddy)

**Do not change DNS until the website has been reviewed and launch approval is received.**

After approval:

1. Record or export the current DNS records so the change can be reversed.
2. In Vercel, open Project > Settings > Domains and add `pgink.ca` and `www.pgink.ca`.
3. In GoDaddy, update only the web records for `@` and `www`, using the exact values Vercel displays.
4. Leave MX, SPF, DKIM and other email records unchanged.
5. Set `NEXT_PUBLIC_SITE_URL=https://pgink.ca` in Vercel and redeploy.
6. Confirm HTTPS works on both addresses.

## 7. Before launch

### Needed from the client

- [ ] Real project photos. Current photos are illustrative, not completed PG INK projects.
- [ ] Original vector logo. The current logo was redrawn from the reference design.
- [ ] Confirmation of the 3M Preferred Installer wording. No 3M logo is used; add one only with authorization.
- [ ] Confirmation of the service area.
- [ ] SMTP account and sending domain.
- [ ] Approval of the Privacy Policy, ideally after legal review.
- [ ] Optional: social links, address and business hours. None are shown until supplied.
- [ ] Real customer reviews with permission to publish.

### Launch checks

- [ ] Submit a quote request with an image. Confirm it is in the dashboard and the email arrives.
- [ ] Submit a review, approve it, then delete it.
- [ ] Upload an image, redeploy, and confirm it still loads.
- [ ] Test on a real iPhone and Android phone.
- [ ] Check `/sitemap.xml` and `/robots.txt` use the final domain.
- [ ] Turn on Atlas backups.
- [ ] Written launch approval received.

## 8. Code map

| Folder | Contents |
|---|---|
| `app/(site)` | Public pages |
| `app/admin` | Dashboard |
| `app/api` | Forms, uploads, export |
| `components` | Interface components |
| `lib/content` | Starter content and editable field definitions |
| `lib/data` | Cached public queries and protected admin queries |
| `lib/actions` | Admin save and delete actions |
| `models` | Database models |
| `scripts` | Setup, cleanup, local database, tests |

Public pages are cached and refreshed when an admin saves. If the database is unreachable, pages show starter content and forms ask visitors to call or email.

## 9. Image credits

- 20 website images were supplied by the project team. Confirm their source and usage rights before launch. They are illustrative and must not be described as completed PG INK projects.
- `gallery-window-graphics.webp` is an Unsplash photo (ID aUe9RCFFcjU).
- `og-image.jpg` is built from the homepage hero.
