# Design system rules for the Revnator website

How to build pages and components on this site with the Accelerator Design System. `DESIGN.md` says what the system looks like; this file says how to use it in this codebase. `PRODUCT.md` decides the words.

## 1. Where things come from

| Layer | File | Prefix | Edit here? |
|---|---|---|---|
| Tokens | `src/design-system/tokens.css` | `--rv-*` | No. Copy a new build from `revnator-design-system/`. |
| Components | `src/design-system/accelerator.css` | `rv-` | No. Same. |
| Icons, logo | `src/design-system/icons.ts`, `logo.ts` | | No. Same. |
| Website layout and type | `src/styles/base.css` | `ws-` | Yes |
| Website components (header, CTA, fields, footer) | `src/styles/components.css` | `ws-` | Yes |
| Page sections and explainers | `src/styles/sections.css` | `ws-` | Yes |
| Page-specific styles | `src/styles/pages.css` | `ws-` | Yes |

All four website files load in the `v2` cascade layer from `src/app/(frontend)/globals.css`. Tailwind is still loaded for a few v1 template pages. Do not write new Tailwind utility classes.

If a pattern exists as an `rv-` component (button, tag, input, accordion, avatar, AI panel, confidence meter, timeline), use it. Write a `ws-` class only for page layout or for something the design system does not have.

## 2. Tokens, not values

- Colour: semantic tokens first (`--rv-text-primary`, `--rv-text-secondary`, `--rv-text-brand`, `--rv-bg-surface`, `--rv-bg-surface-sunken`, `--rv-bg-brand-subtle`, `--rv-border-subtle`, `--rv-border-default`, `--rv-border-brand`, `--rv-action-primary`). Raw ramp steps (`--rv-lagoon-300`) only on dark fields and in illustration.
- Type: `font: var(--rv-type-<role>)`. Never set font-size, weight and line-height separately.
- Space: `--rv-space-*` (multiples of 4px). Section padding is `.ws-section`; do not add your own.
- Motion: `--rv-duration-*` and `--rv-ease-*`.
- Radius: none. Do not add `border-radius` anywhere.
- No hex values in new CSS except `#fff` on dark fields, where the system itself uses it.

## 3. Page structure

Every page is a stack of full-width sections. Use these, in this order of preference:

| Need | Use |
|---|---|
| Section wrapper | `<section class="ws-section">` (white) or `ws-section ws-section--sunken` (Stone 50), with `.ws-wrap` inside |
| Heading block | `.ws-head` with `.ws-h2` and an optional `.ws-lead` |
| Heading left, content right | `.ws-split` |
| A list of equal items | `.ws-cells .ws-cols-N` (hairline grid) |
| Topic rows with a screenshot | `PointRows` (`.ws-rows`) |
| Dark field | `.ws-field--cover` (home hero, closing) or `.ws-field--section` (inner hero). At most three per page. |

Rhythm rules:
- **Alternate structure, not just background.** Two hairline grids in a row is a sign to change one into rows, a table, a single statement or an image.
- **One idea per section.** If a section needs two headings, it is two sections.
- **Each page ends on its own closing**, written for that page. The generic "See Revnator with your own data" closing is not reused everywhere.
- Never repeat a home page section on another page with the same heading. Link to it instead.

## 4. Headings and eyebrows

- One `h1` per page. In block pages the first block's title becomes the `h1` automatically (`ctx.first`).
- Sentence case. `text-wrap: balance` is already on `.ws-h1` and `.ws-h2`.
- **Eyebrows are rare.** Use `.ws-eyebrow` only when it carries information the heading does not: the capability on a module hero ("Data · Beta"), a step number, a resource type. Never as a decorative label over every `h2` ("How it works", "Why Revnator", "Next step"). In the CMS, leave the block's Eyebrow field empty unless it passes this test.
- Leads say something new. A lead that restates the heading is cut.

## 5. Calls to action

- Page-level actions use `Cta` (`components/site/Cta.tsx`): the website's arrow-cell button. In blocks, the `actions` field renders through `Actions` in `blocks/v2/shared.tsx`.
- **One primary action per view.** While the product is in early access it is **"Sign up for beta" → `/get-started`**. The constants are in `components/site/shell.ts` (`links.beta`).
- A second, outlined action is allowed: "Book a demo" (`/contact?intent=demo`), "See the platform", "See pricing".
- On dark fields use `kind="light"` and `kind="outline-light"`.
- Text links use `.ws-more` with a destination in the label ("See the Pipeline module"), never "Learn more" alone.
- Do not write: "Start free", "Free trial", "14-day trial", "No credit card needed", "Most chosen", "Most popular".

## 6. Cards and lists

- Prefer hairline cells (`.ws-cells`) over separate cards. Cells share 1px borders; they never have shadows.
- Never nest a card inside a card.
- A row of identical icon + title + text cells is allowed once per page at most. If a page already has one, make the next list numbered (`ws-numbered`), a table, rows, or plain text.
- The current item gets the top-left square mark (`.ws-current`). One per view.
- Hover on a linked cell: background `--rv-bg-surface-hover` and the top-right square mark. No lift, no shadow, no scale.

