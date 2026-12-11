# Handoff: Bunker Digital — Insights Index page

## Read this first
- **This replaces the existing `/insights` listing page.** Keep the existing Storyblok article fields and routing.
- **Strong guidance, not a rigid spec.** Respect the site's existing containers and breakpoints, and use native Tailwind utilities wherever possible rather than custom CSS.
- **Don't change the nav bar or footer.** They're in the mock for context only.
- `Insights Index.dc.html` is an HTML design reference (open in a browser, keep the `.js` files and `assets/` alongside). Desktop (1440) and mobile (390) sit side by side, and the category filters work. The 24px rounded corners on the mobile frame are presentation only.
- The article images are empty drop-in placeholders; use each article's featured image. `assets/paul-mckenna.png` is included, but prefer the author photo from the CMS.

## Data
- Articles: `{ slug, category, date, readTime, title, excerpt, image, author }`, newest first.
- The **newest article is featured** in the hero; the rest go in the grid.
- Categories come from the articles themselves. Each filter chip shows a count of matching articles, excluding the featured one.

## Desktop
### Hero
- `#FFF6F1`, padding 88px 120px 0, `relative`. Bunker mark top-right (about 600px, offset -140/-100px, low opacity, `aria-hidden`).
- **Intro row**: grid `1.5fr | 1fr`, gap 96px, `items-end`, pb 56px.
  - Left (gap 20px): overline "Insights" (8px orange dot, then Poppins 14/600, uppercase, tracking .14em) and H1 (Poppins 56/700, lh 1.08, tracking -0.025em, `text-balance`).
  - Right: a 44px round author photo and the line "Practical guides from **Paul McKenna**, written from real client projects." (15px, lh 1.55, `#4A4440`; the name in bold `#1A1614`).
- **Featured article card** (the whole card is a link):
  - Grid `1.25fr | 1fr`, `#1F1A17` bg, `#FFF6F1` text, radius 2px, `overflow-hidden`, shadow `0 40px 80px -48px rgba(31,26,23,.5)`. It **overlaps the next section** with `-mb-[120px]`, so the grid section has pt 184px.
  - Image side: min-h 420px, `object-cover`.
  - Text side (padding 48px, gap 18px):
    - Pills: "Latest" (`#FA7D54` / `#1F1A17`, Poppins 12/600) and the category (`rgba(255,246,241,.1)`).
    - H2: Poppins 34/700, lh 1.15, `text-balance`.
    - Excerpt: 17px, lh 1.65, `#C9BEB7`.
    - Footer pinned to the bottom (`mt-auto`, pt 20px, 1px `rgba(255,246,241,.12)` top border): a 32px author photo with "Paul McKenna · date" (14px `#E6DCD6`), and "Read article →" (Poppins 15/600, `#FA7D54`) on the right.
  - Hover: `-translate-y-1`.

### All insights
- White, padding 184px 120px 112px, gap 40px.
- **Toolbar** (`flex justify-between items-center`): H2 "All insights" (Poppins 32/700) on the left, filter chips on the right (gap 8px).
  - Chip: h-44px, px 16px, radius 2px, 1px border, Poppins 14/600, with the count at 12px and opacity .6.
  - Active: `#1F1A17` bg, `#FFF6F1` text. Inactive: white bg, `#EADBD1` border.
  - Filtering is client-side. Reflect the filter in the URL (`?category=`) so it can be shared.
- **Grid**: 3 columns, gap 24px.
- **Card** (link): white, 1px `#F0E2D9` border, radius 2px, `overflow-hidden`, flex column.
  - Image: aspect 16/9, with a category pill top-left (`#1F1A17` / `#FFF6F1`, 12px/600, offset 14px).
  - Body (padding 24px, gap 12px, `flex-1`):
    - "date · read time": 13px `#6B615B`.
    - Title: Poppins 20/700, lh 1.3, `text-pretty`.
    - Excerpt: 15px, lh 1.6, `#4A4440`, `line-clamp-3`.
    - "Read article →" pinned to the bottom (`mt-auto pt-3.5`), Poppins 14/600, with a `#D2552B` arrow.
  - Hover: `-translate-y-1.5`, shadow `0 24px 40px -24px rgba(31,26,23,.3)`, border `#FA7D54`, 350ms.
- If there are more than about 9 articles, add a "Load more" button at the bottom, using the same pattern as the Case Studies handoff.

### CTA
- `#FA7D54`, padding 96px 120px, H2 "Let's discuss your project" (Poppins 48/700), dark 60px button. Same pattern as the other pages.

## Mobile
- **Header**: `#FFF6F1`, padding 40px 20px 28px, gap 14px. Overline 12px with a 7px dot; H1 Poppins 30/700, lh 1.12. The author line is hidden on mobile.
- **Featured card**: wrapper padding 20px 20px 0. Its bg is a hard split, `linear-gradient(#FFF6F1 50%, #FFFFFF 50%)`, so the card straddles the two sections.
  - Card: `#1F1A17`, radius 2px.
  - Image h-190px.
  - Body (padding 22px, gap 12px): pills (11px), H2 Poppins 21/700, and a 26px author photo with "Paul McKenna · date" (13px). No excerpt.
- **List** (padding 32px 20px 48px, gap 16px):
  - Filter chips: a horizontal scroll row, edge-to-edge (`-mx-5 px-5`), h-44px, 13px, no counts.
  - Rows: grid `96px | 1fr`, gap 14px, padding 12px, 1px `#F0E2D9` border, radius 2px.
    - 96px square image.
    - "**Category** · date" line (12px; the category in bold `#D2552B`).
    - Title: Poppins 15/700, lh 1.3.
- **CTA**: padding 44px 20px, full-width 56px button.
- Switch at the site's existing `lg` breakpoint. Tablet can use a 2-column card grid.

## Tokens
Cream `#FFF6F1`, dark `#1F1A17` / `#1A1614`, orange `#FA7D54`, accent `#D2552B`, borders `#F0E2D9` / `#EADBD1`, body `#4A4440`, muted `#6B615B`, on-dark body `#C9BEB7` / `#E6DCD6`. Fonts: Poppins 600/700, Open Sans 400. Radius 2px. Icons: `lucide-react` ArrowRight.
