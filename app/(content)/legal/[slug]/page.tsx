import { getLegalPageBySlug, getLegalPages } from "@/lib/storyblok";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { LegalPage, MetaDataComponent } from "@/lib/storyblok-types";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import LegalArticle from "@/components/legal/article";
import LegalContentsNav from "@/components/legal/contents";
import { formatLegalDate, parseLegalDocument } from "@/lib/legal-document";
import { siteCompany, siteContacts } from "@/lib/site";
import { Building2, Calendar } from "lucide-react";

interface LegalPageProps {
  params: Promise<{ slug: string }>;
}

/** Used when Storyblok meta_data has no description. 120–158 characters. */
const LEGAL_PAGE_DESCRIPTIONS: Record<string, string> = {
  "privacy-policy":
    "How Bunker Digital Limited collects, uses and protects personal data from clients and website visitors, and the rights you have over it.",
};

/** The visible heading is short. This is the document title only. */
const LEGAL_PAGE_TITLES: Record<string, string> = {
  "privacy-policy": "Privacy Policy | How Bunker Digital Uses Your Data",
};

function resolveLegalDescription(
  slug: string,
  title: string,
  cmsDescription?: string,
): string {
  const fromCms = cmsDescription?.trim();
  if (fromCms) return fromCms;

  return (
    LEGAL_PAGE_DESCRIPTIONS[slug] ??
    `${title} for Bunker Digital Limited. This page sets out how it applies to our clients and visitors to this website.`
  );
}

function getMetaData(page: LegalPage): MetaDataComponent | null {
  const metaData = page.content?.blocks?.find(
    (item): item is MetaDataComponent => item.component === "meta_data",
  );
  return metaData || null;
}

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const legalPages = await getLegalPages();
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] generateStaticParams legal", {
      count: legalPages.length,
      sample: legalPages.slice(0, 10).map((p) => p.slug),
    });
  }
  return legalPages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const legalPage = await getLegalPageBySlug(slug);

  if (!legalPage) {
    return {
      title: "Legal Page Not Found",
    };
  }

  const metaData = getMetaData(legalPage);
  const title =
    metaData?.title ||
    LEGAL_PAGE_TITLES[slug] ||
    legalPage.content?.title ||
    legalPage.name;
  const description = resolveLegalDescription(slug, title, metaData?.description);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function LegalPageComponent({ params }: LegalPageProps) {
  const { slug } = await params;
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] LegalPage fetch", { slug });
  }
  const legalPage = await getLegalPageBySlug(slug);

  if (!legalPage) {
    notFound();
  }

  const metaData = getMetaData(legalPage);
  const title = legalPage.content?.title || legalPage.name;
  const intro = resolveLegalDescription(slug, title, metaData?.description);
  const document = parseLegalDocument(legalPage.content?.body);
  const publishedAt =
    typeof legalPage.published_at === "string" ? legalPage.published_at : "";
  const updated = document.updated || (publishedAt ? formatLegalDate(publishedAt) : "");
  const email = siteContacts.find((contact) => contact.id === "email");

  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>

      <header className="relative overflow-hidden border-b border-[#F0E2D9] bg-[#FFF6F1]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pricing/bunker-mark.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-[280px] opacity-[0.07] lg:-top-[90px] lg:-right-[100px] lg:w-[460px]"
        />
        <div className="relative container mx-auto px-6 py-10 xl:px-12 lg:pt-20 lg:pb-16">
          <div className="flex max-w-[860px] flex-col gap-3.5 lg:gap-5">
            {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2" />
              Legal
            </p> */}
            <h1 className="font-heading text-[2.125rem] leading-[1.1] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[3.5rem] lg:leading-[1.08] lg:tracking-[-0.025em]">
              {title}
            </h1>
            <p className="font-body text-[15px] leading-[1.6] text-[#4A4440] lg:text-[19px]">
              {intro}
            </p>
            <p className="font-body text-[13px] text-[#6B615B] lg:hidden">
              {updated ? `Last updated ${updated} · ` : null}
              Company number {siteCompany.number}
            </p>
            <div className="mt-2 hidden flex-wrap gap-2.5 lg:flex">
              {updated ? (
                <span className="inline-flex items-center gap-2 rounded-[2px] border border-[#F0E2D9] bg-white px-3.5 py-2 font-body text-sm text-[#4A4440]">
                  <Calendar aria-hidden="true" className="size-[15px] text-[#D2552B]" />
                  Last updated {updated}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-2 rounded-[2px] border border-[#F0E2D9] bg-white px-3.5 py-2 font-body text-sm text-[#4A4440]">
                <Building2 aria-hidden="true" className="size-[15px] text-[#D2552B]" />
                Company number {siteCompany.number}
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white pt-5 pb-12 lg:pt-[88px] lg:pb-28">
        <div className="container mx-auto px-6 xl:px-12">
          <div className="grid items-start gap-2 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-24">
            {email ? <LegalContentsNav sections={document.sections} email={email} /> : null}
            <LegalArticle sections={document.sections} />
          </div>
        </div>
      </section>
    </>
  );
}
