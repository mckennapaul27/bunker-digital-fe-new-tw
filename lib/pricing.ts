import { cache } from "react";
import { getStoryblokVersion, storyblokClient } from "@/lib/storyblok";

export type PricingFeatureValue = {
  _uid: string;
  component: "pricing_feature_value";
  feature: string;
  label?: string;
};

export type PricingServiceContent = {
  component: "pricing_service";
  service_id: string;
  display_name: string;
  headline?: string;
  summary?: string;
  ideal_for?: string;
  positioning?: string;
  family: string;
  billing_type: "one_off" | "monthly" | "custom" | string;
  price_gbp?: string;
  price_qualifier: "from" | "exact" | "custom" | string;
  price_context?: string;
  allowance?: string;
  features?: PricingFeatureValue[];
  conditions?: string;
  detail_path?: string;
  meta_title?: string;
  meta_description?: string;
};

export type PackageOverviewContent = {
  component: "package_overview";
  display_name: string;
  introduction?: string;
  services?: string[] | string;
  show_detail_links?: boolean;
  secondary_heading?: string;
  secondary_introduction?: string;
  secondary_services?: string[] | string;
  flagships?: string[] | string;
  meta_title?: string;
  meta_description?: string;
};

export type PackageDetailContent = {
  component: "package_detail";
  service?: string;
};

export type PricingFlagshipContent = {
  component: "pricing_flagship";
  package_id: string;
  display_name: string;
  headline?: string;
  summary?: string;
  ideal_for?: string;
  positioning?: string;
  audience?: string;
  price_gbp?: string;
  price_qualifier?: string;
  included_services?: string[] | string;
  included_note?: string;
  optional_services?: string[] | string;
  optional_note?: string;
  features?: PricingFeatureValue[];
  meta_title?: string;
  meta_description?: string;
};

export type PricingContent =
  | PricingServiceContent
  | PackageOverviewContent
  | PackageDetailContent
  | PricingFlagshipContent;

export type PricingStory<T extends PricingContent = PricingContent> = {
  uuid: string;
  name: string;
  slug: string;
  full_slug: string;
  content: T;
};

export type PricingData = {
  servicesByUuid: Map<string, PricingStory<PricingServiceContent>>;
  packages: PricingStory[];
  featureLabels: Map<string, string>;
  featureOrder: string[];
};

const FAMILY_OVERVIEW: Record<string, string> = {
  website: "/packages/websites",
  hosting: "/packages/hosting",
  ads_setup: "/packages/google-ads",
  ads_management: "/packages/google-ads",
  local_seo: "/packages/local-seo",
  gbp: "/packages/google-business-profile",
  email: "/packages/business-email",
};

export const PACKAGE_OVERVIEW_ORDER = [
  "packages/websites",
  "packages/hosting",
  "packages/google-ads",
  "packages/local-seo",
  "packages/google-business-profile",
  "packages/business-email",
  "packages/growth",
];

export const QUOTE_HREF = "/discuss-project";

function storyPath(fullSlug: string) {
  return fullSlug.replace(/\/$/, "");
}

