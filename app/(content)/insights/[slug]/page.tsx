import { getBlogPostBySlug, getBlogPosts } from "@/lib/storyblok";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";
import type {
  BlogPost,
  MetaDataComponent,
  CTAComponent,
} from "@/lib/storyblok-types";
import { caseStudyHeadings } from "@/lib/case-study-document";
import { insightCategory, insightReadTime } from "@/lib/insight-document";
import CTA from "@/components/sections/cta";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import AuthorBox, { AUTHOR, AuthorPhoto } from "@/components/insights/author-box";
import InsightRail from "@/components/insights/rail";
import ReadingProgress from "@/components/insights/progress";
import InsightTakeaways from "@/components/insights/takeaways";
import ShareLinks, { shareItemClass } from "@/components/insights/share-links";
import CopyLink from "@/components/insights/copy-link";
import { jetbrains } from "@/components/insights/font";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ChevronRight, Clock } from "lucide-react";
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  escapeJsonLd,
} from "@/lib/seo/json-ld";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function getMetaData(post: BlogPost): MetaDataComponent | null {
  const metaData = post.content?.blocks?.find(
    (item): item is MetaDataComponent => item.component === "meta_data",
  );
  return metaData || null;
}

function getCTA(post: BlogPost): CTAComponent | null {
  const cta = post.content?.blocks?.find(
    (item): item is CTAComponent => item.component === "cta",
  );
  return cta || null;
}

function formatDateForSchema(dateString?: string | null): string {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    return date.toISOString();
  } catch {
    return "";
  }
}

function formatDisplayDate(dateString?: string | null) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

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

