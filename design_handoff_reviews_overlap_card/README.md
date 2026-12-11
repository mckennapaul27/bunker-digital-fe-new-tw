# Handoff: Overlapping Reviews Card (Homepage, option 2b)

## Overview
A social-proof section placed directly under the Bunker Digital homepage hero. A white card overlaps the hero's bottom edge, showing two review-platform ratings (Google, Bark) on the left and a client testimonial with a link to the testimonials page on the right.

## About the Design Files
`reference-2b.html` is a **design reference built in HTML** — not production code. Recreate it in the target codebase's existing environment (React, Vue, WordPress theme, etc.) using its established components and patterns. If no environment exists, pick the most appropriate framework.

## Fidelity
**High-fidelity.** Final colours, type, spacing and copy. Recreate pixel-accurately.

## Layout

### Desktop (designed at 1440px)
- **Overlap:** The section sits on white (`#FFFFFF`). The card is pulled up **90px** into the hero (`margin-top:-90px`). In the reference, a 150px `#1A1614` strip stands in for the hero bottom — in production, apply the negative margin against the real hero (hero needs enough bottom padding so its content isn't covered; card needs `position:relative; z-index` above the hero).
- **Section padding:** `0 120px 72px` (left/right 120, bottom 72).
- **Card:** background `#FFFFFF`, `border-radius:2px`, `overflow:hidden`, `box-shadow: 0 40px 80px -40px rgba(31,26,23,.45)`.
  - CSS grid, 2 columns: `minmax(0,1fr) minmax(0,1.3fr)` (ratings : quote).
- **Ratings panel (left):** background `#FFF6F1`; inner 2-column grid of equal width.
  - Each cell: padding `36px 40px`, flex column, gap `10px`.
  - Second cell has `border-left: 1px solid #F0E2D9`.
  - Contents: logo (height 28px, auto width, left-aligned) → 5 stars (17×17, gap 2px, `#FFD401`) → label (Poppins 600, 15px).
- **Quote panel (right):** padding `36px 44px`; grid `36px minmax(0,1fr)`, gap 18px, align start.
  - Quote icon: 32×32, `#FA7D54`.
  - Text column: flex column, gap 14px.
    - Quote: Poppins 500, 19px, line-height 1.45, `#1A1614`.
    - Footer row: flex, `space-between`, center-aligned, gap 16px, wraps.
      - Attribution: Open Sans 14px `#6B615B`; name in bold `#1A1614`.
      - CTA link: Poppins 600 14px `#E2643A`, inline-flex with 16px arrow icon, gap 8px.

### Mobile (designed at 390px)
- Card pulled up **60px** into hero; section padding `0 16px 40px`.
- Card shadow: `0 30px 60px -30px rgba(31,26,23,.45)`; radius 2px.
- Stacks vertically: ratings row on top, quote below.
- **Ratings row:** `#FFF6F1`, 2 equal columns, each padding 18px, gap 6px; logo height 20px; stars 13×13 gap 1px; label Open Sans 600 12px. Second cell `border-left:1px solid #F0E2D9`.
- **Quote block:** padding 22px, flex column, gap 10px.
  - Quote icon 24×24 `#FA7D54`.
  - Quote: Poppins 500, 15px, line-height 1.45.
  - Attribution: 13px `#6B615B`, name bold `#1A1614`.
  - CTA: same style as desktop, left-aligned, `padding-top:6px`.
- Suggested breakpoint: switch from desktop grid to stacked layout below ~900px; the ratings 2-up row works down to 320px.

## Copy
- Google label: "Rated 5.0 on Google" (mobile: "Rated 5.0")
- Bark label: "30+ verified Bark hires" (mobile: "30+ verified hires")
- Quote: "I would definitely recommend others to use Bunker Digital and we will certainly be continuing to work with them in the future."
- Attribution: **Jordan** · Unearthed.land
- CTA: "Read more testimonials" → `https://www.bunkerdigital.co.uk/testimonials`

## Interactions & Behavior
- CTA link hover: colour stays/shifts within orange (site default `a:hover` is `#E2643A`); optionally nudge arrow 2–4px right, 150ms ease-out.
- No other interactive states. Static content; if testimonials come from a CMS, render one quote here.
- Accessibility: quote and arrow icons are decorative (`aria-hidden`). Logos need `alt` ("Google", "Bark"). Give the stars an accessible label, e.g. `aria-label="5 out of 5 stars"`. Consider wrapping the quote in `<blockquote>` with `<cite>`.

## State Management
None required.

## Design Tokens
Colours
- Ink / hero dark: `#1A1614`
- Shadow base: `rgb(31,26,23)`
- Muted text: `#6B615B`
- Cream panel: `#FFF6F1`
- Divider: `#F0E2D9`
- Star yellow: `#FFD401`
- Quote icon orange: `#FA7D54`
- Link orange: `#E2643A`
- White: `#FFFFFF`

Typography
- Poppins 500/600 — quote, labels, CTA
- Open Sans 400/600 — body, attribution

Radius: 2px (card). Shadows as listed above.

## Assets
- Google logo: `https://www.bunkerdigital.co.uk/google-logo.svg` (existing site asset)
- Bark logo: `https://www.bunkerdigital.co.uk/bark-logo.svg` (existing site asset)
- Icons (Iconify, used as CSS masks in the reference; swap for the codebase's icon set):
  - Star: `mdi:star`
  - Quote: `lucide:quote`
  - Arrow: `lucide:arrow-right`

## Files
- `reference-2b.html` — standalone desktop (1440) + mobile (390) reference. Open in a browser.
