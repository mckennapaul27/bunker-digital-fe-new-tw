import {
  getPaymentSetupPageBySlug,
  getPaymentSetupPages,
} from "@/lib/storyblok";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type {
  PaymentSetupPage,
  PaymentMetaDataComponent,
  PaymentHeaderComponent,
  PaymentBlockComponent,
} from "@/lib/storyblok-types";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import SubscriptionSignup from "@/components/subscriptions/signup-page";
import FAQ from "@/components/faqs/faq";
import {
  HOSTING_FAQ,
  HOSTING_FORM_INTRO,
  HOSTING_INCLUDED,
  HOSTING_INTRO,
  HOSTING_SUBSCRIPTION_SLUG,
  HOSTING_TITLE,
} from "@/components/subscriptions/hosting-content";
import { richTextListItems } from "@/lib/rich-text-list";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/auth-helpers";

interface PaymentPageProps {
  params: Promise<{ slug: string }>;
}

// Helper function to extract meta data from payment page
function getMetaData(page: PaymentSetupPage): PaymentMetaDataComponent | null {
  const metaData = page.content?.blocks?.find(
    (item): item is PaymentMetaDataComponent => item.component === "meta_data"
  );
  return metaData || null;
}

// Generate static params for all payment pages at build time
export async function generateStaticParams() {
  // Skip static generation in development
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const pages = await getPaymentSetupPages();
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] generateStaticParams subscriptions", {
      count: pages.length,
      sample: pages.slice(0, 10).map((p) => p.slug),
    });
  }
  return pages.map((page) => ({
    slug: page.slug,
  }));
}

// Generate metadata for the page
export async function generateMetadata({
  params,
}: PaymentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPaymentSetupPageBySlug(slug);

  if (!page) {
    return {
      title: "Page Not Found",
    };
  }

  const metaData = getMetaData(page);

  const title = metaData?.title || page.name;
  const description = metaData?.description || "";
  // Use default OG image as specified
  const ogImage =
    "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png";

  return {
    title,
    description,
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function PaymentPage({ params }: PaymentPageProps) {
  const { slug } = await params;
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] PaymentPage fetch", { slug });
  }
  const page = await getPaymentSetupPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const blocks = page.content?.blocks || [];
  const header = blocks.find(
    (block): block is PaymentHeaderComponent => block.component === "header"
  );
  const payment = blocks.find(
    (block): block is PaymentBlockComponent => block.component === "payment_block"
  );
  const isHosting = slug === HOSTING_SUBSCRIPTION_SLUG;
  const session = await getServerSession(authOptions);

  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <SubscriptionSignup
        slug={slug}
        title={
          isHosting
            ? HOSTING_TITLE
            : header?.title || payment?.title || page.name
        }
        intro={isHosting ? HOSTING_INTRO : payment?.description || ""}
        formIntro={
          isHosting
            ? HOSTING_FORM_INTRO
            : "Register to set up your subscription."
        }
        amount={payment?.amount || "0"}
        currency={payment?.currency || "GBP"}
        productId={payment?.product_id || ""}
        included={
          isHosting ? HOSTING_INCLUDED : richTextListItems(payment?.items)
        }
        signedIn={
          session?.user?.email
            ? {
                email: session.user.email,
                firstName: session.user.firstName,
              }
            : null
        }
      />
      {isHosting ? (
        <FAQ
          faqs={HOSTING_FAQ}
          heading="Frequently asked questions"
          subheading="Answers to common questions about our hosting and maintenance subscription."
          overline=""
          contactNote="Speak to Paul directly. No call centres, no account handlers."
          ctaHref="/contact"
        />
      ) : null}
    </>
  );
}
