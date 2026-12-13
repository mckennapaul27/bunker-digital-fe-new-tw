# Handoff: Bunker Digital — Site footer (Footer A · Refined columns)

Redesign of the site-wide footer.

## Read this first
- **Strong guidance, not a pixel spec to force in.** Respect the existing site's containers, breakpoints and layout conventions. Use native Tailwind utilities wherever possible rather than lots of arbitrary values / custom CSS.
- `Footer A - Refined Columns.dc.html` is an **HTML design reference** (inline styles; open it in a browser with `support.js` and `assets/` alongside). Rebuild it as the site's footer component in the existing Next.js + Tailwind codebase; don't ship the HTML.
- **Desktop (1440 frame, 120px side padding)** and **Mobile (390 frame)** are shown side by side. Map these to the site's existing container and breakpoints.
- Use a real `<footer>` element and `<nav aria-label>` for each link group.
- Link URLs for the package pages are placeholders. Point them at the real package routes.

## What changes from the current footer
- **Logo** added at the top of the first column (light version, `assets/bunker-logo.svg`).
- **Legal line** now has the company name and number: "© 2026 Bunker Digital Limited. Company number 16762590."
- **WhatsApp** uses the real WhatsApp icon (brand green `#25D366`) instead of the generic speech bubble.
- **"Site Links" / "Information" columns** are reorganised into **Company** and **Get started** (see below).
- **Reviews strip** added: Google and Bark logos with the rating and hires count.
- **Back to top** link added to the legal bar.
- Service names stay exactly as they are now.

## Layout

### Desktop (from `lg` up)
- bg `#1A1614`, padding `88px 120px 0`.
- **Main grid**: `320px | 1.5fr | 0.8fr | 1.3fr`, gap 48px, padding-bottom 64px.
  1. **Brand column** (gap 24px):
     - Logo `assets/bunker-logo.svg`, 218×34.
     - About text, Open Sans 15px, line-height 1.65, `#D9CFC9`:
       "BunkerDigital.co.uk is an independent web design and digital marketing agency, based in Stockport and proudly serving small and local businesses across the UK."
     - Contact list (gap 14px). Each row: 18px icon + 12px gap + text 15px `#D9CFC9`, hover `#FA7D54`. Icons are orange `#FA7D54` Lucide outline icons, except WhatsApp.
       - `map-pin`: Bank Chambers / Stockport SK1 1AR (two lines, not a link)
       - `phone`: 0161 383 8568 → `tel:01613838568`
       - `mail`: info@bunkerdigital.co.uk → `mailto:`
       - **WhatsApp logo** (filled, `#25D366`): WhatsApp +44 7935 157365 → `https://wa.me/447935157365`
  2. **Services** column.
  3. **Company** column.
  4. **Get started** column.
- **Column headings**: Poppins 700 16px `#FFF6F1`, 18px above the list. Links Open Sans 15px, line-height 1.5, `#D9CFC9`, 12px apart, hover `#FA7D54`.
- **Reviews strip**: top border `rgba(255,246,241,.1)`, padding 28px 0, `space-between`:
  - Left (items 40px apart):
    - **Google logo** (height 22px, no background) + 5 stars (16px, `#FFD401`) + "**5.0** · 26 reviews" (15px `#E6DCD6`, "5.0" Poppins 700 `#FFF6F1`).
    - **Bark logo** (height 20px, no background) + "**30+** verified hires".
  - Right: "Based in Stockport, serving businesses across the UK", 14px `#B8ADA6`.
- **Legal bar**: top border `rgba(255,246,241,.1)`, padding 28px 0, 14px `#B8ADA6`, `space-between`:
  - Left (28px gaps): "© 2026 Bunker Digital Limited. Company number 16762590." · Privacy policy · Contact (links hover `#FA7D54`).
  - Right: "Back to top" (Poppins 600 14px `#FFF6F1`) with a 36×36 square (1px `rgba(255,246,241,.2)` border, radius 2px) holding a 16px `arrow-up` icon. Scrolls to the top of the page (smooth scroll, respecting `prefers-reduced-motion`).

