# Handoff: Bunker Digital — FAQ 1a (Split with contact card)

## Read this first
- **Strong guidance, not a rigid spec.** Respect the site's existing containers and breakpoints, and use native Tailwind utilities wherever possible rather than custom CSS. Some customisation is fine where needed (mark pattern, accordion height transition).
- **Don't change the nav bar** (none is shown here; the live nav stays as is).
- `FAQ 1a - Split with Contact Card.dc.html` is an HTML design reference (open in a browser, keep `support.js` + `assets/` alongside). Rebuild it as a reusable Next.js + Tailwind component; don't ship the HTML.
- Desktop (1440 frame) and mobile (390 frame) are shown side by side.

## Props
- `overline` (default "Frequently asked questions"), `heading`, `sub`, `items: { q, a }[]`, `ctaHref` for "Get in contact" (currently `#`; point at the contact page).
- Answers in the file are placeholder copy; content comes from the CMS.

## Desktop
- White section, 120px padding (map to existing container). Grid: `400px | 1fr`, gap 96px, `items-start`.
- **Left column** (gap 24px): overline (Poppins 14/600, uppercase, tracking .14em, 8px orange dot); H2 Poppins 48/700, lh 1.12, tracking -0.02em; sub Open Sans 18, lh 1.6, `#4A4440`.
- **Contact card** (mt 16px): `#1F1A17`, radius 2px, padding 28px, gap 16px, `overflow-hidden`. Bunker mark bottom-right (180px, offset -40px, opacity .1, `aria-hidden`). Title "Still have a question?" Poppins 20/700 `#FFF6F1`; text "Speak to Paul directly. No call centres, no account handlers." 15px `#C9BEB7`. **One full-width orange button "Get in contact"**: h-48px, `#FA7D54`, text `#1F1A17` Poppins 14/600, hover `#FFA07F`.
- **Accordion** (right): top border `#EADBD1`, each item bottom border. Row: grid `48px | 1fr | 44px`, gap 20px, py 28px. Number (01, 02…) Poppins 14/600, `#A0958E`, open `#D2552B`. Question Poppins 21/600, lh 1.35. Toggle 44×44 square, radius 2px, white with `#EADBD1` border; open: `#FA7D54` fill + border, plus icon rotates 45°. Answer 17px, lh 1.7, `#4A4440`, padding `0 64px 28px 68px` (aligned under question).

## Mobile
- Padding 64px 20px 72px, single column, gap 20px. Overline 12px, H2 28/700, sub 15px.
- Accordion: grid `1fr | 44px`, gap 14px, py 18px, no numbers. Question Poppins 16/600. Answer 15px, lh 1.65, pb 20px.
- Contact card moves **below** the accordion: `#1F1A17`, padding 20px, gap 12px, title 17/700, full-width "Get in contact" button (48px).

## Behaviour
- Single-open accordion (opening one closes the others; clicking the open one closes it). First item open by default.
- Expand/collapse: animate `grid-template-rows` 0fr ↔ 1fr, 450ms `cubic-bezier(.2,.7,.2,1)`; icon rotate 350ms. Use `<button aria-expanded>` + `aria-controls` for accessibility.

## Tokens
Ink `#1A1614` / `#1F1A17`, orange `#FA7D54` (hover `#FFA07F`), accent text `#D2552B`, body `#4A4440`, muted `#A0958E`, dividers `#EADBD1`, on-dark text `#C9BEB7`. Fonts: Poppins 500/600/700 (headings/UI), Open Sans 400/500/600 (body). Radius 2px. Icons: Lucide `plus` (use `lucide-react`).
