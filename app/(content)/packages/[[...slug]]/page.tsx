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
  type PackageDetailContent,
  type PackageOverviewContent,
  type PricingFlagshipContent,
  type PricingStory,
} from "@/lib/pricing";

interface PackagePageProps {
  params: Promise<{ slug?: string[] }>;
}

function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function storyMeta(story: PricingStory | null, fallback: string): Metadata {
  const content = story?.content;
  const title =
    content && "meta_title" in content && content.meta_title
      ? content.meta_title
      : content && "display_name" in content
        ? content.display_name
        : fallback;
  const description =
    content && "meta_description" in content ? content.meta_description || "" : "";
  return { title, description };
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
      title: "Guide Prices for Website, Hosting, Ads and SEO Work",
      description:
        "Guide prices for Bunker Digital website, hosting, advertising, local SEO, Google Business Profile and business email in the UK.",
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
    return <PricingIndex data={data} />;
  }

  const story = findPackageStory(data, slug);
  if (!story) notFound();

  if (story.content.component === "package_overview") {
    const overview = story as PricingStory<PackageOverviewContent>;
    return (
      <>
        <JsonLd data={overviewJsonLd(overview, data)} />
        <OverviewPage story={overview} data={data} />
      </>
    );
  }

  if (story.content.component === "package_detail") {
    const service = resolveServices(data, (story.content as PackageDetailContent).service)[0];
    if (!service) notFound();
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
      url: packagePath(story.full_slug),
    });
    return (
      <>
        <JsonLd data={jsonLd} />
        <DetailPage service={service} data={data} />
      </>
    );
  }

  if (story.content.component === "pricing_flagship") {
    const flagship = story as PricingStory<PricingFlagshipContent>;
    const price = numericPrice(flagship.content.price_gbp, "from", "one_off");
    const jsonLd = offerJsonLd({
      name: flagship.content.display_name,
      description: flagship.content.meta_description || flagship.content.positioning,
      amount: price,
      qualifier: flagship.content.price_qualifier || "from",
      billing: "one_off",
      url: packagePath(flagship.full_slug),
    });
    return (
      <>
        <JsonLd data={jsonLd} />
        <FlagshipPage story={flagship} data={data} />
      </>
    );
  }

  notFound();
}
