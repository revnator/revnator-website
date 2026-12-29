---
name: Revnator website
description: Marketing site for Revnator, the revenue accelerator platform for lean teams. Built on the Accelerator Design System.
colors:
  growth-green: "#02644F"
  transformation-green: "#12D7AE"
  revenue-gold: "#DABC71"
  lagoon-50: "#DFFEF3"
  lagoon-100: "#BAFAE4"
  lagoon-200: "#83EECD"
  lagoon-500: "#039E7E"
  lagoon-800: "#024939"
  lagoon-900: "#002E24"
  lagoon-950: "#001F16"
  gold-100: "#FBEBC7"
  sky-600: "#0176BA"
  stone-50: "#F4F8F7"
  stone-100: "#E8EDEC"
  stone-200: "#D4DCDA"
  stone-600: "#697370"
  stone-700: "#505A57"
  stone-900: "#212927"
  stone-950: "#141B19"
  surface: "#FFFFFF"
typography:
  display:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 500
    lineHeight: "68px"
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: "48px"
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: "32px"
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-lead:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
  label:
    fontFamily: "Instrument Sans Variable, Instrument Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
rounded:
  none: "0px"
spacing:
  "100": "4px"
  "200": "8px"
  "300": "12px"
  "400": "16px"
  "600": "24px"
  "800": "32px"
  "1000": "40px"
  "1200": "48px"
  "1600": "64px"
  "2000": "80px"
  "2400": "96px"
  "3200": "128px"
components:
  cta-primary:
    backgroundColor: "{colors.growth-green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 0 0 16px"
  cta-primary-arrow-cell:
    backgroundColor: "{colors.lagoon-800}"
    width: "46px"
  cta-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.growth-green}"
    rounded: "{rounded.none}"
    height: "48px"
  cta-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.lagoon-950}"
    rounded: "{rounded.none}"
  cta-light-arrow-cell:
    backgroundColor: "{colors.transformation-green}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.stone-900}"
    rounded: "{rounded.none}"
    height: "40px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
    padding: "24px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.stone-950}"
    rounded: "{rounded.none}"
    height: "40px"
  tag-brand:
    backgroundColor: "{colors.lagoon-50}"
    textColor: "{colors.growth-green}"
    rounded: "{rounded.none}"
  dark-field:
    backgroundColor: "{colors.lagoon-900}"
    textColor: "{colors.surface}"
---

# Design System: Revnator website

The source of truth is the Accelerator Design System in `revnator-design-system/` (tokens in `scripts/build-tokens.mjs`, components in `src/styles/accelerator.css`, rules in `src/pages/`). The website imports copies from `src/design-system/` (`tokens.css`, `accelerator.css`) and adds `ws-` classes in `src/styles/`. This file summarises how the website applies the system. Where the two disagree, the design system wins, except for the call-to-action button described under Components.

> The v1 brand (purple `#6E33B1`, Plus Jakarta Sans and Inter, 8 to 16px radii) is retired and applies nowhere. For how to build with this system in the codebase, see `docs/design-system-rules.md`.

## 1. Overview

**Creative North Star: "The revenue blueprint"**

The site should read like the founder's notebook drawn up by an architect: the whole revenue system on one sheet, in boxes and arrows, square and exact. Structure is quiet and boxy, spacing does the grouping, and every element has a job ("if something is there, it serves a purpose"). Growth moves up and to the right, the direction of the arrow in the logo.

The system is flat, square and light by default. Colour is restrained on working sections (white and Stone surfaces with Lagoon actions) and committed on a few deliberate fields: the hero cover, one mid-page section field and the closing band use deep Lagoon 900 as the surface. Gold is the rare lift: one warm note per view.

It explicitly rejects: AI-SaaS purple gradients, glow, glass, gradient text, sparkles, soft rounded cards and pills, fake skeleton UI, uppercase eyebrows over every heading, and identical icon-card grids. See PRODUCT.md, Anti-references.

**Key characteristics:**
- Every corner is square (radius tokens all resolve to 0).
- One family, Instrument Sans, at weights 400 and 500 (600 only for inline emphasis).
- Hairline borders and space for structure; no shadows on content.
- Square marks carry meaning: top-left marks the current item, top-right marks what you are about to press.
- Motion explains change, travels on one axis, and stays at or under 320ms for UI.
- 12-column grid, 24px gutters, 48px side margins (32px under 1024px, 20px under 600px), content up to 1280px.

## 2. Colors

Evergreen Lagoon for the ground, muted brass Gold for the lift, Stone for the quiet work. Every ramp step is solved to the same contrast: step 600 is 4.9 : 1 and step 700 is 7.2 : 1 on white in every family.

