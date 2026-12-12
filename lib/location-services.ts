export type LocationServiceParent = {
  label: string;
  href: string;
};

const LOCATION_SERVICE_PARENTS: Record<string, LocationServiceParent> = {
  "web-design": {
    label: "Web design",
    href: "/services/affordable-web-design-for-small-business",
  },
  "google-ads-agency": {
    label: "Google Ads",
    href: "/services/google-ads-agency-for-small-business",
  },
  "google-ads-management-agency": {
    label: "Google Ads",
    href: "/services/google-ads-agency-for-small-business",
  },
};

export function locationServiceParent(pageType: string): LocationServiceParent {
  return (
    LOCATION_SERVICE_PARENTS[pageType] ?? {
      label: "Services",
      href: "/services",
    }
  );
}

export function locationNameFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
