# Handoff: Bunker Digital — Monthly Hosting & Maintenance subscription

Redesign of `/subscriptions/hosting-maintenance`: the sign-up page for the £25/month hosting and maintenance subscription.

## Read this first
- **Strong guidance, not a pixel spec to force in.** Respect the existing site's containers, breakpoints and layout conventions. Use native Tailwind utilities wherever possible (spacing scale, type scale, colours mapped into `tailwind.config`) rather than lots of arbitrary values / custom CSS.
- **Do not change the nav bar or footer.** They are not shown; the live ones stay as they are.
- `Hosting Subscription.dc.html` is an **HTML design reference** (inline styles, open it in a browser with `support.js` and `assets/` alongside). Rebuild it in the existing Next.js + Tailwind codebase; don't ship the HTML.
- **Desktop (1440 frame, 120px side padding)** and **Mobile (390 frame)** are shown side by side. Map these to the site's existing container and breakpoints.
- **Keep the existing registration logic.** Same form endpoint, field names, validation and post-registration flow as the live page. This is a visual redesign only.
- No breadcrumbs and no eyebrows/overlines on this page.

## Content changes from the live page
- H1 is **"Monthly hosting and maintenance"** (the live H1 says "Monthly Hosting & Email Services", which doesn't match the page).
- Intro paragraph under the H1 is new copy.
- "POC support" is written out as **"Dedicated point of contact"**.
- The "About Bunker Digital" block is **removed** and replaced with the FAQ component.
- FAQ questions and answers are new; confirm them with the client before launch.
- Privacy note under the button is new ("By registering you agree to our privacy policy", linking to `/legal/privacy-policy`).

## Page structure

### 1. Hero (dark)
**Desktop**
- bg `#1A1614`, text `#FFF6F1`, overflow hidden. Padding `80px 120px 200px` (the bottom padding makes room for the overlapping cards, which overlap by 130px).
- Watermark: `assets/bunker-mark.svg`, absolute, right -100px, top 40px, width 460px, opacity .05, `aria-hidden`.
- Grid `minmax(0,1fr) 380px`, gap 96px, `align-items:end`.
- Left: H1 Poppins 700, 56px, line-height 1.06, tracking -0.025em; intro Open Sans 19px, line-height 1.6, `#D9CFC9`, max-width 600px; 20px gap.
- Right: price block with a `rgba(255,246,241,.12)` top border, padding-top 24px. "£25" Poppins 700 64px, `#FA7D54`, tracking -0.03em; "per month" 17px `#E6DCD6`, baseline aligned.

**Mobile**
- Padding `28px 20px 100px`, gap 14px. Watermark right -90px, top 60px, 260px, opacity .05.
- H1 32px, line-height 1.1. Intro 16px. Price "£25" 44px + "per month" 15px, below the intro.

### 2. Sign-up form + "What's included" (overlapping the hero)
**Desktop wrapper**: `margin-top:-130px`, padding `0 120px 112px`, page bg cream `#FFF6F1`. Grid `minmax(0,1fr) 400px`, gap 32px, align start.

**Form card** (left)
- bg #FFF, radius 2px, shadow `0 40px 80px -40px rgba(31,26,23,.45)`.
- Body padding `56px 64px 48px`, single column, gap 32px:
  - H2 "Create your account" Poppins 700 28px; below it "Register to set up your hosting and maintenance subscription." 15px `#4A4440`.
  - **Fields, one per row, full width**, gap 22px: First name*, Last name*, Email*, Password*, Confirm password*.
- Footer: padding `24px 64px`, top border `#F0E2D9`, `space-between`: privacy note (14px `#6B615B`, link `#D2552B` underlined) on the left; primary button "Register and set up →" on the right.

**What's included card** (right, `<aside>`)
- bg #FFF, 1px `#F0E2D9` border, radius 2px, same shadow as the form card.
- Header: bg `#1F1A17`, padding `24px 28px`, title "What's included" Poppins 700 20px `#FFF6F1`; mark watermark top-right (140px, offset -40px, opacity .09).
- List: padding `8px 28px`; each row 13px vertical padding, bottom border `#F5EDE8`, 15px text, 16px orange (`#D2552B`) check icon, 12px gap.
  1. Website hosting
  2. SSL certificate
  3. Dedicated point of contact
  4. Website edits
  5. Security updates
  6. Regular backups
  7. Technical support
  8. General maintenance
- Footer row: "Monthly price" Poppins 600 15px left; "£25" Poppins 700 36px `#D2552B` + "per month" 14px `#6B615B` right. Padding `18px 28px 26px`.

**Mobile**
- Form card: margin `-60px 16px 0`, padding `28px 20px`, gap 18px, shadow `0 30px 60px -30px rgba(31,26,23,.45)`. H2 23px. Fields stacked. Full-width 56px button "Register and set up". Privacy note 13px, centred, below the button.
- What's included card: below the form, padding `28px 16px 32px` around it. Header padding `16px 18px`, title 17px. Rows 11px padding, 14px text, 14px check. Price row: "£25" 26px.

### 3. FAQ
Reuse the **FAQ 1a (Split with contact card)** component from `design_handoff_faq` exactly, with these differences on this page:
- **No overline.** Heading "Frequently asked questions", sub "Answers to common questions about our hosting and maintenance subscription."
- Section bg #FFF (it follows the cream body).
- The question rows are real `<button aria-expanded>` elements; add `aria-controls` pointing at the answer panel.
- Single-open accordion, first item open by default, `grid-template-rows` 0fr ↔ 1fr, 450ms `cubic-bezier(.2,.7,.2,1)`; plus icon rotates 45° (350ms).
- Contact card: "Still have a question?", "Speak to Paul directly. No call centres, no account handlers.", button "Get in contact" → `/contact`.

FAQ content (placeholder, confirm with the client):
1. **Is there a long-term contract?** No. The subscription is a simple monthly payment with no long-term contract.
2. **Who do I contact when I need help?** You get a dedicated point of contact who knows your website. Get in touch by phone, email or WhatsApp and you will speak to the same person each time.
3. **What counts as a website edit?** Small changes to your existing pages, such as updating text, images, prices or contact details. Larger changes like new pages or redesigns are quoted separately. *(Confirm the actual terms.)*
4. **How often is my website backed up?** Your website is backed up regularly, so it can be restored quickly if anything goes wrong.
5. **Do I have to host my website with you?** No. Hosting and maintenance is optional, and you can host your website elsewhere if you prefer.

## Form controls (same as the Contact pages)
- **Label**: Poppins 600 14px, 8px above the field. Required asterisk `#D2552B` (`aria-hidden`; use `required` on the input).
- **Input**: 52px high, padding `0 16px`, `1px solid #E0D3CA`, radius 2px, bg #FFF, Open Sans 16px. Placeholder `#9A8F88`. Focus: border `#FA7D54` + `box-shadow: 0 0 0 3px rgba(250,125,84,.18)`.
- Autocomplete: `given-name`, `family-name`, `email`, `new-password` (both password fields).
- **Primary button**: bg `#FA7D54`, text `#1F1A17`, Poppins 600 16px, radius 2px, 60px high desktop / 56px full-width mobile. Hover `#FF946F`. Arrow icon gap 12px.
- Show the site's existing inline validation and error styling (e.g. passwords not matching).

## Breakpoints (suggested)
- **≥1200px**: desktop layout.
- **900–1199px**: the hero grid stacks (price below the intro); the What's included card moves below the form card; the FAQ stacks with the contact card below the accordion.
- **<900px**: mobile layout.

## Accessibility
- One H1. "Create your account", "What's included" and "Frequently asked questions" are H2s.
- Every input has a `<label for>`. The form is a real `<form>` with a submit `<button>`.
- Decorative watermark and icons are `aria-hidden`.
- Touch targets at least 44px.

## Tokens
- **Dark**: `#1A1614` (hero), `#1F1A17` (dark card headers, contact card)
- **Cream**: `#FFF6F1` (body bg); white `#FFFFFF`
- **Orange**: `#FA7D54` (price on dark, button), hover `#FF946F` / `#FFA07F`; accent text on light `#D2552B`
- **Borders**: `#E0D3CA` (inputs), `#F0E2D9` (cards, dividers), `#F5EDE8` (list rows), `#EADBD1` (FAQ dividers)
- **Text**: body `#4A4440`, muted `#6B615B`, on dark `#D9CFC9` / `#E6DCD6` / `#C9BEB7`
- **Fonts**: Poppins 500/600/700 (headings, UI), Open Sans 400/500/600 (body)
- **Radius**: 2px everywhere

## Assets
- `assets/bunker-mark.svg` (watermark). Use the site's existing copy if there is one.
- Icons: Lucide `check`, `arrow-right`, `plus` (use `lucide-react`). Inline SVGs in the reference.

## Files
- `Hosting Subscription.dc.html`: the design reference (desktop + mobile).
- `support.js`: needed to open the reference in a browser.
- `assets/`: the watermark mark.
