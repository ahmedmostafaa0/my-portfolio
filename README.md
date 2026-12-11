# Case File №001 — Ahmed Mostafa's Portfolio

A portfolio built like an evidence board: every claim links to a live demo or public source code.
All copy is drawn from the CV (`D:\cv\Ahmed_Mostafa.tex`, the source the PDF was generated from) —
no invented metrics, employers or dates.

**Live site:** https://portfolio-site-ahmeds-projects-4ba2076a.vercel.app

## Stack

- **Next.js 15 (App Router) + React 19 + TypeScript (strict)**
- **Tailwind CSS v4** — design tokens in `src/app/globals.css` (`@theme`)
- **React Three Fiber + Three.js** — interactive 3D stack in the hero (client-only, code-split)
- **GSAP + ScrollTrigger** — scroll-reveal animations (reduced-motion aware)

## Run it

```powershell
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run start      # serve the production build
```

Requires Node.js ≥ 20.

## Structure

| Path | What it is |
|---|---|
| `src/content/portfolio.ts` | **Single source of truth** — all copy, projects, skills, links (typed, CV-only) |
| `src/app/page.tsx` | Page sections (server components) |
| `src/app/layout.tsx` | Fonts (self-hosted via `next/font`), metadata/SEO, nav, footer |
| `src/components/stack-explorer.tsx` | "Interrogate the stack" — highlights exhibits via context |
| `src/components/project-card.tsx` | Exhibit cards; dim when not proven by the selected layer |
| `src/components/stack-scene-3d.tsx` | R3F scene: four labelled slabs, cursor-reactive, reduced-motion static |
| `src/components/reveal.tsx` | GSAP scroll reveal |
| `src/components/layer-context.tsx` | Shared explorer ↔ exhibit state |
| `prototype/index.html` | The approved standalone HTML prototype this was built from |

## Content rules

- Edit copy **only** in `src/content/portfolio.ts`.
- `**bold**` spans in bullet strings render as marker highlights.
- Skills with `proven: true` are the CV's core stack (evidenced in deployed projects);
  the rest stay visually separate, matching how the CV frames them.

## Accessibility & performance notes

- Skip link, aria-pressed explorer tabs, aria-live result text, focus-visible rings.
- 3D scene is decorative (`aria-hidden` canvas + visually-hidden text list) and lazy-loaded
  after first paint; it renders a static stack under `prefers-reduced-motion`.
- Fonts are self-hosted with `display: swap`; no layout-shifting webfont flashes.
