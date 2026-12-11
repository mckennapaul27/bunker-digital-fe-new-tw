# Handoff: Bunker Digital — About Content (Profile card)

## Read this first
- **This replaces the existing About content section** (the text block with the large photo). Keep its name and CMS fields; the big photo becomes a compact profile card.
- **Strong guidance, not a rigid spec.** Respect the site's existing containers and breakpoints, and use native Tailwind utilities wherever possible rather than custom CSS.
- **Don't change the nav bar.**
- `About Content - Profile Card.dc.html` is an HTML design reference (open in a browser, keep `support.js` and `assets/` alongside). Desktop (1440) and mobile (390) sit side by side. The 24px rounded corners on the mobile frame are presentation only.
- `assets/paul-mckenna.png` is included; use the CMS photo if one exists.

## Props / Storyblok fields
- `overline` ("About Bunker Digital").
- `heading`, with highlighted words in `#D2552B` ("developer", "marketer"). Use a rich-text mark or a highlight field, whichever the site already uses.
- `body`: rich text. **The first paragraph is styled as the lead.**
- Profile: `photo`, `name`, `role`, `location`.
- `stats: { value, label }[]` (2 items): "13+ / years running digital marketing campaigns" and "9 / years building high performance websites".
- `stack: string[]` (the "Works with" tags).
- CTA: `label` ("Speak to Paul directly") and `href` (`/contact`).

## Desktop
- White section, padding 120px. Grid `1fr | 400px`, gap 96px, `items-start`.
- **Text column** (gap 28px):
  - Overline: 8px orange dot, then Poppins 14/600, uppercase, tracking .14em.
  - H2: Poppins 50/700, lh 1.1, tracking -0.025em, `text-balance`.
  - Lead paragraph: **Poppins** 21/500, lh 1.55, `#1A1614`.
  - Other paragraphs: Open Sans 18px, lh 1.75, `#4A4440`, `text-pretty`.
- **Profile card** (`sticky top-6`): `#FFF6F1` bg, 1px `#F0E2D9` border, radius 2px, `overflow-hidden`.
  1. **Header** (padding 28px, gap 18px, 1px bottom border, `relative overflow-hidden`):
     - 84px round photo.
     - Name (Poppins 20/700), role (14px `#6B615B`), and location (13px `#4A4440`) with a 14px `#D2552B` map-pin icon.
     - Bunker mark top-right: 140px, offset -30/-30px, opacity .1, `aria-hidden`.
  2. **Stats**: a 2-col grid with 1px gaps on a `#F0E2D9` bg, which forms the hairline dividers. Each cell: white, padding 22px 24px; value in Poppins 40/700, `#D2552B`, tracking -0.03em; label 13px, lh 1.4.
  3. **Works with** (padding 24px 28px, 1px top border): label 13px/600, uppercase, `#8A7F78`. Tags: white, 1px `#F0E2D9` border, radius 2px, padding 5px 10px, 13px/600, `#3A332F`.
  4. **CTA bar**: a full-width link, `flex justify-between`, padding 20px 28px, `#1F1A17` / `#FFF6F1`, Poppins 15/600, arrow icon. Hover bg `#E2643A`.

## Mobile
- White, padding 56px 20px 64px, gap 18px. **The order changes**:
  1. Compact profile row: padding 14px, `#FFF6F1`, 1px border, radius 2px. A 56px photo with name (Poppins 16/700) above role (13px).
  2. H2: Poppins 28/700, lh 1.15 (mt 8px).
  3. Stats: 2-col grid with hairline dividers and a 1px outer border. Each cell has padding 14px; value 28px; label 12px.
  4. Lead paragraph: Poppins 17/500.
  5. Other paragraphs: 15px, lh 1.75.
- **No** location, "Works with" tags or CTA bar on mobile.
- Switch at the site's existing `lg` breakpoint.

## Tokens
Cream `#FFF6F1`, border `#F0E2D9`, accent `#D2552B`, dark `#1F1A17`, hover orange `#E2643A`, ink `#1A1614`, body `#4A4440`, muted `#6B615B` / `#8A7F78`, tag text `#3A332F`. Fonts: Poppins 500/600/700, Open Sans 400. Radius 2px. Icons: `lucide-react` MapPin, ArrowRight.
