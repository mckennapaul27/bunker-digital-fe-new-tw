import { getServiceBySlug, getServices } from "@/lib/storyblok";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type {
  HeroServiceComponent,
  Service,
  ServiceMetaDataComponent,
  SchemaBlockComponent,
} from "@/lib/storyblok-types";
import SectionRenderer from "@/components/services/section-renderer";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import {
  buildBreadcrumbJsonLd,
  buildServicePageJsonLd,
  escapeJsonLd,
} from "@/lib/seo/json-ld";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

// Helper function to extract meta data from service
function getMetaData(service: Service): ServiceMetaDataComponent | null {
  const metaData = service.content?.blocks?.find(
    (item): item is ServiceMetaDataComponent => item.component === "meta_data"
  );
  return metaData || null;
}

// Helper function to extract schema block from service
function getSchemaBlock(service: Service): SchemaBlockComponent | null {
  const schemaBlock = service.content?.blocks?.find(
    (item): item is SchemaBlockComponent => item.component === "schema_block"
  );
  return schemaBlock || null;
}

function getHero(service: Service): HeroServiceComponent | null {
  const hero = service.content?.blocks?.find(
    (item): item is HeroServiceComponent => item.component === "hero_service"
  );
  return hero || null;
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

// Generate static params for all services at build time
export async function generateStaticParams() {
  // Skip static generation in development
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const services = await getServices();
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] generateStaticParams services", {
      count: services.length,
      sample: services.slice(0, 10).map((s) => s.slug),
    });
  }
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Generate metadata for the page
export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const metaData = getMetaData(service);

  const title = metaData?.title || service.name;
  const description = metaData?.description || "";
  const ogImage = metaData?.og_image?.filename;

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
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] ServicePage fetch", { slug });
  }
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const allBlocks = service.content?.blocks || [];
  const schemaBlock = getSchemaBlock(service);
  const metaData = getMetaData(service);
  const hero = getHero(service);
  const path = `/services/${slug}`;
  const pageName = metaData?.title || service.name;
  const pageDescription = metaData?.description || "";
  const serviceName = hero?.headline || service.name;
  const serviceDescription =
    metaData?.description || hero?.subheadline || "";
  const breadcrumb = {
    parentLabel: "Services",
    parentHref: "/services",
    current: service.name,
  };

  // Filter out meta_data and schema_block from sections (they're handled separately)
  const sections = allBlocks.filter(
    (block) =>
      block.component !== "meta_data" && block.component !== "schema_block"
  );

  // Parse and stringify JSON-LD to ensure valid formatting
  let schemaBlockJsonLd: object | string | null = null;
  if (schemaBlock?.json_ld) {
    try {
      schemaBlockJsonLd = JSON.parse(schemaBlock.json_ld) as object;
    } catch (error) {
      console.error("Invalid JSON-LD in schema_block:", error);
      schemaBlockJsonLd = schemaBlock.json_ld;
    }
  }

  return (
    <>
      <JsonLd
        data={buildServicePageJsonLd({
          path,
          pageName,
          pageDescription,
          serviceName,
          serviceDescription,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: breadcrumb.parentLabel, path: breadcrumb.parentHref },
          { name: breadcrumb.current, path },
        ])}
      />
      {schemaBlockJsonLd && typeof schemaBlockJsonLd === "object" ? (
        <JsonLd data={schemaBlockJsonLd} />
      ) : null}
      {typeof schemaBlockJsonLd === "string" ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: schemaBlockJsonLd.replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <SectionRenderer
        sections={sections}
        pagePath={path}
        breadcrumb={breadcrumb}
      />
    </>
  );
}
