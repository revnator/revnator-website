# CLAUDE.md: Revnator website

**Owner:** Sabareesh S R (GitHub: sabareeshsr)
**Repository:** github.com/revnator/revnator-website
**Project path:** `D:\9. Developments\6. Revnator Website\revnator-website`

Read this file, then `PRODUCT.md`, `DESIGN.md` and `docs/design-system-rules.md`, before starting any task. The rules here hold unless Sabareesh says otherwise in the current conversation.

| File | What it decides |
|---|---|
| `PRODUCT.md` | Who the site is for, positioning, words to use and avoid, the early-access offer, design principles. |
| `DESIGN.md` | The visual system: colours, type, elevation, components, motion. |
| `docs/design-system-rules.md` | How to build with that system in this codebase: tokens, classes, blocks, explainers, review checklist. |
| `AGENTS.md` | A short pointer to these files for other coding agents. |
| `.cursor/rules/*.md` | General Payload CMS reference (access control, hooks, queries). Not project-specific. |

---

## 1. What this site is

The marketing website for **Revnator, the revenue accelerator and revenue operating system for lean teams**. It is separate from the product app (`E:\7. Revnator\sales-os`) and has its own Neon Postgres project.

Goals, in order:
1. Explain what Revnator is in one visit: one revenue system, from first touch to renewal.
2. Show that it is real: real flows, real application screens (once they exist), honest stage.
3. Get the visitor to **sign up for the beta** at `/get-started`.
4. Publish documentation, blog posts and resources for self-serve users and search.

**Stage: early access.** Every primary call to action is "Sign up for beta" and links to `/get-started`. Nothing on the site says "free trial", "start free", "14-day trial" or "most chosen" until that is true. See `PRODUCT.md`.

**Positioning.** Revnator is never described as an AI SDR, an AI sales agent, a sales ops tool, a sales engagement tool or a CRM add-on. AI is one layer (Intelligence), never the headline. The module that used to be called "AI SDR" is **Revenue Intelligence** (`/platform/revenue-intelligence`; `/platform/ai-sdr` redirects there).

The site is not a place to build app features, a user dashboard, or anything connected to the app database.

---

## 2. Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript strict) |
| CMS | Payload 3 (in the same Next.js app) |
| Database | Neon Postgres 17, Singapore region, `@payloadcms/db-postgres` |
| Storage | Cloudflare R2 through `@payloadcms/storage-s3` |
| Styling | The Accelerator Design System (`rv-` classes) plus website classes (`ws-`), plain CSS in `src/styles/`. Tailwind 4 is still loaded for the few v1 template pages that have not been rebuilt. |
| Font | Instrument Sans Variable (`@fontsource-variable/instrument-sans`), JetBrains Mono for code |
| Icons | The design system icon set (`src/design-system/icons.ts`) through `components/site/Icon.tsx`. Lucide remains only in v1 leftovers. |
| Forms | React Hook Form on the client, `/api/submit-form` on the server |
| Hosting | Netlify; DNS and CDN on Cloudflare |

Rules:
- TypeScript only, strict mode, no `any` (use `unknown` and narrow). Seed scripts may loosen Local API types with a commented `eslint-disable` line, as `seed-v2.ts` does.
- Server components by default. `'use client'` only for state, effects, event handlers or browser APIs.
- Named exports for components. Next.js route files (`page.tsx`, `layout.tsx`) keep their required default export.
- No new UI frameworks, CSS-in-JS, state libraries or routers. **Ask before installing any package.**
- Framer Motion is installed but unused. Motion is CSS transitions on `transform` and `opacity`, driven by data attributes (see `docs/design-system-rules.md`).

---

## 3. Design system

The visual source of truth is the **Accelerator Design System**: the separate project in `revnator-design-system/` (read-only here; it has its own repository and build). The website imports copies of its outputs:

- `src/design-system/tokens.css`: generated tokens (`--rv-*`). Do not edit by hand; copy a new build over it.
- `src/design-system/accelerator.css`: the `rv-` component library. Same rule.
- `src/design-system/icons.ts`, `logo.ts`, `colours.json`: icon and logo geometry.
- `src/styles/base.css`, `components.css`, `sections.css`, `pages.css`: website-only `ws-` classes.

Summary (full detail in `DESIGN.md`):
- Lagoon green (Growth Green `#02644F`) for actions, Gold `#DABC71` as the rare highlight, Stone neutrals, white surfaces, deep Lagoon 900 for the few dark fields.
- Every corner square. Flat: hairlines and space, shadows only on overlays.
- Instrument Sans at 400 and 500. Sentence case. Uppercase eyebrows only where they add information.
- The **website CTA button** (`components/site/Cta.tsx`, arrow cell plus square mark) is the one deliberate exception to the design system's button.

**Retired:** the v1 brand (purple `#6E33B1`, Plus Jakarta Sans, Inter, DM Mono, rounded 8 to 16px corners) no longer applies anywhere. The v1 colour names (`primary`, `dark`, `light` and so on) in the `@theme inline` block of `src/app/(frontend)/globals.css` now map to Lagoon and Stone values so leftover template pages match the brand. Do not use them in new code.

