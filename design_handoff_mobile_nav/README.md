# Handoff: Bunker Digital — Mobile navigation menu

Redesign of the mobile nav menu (the panel opened from the header's menu button).

## Read this first
- **Strong guidance, not a pixel spec to force in.** Respect the existing site's breakpoints and conventions, and use native Tailwind utilities wherever possible.
- `Mobile Nav.dc.html` is an **HTML design reference** (open it in a browser with `support.js` and `assets/` alongside). It shows three states side by side on a 390px phone: **Menu open**, **What we do expanded**, **Packages expanded**. The two sections open and close when clicked. Rebuild it in the existing Next.js + Tailwind codebase; don't ship the HTML.
- **Only the menu panel changes.** The header bar and its menu button stay as they are.
- Applies below the breakpoint where the desktop nav is hidden (as today).

## Panel
- Slides in from the **right**, **342px wide** on a 390px screen (i.e. full width minus 48px; use `calc(100% - 48px)` with a sensible max-width, e.g. 400px).
- The page behind stays visible in the remaining strip, dimmed with `rgba(26,22,20,.55)` and lightly blurred (`backdrop-filter: blur(2px)`). Tapping the strip closes the menu.
- bg `#1A1614`, text `#FFF6F1`, padding `24px 24px 32px`, shadow `-24px 0 48px rgba(0,0,0,.35)`. Scrolls internally if taller than the viewport.
- Watermark: `assets/bunker-mark.svg`, absolute, right -90px, bottom -80px, width 280px, opacity .05, `aria-hidden`, `pointer-events:none`.
- Animation: slide in `translateX(100%) → 0`, ~300ms ease-out; backdrop fades in. Respect `prefers-reduced-motion`.

## Contents, top to bottom
1. **Top bar**: `space-between`.
   - Logo `assets/bunker-logo.svg` (light version), 176px wide, links to `/`.
   - Close button: 48×48, transparent, 1px `rgba(255,246,241,.25)` border, radius 2px, 22px `x` icon. `aria-label="Close menu"`.
2. **Reviews** (margin-top 28px, rows 10px apart). **No stars, and no background behind the logos.**
   - Google logo (height 20px) + "**5.0** · 26 reviews"
   - Bark logo (height 18px) + "**30+** verified hires"
   - Text 14px `#E6DCD6`; the numbers Poppins 700 `#FFF6F1`. Use the site's existing `/google-logo.svg` and `/bark-logo.svg` (a light Bark version if the artwork is dark). Keep the figures in sync with the footer and the rest of the site.
3. **Primary button** (margin-top 24px): "Discuss your project →" → `/discuss-project`. Full width, 56px, bg `#FA7D54`, text `#1F1A17`, Poppins 600 16px, radius 2px. Hover `#FF946F`.
4. **Links** (margin-top 28px): list with a `rgba(255,246,241,.1)` border top and bottom, padding 8px 0.
   - Each item: min-height 52px, Poppins 600 21px `#FFF6F1`. A 3×22px bar sits before the label (transparent by default).
   - **Current page**: label `#FA7D54` and the bar filled `#FA7D54`; set `aria-current="page"`.
   - Order:
     1. Home → `/`
     2. **What we do** (expandable)
     3. **Packages** (expandable)
     4. Case studies → `/case-studies`
     5. Recent work → `/work`
     6. Insights → `/insights`
     7. About → `/about`
     8. Contact → `/contact`
   - **Expandable items** are `<button aria-expanded aria-controls>`. On the right, a 32×32 chip (radius 2px) with a chevron: closed bg `rgba(255,246,241,.08)`, chevron `#FFF6F1`; open bg `#FA7D54`, chevron `#1F1A17` rotated 180°, and the label turns `#FA7D54`.
     - Only one section open at a time; tapping the open one closes it. Both closed when the menu opens (open the section containing the current page, if any).
     - Expand/collapse: animate `grid-template-rows` 0fr ↔ 1fr, 400ms `cubic-bezier(.2,.7,.2,1)`; chevron 300ms.
   - **Sub-list**: margin `0 0 12px 15px`, padding-left 16px, a 1px `rgba(250,125,84,.45)` line on the left. Items min-height 44px, Open Sans 15px `#D9CFC9`; the first "All …" item is 600 weight `#FFF6F1`.
     - **What we do**:
       - All services → `/services`
       - Web design → `/services/affordable-web-design-for-small-business`
       - Website maintenance → `/services/website-management-and-maintenance`
       - Google Ads → `/services/google-ads-agency-for-small-business`
       - Bing Ads → `/services/bing-advertising-experts-for-small-business`
       - SEO → `/services/seo-for-small-business`
       - Custom software → `/services/custom-software-for-small-business`
       - Managed IT → `/services/managed-it-services-for-small-business`
     - **Packages** (URLs are placeholders; use the real routes):
       - All packages → `/packages`
       - Web design packages → `/packages/website`
       - Business growth packages → `/packages/flagship`
       - Hosting and maintenance packages → `/packages/hosting-maintenance`
       - Google Ads packages → `/packages/google-ads`
       - Local SEO packages → `/packages/local-seo`
       - Google Business Profile packages → `/packages/google-business-profile`
       - Business email packages → `/packages/business-email`
5. **Contact** (margin-top 20px, 6px gap):
   - Phone row: 20px orange `phone` icon + "0161 383 8568" (17px `#FFF6F1`) → `tel:01613838568`. Min-height 44px, 14px gap.
   - Email row: 20px orange `mail` icon + "info@bunkerdigital.co.uk" → `mailto:`.
   - **WhatsApp button** (margin-top 10px): full width, 52px, transparent, 1px `rgba(255,246,241,.25)` border, radius 2px, Poppins 600 15px, **real WhatsApp icon** (20px, `#25D366`) + "Message us on WhatsApp" → `https://wa.me/447935157365`. Hover border `#FA7D54`.

## Behaviour and accessibility
- The menu button in the header gets `aria-expanded` and `aria-controls` pointing at the panel. The panel is a `role="dialog"` with `aria-modal="true"` and `aria-label="Main menu"` (wrap the links in `<nav aria-label="Main menu">`).
- On open: lock page scroll, move focus to the close button, and trap focus inside the panel. On close (close button, backdrop tap, Esc, or following a link): restore scroll and return focus to the menu button.
- Decorative icons, chevrons and the watermark are `aria-hidden`. Logos have `alt` text.
- All tap targets are at least 44px.

## Tokens
- **Panel**: `#1A1614`; text `#FFF6F1`, sub-links `#D9CFC9`, secondary `#E6DCD6`
- **Accent**: `#FA7D54` (hover `#FF946F`); WhatsApp `#25D366`
- **Dividers/borders**: `rgba(255,246,241,.1)`, `rgba(255,246,241,.25)`; sub-list line `rgba(250,125,84,.45)`
- **Fonts**: Poppins 600/700, Open Sans 400/600. **Radius**: 2px.
- **Icons**: Lucide `x`, `chevron-down`, `arrow-right`, `phone`, `mail`; WhatsApp brand glyph (e.g. Simple Icons `whatsapp`).

## Files
- `Mobile Nav.dc.html`: the design reference (three states).
- `support.js`: needed to open the reference in a browser.
- `assets/bunker-logo.svg`, `assets/bunker-mark.svg`: the light logo and the watermark mark.
