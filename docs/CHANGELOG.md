# Changelog

All notable changes to Gym Nation are documented here.
Format: `## [version] — YYYY-MM-DD`

---

## [0.2.0] — 2026-08-24

### Added
- **Trichy Location & Maps**: Updated official gym address to `No.30,31, Aruna Nagar, Puthur, Bharthi Nagar, Tiruchirappalli, Tamil Nadu 620017` and integrated direct Google Maps link (`https://maps.app.goo.gl/vXKgtUA9tL3Q4irz8`) with quick navigation badges.
- **Social Media Links**: Integrated Coach Dharun's official YouTube channel (`https://www.youtube.com/c/COACHDHARUN`) and Instagram (`@gym_nation_trichy_puthur`).
- **Interactive Calculators Suite** (`components/sections/calculators-section.tsx`):
  - **BMI Calculator**: Metric & Imperial units, live animated WHO classification gauge, ideal body weight range calculation, personalized fitness advice.
  - **Diet & Macro Calculator**: Mifflin-St Jeor TDEE calculation, goal customization (fat loss / recomp / bulking), daily protein, carbs, and fat gram breakdown, hydration targets, and meal frequency guidelines.
- **Dedicated Session Booking Page** (`app/book/page.tsx` & `components/booking/booking-form.tsx`):
  - Online & Offline (In-Gym at Puthur studio) session selection.
  - Goal selection, Coach Dharun / Senior Trainer selection, date & time slot picker.
  - Interactive ticket generator with instant WhatsApp pre-filled booking confirmation and calendar invite (.ics) download.
- **SEO & Metadata**: Updated OpenGraph, description, and keywords with Tiruchirappalli, Coach Dharun, and Gym Nation Puthur context.

---

## [0.1.0] — 2026-08-20

### Added

**Foundation**
- Project scaffolded with Next.js 16.2.6 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (radix-luma)
- Installed `@react-three/fiber`, `@react-three/drei`, `three`, `framer-motion`, `@types/three`

**Theme System** (`app/globals.css`)
- Full CSS variable override with gold/charcoal palette:
  - `--background: #2C2A1F`, `--background-alt: #1F1D15`, `--foreground: #F5F5F0`
  - Gold tokens: `--gold-deep: #B8860B`, `--gold: #D4AF37`, `--gold-light: #F4C430`, `--gold-muted: #C9A227`
- Google Fonts: Cormorant Garamond (display) + DM Sans (body)
- Utility classes: `.text-gold-gradient`, `.text-gold-shimmer`, `.gold-glow`, `.gold-glow-hover`, `.glass`, `.eyebrow`, `.section-pad`, `.grain-overlay`
- Custom keyframes: `shimmer`, `fadeInUp`, `float`, `pulse-gold`
- Gold scrollbar styling

**Layout** (`app/layout.tsx`)
- Cormorant Garamond + DM Sans loaded via `next/font/google`
- Full SEO metadata: title, description, Open Graph, Twitter card, robots
- Forced dark mode (`className="dark"` on `<html>`)
- Grain noise overlay via `.grain-overlay` pseudo-element

**Components — Layout**
- `components/layout/navbar.tsx` — Fixed glassmorphism navbar, scroll-shrink effect, mobile slide-in menu with Framer Motion `AnimatePresence`, full keyboard/a11y support
- `components/layout/footer.tsx` — Brand, navigation, contact details, opening hours, social links (Server Component)

**Components — Three.js**
- `components/three/particle-field.tsx` — 800-particle gold system in a spherical distribution, animated orbit + moving point light

**Components — Sections**
- `components/sections/hero-section.tsx` — Three.js particle bg (lazy-loaded), shimmer headline, CTAs, stats strip, scroll indicator, reduced-motion fallback
- `components/sections/about-section.tsx` — Owner bio, pull quote with gold border, credentials badges, platform stats grid
- `components/sections/content-section.tsx` — YouTube embedded video cards, Instagram post grid with hover overlay
- `components/sections/programs-section.tsx` — 6 programme cards (highlighted featured card), metadata pills, enquire CTAs
- `components/sections/testimonials-section.tsx` — Auto-advancing carousel with dot + arrow controls, mini clickable grid
- `components/sections/gallery-section.tsx` — Masonry grid, lightbox modal with Framer Motion
- `components/sections/contact-section.tsx` — Animated form with success state, contact detail cards, hours table, social links

**Components — UI**
- `components/ui/section-header.tsx` — Eyebrow + display headline + subtitle, supports left/center/right alignment

**Pages**
- `app/page.tsx` — Home page assembling all sections with skip-to-main anchor

**Documentation**
- `docs/README.md` — Project overview, setup, scripts
- `docs/ARCHITECTURE.md` — Folder map, rendering strategy, tech decisions, component data flow
- `docs/DESIGN_SYSTEM.md` — Color tokens, typography scale, effects, motion philosophy, a11y notes
- `docs/CONTENT.md` — Complete placeholder inventory with file/line locations
- `docs/CHANGELOG.md` — This file
- `docs/PROGRESS.md` — Build status tracker
