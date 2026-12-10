import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DetailPage,
  FlagshipPage,
  OverviewPage,
  PricingIndex,
  offerJsonLd,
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
      title: "Packages | Bunker Digital",
      description:
        "Guide prices for Bunker Digital website, hosting, advertising, local SEO, Google Business Profile and email packages.",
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
    return <OverviewPage story={story as PricingStory<PackageOverviewContent>} data={data} />;
  }

  if (story.content.component === "package_detail") {
    const service = resolveServices(data, (story.content as PackageDetailContent).service)[0];
    if (!service) notFound();
    const price = numericPrice(
      service.content.price_gbp,
      service.content.price_qualifier,
      service.content.billing_type
    );
    const jsonLd = offerJsonLd(
      service.content.display_name,
      service.content.meta_description || service.content.summary,
      price
    );
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <DetailPage service={service} data={data} />
      </>
    );
  }

  if (story.content.component === "pricing_flagship") {
    const flagship = story as PricingStory<PricingFlagshipContent>;
    const price = numericPrice(flagship.content.price_gbp, "from", "one_off");
    const jsonLd = offerJsonLd(
      flagship.content.display_name,
      flagship.content.meta_description || flagship.content.positioning,
      price
    );
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <FlagshipPage story={flagship} data={data} />
      </>
    );
  }

  notFound();
}
