# Handoff: Bunker Digital — Legal Page template

## Read this first
- **This replaces the existing legal page template** (Privacy Policy, Terms, Cookies, etc.). One template serves all of them. Keep the existing CMS fields.
- **Strong guidance, not a rigid spec.** Respect the site's existing containers and breakpoints, and use native Tailwind utilities wherever possible rather than custom CSS.
- **Don't change the nav bar or footer.** They're in the mock for context only.
- `Legal Page.dc.html` is an HTML design reference (open in a browser, keep `support.js` and `assets/` alongside). Desktop (1440) and mobile (390) sit side by side. The desktop contents rail and the mobile "Contents" toggle are interactive. The 24px rounded corners on the mobile frame are presentation only.

## Fields
- `title`, `intro` (one sentence), `lastUpdated` (date). The company number comes from global site settings.
- Rich-text body: H2 sections, H3 subsections, paragraphs and bullet lists. **Section numbers (01, 02…) and subsection numbers (2.1, 2.2…) are generated automatically**; don't type them into the content.
- An optional "contact" block (email, phone, address cards) pulled from site settings. Show it wherever the body has a contact section, or always in the last section.

## Desktop
### Header
- `#FFF6F1`, padding 80px 120px 64px, 1px `#F0E2D9` bottom border, `relative`. Bunker mark top-right (460px, opacity .07).
- Content max-w 860px, gap 20px:
  - Overline "Legal": 8px orange dot, then Poppins 14/600, uppercase, tracking .14em.
  - H1: Poppins 56/700, lh 1.08, tracking -0.025em.
  - Intro: 19px, lh 1.6, `#4A4440`.
  - Meta chips (gap 10px, mt 8px): white, 1px `#F0E2D9` border, radius 2px, padding 8px 14px, 14px `#4A4440`, each with a 15px `#D2552B` icon. "Last updated {date}" uses calendar; "Company number {n}" uses building-2.

### Body
- Padding 88px 120px 120px. Grid `260px | 1fr`, gap 96px.
- **Contents rail** (`sticky top-6`, gap 14px):
  - "Contents" label: 13px/600, uppercase, `#8A7F78`.
  - Links sit on a 2px `#F0E2D9` left border. Each is a grid `22px | 1fr` with an orange number (Poppins 12/600, `#D2552B`) and the title (14px, lh 1.4), padding 9px 0 9px 16px.
  - Active link: 2px `#FA7D54` left border, `#1A1614` text, weight 600. Others: `#6B615B`. Track it with IntersectionObserver and use smooth-scroll anchors.
  - Below the links (mt 12px), a mailto box: `#FFF6F1`, padding 16px, radius 2px, 14px, with an 18px mail icon and "Questions? info@bunkerdigital.co.uk".
- **Article** (max-w 740px). Each H2 section:
  - Padding 40px 0, 1px `#F0E2D9` top border (none on the first section), gap 18px.
  - Heading row (`items-baseline`, gap 16px): number (Poppins 15/700, `#D2552B`, min-w 28px) and H2 (Poppins 28/700, lh 1.25).
  - Content indented 44px (`pl-11`) so it aligns with the heading text; gap 16px.
    - **H3**: Poppins 18/600 with a muted number ("2.1", `#8A7F78`, weight 500), mt 8px.
    - **Paragraph**: 17px, lh 1.75, `#4A4440`, `text-pretty`.
    - **Bullet list**: gap 10px, 17px, lh 1.65. The marker is a 6px orange square (mt 11px).
    - **Contact block**: a 3-col grid, gap 10px. Each card is a link with a 1px `#F0E2D9` border, padding 18px, a 20px icon, the label (13px `#6B615B`) and the value (Poppins 15/600, `break-words`). Hover border `#FA7D54`.

## Mobile
- **Header**: padding 40px 20px 32px, gap 14px. Overline 12px with a 7px dot; H1 34/700, lh 1.1; intro 15px. The meta line is plain text: "Last updated … · Company number …" (13px `#6B615B`).
- **Contents**: a collapsible box (mx 20px, mt 20px, 1px `#EADBD1` border, radius 2px).
  - h-52px header with "Contents" (Poppins 15/600) and a chevron that rotates 180°.
  - It expands with `grid-template-rows` 0fr → 1fr over 400ms.
  - Rows have a number and title, padding 10px 8px, and 1px `#F5EDE8` dividers.
- **Article**: padding 8px 20px 48px. Sections have py 28px with top dividers.
  - Heading row: number 14px; H2 Poppins 21/700.
  - **No indent.**
  - H3 16px; paragraphs and lists 15px.
  - The contact block becomes stacked 52px rows (icon + value).
- Switch at the site's existing `lg` breakpoint.

## Tokens
Cream `#FFF6F1`, border `#F0E2D9` / `#EADBD1`, orange `#FA7D54`, accent `#D2552B`, ink `#1A1614`, body `#4A4440`, muted `#6B615B` / `#8A7F78`. Fonts: Poppins 500/600/700, Open Sans 400. Radius 2px. Icons: `lucide-react` Calendar, Building2, Mail, Phone, MapPin, ChevronDown.