### Mobile (below `lg`)
- Padding `48px 20px 0`.
- Brand block (gap 20px): logo 190px wide, about text 14px, contact list 14px (gap 12px).
- **Link lists**: Services, Company and Get started each take the **full width**, stacked one under another (gap 32px), with a top border above the group. Headings 16px, links 15px, 12px apart. **Do not split them into columns below `lg`.**
- Reviews strip: Google and Bark rows wrap (gap 16px), Google logo 20px, Bark logo 18px, text 14px.
- Legal bar stacks: the copyright on two lines (13px), then the Privacy policy and Contact links, then Back to top. Padding 24px 0 32px.

### Breakpoints
- **< `lg`**: the mobile layout (single column, full-width lists).
- **≥ `lg`**: the four-column desktop grid. If it's tight between `lg` and `xl`, let the brand column span the full width above the three link columns.

## Links

**Services** (keep these full names):
- Affordable Web Design for Small Business → `/services/affordable-web-design-for-small-business`
- Website Management and Maintenance → `/services/website-management-and-maintenance`
- Google Ads Agency for Small Business → `/services/google-ads-agency-for-small-business`
- Bing Advertising Experts for Small Business → `/services/bing-advertising-experts-for-small-business`
- SEO for Small Business → `/services/seo-for-small-business`
- Custom Software for Small Business → `/services/custom-software-for-small-business`
- Managed IT Services for Small Business → `/services/managed-it-services-for-small-business`

**Company**:
- About → `/about`
- Case studies → `/case-studies`
- Recent work → `/work`
- Testimonials → `/testimonials`
- Insights → `/insights`

**Get started** (package URLs are placeholders; use the real routes):
- Discuss your project → `/discuss-project`
- Web design packages → `/packages/website`
- Business growth packages → `/packages/flagship` (the packages previously called "Flagship")
- Hosting and maintenance packages → `/packages/hosting-maintenance`
- Google Ads packages → `/packages/google-ads`
- Local SEO packages → `/packages/local-seo`
- Google Business Profile packages → `/packages/google-business-profile`
- Business email packages → `/packages/business-email`
- Contact → `/contact`

**Legal bar**: Privacy policy → `/legal/privacy-policy`, Contact → `/contact`.

## Review logos
- The reference loads the logos from the live site: `/google-logo.svg` and `/bark-logo.svg`. Use the site's existing files.
- Show them directly on the dark footer: **no background, badge or container behind them**.
- If the Bark logo is dark artwork, use a light/white version so it's legible on `#1A1614`.
- Keep the rating ("5.0", "26 reviews") and "30+ verified hires" in sync with the figures used elsewhere on the site (ideally from one shared source).

## Accessibility
- `<footer>` landmark; each link group is a `<nav aria-label="Services">` etc. with an `<h3>` heading (or `<h2>` if the page outline needs it).
- Logos have `alt` text ("Bunker Digital", "Google", "Bark"). Decorative icons and the stars are `aria-hidden`; make sure the rating is still read out ("Rated 5.0 out of 5 on Google from 26 reviews").
- Text contrast on `#1A1614` passes 4.5:1 for all text colours used.
- Touch targets at least 44px tall on mobile (pad the links vertically if needed).

## Tokens
- **Background**: `#1A1614`
- **Text**: headings `#FFF6F1`, links/body `#D9CFC9`, secondary `#E6DCD6`, muted `#B8ADA6`
- **Accent**: `#FA7D54` (icons, hovers); stars `#FFD401`; WhatsApp `#25D366`
- **Dividers**: `rgba(255,246,241,.1)`
- **Fonts**: Poppins 600/700 (headings, numbers), Open Sans 400/600 (links, body)
- **Radius**: 2px
- **Icons**: Lucide `map-pin`, `phone`, `mail`, `arrow-up`; WhatsApp brand glyph (e.g. Simple Icons `whatsapp`).

## Files
- `Footer A - Refined Columns.dc.html`: the design reference (desktop + mobile).
- `support.js`: needed to open the reference in a browser.
- `assets/bunker-logo.svg`: the light logo.
