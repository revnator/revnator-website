# AGENTS.md

Instructions for coding agents working on the Revnator marketing website. `CLAUDE.md` is the full rulebook; this file is the short version for agents that do not read it automatically.

Read before any change:

1. `CLAUDE.md`: stack, CMS architecture, git rules, migrations, commands.
2. `PRODUCT.md`: audience, positioning, words to use and avoid, the early-access offer.
3. `DESIGN.md`: the visual system.
4. `docs/design-system-rules.md`: how to build with it in this codebase.

## Rules that are easy to break

- **Never run git commands.** The owner runs all of them. When done, list changed files and suggest the commands.
- **Ask before installing packages or changing the Payload schema.** New fields are optional; every schema change ships with a migration in `src/migrations/`.
- **Never point seeds or `PAYLOAD_DB_PUSH=true` at the shared dev, qual or production databases.**
- **Positioning:** Revnator is a revenue accelerator and revenue operating system. Never call it an AI SDR, AI sales agent, sales ops tool or CRM add-on.
- **Offer:** early access. Primary CTA "Sign up for beta" → `/get-started`. No "free trial", "start free" or "most chosen".
- **Design:** Accelerator Design System only (`rv-` and `ws-` classes, `--rv-*` tokens). Square corners, no purple, no gradients, no glass, no side-stripe borders, no eyebrow over every heading. Animate only `transform` and `opacity`.
- **Code:** TypeScript strict, no `any`, server components by default, named exports.
- **Verify:** `npm run lint` and `npx tsc --noEmit`, then load the changed pages.

## Payload reference

General Payload CMS patterns (access control, hooks, queries, fields, endpoints) are in `.cursor/rules/`. The security rules that matter most:

- When passing `user` to the Local API, set `overrideAccess: false`.
- Pass `req` to nested Local API calls inside hooks so they share the transaction.
- Guard hooks that write to their own collection with a `context` flag to avoid loops.

Docs: https://payloadcms.com/docs