### Primary
- **Growth Green** (Lagoon 700, #02644F): primary buttons, links, selection, the logo frame and word, the current-item square. The one green from mark to button. Also the `themeColor`.
- **Transformation Green** (Lagoon 300, #12D7AE): the logo arrow, fills and marks on dark fields, the CTA arrow cell on light buttons. Only 1.85 : 1 on white, so never text or a meaningful mark on light surfaces.
- **Deep Lagoon** (Lagoon 900, #002E24 and 950, #001F16): the dark fields (hero cover, section field, closing band) and their deepest text. Lagoon 100 to 200 is body and link text on those fields.

### Secondary
- **Revenue Gold** (Gold 300, #DABC71): highlights, AI marks and the top step of patterns. At most one Gold note per view. Never body text on white.

### Tertiary
- **Sky** (Sky 600, #0176BA): information and secondary data only. Never replaces Lagoon.

### Neutral
- **Stone 950 / 900** (#141B19 / #212927): headings and body text.
- **Stone 700 / 600** (#505A57 / #697370): secondary text, captions.
- **Stone 200 / 100** (#D4DCDA / #E8EDEC): hairline borders, dividers.
- **Stone 50** (#F4F8F7): alternating light sections, sunken panels.
- **Surface** (#FFFFFF): page, cards, menus.

### Named Rules
- **No red in the brand.** Berry is a status colour for errors and destructive actions only. Fern (success) and Apricot (warning) are status colours too, never decoration.
- **80 / 15 / 5.** About 80% white and Stone, 15% Stone text and Lagoon actions, at most 5% Gold, Sky and status combined on any light section.
- **Semantic tokens in components.** Use `--rv-text-*`, `--rv-bg-*`, `--rv-border-*`, `--rv-action-*`. Raw ramp steps only for brand fields and illustration.
- **Grain is the exception, not the default.** The design system keeps fractal grain off by default. The website currently applies grain to its dark fields (`.ws-field`); keep it to those Lagoon fields and never on light sections.

## 3. Typography

Instrument Sans sets everything: headings, labels, numbers and body. JetBrains Mono for code only. Sizes step by about 1.2 at small sizes and 1.25 at large sizes, and every line height is a multiple of 4px.

| Role | Token | Size / line | Weight | Tracking | Website use |
|---|---|---|---|---|---|
| Display L | `display-l` | 64 / 68 | 500 | -0.02em | Home hero only (`.ws-display`) |
| Display M | `display-m` | 48 / 52 | 500 | -0.015em | Page h1 (`.ws-h1`) |
| Heading XL | `heading-xl` | 40 / 48 | 500 | -0.01em | Section h2 (`.ws-h2`) |
| Heading M | `heading-m` | 24 / 32 | 500 | -0.005em | h3 (`.ws-h3`) |
| Heading S | `heading-s` | 20 / 28 | 500 | 0 | h4, card titles |
| Body L | `body-l` | 18 / 28 | 400 | 0 | Leads |
| Body M | `body-m` | 16 / 24 | 400 | 0 | Reading text |
| Body S | `body-s` | 14 / 20 | 400 | 0 | Dense lists, captions in cards |
| Label M | `label-m` | 14 / 20 | 500 | 0 | Buttons, nav, form labels |
| Label S | `label-s` | 12 / 16 | 500 | 0.01em | Tags, table heads |
| Code | `code` | 13 / 20 | 400 | 0 | JetBrains Mono |

Display and large headings step down on small screens: display-l 64 → 48 → 40, display-m 48 → 40 → 32, heading-xl 40 → 32 → 28 at 1024px and 600px.

Rules:
- Sentence case everywhere. Product and module names keep capitals.
- Reading text capped at 65 to 75 characters (`--rv-size-measure`).
- `text-wrap: balance` on headings, `tabular-nums` on numbers that line up.
- Selection and current state use colour and an indicator bar, never bolder text (weight changes width in this face).
- **Eyebrows are rare.** `.ws-eyebrow` (uppercase label-s, 0.08em) is allowed only where it adds information the heading does not (a chapter number, a module's capability). Not over every h2.

## 4. Elevation

Flat. Depth comes from tonal layering and hairlines, not shadows.

- Layers, lightest tool first: space (16px in a group, 32px between groups, 64px+ between sections), then a 1px `border-subtle` hairline, then a Stone 50 sunken fill, then a `border-default` frame only for things that can be selected or compared.
- Shadows are reserved for overlays that float above the page: the mega menu, the mobile drawer and dropdowns (design system `--rv-elevation-*` tokens). Never on cards or sections.
- No blur, glow or glass on any surface.
- Dark Lagoon fields sit flush with the page; they are a surface change, not a raised layer.

## 5. Components

### Call-to-action button (website exception)
`Cta` in `src/components/site/Cta.tsx`, styles `.ws-cta` in `src/styles/components.css`. This is the one place the website departs from the design system's `rv-btn`, on purpose.
- Square `rv-btn` (sizes `m` 40px, `l` 48px) with a label and a square **arrow cell** on its inline end, filled one step darker (Lagoon 800 on primary, Lagoon 50 on secondary, Transformation Green on light).
- Hover, press and focus: the colours stay the same. The top-right square mark appears and the arrow turns 45° to point up-right at it. No scale, no press shift, no shadow.
- Kinds: `primary` (Growth Green), `secondary` (outlined), `light` (white, on dark fields), `outline-light` (transparent with a 64% white border, on dark fields).
- One primary CTA per view. Label is verb plus noun: currently **"Sign up for beta"** for the main action, linking to `/get-started`.

### Other buttons
Design system `rv-btn` variants (`--secondary`, `--neutral`, `--ghost`, `--icon`) for everything that is not a page-level call to action: the header's "Book a demo" link, menu toggles, form submits, pagination. Square, 1px control border, focus ring 2px Sky offset 2px.

### Text link with arrow
`.ws-more`: label-m in link colour with a trailing arrow that turns 45° on hover. Link text says where it goes ("See the Pipeline module"), never "Learn more" on its own.

### Cards and cells
`rv-card`: white, 1px `border-default`, square, 24px padding (32px large). Most website lists use **hairline cell grids** (cells share 1px borders) rather than separate cards. Never nest cards. Vary the structure: not every list should be an equal-sized icon + heading + text grid.

### Inputs and forms
`rv-input`: white, 1px control border (3 : 1), square, 40px (44px on touch). Labels above, sentence case, no colon. Placeholders show an example. Errors say what is wrong and how to fix it, with `aria-invalid`, `aria-describedby` and focus moved to the first error.

### Tags
`rv-tag`: square, label-s. Brand variant Lagoon 50 with Growth Green text. AI tag uses the AI mark and Gold.

### Navigation
Header with mega menus (`SiteHeader`), mobile drawer under 1024px. The current item carries the top-left square mark or a 2px brand indicator bar. Esc closes menus and returns focus.

### Dark fields
`.ws-field--cover` (hero) and `.ws-field--section`: Lagoon 900 surface, white headings, Lagoon 100 body, grain overlay. Use the `light` and `outline-light` CTA kinds on them.

### Illustration and product imagery
- Abstract art uses the pattern system only: stepped columns, ascent grids, focus frames, rising columns, built on a 40px module, flat fills, rising left to right and bottom to top, Lagoon always present, Gold at the highest point. No circles, blobs, waves or gradients.
- Product imagery is **real application screenshots**, framed in a square 1px border on Stone 50, never grey skeleton bars imitating UI.
- Explainer diagrams follow the founder's notation: square boxes joined by right-angled connectors, one flow, read left to right and top to bottom, ending in revenue.

### Motion
- Durations: instant 80ms, quick 140ms, moderate 220ms, slow 320ms, deliberate 480ms. Easing: standard `cubic-bezier(0.2, 0, 0, 1)`, enter `cubic-bezier(0.05, 0.7, 0.1, 1)`, exit `cubic-bezier(0.3, 0, 0.8, 0.15)`.
- Patterns: lift (fade in rising 8px), wipe (reveal along an edge), step (siblings 40ms apart, six at most), rise (16px up, toasts).
- Explainer animations may run longer than 320ms because they never block input, but they play once (under 10 seconds in total), can be paused and replayed, move things only with `transform` and `opacity` (colour may change with a short transition), and show a complete static end state without JavaScript or under reduced motion.
- No bounce, rotation (except the 45° arrow cue), pulsing, floating or scroll-triggered reveals of content.

## 6. Do's and Don'ts

**Do**
- Keep every corner square, including radios, tags and avatars.
- Use Growth Green for the one primary action per view, and "Sign up for beta" as its label while the product is in early access.
- Show real application screens on module pages, framed simply.
- Explain the platform as one flow (data → operations → pipeline → analytics, with intelligence across it) before listing features.
- Vary section structure: full-width statement, product image with a short caption, asymmetric split, a list.
- Give each page its own closing section that follows from what the page said.
- Meet WCAG 2.2 AA: body 7 : 1, secondary 4.5 : 1, controls 3 : 1; 44px touch targets.
- Write in British English, sentence case, no em dashes.

**Don't**
- Don't use purple, indigo, gradient text, glows, glass, sparkles or mesh blobs.
- Don't put an uppercase eyebrow over every heading.
- Don't build rows of identical icon cards or a big-number stats band.
- Don't use side-stripe accent borders (2px+ on one side of a callout or quote). Use a tint or a full hairline frame.
- Don't animate `left`, `top`, `width` or `height`; use `transform`.
- Don't use red outside errors and destructive actions.
- Don't show "Start free", "14-day trial", "Most chosen" or customer claims until they are true.
- Don't describe Revnator as an AI SDR, an AI sales agent, a sales ops tool or a CRM add-on.
- Don't use pure `#000000`; Stone 950 is the darkest text.
