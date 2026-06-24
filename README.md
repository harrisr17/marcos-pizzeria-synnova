# Synnova Restaurant Template

Base Next.js template used by the Synnova deployment pipeline to generate
client restaurant websites. Generated per-client via GitHub's "generate from
template" API, customized, and deployed to Vercel — see
`shared/tools/vercel_client.py` in the main Synnova repo for the automation.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4 (CSS-variable based theme, no `tailwind.config.js`)
- No other runtime dependencies

## Structure

- `lib/siteConfig.ts` — **single source of truth for all page content.**
  Business name, tagline, contact info, hours, menu, about copy. The
  deployment pipeline replaces this entire file per client.
- `app/globals.css` — brand colors as CSS variables (`--color-primary`, etc.),
  each tagged with a `REPLACE_COLOR:<key>` marker comment the pipeline
  matches on to swap hex values.
- `app/page.tsx` — Home (hero, highlights, hours/location strip)
- `app/menu/page.tsx` — Menu (grouped by category)
- `app/about/page.tsx` — About (story + owner)
- `app/contact/page.tsx` — Contact (info + client-side form; wire to a real
  handler before launch — see the `// REPLACE:` comment in that file)
- `app/components/Header.tsx` / `Footer.tsx` — shared nav/footer, both read
  from `siteConfig`

## Manual re-branding

Everything text-based lives in `lib/siteConfig.ts`. Everything color-based
lives in `app/globals.css`. You should not need to touch page markup to
re-brand the site for a new client — only those two files.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Deployed via Vercel, linked to this repo's per-client fork. See the main
Synnova repo for the automated pipeline.
