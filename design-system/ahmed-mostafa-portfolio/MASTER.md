# Design System — Case File №001 (approved prototype direction A, re-themed)

> Note: the UI UX Pro Max search tool could not be run during this build
> (Bash/classifier outage in the environment). This system was authored by
> hand from the approved prototype; no database match is claimed.

## Concept

A portfolio as an **evidence board / case file**: paper-and-ink surface,
graph-paper grid, rubber stamps, handwritten marker notes, hard offset
shadows. Every claim on the page links to a live exhibit — the design
*is* the credibility argument for a junior developer.

## Tokens (`src/app/globals.css` @theme)

| Token | Value | Use |
|---|---|---|
| `--color-paper` | `#F4EFE3` | Page background |
| `--color-card` | `#FFFDF6` | Cards / exhibits |
| `--color-ink` | `#16130E` | Text, borders, shadows, dark sections |
| `--color-case-red` | `#C62F08` | Primary stamps, CTA, exhibit C |
| `--color-case-blue` | `#1D39C4` | Exhibit A, case stamp |
| `--color-case-yellow` | `#FFE45C` | Marker highlights, verified chips, exhibit tape |
| `--color-case-green` | `#1E7B34` | Exhibit B |

Shadows are **hard offsets only** (`--shadow-hard*`): `4–10px` solid ink,
red for the explorer, yellow on dark. No blur shadows, no glassmorphism.

## Typography

- Display: Archivo Black (uppercase, tight leading) — hero name uses an
  outlined second line (`-webkit-text-stroke`).
- Body/UI: Space Grotesk.
- Labels/meta: JetBrains Mono (uppercase, letter-spaced).
- Handwritten annotation: Caveat (taglines, polaroid caption).

## Motion principles

- Meaningful motion only: scroll reveals (GSAP, once), exhibit cards
  straighten on hover, stack slabs lean toward the cursor.
- `prefers-reduced-motion`: marquee stops, reveals are skipped, 3D renders
  as a static stack (no Float, no pointer rig).
- State changes are never hover-only: explorer tabs are buttons with
  `aria-pressed`; results are announced via `aria-live`.

## Accessibility floor (UI UX Pro Max priority 1–2)

- 4.5:1 text contrast on paper/cream; red `#C62F08` only for large/bold text.
- 44px+ touch targets; visible focus rings; skip link; semantic landmarks.
- Decorative 3D canvas is `aria-hidden` with a text equivalent.