export function packagePath(fullSlug: string) {
  const path = storyPath(fullSlug).replace(/^packages\//, "");
  return path ? `/packages/${path}` : "/packages";
}

export function uuids(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string" && item.length > 0);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export function publicFeatureLabel(name: string) {
  const index = name.indexOf(": ");
  return index === -1 ? name : name.slice(index + 2);
}

export function formatGbp(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function numericPrice(price?: string, qualifier?: string, billing?: string) {
  if (qualifier === "custom" || billing === "custom" || !price) return null;
  const amount = Number(price);
  return Number.isFinite(amount) ? amount : null;
}

export function formatServicePrice(service: PricingServiceContent) {
  const amount = numericPrice(service.price_gbp, service.price_qualifier, service.billing_type);
  if (amount === null) return "Custom quote";
  const prefix = service.price_qualifier === "from" ? "From " : "";
  const suffix = service.billing_type === "monthly" ? "/month" : "";
  return `${prefix}${formatGbp(amount)}${suffix}`;
}

export function formatFlagshipPrice(flagship: PricingFlagshipContent) {
  const amount = numericPrice(flagship.price_gbp, flagship.price_qualifier, "one_off");
  if (amount === null) return "Custom quote";
  return `From ${formatGbp(amount)}`;
}

export function serviceHref(service: PricingStory<PricingServiceContent>) {
  if (service.content.detail_path) return service.content.detail_path;
  return FAMILY_OVERVIEW[service.content.family] ?? null;
}

export function resolveServices(
  data: PricingData,
  value: unknown
): PricingStory<PricingServiceContent>[] {
  return uuids(value)
    .map((uuid) => data.servicesByUuid.get(uuid))
    .filter((service): service is PricingStory<PricingServiceContent> => Boolean(service));
}

export function resolveFlagships(data: PricingData, value: unknown) {
  const byUuid = new Map(data.packages.map((story) => [story.uuid, story]));
  return uuids(value)
    .map((uuid) => byUuid.get(uuid))
    .filter(
      (story): story is PricingStory<PricingFlagshipContent> =>
        story?.content.component === "pricing_flagship"
    );
}

export type ComparisonCell =
  | { kind: "absent" }
  | { kind: "included" }
  | { kind: "text"; text: string };

export function comparisonRows(
  services: PricingStory<PricingServiceContent>[],
  data: PricingData
) {
  const used = new Set<string>();
  for (const service of services) {
    for (const feature of service.content.features || []) {
      if (feature.feature) used.add(feature.feature);
    }
  }

  return data.featureOrder
    .filter((key) => used.has(key))
    .map((key) => ({
      key,
      label: data.featureLabels.get(key) ?? key,
      cells: services.map((service): ComparisonCell => {
        const row = (service.content.features || []).find((feature) => feature.feature === key);
        if (!row) return { kind: "absent" };
        if (!row.label?.trim()) return { kind: "included" };
        return { kind: "text", text: row.label.trim() };
      }),
    }));
}

async function fetchStories<T>(startsWith: string): Promise<T[]> {
  const version = await getStoryblokVersion();
  const { data } = await storyblokClient.get("cdn/stories", {
    version,
    starts_with: startsWith,
    per_page: 100,
  });
  return (data.stories || []) as T[];
}

async function fetchFeatureEntries() {
  const version = await getStoryblokVersion();
  const rows: { name: string; value: string }[] = [];
  for (let page = 1; page < 10; page += 1) {
    const { data } = await storyblokClient.get("cdn/datasource_entries", {
      version,
      datasource: "pricing-features",
      per_page: 100,
      page,
    });
    const batch = (data.datasource_entries || []) as { name: string; value: string }[];
    rows.push(...batch);
    if (batch.length < 100) break;
  }
  return rows;
}

export const getPricingData = cache(async (): Promise<PricingData> => {
  const [services, packages, featureEntries] = await Promise.all([
    fetchStories<PricingStory<PricingServiceContent>>("catalogue/"),
    fetchStories<PricingStory>("packages/"),
    fetchFeatureEntries(),
  ]);

  return {
    servicesByUuid: new Map(services.map((service) => [service.uuid, service])),
    packages,
    featureLabels: new Map(
      featureEntries.map((entry) => [entry.value, publicFeatureLabel(entry.name)])
    ),
    featureOrder: featureEntries.map((entry) => entry.value),
  };
});

export function findPackageStory(data: PricingData, slug: string[] | undefined) {
  if (!slug?.length) return null;
  const wanted = `packages/${slug.join("/")}`;
  return data.packages.find((story) => storyPath(story.full_slug) === wanted) ?? null;
}

export function overviewStories(data: PricingData) {
  return PACKAGE_OVERVIEW_ORDER.map((path) =>
    data.packages.find(
      (story) =>
        storyPath(story.full_slug) === path && story.content.component === "package_overview"
    )
  ).filter((story): story is PricingStory<PackageOverviewContent> => Boolean(story));
}
