# Landing page — design direction

**Direction: "Flight Instrument / Editorial."** LeadPilot tells teams which leads will
close. The page reads like a precise instrument printed on warm paper: calm, exact,
and confident enough to leave space empty.

## Inspirations
- **Linear / Attio**: premium comes from type, structure and pacing, not glow. Say the
  category in one line.
- **Vercel**: the product *is* the hero. Motion should demonstrate, never decorate.
- **Editorial / print studios** (Swiss grids, Stripe Press, Teenage Engineering):
  warm paper, hairline rules, numbered sections, mono metadata, crop marks, a huge
  wordmark in the footer.
- **Aviation instruments**: the "Pilot" in the name. The fit score is a gauge with a
  needle, and a single signal-orange marks what needs attention.

Rejected: dark "mission control" (cliché for AI tools), pastel 3D (generic), and the
previous indigo gradient mesh (what most AI SaaS ships).

## System
| Token | Value | Use |
|---|---|---|
| `paper` | `#F3F0E8` | Page ground |
| `paper-2` | `#EAE6DB` | Panels, chips |
| `coal` | `#121110` | Ink, dark sections, primary buttons |
| `signal` | `#FF5A1F` | The *only* accent: hot leads, section numbers, emphasis |
| `stone-500` | `#6E695F` | Secondary text and labels |

- **Type**: Geist for display and body, *Instrument Serif italic* for one emphasised word
  per headline, Geist Mono for labels and data.
- **Scale**: `.lp-d1` / `.lp-d2` / `.lp-d3` fluid display sizes; `.lp-label` for mono eyebrows.
- **Surfaces**: hairlines over shadows. Shadow is reserved for the two "objects" (console, cards).
- **Motion**: one easing (`cubic-bezier(.19,1,.22,1)`). Every motion carries information:
  the console streams real states, the manifesto lights up as it is read, and the system
  stage changes with the step. All of it honours `prefers-reduced-motion`.

## Page structure
1. Hero: word-masked headline, plus the **live qualification console** (`Console.tsx`, `Gauge.tsx`)
2. Trust bar: typographic marquee
3. (01) Manifesto: scroll-lit paragraph
4. (02) System: sticky scroll story with Capture → Qualify → Route → Grow
5. (03) Platform: editorial index/accordion of the four products
6. (04) Numbers: dark band
7. Testimonial
8. (05) Pricing
9. (06) FAQ
10. (07) Final CTA, then the footer with an oversized wordmark

All landing styles are scoped under `.lp` in `src/index.css`, so the dashboard app is unaffected.