## 7. Borders and callouts

- **No side stripes.** A border on one side wider than 1px, used as an accent on a callout, quote, note or list item, is banned. Use a full 1px frame, a tinted background, or a leading icon.
- Callouts: `.ws-note` (docs) and `.ws-quote` (customer quotes) use a tinted background and a full hairline frame.
- Dividers are 1px `--rv-border-subtle` or `--rv-border-default`.

## 8. Product imagery

- Module pages show **real application screenshots** only. Upload them in Payload (Modules → Screenshots), 1600px wide, PNG, with alt text that says what the screen shows.
- Screenshots render in `.ws-frame`: a 1px frame on Stone 50 with a caption below. No device mock-ups, no browser chrome drawn in CSS, no tilt, no shadow.
- Until a module has screenshots, development builds show an empty, labelled slot so editors can see where they go. Production builds show nothing.
- `ProductView` (built from real `rv-` components) is for capability pages only. Never add grey skeleton bars that imitate UI.

## 9. Explainer diagrams and animation

Explainers draw the founder's revenue flow (see the notebook diagram in `revnator-design-system/.shots/pdf/p09.png`): social media and form fills, plus your own data, become contacts and accounts; email and WhatsApp outreach lead to scheduling and the pipeline; everything feeds reports; intelligence reads across all of it, integration connects it to other systems, and the result is revenue.

| Component | Where | What it does |
|---|---|---|
| `RevenueFlow` (`components/site/home/RevenueFlow.tsx`) | Home hero | The whole flow, lit one stage at a time with a caption per stage. |
| `ModuleFlow` (`components/site/ModuleFlow.tsx`) | Module pages | The same flow, compact, with this module's node highlighted. Nodes and caption come from Modules → Explainer. |
| `HowItWorks`, `TwoIntelligences` | Home | Supporting explainers further down. |

Drawing rules:
- Square boxes, 1px borders, right-angled connectors. Read left to right, then top to bottom. End at revenue.
- Use the same node names everywhere: Social media, Form fills, Your own data, Contacts, Accounts, Email, WhatsApp, Scheduling, Pipeline, Reports, Intelligence, Integration. The list lives in `lib/v2/flow.ts`.
- Labels are short nouns. Explanations go in the caption, not inside the boxes.
- On dark fields: unlit nodes are outlined at low contrast, lit nodes are white with dark text, connectors light in Transformation Green, and the revenue outcome is the one Gold note.

Animation rules:
- Animate `transform` and `opacity` only. Colour may change with a short transition. Never animate `left`, `top`, `width`, `height`, `margin` or `padding`; draw lines with `scaleX` or `scaleY` from an origin.
- State comes from data attributes set by the component (`data-on`, `data-now`, `data-done`, `data-seen`). CSS does the motion.
- Play once. No loops, no pulsing, no floating. Offer pause and replay when an animation runs longer than 5 seconds. Keep the whole run under 10 seconds.
- The server renders the finished state. Without JavaScript, and under `prefers-reduced-motion: reduce`, the finished state shows and nothing moves.
- Every explainer is a `<figure>` with a text alternative in a visually hidden `figcaption` that describes the whole flow. The drawing itself is `aria-hidden`.
- Scroll-triggered effects apply to decoration only (`data-art`, handled by `ArtObserver`). Text is visible on arrival.
- Durations: UI feedback 140 to 320ms. Explainer steps may be longer because they never block input.

## 10. Copy in components

Marketing copy lives in Payload. Exceptions, kept small:
- Diagram labels inside explainers (illustration).
- Fallback text used only when a CMS field is empty.
- Interface words: "Pause", "Replay", "Breadcrumb", form errors.

Copy rules (from `PRODUCT.md`): British English, sentence case, numerals, no exclamation marks, no em dashes, no hype words. Say "revenue accelerator", "revenue operating system", "one platform for revenue". Never "AI SDR", "AI sales agent", "sales ops tool", "all-in-one CRM".

## 11. Accessibility checklist

- Text contrast: body 7 : 1, secondary 4.5 : 1, control borders and meaningful marks 3 : 1. Transformation Green and Gold are never text on white.
- Status uses colour plus icon plus words.
- Targets at least 24 × 24px, 44px on touch.
- Visible focus: the design system ring (2px Sky, 2px offset), or 2px white on dark fields.
- Landmarks: one `<main>` (from the layout), sections labelled by their heading (`aria-labelledby`).
- Animations follow section 9.

## 12. Review checklist before handing over

- [ ] No purple, gradients, glass, glow, rounded corners or side stripes.
- [ ] Eyebrows only where they add information.
- [ ] One primary CTA per view, labelled "Sign up for beta", linking to `/get-started`.
- [ ] No trial, "start free" or "most chosen" wording; no AI SDR positioning.
- [ ] No two adjacent sections with the same structure.
- [ ] Animations use transform and opacity, play once, and have a static end state and a text alternative.
- [ ] New CSS uses tokens and sits in the right `src/styles/` file.
- [ ] `npm run lint` and `npx tsc --noEmit` pass; the changed pages load from the dev server at desktop and 375px widths.
