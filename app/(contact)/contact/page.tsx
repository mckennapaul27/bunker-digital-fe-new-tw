import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import ContactForm from "@/components/forms/contact";
import { siteContacts } from "@/lib/site";

const OG_IMAGE_URL =
  "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png";

const OFFICE_MAP =
  "https://www.google.com/maps/search/?api=1&query=Bank%20Chambers%20Stockport%20SK1%201AR";

const channels = [
  {
    label: "Call",
    value: siteContacts[0].value,
    href: siteContacts[0].href,
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: siteContacts[1].value,
    href: siteContacts[1].href,
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Email",
    value: siteContacts[2].value,
    href: siteContacts[2].href,
    icon: Mail,
  },
  {
    label: "Office",
    value: "Bank Chambers, SK1 1AR",
    href: OFFICE_MAP,
    icon: MapPin,
    external: true,
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const title = "Contact Bunker Digital about Websites, Ads and SEO";
  const description =
    "Whether it's a question, a change to your website or something new, send us a message and we'll get back to you from Stockport.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export default function ContactPage() {
  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <section className="relative overflow-hidden bg-[#1A1614] pb-[100px] text-[#FFF6F1] lg:pb-[200px]">
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={260}
          height={246}
          aria-hidden="true"
          className="pointer-events-none absolute top-[60px] -right-[90px] w-[260px] opacity-[0.05] lg:hidden"
        />
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={460}
          height={434}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[100px] hidden w-[460px] opacity-[0.04] lg:block"
        />
        <div className="relative container mx-auto flex flex-col gap-4 px-6 pt-7 lg:grid lg:grid-cols-[minmax(0,1fr)_480px] lg:items-end lg:gap-24 lg:pt-[72px] xl:px-12">
          <div className="flex flex-col gap-4 lg:gap-[26px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5 font-heading text-[13px] font-medium text-[#B8ADA6] lg:text-sm">
                <li>
                  <Link href="/" className="hover:text-[#FFF6F1]">Home</Link>
                </li>
                <li aria-hidden="true" className="text-[#5E544E]">/</li>
                <li>
                  <span aria-current="page" className="font-semibold text-[#FA7D54]">Contact</span>
                </li>
              </ol>
            </nav>
            <h1 className="font-heading text-[2.25rem] leading-[1.1] font-bold tracking-[-0.03em] lg:text-[3.75rem] lg:leading-[1.08]">
              Get in touch
            </h1>
            <p className="max-w-[560px] font-body text-base leading-[1.6] text-[#D9CFC9] lg:text-[19px]">
              Whether it&apos;s a question, a change to your website or something new, send us a message and we&apos;ll get back to you.
            </p>
          </div>
          <ul className="grid grid-cols-1 border-t border-[#FFF6F1]/10 lg:grid-cols-2">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.label} className="border-b border-[#FFF6F1]/10">
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid min-h-14 grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-3 py-3 text-[#FFF6F1] hover:text-[#FA7D54] lg:flex lg:min-h-0 lg:flex-col lg:items-start lg:gap-1.5 lg:py-5"
                  >
                    <Icon className="size-[15px] text-[#FA7D54] lg:hidden" aria-hidden="true" />
                    <span className="flex flex-col gap-0.5 lg:gap-1.5">
                      <span className="flex items-center gap-2 font-heading text-[11px] font-semibold tracking-[0.12em] text-[#B8ADA6] uppercase lg:text-xs">
                        <Icon className="hidden size-[15px] text-[#FA7D54] lg:block" aria-hidden="true" />
                        {channel.label}
                      </span>
                      <span className="font-heading text-[15px] font-semibold lg:text-[17px]">{channel.value}</span>
                    </span>
                    <ChevronRight className="size-4 text-[#5E544E] lg:hidden" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <div className="relative z-10 flex flex-col bg-[#FFF6F1]">
        <div className="container mx-auto -mt-[60px] px-6 pb-10 lg:-mt-[130px] lg:pb-[120px] xl:px-12">
          <div className="rounded-[2px] bg-white px-5 py-7 shadow-[0_30px_60px_-30px_rgba(31,26,23,0.45)] lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-[72px] lg:px-16 lg:py-14 lg:shadow-[0_40px_80px_-40px_rgba(31,26,23,0.45)]">
            <div className="mb-[18px] flex flex-col gap-3.5 lg:mb-0">
              <h2 className="font-heading text-[23px] leading-[1.2] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[28px]">
                Send us a message
              </h2>
              <p className="font-body text-sm leading-[1.55] text-[#4A4440] lg:hidden">
                Got a project in mind? Use the{" "}
                <Link href="/discuss-project" className="border-b border-[#FA7D54] font-semibold text-[#E2643A] transition-colors hover:border-[#FFA07F] hover:text-[#FA7D54]">
                  project form
                </Link>{" "}
                instead.
              </p>
              <p className="hidden font-body text-base leading-[1.6] text-[#4A4440] lg:block">
                Got a project in mind? The{" "}
                <Link href="/discuss-project" className="border-b border-[#FA7D54] font-semibold text-[#E2643A] transition-colors hover:border-[#FFA07F] hover:text-[#FA7D54]">
                  project form
                </Link>{" "}
                gets you a tailored proposal faster.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
