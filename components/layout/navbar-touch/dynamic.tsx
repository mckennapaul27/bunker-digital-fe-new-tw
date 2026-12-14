"use client";

import { useEffect, useId, useRef, useState } from "react";
import Hamburger from "hamburger-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Mail, Phone, X } from "lucide-react";
import WhatsAppIcon from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { siteContacts, siteProof } from "@/lib/site";

const services = [
  { label: "All services", href: "/services", exact: true, lead: true },
  {
    label: "Web design",
    href: "/services/affordable-web-design-for-small-business",
  },
  {
    label: "Website maintenance",
    href: "/services/website-management-and-maintenance",
  },
  {
    label: "Google Ads",
    href: "/services/google-ads-agency-for-small-business",
  },
  {
    label: "Bing Ads",
    href: "/services/bing-advertising-experts-for-small-business",
  },
  { label: "SEO", href: "/services/seo-for-small-business" },
  {
    label: "Custom software",
    href: "/services/custom-software-for-small-business",
  },
  {
    label: "Managed IT",
    href: "/services/managed-it-services-for-small-business",
  },
];

const packages = [
  { label: "All packages", href: "/packages", exact: true, lead: true },
  { label: "Web design packages", href: "/packages/websites" },
  { label: "Business growth packages", href: "/packages/growth" },
  { label: "Hosting and maintenance packages", href: "/packages/hosting" },
  { label: "Google Ads packages", href: "/packages/google-ads" },
  { label: "Local SEO packages", href: "/packages/local-seo" },
  {
    label: "Google Business Profile packages",
    href: "/packages/google-business-profile",
  },
  { label: "Business email packages", href: "/packages/business-email" },
];

type MenuLink = {
  label: string;
  href: string;
  exact?: boolean;
  lead?: boolean;
};
type SectionId = "services" | "packages";

