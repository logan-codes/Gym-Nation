# Architecture

## Folder Structure

```
gym_nation/
├── app/
│   ├── globals.css          # Theme tokens, base styles, utilities, keyframes
│   ├── layout.tsx           # Root layout: fonts, metadata, ThemeProvider
│   └── page.tsx             # Home page — assembles all section components
│
├── components/
│   ├── layout/
│   │   ├── navbar.tsx       # Fixed glassmorphism navbar, mobile slide menu (Client)
│   │   └── footer.tsx       # Brand + nav + contact + social links (Server)
│   │
│   ├── sections/
│   │   ├── hero-section.tsx         # Three.js particle hero, headline, CTAs (Client)
│   │   ├── about-section.tsx        # Owner bio, pull quote, stats grid (Client)
│   │   ├── content-section.tsx      # YouTube embeds + Instagram grid (Client)
│   │   ├── programs-section.tsx     # 6-card programme grid (Client)
│   │   ├── testimonials-section.tsx # Auto-advancing carousel (Client)
│   │   ├── gallery-section.tsx      # Photo grid + lightbox (Client)
│   │   └── contact-section.tsx      # Form + contact info + hours (Client)
│   │
│   ├── three/
│   │   └── particle-field.tsx       # r3f Canvas with gold particle system (Client)
│   │
│   ├── ui/
│   │   ├── button.tsx               # shadcn Button — restyled
│   │   └── section-header.tsx       # Eyebrow + display headline + subtitle
│   │
│   └── theme-provider.tsx           # next-themes wrapper, forced dark
│
├── lib/
│   └── utils.ts             # cn() helper
│
├── hooks/                   # Future custom hooks
├── public/                  # Static assets (images go here)
└── docs/                    # This documentation
```

---

## Rendering Strategy

| Component | Mode | Reason |
|---|---|---|
| `app/layout.tsx` | Server | Fonts, metadata export |
| `app/page.tsx` | Server | Static shell, imports sections |
| `components/layout/footer.tsx` | Server | Fully static |
| `components/layout/navbar.tsx` | Client | Scroll detection, mobile menu state |
| All section components | Client | Framer Motion `useInView` requires client |
| `components/three/particle-field.tsx` | Client (no SSR) | WebGL/Canvas — `next/dynamic { ssr: false }` |

> **Rule**: add `"use client"` only where needed. Pass static data from Server → Client via props when possible.

---

## Key Technology Decisions

### Three.js lazy loading

The `ParticleField` canvas is loaded via `next/dynamic` with `ssr: false` to:
- Avoid hydration mismatches (WebGL not available server-side)
- Only load the ~700KB Three.js bundle when the client renders
- Provide a graceful static gradient fallback for `prefers-reduced-motion`

### Framer Motion scroll reveals

`useInView` from Framer Motion triggers animations when sections enter the viewport. All initial/animate states are disabled (no-op `y: 0`) when `useReducedMotion()` returns true.

### shadcn restyling strategy

Rather than overriding shadcn component classes individually, the entire CSS variable token system in `globals.css` is replaced with the gold/charcoal palette. This means all shadcn primitives (Button, Card, etc.) automatically inherit the brand theme.

### Google Fonts via next/font

`Cormorant_Garamond` (display) and `DM_Sans` (body) are loaded via `next/font/google` in the root layout, setting `--font-display` and `--font-sans` CSS variables used throughout the theme.

---

## Component Data Flow

```
app/page.tsx (Server)
  └── HeroSection (Client)          ← static content
  └── AboutSection (Client)         ← static content
  └── ContentSection (Client)       ← YouTube IDs, IG handles (hardcoded, see CONTENT.md)
  └── ProgramsSection (Client)      ← program data array (hardcoded, see CONTENT.md)
  └── TestimonialsSection (Client)  ← testimonials array (hardcoded, see CONTENT.md)
  └── GallerySection (Client)       ← gallery items array (hardcoded, see CONTENT.md)
  └── ContactSection (Client)       ← contact details (hardcoded, see CONTENT.md)
```

All site content is currently hardcoded in the component files. For a CMS integration, extract these arrays to `lib/data.ts` and fetch from your CMS of choice.

---

## Adding New Pages

Create `app/<slug>/page.tsx`. The root layout (`app/layout.tsx`) wraps all routes automatically.

Example — a standalone `/programs` page:
```
app/
  programs/
    page.tsx    # /programs route
```
