# Revnator website

The marketing site for Revnator, the revenue accelerator platform for lean teams. Next.js 15 and Payload CMS 3 in one app, on Neon Postgres, deployed to Netlify.

## Documentation

| File | Contents |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Project rules: stack, CMS architecture, git workflow, migrations, commands. |
| [`PRODUCT.md`](PRODUCT.md) | Audience, positioning, voice, the early-access offer. |
| [`DESIGN.md`](DESIGN.md) | The visual system (Accelerator Design System as applied to the site). |
| [`docs/design-system-rules.md`](docs/design-system-rules.md) | How to build pages and components with the design system. |
| [`AGENTS.md`](AGENTS.md) | Short rules for coding agents. |

## Getting started

Requires Node 20.9 or later.

1. Copy `.env.example` to `.env.local` and fill in the values. Use a **personal Neon branch** for local work.
2. Set `PAYLOAD_DB_PUSH=true` in `.env.local` only if that branch is yours. It lets `next dev` push schema changes straight to the database.
3. `npm install`
4. `npm run dev`, then open http://localhost:3000. The admin panel is at `/admin`.
5. To fill an empty personal branch with the v2 content: `npm run seed:v2`. The seed runs outside Next.js, so it can't clear the page cache. Afterwards, stop the dev server, delete `.next/cache/fetch-cache`, and start it again, or the pages keep showing the old content.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port 3000. |
| `npm run build` | Production build, then the sitemap. |
| `npm run lint` | ESLint. |
| `npx tsc --noEmit` | Type check. |
| `npm run generate:types` | Regenerate `src/payload-types.ts` after a schema change. |
| `npm run payload migrate:create <name>` | Create a migration from the schema change. |
| `npm run migrate` | Run pending migrations, then check for drift. The Netlify build runs this. |
| `npm run seed:v2` | Load the v2 content. Personal branch only. |

## How content is organised

- **Pages** (Payload collection): the home page and the marketing pages, each built from v2 blocks in `src/blocks/v2/`.
- **Capabilities, Modules, Solutions, Use cases, Resources**: the platform, solution and resource pages.
- **Blog posts, Doc sections, Doc pages, News articles, Legal documents**: long-form content.
- **Site settings** (global): site name, SEO defaults and contact emails.

See `CLAUDE.md` section 4 for the routes each one serves.

## Deployment

Branches flow `feature/*` → `dev` → `qual` → `main` through pull requests. Netlify builds each branch: `npm run migrate`, then `npm run build`. A failed migration or schema drift stops the deploy.
