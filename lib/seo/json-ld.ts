export const SITE_URL = "https://www.bunkerdigital.co.uk";
export const BUSINESS_ID = `${SITE_URL}/#bunker-digital`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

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
    name: "BunkerDigital",
    inLanguage: "en-GB",
    publisher: { "@id": BUSINESS_ID },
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
