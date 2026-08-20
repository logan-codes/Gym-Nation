# Design System

## Aesthetic Direction

**Cinematic Luxury Minimal** — editorial photography meets personal brand manifesto.

Inspired by: luxury watch campaigns, editorial fitness magazines, and personal brand sites in the fashion/creative space. Distinctly _not_ a generic gym template.

---

## Color Palette

All tokens are defined as CSS custom properties in `app/globals.css`.

### Background
 
| Token | Value | Usage |
|---|---|---|
| `--background` | `#12150E` | Main page background (deep blackened rich olive) |
| `--background-alt` | `#0B0D08` | Section alternation, hero, footer (midnight obsidian olive) |

### Gold Palette

| Token | Value | Hex Preview | Usage |
|---|---|---|---|
| `--gold-deep` | `#B8860B` | 🟡 Dark Goldenrod | Borders, icons, muted accents |
| `--gold` | `#D4AF37` | 🌕 Antique Gold | Primary brand color, buttons |
| `--gold-light` | `#F4C430` | ✨ Golden Yellow | Hover states, highlights |
| `--gold-muted` | `#C9A227` | 🟡 Muted Gold | Eyebrow labels, tags |

### Gold Gradient

```css
--gold-gradient: linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #F4C430 100%);
```

Used for: display text color, decorative lines, highlighted borders.

### Foreground

| Token | Value | Usage |
|---|---|---|
| `--foreground` | `#F5F5F0` | Body text on dark backgrounds |
| `--muted-foreground` | `#A09880` | Secondary text, captions |

### shadcn Semantic Tokens

| Token | Value |
|---|---|
| `--primary` | `#D4AF37` (gold) |
| `--primary-foreground` | `#1F1D15` |
| `--card` | `#252318` |
| `--border` | `rgba(212,175,55,0.12)` |
| `--input` | `rgba(212,175,55,0.08)` |
| `--ring` | `#D4AF37` |

---

## Typography

### Typefaces

| Role | Family | Weights | Variable |
|---|---|---|---|
| **Display / Headings** | Cormorant Garamond | 300, 400, 500, 600, 700 (+ italic) | `--font-display` |
| **Body / UI** | DM Sans | 300, 400, 500, 600 | `--font-sans` |

Both loaded via `next/font/google` in `app/layout.tsx`.

### Type Scale

| Class | Size | Weight | Use |
|---|---|---|---|
| Hero H1 | `6xl – 9xl` | 300 (light) | Hero headline |
| Section H2 | `4xl – 5xl` | 300 (light) | Section headings |
| Card H3 | `2xl` | 300 (light) | Card/programme titles |
| Pull Quote | `2xl – 3xl` | 300 italic | Blockquotes |
| Eyebrow | `0.6875rem` / 11px | 500, 0.2em spacing, uppercase | Section labels |
| Body | `sm – base` / 14–16px | 300–400 | Paragraphs |

### Eyebrow Pattern

```css
.eyebrow {
  font-family: 'DM Sans';
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold-muted);
}
```

---

## Effects & Utilities

### Gold Foil Text (shimmer)

```css
.text-gold-shimmer {
  background: linear-gradient(90deg, #B8860B, #D4AF37, #F4C430, #D4AF37, #B8860B);
  background-size: 200% auto;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 3s linear infinite;
}
```

Use for: single accent word in hero headline.

### Gold Gradient Text (static)

```css
.text-gold-gradient {
  background: var(--gold-gradient);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

Use for: logo, stat numbers, highlighted section values.

### Glassmorphism (navbar)

```css
.glass {
  background: rgba(44, 42, 31, 0.72);
  backdrop-filter: blur(16px) saturate(1.2);
  border: 1px solid rgba(212, 175, 55, 0.12);
}
```

### Gold Glow (cards / hover)

```css
.gold-glow {
  box-shadow: 0 0 20px rgba(212,175,55,0.15), 0 0 40px rgba(212,175,55,0.05);
}

.gold-glow-hover:hover {
  box-shadow: 0 0 20px rgba(212,175,55,0.25), 0 0 60px rgba(212,175,55,0.1);
  border-color: rgba(212, 175, 55, 0.4);
}
```

---

## Motion Philosophy

**Principle**: purposeful and sparse. One strong entrance per section, a few meaningful hovers. No decoration for its own sake.

### Scroll Reveals

All sections use Framer Motion `useInView` with `once: true` and `-10% to -15%` margin (triggers slightly before element enters viewport for smoothness).

```tsx
const isInView = useInView(ref, { once: true, margin: "-12%" })

<motion.div
  initial={{ opacity: 0, y: 28 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
>
```

### Stagger Pattern

Children within a section stagger at 80–120ms intervals using `custom` prop + `variants`.

### Reduced Motion

All animations check `useReducedMotion()`. When true:
- Initial y offsets set to 0
- Stagger delays set to 0
- Three.js canvas not rendered (static gradient used instead)

### Easing Curve

Standard curve throughout: `[0.25, 0.1, 0.25, 1]` (cubic-bezier, similar to CSS `ease`).

---

## Accessibility Notes

- All interactive elements have `focus-visible:ring-2 focus-visible:ring-gold`
- Color contrast: foreground `#F5F5F0` on background `#2C2A1F` = 7.8:1 (AAA ✓)
- Gold `#D4AF37` on dark `#1F1D15` = 6.1:1 (AA ✓)
- All icons have `aria-hidden="true"` when decorative
- Form inputs have associated `<label>` elements
- Carousel has `aria-live="polite"` for screen readers

---

## Spacing Rhythm

Section vertical padding: `6rem` (96px) mobile, `8rem` (128px) desktop — via `.section-pad` utility.
