import type { MetadataRoute } from "next";

const siteUrl = "https://www.bunkerdigital.co.uk";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/dashboard",
        "/auth",
        "/api",
        "/payment",
        "/subscriptions",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
