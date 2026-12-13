# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + shadcn/ui + TypeScript

## Users

**Primary:** International students (Bachelor's, Master's, PhD) researching or preparing to study in Germany.  
**Situation:** They face a complex, multi-stage process — program selection, application, visa, relocation, settlement — often with language barriers and unfamiliar bureaucracy.  
**Job to be done:** Get trustworthy, end-to-end guidance that removes uncertainty and executes each step correctly so they enroll and thrive in Germany.

**Secondary:** Parents/funders evaluating consultancy credibility; university partners verifying student preparedness.

## Product Purpose

AMR Education is a Berlin-based education consultancy that guides international students through the complete journey to studying in Germany — from initial profile assessment and university placement through visa processing, pre-departure preparation, and first-year settlement support.

**Success means:** Establishing AMR as the trusted authority in German education consulting, measured by qualified consultation requests, referral rate, and students who successfully enroll and settle.

## Positioning

**Transparent fixed pricing model** — Clear, upfront pricing with no hidden fees or commission-driven incentives. Unlike agencies that earn university commissions, AMR charges students directly for defined service packages, aligning incentives with student outcomes.

## Operating Context

- **Student workflow:** Research → Consultation → Service selection → Document prep → Application → Visa → Relocation → Settlement
- **Advisor workflow:** Profile assessment → Program matching → Application strategy → Visa dossier → Pre-departure checklist → Arrival support
- **Key touchpoints:** Website (lead capture), free initial consultation (video/call), service agreement, ongoing communication (email/WhatsApp), in-person support in Berlin
- **Tools & materials:** DAAD/HRK databases, university portals, German embassy checklists, blocked account providers, health insurers, housing platforms

## Capabilities and Constraints

**Confirmed functionality:**
- Marketing site with service detail pages (University Placement, Visa & Immigration, Pre-Departure, Settlement Support)
- "Study in Germany" educational content hub
- Contact form with service-category routing
- Free consultation booking flow
- English/German language support (i18n ready)

**Technical constraints:**
- Stack locked: Next.js 16 (App Router), React 19, Tailwind 4, shadcn/ui, TypeScript
- Components use shadcn/ui primitives with custom styling
- Client-side form handling (no backend API yet)

**Terminology:** "Blocked account" (Sperrkonto), "Semester contribution" (Semesterbeitrag), "Residence permit" (Aufenthaltstitel), "University of Applied Sciences" (Fachhochschule)

**Undecided:** Backend/API layer, CRM integration, payment processing, client portal, automated status tracking

## Brand Commitments

- **Name:** AMR Education (fixed)
- **Voice:** Professional, empathetic, authoritative but accessible. No jargon without explanation.
- **Assets:** Currently using Unsplash placeholder photography; real imagery needed for production
- **Identity constraints:** Must work in English and German; Berlin location is a credibility signal
- **Visual quality bar (standing preference — canon):** The home page must execute at the craft level of:
  1. **Stripe** (stripe.com) — visual polish, typography, spacing, interaction quality, clear communication
  2. **Expatrio** (expatrio.com) — international student journey communication, practical guidance, trust building
  3. **Crimson Education** (crimsoneducation.org) — premium education consultancy positioning, expert guidance, personalized support
- **Anti-goals:** No generic AI-generated SaaS aesthetics, no exaggerated animations, no fake testimonials, no invented credibility claims. AMR must feel like a premium, trustworthy, transparent German education consultancy with an original identity — not a copy of any reference.

## Evidence on Hand

- **Service definitions:** 4 modular packages with detailed feature lists (see `/src/app/services/page.tsx`)
- **Educational content:** Stats (429 universities, 21,000+ programs, 400k+ int'l students, €0 tuition), benefits (6), university types (3) with sources (HRK, DAAD, Destatis, §20 AufenthG)
- **Values:** Student First, Excellence, Global Perspective, Transparency
- **Contact info:** Berlin office, email, phone, hours
- **Testimonials/case studies:** None yet — gap to fill
- **Press/partnerships:** None documented

## Product Principles

1. **Student outcome over commission** — Every recommendation serves the student's best path, not a partner payout.
2. **Transparency by default** — Pricing, timelines, requirements, and risks communicated upfront.
3. **Local presence, global reach** — Berlin-based expertise accessible to students worldwide.
4. **End-to-end ownership** — We don't hand off; we see the student through to settled.
5. **Evidence over promises** — Claims backed by sources (DAAD, HRK, Destatis, German law).

## Accessibility & Inclusion

- Target: WCAG 2.1 AA compliance
- Multilingual: English (primary) + German (full parity required)
- International students may use screen readers, have varying tech literacy, or rely on translation tools
- High contrast, clear focus states, semantic HTML, alt text for all imagery