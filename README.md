# RNRC//OS: portfolio of Rohit Nagendra Reddy Chinta

A retro terminal + arcade "personal OS" set on German engineering design (RAL colours, DIN-style numerals,
Bauhaus grid, U-Bahn line map). Bilingual (EN/DE), dark by default with a light "Papier" mode.

**Stack:** Next.js 16 (App Router, TypeScript strict) · Tailwind CSS v4 · next-intl · zod · Drizzle ORM +
Neon Postgres · Resend · jose + bcryptjs · Vitest · Playwright. Hosted on Vercel (free tier).

The full design/content spec is [`PORTFOLIO_SPEC.md`](PORTFOLIO_SPEC.md).

---

## 1. Local setup

Requirements: Node.js ≥ 20.9 (22 LTS recommended), npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see §2)
npm run dev                  # http://localhost:3000 → redirects to /en or /de
```

Without `DATABASE_URL` / `RESEND_API_KEY` the site still runs locally: the contact form validates and
answers `[ OK ]`, but messages are only logged to the terminal, and `/admin` shows a "not configured" note.

| Command                                                 | What it does                                                                                                                                            |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                                           | dev server                                                                                                                                              |
| `npm run build` / `npm start`                           | production build / serve it                                                                                                                             |
| `npm run lint` · `npm run typecheck` · `npm run format` | quality checks                                                                                                                                          |
| `npm test`                                              | Vitest unit tests (content schema, i18n completeness, ICU syntax, terminal, rate limiter, contact pipeline, DB queries on PGlite, WCAG contrast)        |
| `npm run test:e2e`                                      | Playwright smoke tests against `npm start` on port 3100 (run `npm run build` first; locally you can use your installed Chrome with `PW_CHANNEL=chrome`) |
| `npm run db:generate` / `npm run db:migrate`            | create / apply Drizzle migrations                                                                                                                       |
| `npm run hash-password -- "…"`                          | generate `ADMIN_PASSWORD_HASH`                                                                                                                          |
| `npm run make:thumbs`                                   | certificate thumbnails from `public/certs/*.pdf`                                                                                                        |
| `npm run make:duotone -- path/to/photo.jpg`             | portrait: 4:5 crop, colour WebP, dithered duotone                                                                                                       |
| `npm run make:icons`                                    | favicon set from the RNRC monogram                                                                                                                      |

## 2. Environment variables

All are documented in [`.env.example`](.env.example). Never commit real values (`.env*` is git-ignored).

| Variable                    | Where it comes from                                                                                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`              | Neon. Set automatically when you add the Neon integration in Vercel. For local use, copy it from the Neon dashboard.                                                       |
| `RESEND_API_KEY`            | resend.com → API Keys                                                                                                                                                      |
| `CONTACT_TO_EMAIL`          | your Gmail (the one on the CV). With the default sender `onboarding@resend.dev`, Resend only delivers to the address you signed up to Resend with, so use that same Gmail. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | same Gmail, shown (lightly obfuscated) on the site                                                                                                                         |
| `ADMIN_PASSWORD_HASH`       | `npm run hash-password -- "a long password"`. In `.env.local` escape every `$` as `\$`; on Vercel paste it raw.                                                            |
| `SESSION_SECRET`            | 32+ random bytes: `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`                                                                         |
| `IP_HASH_SALT`              | another random string (same command)                                                                                                                                       |
| `CRON_SECRET`               | another random string; protects the daily retention job                                                                                                                    |
| `NEXT_PUBLIC_SITE_URL`      | e.g. `https://rohit-chinta.vercel.app` (no trailing slash)                                                                                                                 |
| `CONTACT_FROM_EMAIL`        | optional, only after you verify your own domain in Resend                                                                                                                  |

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

## 3. Editing content

All text lives in typed files and is validated with zod at build time. The build (and `npm test`) fails if
an English or German string is missing.

| What                                                  | File                                   |
| ----------------------------------------------------- | -------------------------------------- |
| Name, taglines, phone, links, HUD strip               | `content/profile.ts`                   |
| Hero sub-line, About, "Why Germany", photo caption    | `content/about.ts`                     |
| Research entries                                      | `content/research.ts`                  |
| Projects                                              | `content/projects.ts`                  |
| U-Bahn map stations                                   | `content/experience.ts`                |
| Skills inventory (levels only from the CV: 4 / 3 / 2) | `content/skills.ts`                    |
| Degrees, coursework, test scores, languages           | `content/academics.ts`                 |
| Certifications                                        | `content/certifications.ts`            |
| UI labels, buttons, terminal output, privacy text     | `messages/en.json`, `messages/de.json` |

Inline `**bold**`, `*italic*` and `` `code` `` work in long-form content. The terminal, the printable CV
(`/en/cv`, `/de/cv`) and the sitemap are generated from the same files, so they stay in sync automatically.

### Add a project

1. Add an object to the array in `content/projects.ts`: `slug`, `dir` (shown as `$ cd dir/`), `code`
   (e.g. `PRJ-05`), `title`, `subtitle {en,de}`, `featured`, `repo`, `problem {en,de}`, `built` (1–3
   `{en,de}` bullets), optional `numbers`, `stack`, `status`, `diagram` (ASCII, shown under "architecture").
2. Use the same spelling in `stack` as in `content/skills.ts` (or add an `aliases` entry there). The
   inventory's "Used in: …" tooltips are derived from these tags.
3. Run `npm test` (catches missing translations) and `npm run dev` to check it.

### Replace the CV, a certificate or the photo

- CV: overwrite `public/cv/Rohit_Nagendra_Reddy_Chinta_CV.pdf` (keep the file name).
- Certificate: put the PDF in `public/certs/`, run `npm run make:thumbs`, add an entry in
  `content/certifications.ts`.
- Photo: `npm run make:duotone -- path/to/new.jpg`.

> The two unpublished papers must never go into `public/` or onto GitHub. The raw `portfolio_assets/`
> folder is git-ignored for that reason.

## 4. Deploy to Vercel

1. **GitHub:** create an empty repository (private or public), then
   `git remote add origin https://github.com/<you>/<repo>.git && git push -u origin main`.
2. **Vercel:** vercel.com → Add New… → Project → import the repo. Framework preset: Next.js (defaults are
   fine). Suggested project name: `rohit-chinta` (→ `https://rohit-chinta.vercel.app`).
3. **Neon:** in the Vercel project → Storage → Create Database → Neon (free) → connect it to all
   environments. This sets `DATABASE_URL`.
4. **Env vars:** Project → Settings → Environment Variables: add every variable from §2 (Production +
   Preview). Set `NEXT_PUBLIC_SITE_URL` to the final `*.vercel.app` URL.
5. **Migrations** (once, from your machine): put the Neon `DATABASE_URL` in `.env.local`, then
   `npm run db:migrate`.
6. **Redeploy** (Deployments → … → Redeploy) so the env vars are picked up.
7. **Analytics:** Project → Analytics → Enable Web Analytics; Project → Speed Insights → Enable.
8. **Verify:** send yourself a message through the contact form (it should arrive in Gmail with reply-to
   set to the sender), log in at `/admin`, check that the visit and message appear, download the CV,
   and run PageSpeed Insights on the production URL.

The daily retention cron (`vercel.json`, deletes data older than 12 months) is enabled automatically on
deploy. CI (`.github/workflows/ci.yml`) runs lint → typecheck → unit tests → build → Playwright on
every pull request; Vercel builds a preview per PR and deploys `main` to production.

## 5. Change the admin password

```bash
npm run hash-password -- "your new long password"
```

Replace `ADMIN_PASSWORD_HASH` in Vercel (raw value) and redeploy. To log out every session at once, also
change `SESSION_SECRET`.

## 6. Privacy notes

No cookies on the public site (next-intl's locale cookie is disabled). Page views are stored with a
daily-rotating salted hash, never a raw IP; DNT / Global Privacy Control are honoured; bots are skipped.
See `/en/privacy`.

## 7. Open items (`TODO(ROHIT)`)

Visible on the site as dashed orange boxes until resolved:

- `content/research.ts`: SailmCalm publication status/venue · DOI/link once published · VCCI final MCU
  (XIAO ESP32-C3 vs XIAO nRF52840 Sense)
- `content/experience.ts`: exact start months for the research items
- `content/academics.ts`: Intermediate stream (MPC?)
- `content/about.ts`: optional hobbies line
- `content/certifications.ts`: Google Cloud Skills Boost / Credly profile links

Not shown on the site:

- Have a German speaker review `messages/de.json` and the `de` strings in `content/`
- Optional: live demo URLs for projects
- Update `public/cv/…pdf` whenever the resume changes
- Set your email in `.env.local` and Vercel (`CONTACT_TO_EMAIL`, `NEXT_PUBLIC_CONTACT_EMAIL`)
