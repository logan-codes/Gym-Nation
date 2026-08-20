# Gym Nation

A premium fitness marketing and media-exposure website for a gym whose owner is a fitness influencer (YouTube + Instagram content creator). The site's purpose is to look cinematic and personal-brand driven — think luxury fitness studio meets influencer portfolio.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.6 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 + custom CSS variables |
| Component library | shadcn/ui (radix-luma style, taupe base — restyled) |
| 3D / Animation | Three.js via @react-three/fiber + @react-three/drei |
| Motion | Framer Motion 13 |
| Package manager | pnpm (workspace mode) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- pnpm ≥ 9

### Install dependencies

```bash
pnpm install
```

### Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other scripts

| Command | Purpose |
|---|---|
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm typecheck` | TypeScript validation |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier format |

---

## Environment Variables

No environment variables are required to run locally. For production integrations (e.g. contact form handler), create a `.env.local` file:

```bash
# Example — fill in when wiring the contact form
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxx
```

---

## Project Structure

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for a detailed component map.

---

## Content Editing

All placeholder copy, images, video IDs, and social links are documented in [`CONTENT.md`](./CONTENT.md).

---

## Design System

Colors, typography, animation guidelines in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).

---

## Build Progress

See [`PROGRESS.md`](./PROGRESS.md) for per-section build status.