---

## 4. CMS architecture

### 4.1 How pages are built

| Route | Source | Renderer |
|---|---|---|
| `/`, `/platform`, `/why-revnator`, `/about`, `/pricing`, `/solutions`, `/for/agencies`, `/support`, `/contact`, `/legal`, `/news` | **Pages** collection (slug `home`, `platform`, ...). The layout is an array of v2 blocks. | `components/site/pages/BlockPage.tsx` → `blocks/v2/RenderV2Blocks.tsx` |
| `/platform/<capability>` | **Capabilities** collection | `components/site/pages/CapabilityPage.tsx` |
| `/platform/<module>` | **Modules** collection | `components/site/pages/ModulePage.tsx` |
| `/solutions/<team>` | **Solutions** collection | `SolutionPage.tsx` |
| `/use-cases/<slug>` | **Use cases** collection | `UseCasePage.tsx` |
| `/resources/<type>/<slug>` | **Resources** collection | `ResourcePage.tsx` |
| `/blog`, `/docs`, `/news/<slug>`, `/legal/<slug>` | Blog posts, Doc sections and pages, News articles, Legal documents | their route files |

Capability and module slugs share `/platform/<slug>` and never overlap; the route tries a capability first.

Naming: **Capability** (6: Data, Operations, Analytics, Intelligence, Integration, Whiteboard) > **Module** (12, such as Contacts, Pipeline, Revenue Intelligence) > **Feature** (the points on a module page).

### 4.2 v2 page blocks (`src/blocks/v2/`)

`pageHero`, `closing`, `statement`, `cards`, `pointRows`, `faq`, `comparisonTable`, `roadmap`, `flow`, `howItWorks`, `architecture`, `capabilityTiles`, `moduleCards`, `teamCards`, `collectionList`, `pricingPlans`, `pricingCompare`, `contactForm`.

Each block has a field config in `config.ts`, a generated interface in `payload-types.ts` (`<Name>Block`) and a component in `content.tsx` or `lists.tsx`, registered in `RenderV2Blocks.tsx`. Adding a block means all four. The v1 blocks (`content`, `mediaBlock`, `formBlock`, `cta`, `archive`) are still in the schema but are not rendered.

### 4.3 Globals still in use

`site-settings` (site name, SEO defaults, emails), `header` and `footer` (seeded, not yet read: the header and footer currently come from `components/site/shell.ts`), `resources-page`. The other page globals (`home-page`, `pricing-page`, ...) are v1 and no longer read; they stay until a cleanup migration removes them.

### 4.4 CMS rules

- **Marketing copy lives in Payload**, not in components. Diagram labels inside explainer animations are the exception (they are illustration, described by a text alternative).
- **Schema changes need Sabareesh's approval.** New fields are always optional.
- After a schema change: `npm run generate:types`, then create a migration (section 7).
- Content changes for the shared environments go through `src/scripts/seed-v2.ts` (personal branch) and then a reviewed migration or a manual admin edit. Never run seeds against dev, qual or production.
- SEO fields on every collection; titles 60 characters, descriptions 160.
- Hide instead of delete: `isPublished` on collections, drafts on Pages.

---

## 5. File structure

```
src/
  app/(frontend)/        Public routes (see 4.1). layout.tsx has the header, footer and metadata.
  app/(payload)/         Payload admin.
  app/api/submit-form/   Lead capture endpoint.
  blocks/v2/             v2 page blocks: config.ts, content.tsx, lists.tsx, shared.tsx, RenderV2Blocks.tsx.
  collections/           Payload collections, one folder each.
  globals/               Payload globals (most are v1, see 4.3).
  components/site/       Website components: header, footer, Cta, sections, page templates, explainers.
  components/site/home/  Home explainers: RevenueFlow (hero), HowItWorks, TwoIntelligences.
  design-system/         Copies of the Accelerator outputs. Do not edit by hand.
  styles/                base.css, components.css, sections.css, pages.css (ws- classes).
  lib/v2/                Cached Payload reads for v2 pages.
  seed/v2/               Source content for seed-v2.ts.
  scripts/               seed-v2.ts, migrate.ts, copy-media.ts, plus older one-off v1 seeds.
  migrations/            Payload migrations, run by `npm run migrate` on deploy.
```

Naming: components PascalCase, utilities camelCase, collection configs PascalCase, CSS kebab-case.

---

## 6. Git workflow

### 🚫 Claude Code never runs git commands. 🚫

No `git add`, `commit`, `push`, `pull`, `merge`, `checkout`, `switch`, `branch`, `rebase`, `stash`, `reset`, `tag`, `remote`, or any other git command. Sabareesh runs all of them.

