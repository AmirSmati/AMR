# Surface Brief: Home Page

## Scope
- **Route:** `/` (home page)
- **Mode:** Persuade
- **Primary target:** `/home/amir/projects/AMR/src/app/page.tsx`
- **Related targets:** Layout, navigation, footer components

## Audience & Job
- **Who:** Cold traffic researching "study in Germany" — early stage, comparing options, skeptical of consultants
- **Context:** 40 tabs open (DAAD, uni portals, visa checklists, Reddit), terrified of missing deadlines or getting scammed
- **Job:** Explore services first — understand what AMR does, how it works, what it costs before any commitment
- **Visitor mode:** Persuade (decides and acts)

## Outcome & Proof
- **Primary action:** Click into service detail pages (`/services#<id>`) or "Book free consultation" → `/contact`
- **Success:** Service page views + consultation starts from home
- **Must prove:** "Made by students for students" (founders are former international students), transparent fixed pricing (show ranges on home page), end-to-end ownership (placement → settlement)
- **Evidence to carry:** 4 service packages with price ranges, founder/team proof, student outcomes (when available), trust signals

## Constraints & Boundaries
- **Stack:** Next.js 16 + React 19 + Tailwind 4 + shadcn/ui + TypeScript (locked)
- **i18n:** EN/DE parity required
- **Untouched:** `/services`, `/study-in-germany`, `/contact`, `/about` page structures (inherit world later)
- **Anti-goals:** No generic SaaS aesthetics, no exaggerated animations, no fake testimonials, no invented credibility claims

## Direction Contract

### THESIS
The category standard executed at reference quality: a clean, restrained marketing page that communicates the offer intelligibly, exposes the primary action, and demonstrates the product's unique proof (student founders, transparent pricing, end-to-end journey) through honest content density — not decorative chrome. Conventions embraced without irony; craft level matches Stripe, Expatrio, Crimson Education.

### OWN-WORLD
**Palette:** Near-white ground (`#fafafa` / `#ffffff`), near-black text (`#0a0a0a`), one signal blue (`#2563eb`) for primary actions and key links, muted slate for secondary UI. No gradients, no dark mode inversion — single light theme with precise elevation shadows.
**Typography:** System UI stack for body (SF Pro / Inter / system-ui), one distinctive display face for headlines (sharp, geometric, optical sizing — e.g., Syne or Space Grotesk at display weights), mono for tabular figures (pricing). No serif, no handwritten.
**Materials:** Flat surfaces with layered elevation (3 shadow tiers), crisp 1px borders, real photography (not illustration) for hero and proof, no glassmorphism, no blurs.
**Components:** shadcn/ui primitives restyled to this world — buttons with 2px border radius, cards with 12px radius and tier-1 shadow, inputs with 8px radius and focus ring in signal blue.

### STORY
Visitor lands → understands in 3 seconds: "AMR helps international students study in Germany, founded by people who did it, transparent pricing, full journey." Scrolls → sees 4 services with price ranges → sees founder faces with "we were you" lines → sees journey timeline → clicks service or books call. Every claim backed by evidence (sources, names, prices, photos).

### FIRST VIEWPORT
**Desktop (1440×900):** Full-width hero, no background image. Left: headline "Your German Education Journey, Guided by Those Who've Done It" (display face, 56–64px, tight leading). Right: primary CTA "Book Free Consultation" (signal blue, 48px height) + secondary "See Services & Pricing" (ghost). Below fold begins: 4 service cards in grid, each showing icon, title, one-line outcome, price range "from €X,XXX", arrow link.
**Mobile (390×844):** Stacked hero — headline, then CTA row (primary full-width, secondary below). Service cards stack 1-col.

### FORM
**Category standard (canon)** — centered headline over subcopy over primary CTA, row of equal service cards below, trust badges/logos, soft CTA at close. Seed: `none (pinned)` — "The Category Standard" chosen at decision round.

### FINISH
"unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open Decisions
- Exact pricing numbers (ranges OK for v1)
- German copy (EN first, DE parity required)
- Founder photos (placeholders for now, real needed for production)
- Student outcome certificates (gap — plan for v2)
- Whether to show full pricing table or "from €X" on cards