# Antriofin — site rebuilt on the AppDrop design system

A Next.js (App Router) + TypeScript + Tailwind site for Antriofin, built on the design
system of the AppDrop rebuild: same layout, section order, type scale, tracking, leading,
spacing rhythm, radii and animation timings. The content, logo and colour come from
Antriofin.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy to Vercel

Push the folder to GitHub, import it on Vercel, framework preset Next.js, no env vars.

## What is carried over from the AppDrop design system (unchanged)

- **Type**: Inter 400/500/600 self-hosted plus DM Sans 600. h1 48/57.6 at -0.04em,
  h2 32/41.6 at -0.04em, 26/36.4 statement block, eyebrow 16/22.4 at -0.02em,
  body 16/25.6, nav 15.04/24.06. Mobile 37.5/45, 30/39, 15/24.
- **Layout**: 1120 content inside a 1200 page, 361px cards with 18px gaps, 40px card
  radius, 24px nav and FAQ rows, 18px buttons, 16px pills, 12px logo tile.
- **Motion**: card reveals spring from ±74px / ±34px at 0.7 scale with a 100ms stagger and
  a light overshoot (~0.8s settle), the feature phone rises from 120px at 0.6 scale, text
  blocks rise 16px over 0.55s, the audience ring rotates -16deg to +16deg with scroll,
  the quote carousel cross-fades in 0.35s, FAQ rows animate height and spin the plus 45deg
  in 0.35s, Lenis drives smooth scrolling, hovers use cubic-bezier(.44,0,.56,1).

## What is Antriofin's

- **Content**: the product story, section copy, FAQ answers, the four steps and the
  numbers in the phone screens (spending overview, budget remaining, categories, alerts,
  the Intercept concept) all come from antriofin.com.
- **Colour**: brand #225b3f (their primary green), deep #1d4a34, lift #7cc79b for hover on
  dark, tint #e6f1e9, ink #08251b (their near-black green), surfaces #f7f8f5 / #eef2ed,
  hairline #e3e7e2, muted #667066. Every pairing used on the page clears 4.5:1; white on
  the brand green is 7.97:1.
- **Logo**: `public/assets/antriofin-logo.png` (they serve PNG, not SVG).

## Honesty notes

- No invented prices: the beta is free, Pro is shown as "₹—" with "Pricing finalised with
  early users after the beta".
- No invented testimonials or user counts. The carousel holds their three lines about the
  old way, their own pitch and the reason to pay, attributed to Antriofin rather than to
  invented people. The hero badge says "MVP - Beta opening soon" instead of a rating.
- Intercept is labelled a concept wherever it appears (feature card, Intercept section,
  pricing list, FAQ) because Antriofin's own site says it is not shipped.

## Assets

`public/assets/antriofin-logo.png` is Antriofin's logo, kept as a placeholder. Replace it
before any public deploy. `public/assets/phone-frame.png` is a device frame from the
AppDrop rebuild. Everything else on the page (phone screens, the three Intercept
illustrations, icons) is drawn in code.

`public/fonts/*` are Inter and DM Sans (SIL Open Font License).