When work is done, Claude Code:
1. Lists every file it changed.
2. Prints the commands for Sabareesh to run, with a Conventional Commits message (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`).
3. Suggests the target branch but never switches.
4. Reminds Sabareesh to check `git check-ignore -v .env.local` before committing.

If a git command is ever run by mistake, stop and tell Sabareesh straight away.

Branches: `feature/*`, `fix/*`, `chore/*` → `dev` → `qual` → `main`, through pull requests. Never push directly to `qual` or `main`; never force push. `main` deploys to production on Netlify.

---

## 7. Database and migrations

- `next dev` pushes schema changes automatically **only** when `PAYLOAD_DB_PUSH=true`, which is set only for a personal Neon branch. Never set it for the shared dev, qual or production branches.
- Every schema change ships as a migration in `src/migrations/`: `npm run payload migrate:create <name>`. Review the generated SQL before handing it over.
- The Netlify build runs `npm run migrate`: pending migrations, then a drift check. Drift fails the build.
- `npm run seed:v2` refuses to run unless `PAYLOAD_DB_PUSH=true`. It creates or updates content by slug and can be run more than once.

---

## 8. SEO

- Every page: title (60 characters), description (160), canonical URL, Open Graph image 1200 × 630, `summary_large_image` Twitter card.
- Title template `%s | Revnator`; the home page sets its own full title.
- Structured data: Organization on all pages, Article on blog posts, FAQPage where a FAQ block is present.
- Sitemap from `src/app/sitemap.ts` (built from Payload, refreshed hourly). Robots from `src/app/robots.ts`: dev, qual and previews blocked, production open.
- Images through `next/image` with alt text.

---

## 9. Performance and accessibility

- Static generation with ISR (`revalidate = 3600`); Payload `afterChange` hooks call `revalidateTag()`.
- No client-side fetching of marketing content.
- Client components only for interaction and explainers; keep their JavaScript small.
- Targets: LCP < 2.5s, CLS < 0.1, Lighthouse ≥ 95.
- WCAG 2.2 AA: body text 7 : 1, secondary 4.5 : 1, controls 3 : 1, 44px touch targets, visible focus, landmarks, a skip link, full reduced-motion support.

---

## 10. Code quality

- Explicit return types on exported functions.
- Validate external input (forms, API bodies) on the server.
- Comments explain why, not what. No commented-out code. TODOs link an issue.
- Class strings: reuse `rv-` and `ws-` classes. Write new CSS in the matching `src/styles/` file. No inline styles except CSS custom properties that carry data (`style={{ '--i': n }}`).

Before reporting a task complete, run:

```bash
npm run lint
npx tsc --noEmit
```

and load the changed pages from the dev server. Report what was checked and what was not.

---

## 11. Commands

```bash
npm run dev                         # dev server on :3000
npm run build                       # production build
npm run lint                        # ESLint
npx tsc --noEmit                    # type check
npm run generate:types              # regenerate src/payload-types.ts
npm run generate:importmap          # after adding admin components
npm run payload migrate:create <n>  # new migration
npm run migrate                     # run migrations and check drift
npm run migrate:check               # drift check only
npm run seed:v2                     # load v2 content (personal branch only)
```

Git commands are for Sabareesh only (section 6).

---

## 12. Environment variables

```
DATABASE_URI=            # Neon connection string
PAYLOAD_SECRET=
PAYLOAD_DB_PUSH=         # true only on a personal branch
CLOUDFLARE_R2_ACCESS_KEY_ID=
CLOUDFLARE_R2_SECRET_ACCESS_KEY=
CLOUDFLARE_R2_BUCKET=revnator-website
CLOUDFLARE_R2_ENDPOINT=
CLOUDFLARE_R2_ACCOUNT_ID=
CLOUDFLARE_R2_PUBLIC_URL=
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
CRON_SECRET=
PREVIEW_SECRET=
RESEND_API_KEY=          # not yet configured
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=  # not yet configured
```

`.env.local` is never committed. `.env.example` lists the names.

---

## 13. Environments

| Environment | Branch | URL |
|---|---|---|
| Development | dev | dev--revnator.netlify.app |
| Quality | qual | qual--revnator.netlify.app |
| Production | main | revnator.com |

Only `main` uses the production Neon branch.

---

## 14. Open items

- The product app URL is not confirmed, so the site has no "Log in" link to the app yet.
- No application screenshots exist yet. Module pages have a screenshot slot (Modules → Screenshots) that stays hidden in production until images are uploaded.
- The header and footer still come from `components/site/shell.ts`; moving them to the Header and Footer globals is planned.
- Blog posts, doc pages and news from the v1 seeds have had the editorial and positioning pass (`npm run editorial:v2`, rules in `src/scripts/editorial-text.ts` and `positioning-text.ts`) on the personal branch only. Dev, qual and production still hold the v1 text and need a reviewed migration. The eight "sales operating system" posts moved to new slugs; the old slugs redirect (`redirects.ts`).

## 15. When in doubt

Ask before assuming. Follow `PRODUCT.md` for words and `DESIGN.md` for looks. Server components first. Marketing copy through the CMS. Schema changes through Sabareesh.

*Last updated: 27 December 2026.*
