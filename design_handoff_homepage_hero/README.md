# Handoff: Bunker Digital — Homepage Hero (Split with work columns)

## Read this first
- **This replaces the existing homepage hero.** Keep the same copy source and route.
- **Screenshot images: Paul will provide the actual images** for the scrolling mockups. The four client screenshots in the mock are placeholders taken from the Website Transformations section. Build the image list as a CMS field (or a local array) so they can be swapped in.
- **Strong guidance, not a rigid spec.** Respect the site's existing containers and breakpoints, and use native Tailwind utilities wherever possible rather than custom CSS.
- **Don't change the nav bar.** The nav in the mock is for context only.
- `Homepage Hero.dc.html` is an HTML design reference (open in a browser, keep `support.js` and `assets/` alongside). It shows desktop (1440), mobile (390) and tablet (834 portrait) side by side. The 24px rounded corners on the mobile and tablet frames are presentation only.

## Content / fields
- Overline: "Transform your business".
- H1: "We build high quality custom websites that turn clicks into customers", with the final full stop in orange `#FA7D54`.
- Intro: "From website design to Google Ads and SEO, we help small and service-based companies attract more customers and look more professional online."
- Primary CTA: "Discuss your project" → `/discuss-project`.
- Secondary link (desktop only): "See recent work" → `/work`.
- Ratings: Google "Rated 5.0 on Google" and Bark "30+ verified Bark hires". Pull these from global site settings, matching the Testimonials and CTA handoffs.
- `screenshots: { image, alt }[]`. Aim for **8–12 images** so the columns don't visibly repeat. Use a landscape **840×537 (about 1.56:1)** ratio, cropped to the top of each site's homepage, and supply them at 2× (1680×1074) for sharpness.

## Desktop (lg and up)
- Section `#1A1614`, text `#FFF6F1`. Below the nav, a grid `1fr | 600px` with `grid-rows-[minmax(0,1fr)]`, gap 72px, **pl 120px (no right padding, so the columns bleed off the right edge)**, h-780px, `overflow-hidden`.
- **Text column**: `flex-col justify-center`, gap 28px, py 64px.
  - Overline: a 24×2px orange rule, then Poppins 14/600, uppercase, tracking .14em, `#FA7D54`.
  - H1: Poppins 60/700, lh 1.08, tracking -0.03em, `text-balance`.
  - Intro: 19px, lh 1.6, `#D9CFC9`.
  - CTA row (gap 20px):
    - Button: h-60px, px 30px, radius 2px, `#FA7D54` bg, `#1F1A17` text, Poppins 16/600, arrow icon. On hover, bg `#FFA07F` and the gap grows 12 → 18px.
    - Link: Poppins 15/600 with a 2px orange bottom border.
  - Ratings row (gap 28px, wraps):
    - Two items, each a logo (h-18px, **no background chip**) beside a stack of five **#FFD401** stars (13px) and the label (14px `#E6DCD6`).
    - A 1×36px `rgba(255,246,241,.15)` divider sits between the items.
- **Work columns** (`relative min-h-0 overflow-hidden`): 2 columns, gap 16px, `items-start`.
  - Column A starts at -140px (`-mt-[140px]`); column B at -20px. The offset gives the staggered look.
  - Tiles: aspect **840/537**, radius 2px, `#2A2420` placeholder bg, `object-cover object-top`. No labels or badges on the tiles.
  - Fades: a top gradient (120px, `#1A1614` → transparent) and a bottom gradient (160px). Both absolute and `pointer-events-none`.
  - **Motion**: the columns slowly scroll vertically in **opposite directions** (column A up, column B down).
    - Duplicate each column's list and translate by -50% in an infinite linear loop of about 40–60s, so it loops seamlessly.
    - Pause on hover.
    - **Disable under `prefers-reduced-motion`.** The static offset layout is the fallback.
    - Tiles are decorative: give the wrapper `aria-hidden` and use empty alts, or list the work elsewhere for screen readers.

## Tablet (md to lg, e.g. 834 portrait)
- Stacked layout. Content padding 64px 48px 48px, gap 22px.
  - Overline 13px. H1 Poppins 50/700, max-w 680px. Intro 18px, max-w 620px.
  - CTA row (wraps): the 58px button, then the ratings row (logo h-16px, 12px stars, 13px labels, gap 24px). No "See recent work" link.
- **Two horizontal rows** of screenshots below, running off both edges:
  - Tiles 300px wide, aspect 840/537, gap 14px, rows gap 14px, pb 56px.
  - Row 1 is offset -40px and row 2 -190px, so the rows stagger.
  - Left and right edge fades: 60px gradients to `#1A1614`.
  - **Motion**: the rows drift horizontally in opposite directions, using the same loop, pause and reduced-motion rules as desktop.
- **Tablet held sideways (about 1024–1194px)** uses the desktop split, with the text column taking the remaining width.

## Mobile (below md)
- Nav h-64px. Content padding 40px 20px 28px, gap 18px.
  - Overline 12px with a 20px rule. H1 Poppins 34/700, lh 1.1, tracking -0.025em. Intro 16px.
  - Full-width "Discuss your project" button, h-56px.
  - Ratings row centred: logo h-15px, 11px stars, 12px labels, gap 18px.
- **Screenshot strip**: a single horizontal row, `overflow-x-auto`, scrollbar hidden. Tiles 280px wide, aspect 840/537, gap 10px, px 20px, pb 44px.
  - Swipeable. Optionally auto-drift with the same motion rules; if so, pause while the user is touching it.

## Tokens
Background `#1A1614`, tile placeholder `#2A2420`, text `#FFF6F1`, intro `#D9CFC9`, rating text `#E6DCD6`, orange `#FA7D54`, button hover `#FFA07F`, stars `#FFD401`. Fonts: Poppins 600/700, Open Sans 400. Radius 2px. Icons: `lucide-react` ArrowRight; a filled star (Lucide `Star` with `fill="currentColor"`). Logos: the site's existing `/google-logo.svg` and `/bark-logo.svg`.
