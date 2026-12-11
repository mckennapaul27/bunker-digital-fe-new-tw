# Handoff: Bunker Digital — How We Can Help (Overlapping panel)

## Read this first
- **This replaces the existing "How we can help" section** directly under the homepage hero. Keep its name and CMS fields.
- It is designed to sit **immediately after the new dark homepage hero** (`design_handoff_homepage_hero`). The panel overlaps the bottom of the hero.
- **Strong guidance, not a rigid spec.** Respect the site's existing containers and breakpoints, and use native Tailwind utilities wherever possible rather than custom CSS.
- **Don't change the nav bar.**
- `How We Can Help.dc.html` is an HTML design reference (open in a browser, keep `support.js` and `assets/` alongside). Desktop (1440) and mobile (390) sit side by side. **The dark strip at the top of each frame represents the bottom of the hero and isn't part of this component.** The 24px rounded corners on the mobile frame are presentation only.

## Content / fields
- `overline`: "How we can help".
- `heading`: "Design, ads and SEO that work together to generate real enquiries".
- `intro`: "Clear goals, transparent results and lasting impact. Our approach is simple." This is the old long heading split into a heading and an intro. It's shown on desktop only.
- `services: { title, tagline, href }[]` (4 items): Custom websites, Website maintenance, Paid ads, Local growth tools. The links in the mock are placeholders; use the real service page URLs.

## The overlap
- Section bg `#FFF6F1`.
- Pull the panel up over the hero by about **120px on desktop** and **70px on mobile**. Either:
  - add extra bottom padding to the hero and give this section's panel `-mt-[120px]` with `relative z-10`, or
  - give the section a split background (dark top band, cream below) with the panel straddling it.
- The hero's own bottom padding must allow for the overlap so its content isn't covered. Check this against the hero's tallest state (the screenshot columns).

## Desktop
- Section padding: 0 120px 112px (the panel provides the top edge).
- **Panel**: white, radius 2px, shadow `0 40px 80px -40px rgba(31,26,23,.4)`, padding 56px, gap 48px, `relative overflow-hidden`. Bunker mark top-right (260px, offset -60/-60px, opacity .06, `aria-hidden`).
- **Header**: grid `1.5fr | 1fr`, gap 80px, `items-end`.
  - Left (gap 18px): overline (8px orange dot, then Poppins 14/600, uppercase, tracking .14em) and H2 (Poppins 38/700, lh 1.15, tracking -0.02em, `text-balance`).
  - Right: intro, 17px, lh 1.6, `#4A4440`.
- **Services**: 4-col grid with a 1px `#F0E2D9` top border. Each column is a link:
  - Padding 32px 28px 4px, 1px `#F0E2D9` left border (none on the first column), gap 10px.
  - Contents: a 32×3px `#FA7D54` rule, the title (Poppins 21/700, mt 10px), the tagline (15px, lh 1.55, `#4A4440`), then "Learn more →" (Poppins 14/600, `#E2643A`, mt 8px).
  - Hover: the title stays `#1A1614`. Optionally nudge the arrow right by 4px. Keep it subtle.

## Mobile
- Section padding 0 16px 56px. The panel overlaps by about 70px.
- **Panel**: padding 28px 22px, gap 18px, same shadow.
  - Overline 12px with a 7px dot. H2 Poppins 25/700, lh 1.2. No intro.
  - Services as stacked link rows: grid `1fr | 20px`, py 16px, 1px `#F0E2D9` top border. Title Poppins 17/700 above the tagline (14px), with an 18px `#E2643A` arrow on the right.
- Switch at the site's existing `lg` breakpoint. On tablet, a 2×2 grid of the desktop columns works.

## Tokens
Section `#FFF6F1`, panel `#FFFFFF`, dividers `#F0E2D9`, orange `#FA7D54`, link orange `#E2643A`, ink `#1A1614`, body `#4A4440`. Fonts: Poppins 600/700, Open Sans 400. Radius 2px. Icon: `lucide-react` ArrowRight.
