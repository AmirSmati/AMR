# AMR Education - Project Handover Document

## Project Overview

**AMR Education** is a Next.js 16.5.1 (App Router) web application for an international education consultancy that helps students study in Germany. Built with React 19.3.1, TypeScript 5 (strict mode), Tailwind CSS v4.3.3, and shadcn/ui components.

## Tech Stack

| Technology | Version | Notes |
|------------|---------|-------|
| Next.js | 16.5.1 | App Router, Server Components by default |
| React | 19.3.1 | |
| TypeScript | 5.x | Strict mode enabled |
| Tailwind CSS | 4.3.3 | CSS-first config with `@theme` directive (no tailwind.config.ts) |
| shadcn/ui | Latest | Custom components in `src/components/ui/` |
| Lucide React | 1.89.0 | Icon library |
| @base-ui/react | 1.9.0 | Primitive components |
| pnpm | 12.29.0 | Package manager |

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Home page (composed of home components)
│   ├── layout.tsx               # Root layout with fonts, Header, Footer
│   ├── globals.css              # Tailwind v4 theme config, global styles
│   ├── about/page.tsx           # About page (redesigned)
│   ├── services/page.tsx        # Services page (redesigned)
│   ├── contact/page.tsx         # Contact page (redesigned, client component)
│   └── study-in-germany/
│       ├── page.tsx             # Study in Germany page (redesigned)
│       └── StudyInGermanyContent.tsx # Tabs content (client component)
├── components/
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── ValueProps.tsx
│   │   ├── ServicesPreview.tsx
│   │   ├── WhyGermany.tsx
│   │   ├── ProcessSteps.tsx
│   │   └── CTASection.tsx
│   ├── layout/
│   │   ├── Header.tsx           # Fixed header with nav, mobile drawer
│   │   ├── Footer.tsx           # Footer with links, legal
│   │   ├── Container.tsx        # Responsive container component
│   │   └── PageHeader.tsx       # Page header with breadcrumbs
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── constants.ts             # Site config (nav, contact, etc.)
│   └── utils.ts                 # cn() utility (clsx + tailwind-merge)
└── types/
    └── index.ts
```

## Design System

### Colors (CSS Variables in `globals.css`)

```css
--color-primary: oklch(0.15 0.02 260);        /* Trust Navy */
--color-accent: oklch(0.55 0.15 85);          /* Premium Gold */
--color-background: oklch(0.98 0.005 260);
--color-foreground: oklch(0.1 0.02 260);
--color-card: oklch(1 0 0);
--color-muted: oklch(0.92 0.01 260);
--color-border: oklch(0.88 0.01 260);
```

### Typography

- **Heading**: Cormorant Garamond (variable: `--font-heading`)
- **Body**: Inter (variable: `--font-body`)
- **Mono**: JetBrains Mono (variable: `--font-mono`)

### Spacing

- `--space-section: clamp(3rem, 6vw, 6rem);`
- `--space-container: clamp(1rem, 3vw, 2rem);`
- `--container-max: 1280px;`

### Key Design Patterns

1. **Container**: `mx-auto px-[var(--space-container)]` with size variants (sm/md/lg/full)
2. **Buttons**: Custom `StyledButton` with variants (default, outline, ghost, accent)
3. **Cards**: `rounded-2xl border border-border/50 bg-card hover:border-primary/20 hover:shadow-md transition-all duration-200`
4. **Icons**: `inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary`
5. **Animations**: `animate-fade-in-up` with staggered delays

## Pages Summary

### Home Page (`/`)
Composed of: Hero, ValueProps, ServicesPreview, WhyGermany, ProcessSteps, CTASection

### About Page (`/about`) — **Redesigned**
- Text-only hero (no image)
- Mission section (centered text)
- Core Values (4 cards with icons)
- CTA section with two-column layout

### Services Page (`/services`) — **Redesigned**
- Hero with background image
- Why Choose Us (4 value props)
- Services grid (4 cards with features)
- CTA with two-column layout

### Contact Page (`/contact`) — **Redesigned, Client Component**
- Hero with background image
- Contact info cards (email, phone, office, hours)
- Full contact form (first/last name, email, subject, message)
- Office image

### Study in Germany (`/study-in-germany`) — **Redesigned**
- Hero with background image
- Stats section (4 key facts with sources)
- Why Germany benefits (6 cards)
- University Types (3 cards)
- Interactive tabs (StudyInGermanyContent client component):
  - Programs, Admission, Costs, Student Life, Work & Career, Visa
- CTA section with gradient card

## Key Components

### Header (`src/components/layout/Header.tsx`)
- Fixed header with scroll detection (backdrop blur when scrolled)
- Logo: "AMR" (primary) + "Education" (accent) — `mx-6` from left
- Desktop nav: centered with active state highlighting
- Contact email: `mx-6` from right with Mail icon
- Mobile drawer with focus trap and keyboard navigation

### Footer (`src/components/layout/Footer.tsx`)
- 5-column layout on desktop
- Company, Services, Resources, Legal links
- Legal: Impressum, Datenschutz (German legal requirements)
- Copyright notice

### Container (`src/components/layout/Container.tsx`)
```tsx
const maxWidth = {
  sm: "max-w-3xl",
  md: "max-w-6xl",
  lg: "max-w-7xl",
  full: "max-w-full",
}[size];
```

### PageHeader (`src/components/layout/PageHeader.tsx`)
- Breadcrumb navigation
- Title with responsive sizing
- Optional description
- Background variants: none, muted, primary

## Important Implementation Details

### Client vs Server Components
- **Server Components** (default): All page.tsx except contact and StudyInGermanyContent
- **Client Components** (`"use client"`):
  - `src/app/contact/page.tsx` — form interactivity
  - `src/app/study-in-germany/StudyInGermanyContent.tsx` — tabs interactivity
  - `src/components/layout/Header.tsx` — mobile drawer state

### Tailwind v4 Specifics
- CSS variables in `@theme` don't auto-create utility classes
- Use `px-[var(--space-container)]` NOT `px-container`
- `@import "tailwindcss"; @import "tw-animate-css";` in globals.css

### Image Handling
- All images from `images.unsplash.com` (configured in next.config.ts)
- Primary hero image: `photo-1560472354-b33ff0c44a43` (verified working)
- Use `fill` with `object-cover` and `sizes` attribute

### Content Principles
- All claims sourced (DAAD, Destatis, HRK, Federal Foreign Office)
- No unverified promises ("experienced consultants", "end-to-end support", etc.)
- Duplicate 400k statistic removed (now appears once with source)
- German legal pages: Impressum, Datenschutz routes exist

## Commands

```bash
pnpm dev      # Development server
pnpm build    # Production build (static export)
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Build Output
- All 6 routes statically generated: `/`, `/about`, `/services`, `/contact`, `/study-in-germany`, `/_not-found`
- Build passes with TypeScript strict mode
- No warnings or errors

## Known Issues / Future Work
1. Legal pages (Impressum, Datenschutz) need implementation
2. Contact form submission needs backend integration
3. Study in Germany tabs have placeholder content for some sections
4. Home page components still use old design patterns (could be unified)
5. No dark mode (explicitly disabled in globals.css)

## Environment
- Node.js 20+
- pnpm 12.29.0
- Works on Linux/macOS/Windows (WSL2)

## Git Status
- Branch: master
- Main branch: main
- Recent commits: Complete redesign of all 5 pages with new layout patterns

---

**Last Updated**: 2026-12-12
**Built with**: Next.js 16.5.1, React 19.3.1, Tailwind CSS v4