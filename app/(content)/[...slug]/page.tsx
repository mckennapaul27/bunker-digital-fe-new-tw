import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type {
  HeroServiceComponent,
  Service,
  ServiceMetaDataComponent,
} from "@/lib/storyblok-types";
import SectionRenderer from "@/components/services/section-renderer";
import {
  locationNameFromSlug,
  locationServiceParent,
} from "@/lib/location-services";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import {
  buildBreadcrumbJsonLd,
  buildServicePageJsonLd,
  escapeJsonLd,
} from "@/lib/seo/json-ld";

interface LocationPageProps {
  params: Promise<{ slug: string[] }>;
}

// API base URL - use environment variable or fallback to production
const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001"
    : process.env.API_BASE_URL;

// Helper function to fetch location page data
async function getLocationPageBySlug(
  location: string,
  pageType: string
): Promise<Service | null> {
  try {
    const url = `${API_BASE_URL}/api/api-location-pages/by-slug/${location}/${pageType}`;
    const headers: HeadersInit = {};

    // Add authorization header if API key is provided
    if (process.env.CMS_API_KEY) {
      headers["Authorization"] = process.env.CMS_API_KEY;
    }

    const response = await fetch(url, {
      headers,
      // Cache for 1 hour in production, no cache in development
      next: {
        revalidate: process.env.NODE_ENV === "production" ? 3600 : 0,
      },
    });

    if (!response.ok) {
      console.error(
        `Failed to fetch location page: ${response.status} ${response.statusText}`
      );
      return null;
    }

    const pageData = await response.json();

    // The API returns { data: StoryblokLocationPage, meta: LocationPageMeta }
    // We need to transform it to match the Service type structure
    if (pageData.data) {
      return pageData.data as Service;
    }

    return null;
  } catch (error) {
    console.error("Error fetching location page:", error);
    return null;
  }
}

// Helper function to fetch all location pages for static generation
async function getAllLocationPages(): Promise<
  Array<{ location: string; pageType: string }>
> {
  try {
    // Keep endpoint namespace consistent with getLocationPageBySlug()
    const url = `${API_BASE_URL}/api/api-location-pages/all?pageSize=1000`;
    const headers: HeadersInit = {};

    if (process.env.CMS_API_KEY) {
      headers["Authorization"] = process.env.CMS_API_KEY;
    }

    if (process.env.NODE_ENV !== "production") {
      console.log("[link-debug] Fetching all location pages", { url });
    }

    const response = await fetch(url, {
      headers,
      next: {
        revalidate: process.env.NODE_ENV === "production" ? 3600 : 0,
      },
    });

    if (!response.ok) {
      console.error(
        `Failed to fetch all location pages: ${response.status} ${response.statusText}`
      );
      return [];
    }

    const { data: locationPages } = await response.json();

    // Extract location and pageType from slug
    return locationPages.map((page: any) => {
      const slugParts = page.slug.split("/").filter(Boolean);
      return {
        location: slugParts[0],
        pageType: slugParts[1],
      };
    });
  } catch (error) {
    console.error("Error fetching all location pages:", error);
    return [];
  }
}

// Helper function to extract meta data from service
function getMetaData(service: Service): ServiceMetaDataComponent | null {
  const metaData = service.content?.blocks?.find(
    (item): item is ServiceMetaDataComponent => item.component === "meta_data"
  );
  return metaData || null;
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

// Generate static params for all location pages at build time
export async function generateStaticParams() {
  // Skip static generation in development
  // if (process.env.NODE_ENV === "development") {
  //   return [];
  // }

  const locationPages = await getAllLocationPages();
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] generateStaticParams location pages", {
      API_BASE_URL,
      count: locationPages.length,
      sample: locationPages.slice(0, 10),
    });
  }

  return locationPages.map((page) => ({
    slug: [page.location, page.pageType],
  }));
}

// Generate metadata for the page
export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!slug || slug.length !== 2) {
    return {
      title: "Page Not Found",
    };
  }

  const [location, pageType] = slug;
  const service = await getLocationPageBySlug(location, pageType);

  if (!service) {
    return {
      title: "Page Not Found",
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

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;

  if (!slug || slug.length !== 2) {
    notFound();
  }

  const [location, pageType] = slug;
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] LocationPage fetch", {
      API_BASE_URL,
      location,
      pageType,
    });
  }
  const service = await getLocationPageBySlug(location, pageType);

  if (!service) {
    notFound();
  }

  const allBlocks = service.content?.blocks || [];
  const metaData = getMetaData(service);
  const hero = getHero(service);
  const path = `/${slug.join("/")}`;
  const pageName = metaData?.title || service.name;
  const pageDescription = metaData?.description || "";
  const serviceName = hero?.headline || service.name;
  const serviceDescription =
    metaData?.description || hero?.subheadline || "";
  const parent = locationServiceParent(pageType);
  const breadcrumb = {
    parentLabel: parent.label,
    parentHref: parent.href,
    current: locationNameFromSlug(location),
  };

  // Filter out meta_data and schema_block from sections (they're handled separately)
  const sections = allBlocks.filter(
    (block) =>
      block.component !== "meta_data" && block.component !== "schema_block"
  );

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
