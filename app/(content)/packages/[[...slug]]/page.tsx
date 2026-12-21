import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DetailPage,
  FlagshipPage,
  OverviewPage,
  PricingIndex,
  offerJsonLd,
  overviewJsonLd,
} from "@/components/pricing/pricing-view";
import {
  findPackageStory,
  getPricingData,
  numericPrice,
  packagePath,
  resolveServices,
  uuids,
  type PackageDetailContent,
  type PackageOverviewContent,
  type PricingData,
  type PricingFlagshipContent,
  type PricingServiceContent,
  type PricingStory,
} from "@/lib/pricing";
import {
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  escapeJsonLd,
} from "@/lib/seo/json-ld";

interface PackagePageProps {
  params: Promise<{ slug?: string[] }>;
}

const PACKAGES_INDEX_TITLE =
  "Guide Prices for Website, Hosting, Ads and SEO Work";
const PACKAGES_INDEX_DESCRIPTION =
  "Guide prices for Bunker Digital website, hosting, advertising, local SEO, Google Business Profile and business email in the UK.";

function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: escapeJsonLd(data),
      }}
    />
  );
}

function storyTitle(story: PricingStory | null, fallback: string) {
  const content = story?.content;
  if (content && "meta_title" in content && content.meta_title) {
    return content.meta_title;
  }
  if (content && "display_name" in content) {
    return content.display_name;
  }
  return fallback;
}

function storyDescription(story: PricingStory | null) {
  const content = story?.content;
  return content && "meta_description" in content
    ? content.meta_description || ""
    : "";
}

function storyMeta(story: PricingStory | null, fallback: string): Metadata {
  return {
    title: storyTitle(story, fallback),
    description: storyDescription(story),
  };
}

function overviewForService(
  data: PricingData,
  service: PricingStory<PricingServiceContent>,
) {
  return data.packages.find(
    (story): story is PricingStory<PackageOverviewContent> => {
      if (story.content.component !== "package_overview") return false;
      const content = story.content;
      return [
        ...uuids(content.services),
        ...uuids(content.secondary_services),
      ].includes(service.uuid);
    },
  );
}

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") return [];
  const data = await getPricingData();
  return data.packages.map((story) => ({
    slug: packagePath(story.full_slug).replace(/^\/packages\//, "").split("/"),
  }));
}

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) {
    return {
      title: PACKAGES_INDEX_TITLE,
      description: PACKAGES_INDEX_DESCRIPTION,
    };
  }
  const data = await getPricingData();
  const story = findPackageStory(data, slug);
  if (!story) return { title: "Package not found" };

  if (story.content.component === "package_detail") {
    const service = resolveServices(data, (story.content as PackageDetailContent).service)[0];
    return storyMeta(service ?? null, "Website package");
  }
  return storyMeta(story, "Package");
}

export default async function PackagePage({ params }: PackagePageProps) {
  const { slug } = await params;
  const data = await getPricingData();

  if (!slug?.length) {
    return (
      <>
        <JsonLd
          data={buildWebPageJsonLd({
            path: "/packages",
            name: PACKAGES_INDEX_TITLE,
            description: PACKAGES_INDEX_DESCRIPTION,
          })}
        />
        <PricingIndex data={data} />
      </>
    );
  }

  const story = findPackageStory(data, slug);
  if (!story) notFound();

  if (story.content.component === "package_overview") {
    const overview = story as PricingStory<PackageOverviewContent>;
    const path = packagePath(overview.full_slug);
    return (
      <>
        <JsonLd
          data={buildWebPageJsonLd({
            path,
            name: storyTitle(overview, "Package"),
            description: storyDescription(overview),
          })}
        />
        <JsonLd data={overviewJsonLd(overview, data)} />
        <JsonLd
          data={buildBreadcrumbJsonLd([
            { name: "Packages", path: "/packages" },
            { name: overview.content.display_name, path },
          ])}
        />
        <OverviewPage story={overview} data={data} />
      </>
    );
  }

  if (story.content.component === "package_detail") {
    const service = resolveServices(data, (story.content as PackageDetailContent).service)[0];
    if (!service) notFound();
    const path = packagePath(story.full_slug);
    const overview = overviewForService(data, service);
    const parentHref = overview
      ? packagePath(overview.full_slug)
      : "/packages/websites";
    const parentLabel = overview?.content.display_name || "Website packages";
    const price = numericPrice(
      service.content.price_gbp,
      service.content.price_qualifier,
      service.content.billing_type
    );
    const jsonLd = offerJsonLd({
      name: service.content.display_name,
      description: service.content.meta_description || service.content.summary,
      amount: price,
      qualifier: service.content.price_qualifier,
      billing: service.content.billing_type,
      url: path,
    });
    return (
      <>
        <JsonLd
          data={buildWebPageJsonLd({
            path,
            name: storyTitle(service, "Website package"),
            description: storyDescription(service),
          })}
        />
        <JsonLd data={jsonLd} />
        <JsonLd
          data={buildBreadcrumbJsonLd([
            { name: "Packages", path: "/packages" },
            { name: parentLabel, path: parentHref },
            { name: service.content.display_name, path },
          ])}
        />
        <DetailPage service={service} data={data} />
      </>
    );
  }

  if (story.content.component === "pricing_flagship") {
    const flagship = story as PricingStory<PricingFlagshipContent>;
    const path = packagePath(flagship.full_slug);
    const price = numericPrice(flagship.content.price_gbp, "from", "one_off");
    const jsonLd = offerJsonLd({
      name: flagship.content.display_name,
      description: flagship.content.meta_description || flagship.content.positioning,
      amount: price,
      qualifier: flagship.content.price_qualifier || "from",
      billing: "one_off",
      url: path,
    });
    return (
      <>
        <JsonLd
          data={buildWebPageJsonLd({
            path,
            name: storyTitle(flagship, "Package"),
            description: storyDescription(flagship),
          })}
        />
        <JsonLd data={jsonLd} />
        <JsonLd
          data={buildBreadcrumbJsonLd([
            { name: "Packages", path: "/packages" },
            { name: "Business growth packages", path: "/packages/growth" },
            { name: flagship.content.display_name, path },
          ])}
        />
        <FlagshipPage story={flagship} data={data} />
      </>
    );
  }

  notFound();
}
