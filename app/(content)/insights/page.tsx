import { getBlogPosts } from "@/lib/storyblok";
import Link from "next/link";
import type { BlogPost, MetaDataComponent } from "@/lib/storyblok-types";
import { insightCategory, insightReadTime } from "@/lib/insight-document";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import CTA from "@/components/sections/cta";
import InsightGrid from "@/components/insights/index-grid";
import {
  InsightFeatured,
  type InsightCardModel,
} from "@/components/insights/index-cards";
import type { Metadata } from "next";
import { buildWebPageJsonLd, escapeJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  title: "Practical Insights on Websites, Ads and Local Search",
  description:
    "Practical notes on websites, Google Ads, local SEO and the work of getting a small business found by nearby customers online.",
  openGraph: {
    title: "Practical Insights on Websites, Ads and Local Search",
    description:
      "Practical notes on websites, Google Ads, local SEO and the work of getting a small business found by nearby customers online.",
    images: [
      {
        url: "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png",
        width: 1200,
        height: 630,
        alt: "Bunker Digital",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.bunkerdigital.co.uk/insights",
  },
};

interface InsightsPageProps {
  searchParams: Promise<{ category?: string | string[] }>;
}

function getMetaData(post: BlogPost): MetaDataComponent | null {
  const metaData = post.content?.blocks?.find(
    (item): item is MetaDataComponent => item.component === "meta_data",
  );
  return metaData || null;
}

function formatDate(dateString?: string | null) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function toCard(post: BlogPost): InsightCardModel {
  const meta = getMetaData(post);
  return {
    slug: post.slug,
    title: post.content?.title || post.name,
    excerpt: post.content?.description || "",
    category: insightCategory(post.content?.category),
    date: formatDate(post.first_published_at || post.published_at),
    readTime: insightReadTime([
      post.content?.intro,
      post.content?.takeaways,
      post.content?.body,
    ]),
    image: post.content?.bg_image?.filename || meta?.og_image?.filename,
  };
}

function categoryHref(category?: string) {
  if (!category) return "/insights";
  return `/insights?category=${encodeURIComponent(category)}`;
}

export default async function InsightsPage({ searchParams }: InsightsPageProps) {
  const { category: categoryParam } = await searchParams;
  const requested = Array.isArray(categoryParam)
    ? categoryParam[0]
    : categoryParam;
  const posts = (await getBlogPosts()).map(toCard);
  const featured = posts[0];
  const rest = posts.slice(1);
  const categories = rest.reduce<string[]>((list, post) => {
    if (post.category && !list.includes(post.category)) list.push(post.category);
    return list;
  }, []);
  const active =
    requested && categories.includes(requested) ? requested : undefined;
  const visible = active
    ? rest.filter((post) => post.category === active)
    : rest;

  const chips = [
    { label: "All", category: undefined as string | undefined, count: rest.length },
    ...categories.map((category) => ({
      label: category,
      category,
      count: rest.filter((post) => post.category === category).length,
    })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: escapeJsonLd(
            buildWebPageJsonLd({
              path: "/insights",
              name: "Practical Insights on Websites, Ads and Local Search",
              description:
                "Practical notes on websites, Google Ads, local SEO and the work of getting a small business found by nearby customers online.",
            }),
          ),
        }}
      />
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>

      <header className="relative bg-[#FFF6F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pricing/bunker-mark.svg"
            alt=""
            className="absolute -top-[100px] -right-[140px] hidden w-[600px] opacity-[0.08] lg:block"
          />
        </div>
        <div className="container relative mx-auto px-6 pt-10 pb-7 lg:pt-[88px] lg:pb-14 xl:px-12">
          <div className="flex max-w-[760px] flex-col gap-3.5 lg:gap-5">
            {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
              <span
                aria-hidden="true"
                className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2"
              />
              Insights
            </p> */}
            <h1 className="font-heading text-[1.875rem] leading-[1.12] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.5rem] lg:leading-[1.08] lg:tracking-[-0.025em]">
              Latest insights, tips, and strategies to help your business grow
              online.
            </h1>
          </div>
        </div>
        {featured ? (
          <div className="relative z-10 bg-[linear-gradient(#FFF6F1_50%,#FFFFFF_50%)] px-6 lg:bg-transparent lg:-mb-[120px] lg:px-0">
            <div className="lg:container lg:mx-auto lg:px-6 xl:px-12">
              <InsightFeatured card={featured} />
            </div>
          </div>
        ) : null}
      </header>

      <section
        className={`relative z-0 bg-white ${
          featured ? "pt-8 lg:pt-[184px] lg:pb-28" : "py-16 lg:py-28"
        } pb-12`}
      >
        <div className="container mx-auto flex flex-col gap-6 px-6 lg:gap-10 xl:px-12">
          {posts.length === 0 ? (
            <p className="font-body text-[15px] text-[#6B615B]">
              No insights yet.
            </p>
          ) : (
            <>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
                <h2 className="font-heading text-[1.75rem] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[2rem]">
                  All insights
                </h2>
                {rest.length > 0 ? (
                  <div className="-mx-6 flex gap-2 overflow-x-auto px-6 lg:mx-0 lg:flex-wrap lg:justify-end lg:overflow-visible lg:px-0">
                    {chips.map((chip) => {
                      const selected = chip.category === active;
                      return (
                        <Link
                          key={chip.label}
                          href={categoryHref(chip.category)}
                          className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-[2px] border px-3.5 font-heading text-[13px] font-semibold lg:px-4 lg:text-sm ${
                            selected
                              ? "border-[#1F1A17] bg-[#1F1A17] text-[#FFF6F1]"
                              : "border-[#EADBD1] bg-white text-[#1A1614]"
                          }`}
                        >
                          {chip.label}
                          <span className="hidden text-xs opacity-60 lg:inline">
                            {chip.count}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
              {visible.length > 0 || active ? (
                <InsightGrid cards={visible} />
              ) : null}
            </>
          )}
        </div>
      </section>

      <CTA
        variant="dark"
        title="Let's discuss your project"
        description="We'd love to hear about your project and see how we can help you."
        primaryLinkText="Discuss your project"
        primaryHref="/discuss-project"
      />
    </>
  );
}
