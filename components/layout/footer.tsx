"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Star } from "lucide-react";
import WhatsAppIcon from "@/components/icons/whatsapp";
import { siteCompany, siteContacts, siteProof } from "@/lib/site";

const services = [
  {
    name: "Affordable Web Design for Small Business",
    href: "/services/affordable-web-design-for-small-business",
  },
  {
    name: "Website Management and Maintenance",
    href: "/services/website-management-and-maintenance",
  },
  {
    name: "Google Ads Agency for Small Business",
    href: "/services/google-ads-agency-for-small-business",
  },
  {
    name: "Bing Advertising Experts for Small Business",
    href: "/services/bing-advertising-experts-for-small-business",
  },
  {
    name: "SEO for Small Business",
    href: "/services/seo-for-small-business",
  },
  {
    name: "Custom Software for Small Business",
    href: "/services/custom-software-for-small-business",
  },
  {
    name: "Managed IT Services for Small Business",
    href: "/services/managed-it-services-for-small-business",
  },
];

const company = [
  { name: "About", href: "/about" },
  { name: "Case studies", href: "/case-studies" },
  { name: "Recent work", href: "/work" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Insights", href: "/insights" },
];

const getStarted = [
  { name: "Discuss your project", href: "/discuss-project" },
  { name: "Web design packages", href: "/packages/websites" },
  { name: "Business growth packages", href: "/packages/growth" },
  { name: "Hosting and maintenance packages", href: "/packages/hosting" },
  { name: "Google Ads packages", href: "/packages/google-ads" },
  { name: "Local SEO packages", href: "/packages/local-seo" },
  {
    name: "Google Business Profile packages",
    href: "/packages/google-business-profile",
  },
  { name: "Business email packages", href: "/packages/business-email" },
  { name: "Contact", href: "/contact" },
];

const linkClass =
  "inline-flex  items-center font-body text-sm leading-normal text-[#D9CFC9] transition-colors hover:text-[#FA7D54] lg:min-h-0";

function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

function LinkGroup({
  label,
  links,
}: {
  label: string;
  links: { name: string; href: string }[];
}) {
  return (
    <nav aria-label={label} className="flex flex-col gap-1 lg:gap-3">
      <h3 className="mb-2 font-heading text-base font-bold text-[#FFF6F1] lg:mb-[18px]">
        {label}
      </h3>
      <ul className="flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-50 bg-[#1A1614]">
      <div className="container mx-auto px-6 pt-12 lg:pt-[88px] xl:px-12">
        <div className="grid gap-8 pb-8 lg:grid-cols-3 lg:gap-12 lg:pb-16 xl:grid-cols-[320px_minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,1.3fr)]">
          <div className="flex flex-col gap-5 lg:col-span-3 lg:gap-6 xl:col-span-1">
            <Image
              src="/bunker-digital-logo-1.svg"
              alt="Bunker Digital"
              width={218}
              height={34}
              className="h-auto w-[190px] lg:w-[218px]"
            />
            <p className="font-body text-sm leading-[1.65] text-[#D9CFC9] lg:text-[15px]">
              BunkerDigital.co.uk is an independent web design and digital
              marketing agency, based in Stockport and proudly serving small and
              local businesses across the UK.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-[#D9CFC9] lg:gap-3.5 lg:text-[15px]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 size-[18px] shrink-0 text-[#FA7D54]"
                  aria-hidden="true"
                />
                <span>
                  Bank Chambers
                  <br />
                  Stockport SK1 1AR
                </span>
              </li>
              <li>
                <a
                  href={siteContacts[0].href}
                  className="inline-flex  items-center gap-3 transition-colors hover:text-[#FA7D54] lg:min-h-0"
                >
                  <Phone
                    className="size-[18px] shrink-0 text-[#FA7D54]"
                    aria-hidden="true"
                  />
                  {siteContacts[0].value}
                </a>
              </li>
              <li>
                <a
                  href={siteContacts[2].href}
                  className="inline-flex  items-center gap-3 transition-colors hover:text-[#FA7D54] lg:min-h-0"
                >
                  <Mail
                    className="size-[18px] shrink-0 text-[#FA7D54]"
                    aria-hidden="true"
                  />
                  {siteContacts[2].value}
                </a>
              </li>
              <li>
                <a
                  href={siteContacts[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex  items-center gap-3 transition-colors hover:text-[#FA7D54] lg:min-h-0"
                >
                  <WhatsAppIcon className="size-[18px] shrink-0 text-[#25D366]" />
                  WhatsApp {siteContacts[1].value}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-8 border-t border-[#FFF6F1]/10 pt-8 lg:contents lg:border-0 lg:pt-0">
            <LinkGroup label="Services" links={services} />
            <LinkGroup label="Company" links={company} />
            <LinkGroup label="Get started" links={getStarted} />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#FFF6F1]/10 py-6 lg:flex-row lg:items-center lg:justify-between lg:py-7">
          <div className="flex flex-wrap items-center gap-4 lg:gap-10">
            <a
              href={siteProof.google.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-wrap items-center gap-2.5"
            >
              <Image
                src={siteProof.google.logo}
                alt={siteProof.google.alt}
                width={67}
                height={22}
                className="h-5 w-auto lg:h-[22px]"
              />
              {/* <span className="flex gap-0.5 text-[#FFD401]" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-4 fill-current" />
                ))}
              </span> */}
              <span className="font-body text-sm text-[#E6DCD6] lg:text-[15px]">
                <span className="sr-only">
                  Rated {siteProof.google.score} out of 5 on Google from 26
                  reviews
                </span>
                <span aria-hidden="true">
                  <span className="font-heading font-bold text-[#FFF6F1]">
                    {siteProof.google.score}
                  </span>
                  {" · "}
                  {siteProof.google.detail.replace("Google ", "")}
                </span>
              </span>
            </a>
            <a
              href={siteProof.bark.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 font-body text-sm text-[#E6DCD6] lg:text-[15px]"
            >
              <Image
                src={siteProof.bark.logo}
                alt={siteProof.bark.alt}
                width={56}
                height={24}
                className="h-[18px] w-auto lg:h-5"
              />
              <span>
                <span className="font-heading font-bold text-[#FFF6F1]">
                  {siteProof.bark.mobileScore}
                </span>
                {" verified hires"}
              </span>
            </a>
          </div>
          <p className="font-body text-sm text-[#B8ADA6]">
            Based in Stockport, serving businesses across the UK
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#FFF6F1]/10 py-6 pb-8 text-[13px] text-[#B8ADA6] lg:flex-row lg:items-center lg:justify-between lg:py-7 lg:text-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-7">
            <p>
              © {year} Bunker Digital Limited.
              <br className="lg:hidden" /> Company number {siteCompany.number}.
            </p>
            <Link
              href="/legal/privacy-policy"
              className="transition-colors hover:text-[#FA7D54]"
            >
              Privacy policy
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#FA7D54]"
            >
              Contact
            </Link>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-3 self-start font-heading text-sm font-semibold text-[#FFF6F1] transition-colors hover:text-[#FA7D54] cursor-pointer"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-[2px] border border-[#FFF6F1]/20 text-[#FFF6F1] transition-colors group-hover:border-[#FA7D54] group-hover:bg-[#FA7D54] group-hover:text-[#1A1614]">
              <ArrowUp className="size-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