function categoryHref(category?: string) {
  if (!category) return "/insights";
  return `/insights?category=${encodeURIComponent(category)}`;
}

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const blogPosts = await getBlogPosts();
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] generateStaticParams insights", {
      count: blogPosts.length,
      sample: blogPosts.slice(0, 10).map((p) => p.slug),
    });
  }
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blogPost = await getBlogPostBySlug(slug);

  if (!blogPost) {
    return {
      title: "Blog Post Not Found",
    };
  }

  const metaData = getMetaData(blogPost);
  const title = metaData?.title || blogPost.content?.title || blogPost.name;
  const description =
    metaData?.description || blogPost.content?.description || "";
  const ogImage =
    metaData?.og_image?.filename || blogPost.content?.bg_image?.filename;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [],
      type: "article",
      publishedTime:
        blogPost.first_published_at || blogPost.published_at || undefined,
      modifiedTime:
        blogPost.published_at || blogPost.first_published_at || undefined,
      authors: ["Paul McKenna"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] BlogPostPage fetch", { slug });
  }
  const blogPost = await getBlogPostBySlug(slug);

  if (!blogPost) {
    notFound();
  }

  const metaData = getMetaData(blogPost);
  const cta = getCTA(blogPost);
  const title = blogPost.content?.title || blogPost.name;
  const description = blogPost.content?.description || "";
  const category = insightCategory(blogPost.content?.category);
  const featuredImage = blogPost.content?.bg_image?.filename;
  const ogImage = metaData?.og_image?.filename || featuredImage;
  const publishedAt = blogPost.first_published_at || blogPost.published_at;
  const updatedAt = blogPost.published_at || blogPost.first_published_at;
  const displayDate = formatDisplayDate(publishedAt);
  const readTime = insightReadTime([
    blogPost.content?.intro,
    blogPost.content?.takeaways,
    blogPost.content?.body,
  ]);
  const headings = caseStudyHeadings(blogPost.content?.body);
  const path = `/insights/${slug}`;
  const shareUrl = `https://www.bunkerdigital.co.uk${path}`;
  const pageName = metaData?.title || title;
  const pageDescription = metaData?.description || description;
  const breadcrumbs = [
    { name: "Insights", path: "/insights" },
    ...(category ? [{ name: category, path: categoryHref(category) }] : []),
    { name: title, path },
  ];

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          path,
          name: pageName,
          description: pageDescription,
        })}
      />
      <JsonLd
        data={buildBlogPostingJsonLd({
          path,
          headline: title,
          description: pageDescription,
          image: ogImage,
          datePublished: formatDateForSchema(publishedAt),
          dateModified: formatDateForSchema(updatedAt),
          authorName: AUTHOR.name,
          articleSection: category || "Insights",
          keywords: category ? [category] : [],
        })}
      />
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <ReadingProgress headings={headings} />

      <header className="relative bg-[#FFF6F1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pricing/bunker-mark.svg"
            alt=""
            className="absolute -top-20 -right-[120px] hidden w-[520px] opacity-[0.08] lg:block"
          />
        </div>
        <div className="container relative mx-auto px-6 pt-9 xl:px-12 lg:pt-[72px]">
          <div className="flex max-w-[900px] flex-col gap-4 lg:gap-6">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-1.5 text-[13px] text-[#8A7F78] lg:gap-2 lg:text-sm"
            >
              <Link href="/insights" className="shrink-0 hover:text-[#4A4440]">
                Insights
              </Link>
              {category ? (
                <>
                  <ChevronRight className="size-3 shrink-0 lg:size-3.5" aria-hidden="true" />
                  <Link
                    href={categoryHref(category)}
                    className="shrink-0 hover:text-[#4A4440]"
                  >
                    {category}
                  </Link>
                </>
              ) : null}
              <ChevronRight className="size-3 shrink-0 lg:size-3.5" aria-hidden="true" />
              <span aria-current="page" className="truncate text-[#4A4440]">
                {title}
              </span>
            </nav>
            <h1 className="font-heading text-[1.875rem] leading-[1.12] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.5rem] lg:leading-[1.08] lg:tracking-[-0.025em]">
              {title}
            </h1>
            {description ? (
              <p className="max-w-[760px] font-body text-base leading-[1.6] text-[#4A4440] lg:text-xl">
                {description}
              </p>
            ) : null}
            <div className="flex items-center gap-3 pb-7 lg:gap-5 lg:pb-12">
              <AuthorPhoto className="size-9 lg:size-11" />
              <div className="flex min-w-0 flex-col">
                <span className="font-heading text-sm font-semibold text-[#1A1614] lg:text-[15px]">
                  {AUTHOR.name}
                </span>
                <span className="font-body text-xs text-[#6B615B] lg:hidden">
                  {[displayDate, readTime].filter(Boolean).join(" · ")}
                </span>
                <span className="hidden font-body text-[13px] text-[#6B615B] lg:inline">
                  {AUTHOR.role}
                </span>
              </div>
              <span className="hidden h-8 w-px bg-[#EADBD1] lg:block" aria-hidden="true" />
              {displayDate ? (
                <span className="hidden items-center gap-2 font-body text-sm text-[#4A4440] lg:flex">
                  <Calendar className="size-4 text-[#D2552B]" aria-hidden="true" />
                  {displayDate}
                </span>
              ) : null}
              <span className="hidden items-center gap-2 font-body text-sm text-[#4A4440] lg:flex">
                <Clock className="size-4 text-[#D2552B]" aria-hidden="true" />
                {readTime}
              </span>
            </div>
          </div>
        </div>
        {featuredImage ? (
          <div className="relative z-10 h-[200px] lg:-mb-40 lg:h-[440px]">
            <div className="relative h-full lg:container lg:mx-auto lg:px-6 xl:px-12">
            <div className="relative h-full overflow-hidden lg:rounded-[2px] lg:shadow-[0_40px_80px_-48px_rgba(31,26,23,0.45)]">
              <Image
                src={featuredImage}
                alt={title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
                unoptimized={featuredImage.includes("a.storyblok.com")}
              />
            </div>
            </div>
          </div>
        ) : null}
      </header>

      <section
        className={`relative z-0 bg-white ${jetbrains.variable} ${
          featuredImage ? "py-8 lg:pt-[232px] lg:pb-28" : "py-10 lg:py-28"
        }`}
      >
        <div className="container mx-auto px-6 xl:px-12">
          <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-16">
            <InsightRail headings={headings} shareUrl={shareUrl} shareTitle={title} />
            <article className="min-w-0 max-w-[720px]">
              <div className="flex flex-col gap-4 lg:gap-[22px]">
                {blogPost.content?.intro
                  ? renderStoryblokRichText({
                      content: blogPost.content.intro,
                      variant: "insight-lead",
                    })
                  : null}
                {blogPost.content?.takeaways ? (
                  <InsightTakeaways content={blogPost.content.takeaways} />
                ) : null}
                {blogPost.content?.body
                  ? renderStoryblokRichText({
                      content: blogPost.content.body,
                      variant: "insight",
                    })
                  : null}
              </div>
              <div className="mt-8 flex flex-col gap-3 lg:hidden">
                <span className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#8A7F78] uppercase">
                  Share this insight
                </span>
                <ShareLinks
                  url={shareUrl}
                  title={title}
                  layout="grid"
                  copy={
                    <CopyLink url={shareUrl} className={shareItemClass("grid")} />
                  }
                />
              </div>
              <AuthorBox />
            </article>
          </div>
        </div>
      </section>

      <CTA
        variant="dark"
        title={cta?.title || "Let's discuss your project"}
        description={
          cta?.description ||
          "We'd love to hear about your project and see how we can help you."
        }
        primaryLinkText={cta?.link_text || "Discuss your project"}
        primaryHref={cta?.href || "/discuss-project"}
        secondaryLinkText={cta?.secondary_link_text}
        secondaryHref={cta?.secondary_href}
        highlight={cta?.highlight}
      />
    </>
  );
}
