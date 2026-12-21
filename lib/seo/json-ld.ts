export const SITE_URL = "https://www.bunkerdigital.co.uk";
export const BUSINESS_ID = `${SITE_URL}/#bunker-digital`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BUSINESS_NAME = "BunkerDigital";
export const BUSINESS_LOGO =
  "https://a.storyblok.com/f/288302830974942/1800x1800/5a6177ec98/bunkerdigital-logo-square.png";
export const DEFAULT_OG_IMAGE =
  "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png";

export function escapeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function absoluteUrl(path: string) {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: BUSINESS_NAME,
    inLanguage: "en-GB",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function buildWebPageJsonLd(input: {
  path: string;
  name: string;
  description?: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
  };
}

export function buildBlogPostingJsonLd(input: {
  path: string;
  headline: string;
  description?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName: string;
  articleSection?: string;
  keywords?: string[];
}) {
  const url = absoluteUrl(input.path);
  const image = input.image || DEFAULT_OG_IMAGE;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    headline: input.headline,
    ...(input.description ? { description: input.description } : {}),
    image: [image],
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(input.dateModified || input.datePublished
      ? { dateModified: input.dateModified || input.datePublished }
      : {}),
    author: {
      "@type": "Person",
      name: input.authorName,
    },
    publisher: {
      "@type": "Organization",
      "@id": BUSINESS_ID,
      name: BUSINESS_NAME,
      logo: {
        "@type": "ImageObject",
        url: BUSINESS_LOGO,
      },
    },
    ...(input.articleSection ? { articleSection: input.articleSection } : {}),
    ...(input.keywords?.length ? { keywords: input.keywords } : {}),
  };
}

export function buildServicePageJsonLd(input: {
  path: string;
  pageName: string;
  pageDescription: string;
  serviceName: string;
  serviceDescription: string;
}) {
  const url = absoluteUrl(input.path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: input.pageName,
        ...(input.pageDescription
          ? { description: input.pageDescription }
          : {}),
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BUSINESS_ID },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: input.serviceName,
        ...(input.serviceDescription
          ? { description: input.serviceDescription }
          : {}),
        url,
        provider: { "@id": BUSINESS_ID },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
