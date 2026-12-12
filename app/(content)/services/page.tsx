import { getServices, getServicesIndex } from "@/lib/storyblok";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import ServicesIndex from "@/components/services/services-index";

const OG_IMAGE =
  "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getServicesIndex();
  const title = page?.content.meta_title || "Services | Bunker Digital";
  const description =
    page?.content.meta_description ||
    page?.content.intro ||
    "Websites, advertising, local search and the systems behind them, from one team.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
    alternates: {
      canonical: "https://www.bunkerdigital.co.uk/services",
    },
  };
}

export default async function ServicesPage() {
  const [page, services] = await Promise.all([getServicesIndex(), getServices()]);

  if (!page || page.content.component !== "services_index") {
    notFound();
  }

  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <ServicesIndex page={page.content} services={services} />
    </>
  );
}
