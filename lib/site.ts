/** Shared contact details and review proof. CTA variants read these instead of the blok. */
export type SiteContact = {
  id: "phone" | "whatsapp" | "email";
  label: string;
  short: string;
  value: string;
  href: string;
};

export const siteContacts: SiteContact[] = [
  {
    id: "phone",
    label: "Call",
    short: "Call",
    value: "0161 383 8568",
    href: "tel:01613838568",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    short: "WhatsApp",
    value: "+44 7935 157365",
    href: "https://wa.me/447935157365",
  },
  {
    id: "email",
    label: "Email",
    short: "Email",
    value: "info@bunkerdigital.co.uk",
    href: "mailto:info@bunkerdigital.co.uk",
  },
];

export const siteCompany = {
  legalName: "BUNKER DIGITAL LIMITED",
  number: "16762590",
};

export const siteProof = {
  google: {
    logo: "/google-logo.svg",
    logoWidth: 67,
    logoHeight: 22,
    alt: "Google",
    href: "https://share.google/hX5oMeXYfwTH0eK2r",
    desktop: "Rated 5.0 from 26 reviews",
    mobile: "Rated 5.0 on Google from 26 reviews",
    score: "5.0",
    reviewCount: 26,
    detail: "26 Google reviews",
    mobileRest: "from 26 reviews",
    showStars: true,
  },
  bark: {
    logo: "/bark-logo.svg",
    logoWidth: 56,
    logoHeight: 24,
    alt: "Bark",
    href: "https://www.bark.com/en/gb/b/bunkerdigital/Xo0AX/",
    desktop: "30+ verified hires",
    mobile: "30+ verified hires on Bark",
    score: "30+ hires",
    detail: "Verified Bark Professional",
    mobileScore: "30+",
    mobileRest: "verified hires",
    showStars: false,
  },
};
