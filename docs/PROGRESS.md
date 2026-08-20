# Build Progress

Last updated: 2026-08-20

---

## Phase 1 — Foundation

- [x] Audit existing Next.js + shadcn setup
- [x] Install Three.js, Framer Motion, @types/three
- [x] Override `globals.css` with gold/charcoal theme
- [x] Update `app/layout.tsx` — fonts, metadata, dark mode forced
- [x] Populate `/docs` folder

---

## Phase 2 — Core Layout

- [x] `components/layout/navbar.tsx` — glassmorphism, mobile menu
- [x] `components/layout/footer.tsx` — brand, nav, contact, social

---

## Phase 3 — Home Page Sections

- [x] `components/sections/hero-section.tsx` — Three.js particles, headline, CTAs, stats
- [x] `components/three/particle-field.tsx` — gold particle system
- [x] `components/sections/about-section.tsx` — bio, pull quote, stats grid
- [x] `components/sections/content-section.tsx` — YouTube embeds, Instagram grid
- [x] `components/sections/programs-section.tsx` — 6 programme cards
- [x] `components/sections/testimonials-section.tsx` — auto carousel
- [x] `components/sections/gallery-section.tsx` — masonry + lightbox
- [x] `components/sections/contact-section.tsx` — form, hours, social

---

## Phase 4 — Shared UI

- [x] `components/ui/section-header.tsx`
- [ ] `components/ui/animated-card.tsx` *(future)*
- [ ] `components/ui/gold-text.tsx` *(handled via CSS utility class)*

---

## Phase 5 — Content Population

- [ ] Replace owner name / bio with real content
- [ ] Replace YouTube video IDs with real videos
- [ ] Replace Instagram posts with real images
- [ ] Replace gallery placeholders with real photos
- [ ] Replace testimonials with real reviews
- [ ] Update contact details (address, phone, email)
- [ ] Update social handles / URLs
- [ ] Wire contact form to real handler
- [ ] Add owner photo to about section

---

## Phase 6 — Polish & Optimization

- [ ] Run `pnpm typecheck` — resolve any type errors
- [ ] Run `pnpm lint` — fix lint warnings
- [ ] Run `pnpm build` — confirm production build passes
- [ ] Lighthouse audit (target: ≥90 Performance, ≥95 Accessibility)
- [ ] Test on mobile (375px, 390px)
- [ ] Test reduced-motion (disable in OS settings)
- [ ] Cross-browser test (Chrome, Firefox, Safari)

---

## Deployment

- [ ] Connect Vercel project
- [ ] Set environment variables (form handler)
- [ ] Deploy to production
- [ ] Verify OG image / meta tags