function isCurrent(pathname: string, href: string, exact = false) {
  if (href === "/") return pathname === "/";
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function sectionForPath(pathname: string): SectionId | null {
  if (pathname === "/services" || pathname.startsWith("/services/"))
    return "services";
  if (pathname === "/packages" || pathname.startsWith("/packages/"))
    return "packages";
  return null;
}

export default function NavbarTouchDynamic() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openSection, setOpenSection] = useState<SectionId | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const servicesId = useId();
  const packagesId = useId();

  function openMenu() {
    setOpenSection(sectionForPath(pathname));
    setIsOpen(true);
  }

  function closeMenu() {
    restoreFocus.current = true;
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) {
      if (restoreFocus.current) {
        restoreFocus.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    const root = document.documentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = root.style.overflow;
    document.body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("[data-menu-scroll]")
        ?.scrollTo({ left: 0 });
      closeRef.current?.focus();
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        ...panelRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ),
      ];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  function toggleSection(id: SectionId) {
    setOpenSection((current) => (current === id ? null : id));
  }

  return (
    <div className="relative top-0 left-0 z-[100] w-full">
      <nav className="bg-[#1A1614]">
        <div className="container mx-auto px-6 xl:px-12">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/bunker-digital-logo-1.svg"
                alt="Bunker Digital"
                width={247}
                height={38}
                className="h-7 w-auto sm:h-8"
                priority
              />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-panel"
              className="text-white"
              onClick={() => (isOpen ? closeMenu() : openMenu())}
            >
              <Hamburger toggled={isOpen} size={24} />
            </button>
          </div>
        </div>
      </nav>

      <button
        type="button"
        aria-label="Close menu"
        tabIndex={-1}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[90] bg-[#1A1614]/55 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
      />

      <div
        ref={panelRef}
        id="mobile-nav-panel"
        role="dialog"
        aria-modal={isOpen}
        aria-label="Main menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed top-0 right-0 z-[110] flex h-dvh w-[calc(100%-48px)] max-w-[400px] flex-col overflow-clip bg-[#1A1614] text-[#FFF6F1] shadow-[-24px_0_48px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={280}
          height={264}
          aria-hidden
          className="pointer-events-none absolute -right-[90px] -bottom-20 z-0 w-[280px] opacity-[0.05]"
        />

        <div
          data-menu-scroll
          className="relative z-[1] flex min-h-0 flex-1 touch-pan-y flex-col overflow-x-clip overflow-y-auto overscroll-y-contain px-6 pt-6 pb-8"
        >
        <div className="relative flex items-center justify-between">
          <Link href="/" onClick={closeMenu} className="flex items-center">
            <Image
              src="/bunker-digital-logo-1.svg"
              alt="Bunker Digital"
              width={176}
              height={27}
              className="h-auto w-[176px]"
            />
          </Link>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="grid place-items-center rounded-[2px] border border-[#FFF6F1]/25 p-3 text-[#FFF6F1]"
          >
            <X className="size-[22px]" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-7 flex flex-col gap-2.5">
          <a
            href={siteProof.google.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5"
          >
            <Image
              src={siteProof.google.logo}
              alt={siteProof.google.alt}
              width={61}
              height={20}
              className="h-5 w-auto"
            />
            <span className="font-body text-sm text-[#E6DCD6]">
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
            className="inline-flex items-center gap-2.5 font-body text-sm text-[#E6DCD6]"
          >
            <Image
              src={siteProof.bark.logo}
              alt={siteProof.bark.alt}
              width={42}
              height={18}
              className="h-[18px] w-auto"
            />
            <span>
              <span className="font-heading font-bold text-[#FFF6F1]">
                {siteProof.bark.mobileScore}
              </span>
              {" verified hires"}
            </span>
          </a>
        </div>

        <Button asChild size="lg" className="relative mt-6 w-full">
          <Link href="/discuss-project" onClick={closeMenu}>
            Discuss your project
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>

        <nav
          aria-label="Main menu"
          className="relative mt-7 border-y border-[#FFF6F1]/10 py-2"
        >
          <MenuLink
            href="/"
            label="Home"
            pathname={pathname}
            onNavigate={closeMenu}
          />
          <MenuSection
            label="What we do"
            open={openSection === "services"}
            controls={servicesId}
            onToggle={() => toggleSection("services")}
            links={services}
            pathname={pathname}
            onNavigate={closeMenu}
          />
          <MenuSection
            label="Packages"
            open={openSection === "packages"}
            controls={packagesId}
            onToggle={() => toggleSection("packages")}
            links={packages}
            pathname={pathname}
            onNavigate={closeMenu}
          />
          <MenuLink
            href="/case-studies"
            label="Case studies"
            pathname={pathname}
            onNavigate={closeMenu}
          />
          <MenuLink
            href="/work"
            label="Recent work"
            pathname={pathname}
            onNavigate={closeMenu}
            exact
          />
          <MenuLink
            href="/insights"
            label="Insights"
            pathname={pathname}
            onNavigate={closeMenu}
          />
          <MenuLink
            href="/about"
            label="About"
            pathname={pathname}
            onNavigate={closeMenu}
            exact
          />
          <MenuLink
            href="/contact"
            label="Contact"
            pathname={pathname}
            onNavigate={closeMenu}
            exact
          />
        </nav>

        <div className="relative mt-5 flex flex-col gap-1.5">
          <a
            href={siteContacts[0].href}
            className="inline-flex items-center gap-3.5 py-2.5 font-body text-[17px] text-[#FFF6F1]"
          >
            <Phone
              className="size-5 shrink-0 text-[#FA7D54]"
              aria-hidden="true"
            />
            {siteContacts[0].value}
          </a>
          <a
            href={siteContacts[2].href}
            className="inline-flex items-center gap-3.5 py-2.5 font-body text-[17px] text-[#FFF6F1]"
          >
            <Mail
              className="size-5 shrink-0 text-[#FA7D54]"
              aria-hidden="true"
            />
            {siteContacts[2].value}
          </a>
          <a
            href={siteContacts[1].href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center justify-center gap-2.5 rounded-[2px] border border-[#FFF6F1]/25 px-4 py-3.5 font-heading text-[15px] font-semibold text-[#FFF6F1] transition-colors hover:border-[#FA7D54]"
          >
            <WhatsAppIcon className="size-5 text-[#25D366]" />
            Message us on WhatsApp
          </a>
        </div>
        </div>
      </div>
    </div>
  );
}

function MenuLink({
  href,
  label,
  pathname,
  onNavigate,
  exact = false,
}: {
  href: string;
  label: string;
  pathname: string;
  onNavigate: () => void;
  exact?: boolean;
}) {
  const current = isCurrent(pathname, href, exact);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onNavigate}
      className={`flex items-center gap-3 py-2 font-heading text-lg font-semibold transition-colors hover:text-[#FA7D54] ${
        current ? "text-[#FA7D54]" : "text-[#FFF6F1]"
      }`}
    >
      <span
        className={`h-[22px] w-[3px] shrink-0 ${current ? "bg-[#FA7D54]" : "bg-transparent"}`}
        aria-hidden="true"
      />
      {label}
    </Link>
  );
}

function MenuSection({
  label,
  open,
  controls,
  onToggle,
  links,
  pathname,
  onNavigate,
}: {
  label: string;
  open: boolean;
  controls: string;
  onToggle: () => void;
  links: MenuLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={controls}
        onClick={onToggle}
        className="flex w-full items-center gap-3 py-2 text-left"
      >
        <span
          className="h-[22px] w-[3px] shrink-0 bg-transparent"
          aria-hidden="true"
        />
        <span
          className={`font-heading text-lg font-semibold transition-colors ${
            open ? "text-[#FA7D54]" : "text-[#FFF6F1]"
          }`}
        >
          {label}
        </span>
        <span
          className={`ml-auto grid place-items-center rounded-[2px] p-2 transition-colors duration-300 motion-reduce:transition-none ${
            open
              ? "bg-[#FA7D54] text-[#1F1A17]"
              : "bg-[#FFF6F1]/8 text-[#FFF6F1]"
          }`}
        >
          <ChevronDown
            className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul
            id={controls}
            inert={!open}
            aria-hidden={!open}
            className="mb-3 ml-[15px] border-l border-[#FA7D54]/45 pl-4"
          >
            {links.map((link) => {
              const current = isCurrent(pathname, link.href, link.exact);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    onClick={onNavigate}
                    className={`flex my-2.5 items-center font-body text-[15px] transition-colors hover:text-[#FA7D54] ${
                      link.lead
                        ? "font-semibold text-[#FFF6F1]"
                        : "text-[#D9CFC9]"
                    } ${current ? "text-[#FA7D54]" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
