# Landing page: design direction

**Direction: "Flight Instrument / Editorial."** LeadPilot tells teams which leads will
close. The page reads like a precise instrument printed on warm paper: calm, exact,
and confident enough to leave space empty.

## Inspirations
- **Linear / Attio**: premium comes from type, structure and pacing, not glow. Say the
  category in one line.
- **Vercel**: the product *is* the hero. Motion demonstrates; it never decorates.
- **Editorial / print studios**: warm paper, hairline rules, numbered sections, crop
  marks, a huge wordmark to close the page.
- **Aviation instruments and cockpit placards**: condensed grotesk lettering, a gauge
  with a needle for the fit score, and one signal orange for what needs attention.

## System
| Token | Value | Use |
|---|---|---|
| `paper` | `#F3F0E8` | Page ground |
| `paper-2` | `#EAE6DB` | Chips, inset fields |
| `coal` | `#121110` | Ink, dark sections, primary buttons |
| `signal` | `#FF5A1F` | Fills, lines and text **on coal** only |
| `signal-ink` | `#B23A0B` | Signal as **text on paper** (5.3:1) |
| `stone-500` | `#5F5A51` | Secondary text on paper (6.0:1) |

- **Type**: Archivo throughout. Condensed (`font-stretch: 78%`, 600) for display,
  normal width for text. IBM Plex Mono for labels and data. No italic serif.
- **Emphasis**: one accent word per headline, coloured, never a second typeface.
- **Section numbers** sit *inside* headings as figure references (`<Index n="02" />`) or in
  a side gutter, never as an eyebrow label above a heading.
- **Contrast floors (WCAG AA)**: coal ≥ 65% on paper; paper ≥ 55% on coal; text on a
  signal fill is coal (6.05:1), never white (3.1:1); running text ≥ 12px.
- **Surfaces**: hairlines over shadows. No glows, gradient text, decorative grid
  backgrounds or cards nested in cards.
- **Lines**: diagrams are schematics with straight runs and right angles, no curves.
- **Motion**: one easing, `cubic-bezier(.16,1,.3,1)` (exponential out, no bounce). Every
  motion carries information. Nothing auto-scrolls. All of it honours
  `prefers-reduced-motion`.

## Page structure
1. Hero: word-masked headline, then the live qualification console (`Console.tsx`, `Gauge.tsx`)
2. Customers: static, ruled wordmark grid
3. 01 Manifesto: scroll-lit paragraph
4. 02 System: sticky scroll story, Capture → Qualify → Route → Grow
5. 03 Platform: editorial index/accordion of the four products
6. 04 Numbers: dark band
7. Testimonial
8. 05 Pricing
9. 06 FAQ
10. 07 Final CTA, then the footer with an oversized signal wordmark

All landing styles are scoped under `.lp` in `src/index.css`, so the dashboard is unaffected.

## Slop check
The page is gated by the [Impeccable](https://impeccable.style) detector.

```bash
npm run lint:design         # static scan of the landing source
npm run dev                 # then, in another terminal:
npm run lint:design:live    # full scan of the rendered page (contrast, text size, layout)
```

The live scan needs a local Chrome or Chromium; set `IMPECCABLE_BROWSER` to point at one.
The live scan currently passes with zero findings at 1440×900 and 390×844. The static
scan reports one finding, Inter in the `@import`: that is the dashboard's fallback font,
and the landing page does not use it.
