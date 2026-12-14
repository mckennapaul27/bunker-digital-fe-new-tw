import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteContacts, type SiteContact } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/whatsapp";
import type { CtaVariantProps } from "./cta";

const contactIcons = {
  phone: Phone,
  whatsapp: WhatsAppIcon,
  email: Mail,
};

export default function CtaOrangeSplit({
  title,
  description,
  primaryLinkText,
  primaryHref,
  secondaryLinkText,
  secondaryHref,
  className = "",
}: CtaVariantProps) {
  return (
    <section
      className={cn(
        "relative z-50 overflow-hidden bg-[#FA7D54] py-14 text-[#1F1A17] xl:py-28",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-[50px] -right-[60px] w-[240px] opacity-10 brightness-0 xl:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[260px] -left-[140px] hidden w-[640px] opacity-10 brightness-0 xl:block"
      />
      <div className="container relative mx-auto px-6 xl:px-12">
        <div className="flex flex-col gap-5 xl:grid xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:items-center xl:gap-20">
          <div className="contents xl:flex xl:min-w-0 xl:flex-col xl:gap-6">
            <h2 className="relative font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.02em] xl:text-[3.5rem] xl:leading-[1.08] xl:tracking-[-0.025em] xl:text-balance">
              {title}
            </h2>
            {description ? (
              <p className="relative font-body text-[15px] leading-[1.65] xl:max-w-[560px] xl:text-lg">
                {description}
              </p>
            ) : null}
            <div className="contents xl:mt-2 xl:flex xl:flex-row xl:items-center xl:gap-7">
              {primaryHref ? (
                <Link
                  href={primaryHref}
                  className="relative order-3 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-[2px] bg-[#1F1A17] px-7 font-heading text-base font-semibold text-[#FFF6F1] transition-[gap,background-color] duration-200 hover:gap-[18px] hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1A17] xl:order-none xl:h-[58px] xl:w-auto"
                >
                  {primaryLinkText}
                  <ArrowRight
                    className="hidden size-[18px] xl:block"
                    aria-hidden="true"
                  />
                </Link>
              ) : null}
              {secondaryLinkText && secondaryHref ? (
                <Link
                  href={secondaryHref}
                  className="relative order-5 self-center border-b-2 border-[#1F1A17] py-2.5 pb-[3px] font-heading text-[15px] font-semibold hover:opacity-75 xl:order-none xl:self-auto xl:py-0 xl:text-base"
                >
                  {secondaryLinkText}
                </Link>
              ) : null}
            </div>
          </div>
          <ContactPanel className="relative order-4 xl:order-none" />
        </div>
      </div>
    </section>
  );
}

function ContactPanel({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-[2px] bg-[#1F1A17] p-[18px] text-[#FFF6F1] xl:gap-5 xl:p-9",
        className,
      )}
    >
      <div className="flex flex-col gap-1.5">
        <p className="font-heading text-base font-bold xl:text-[22px]">
          Prefer to talk now?
        </p>
        <p className="hidden font-body text-[15px] text-[#C9BEB7] xl:block">
          Call, message or email.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 xl:grid-cols-1">
        {siteContacts.map((contact) => (
          <ContactRow key={contact.id} contact={contact} />
        ))}
      </div>
    </div>
  );
}

function ContactRow({ contact }: { contact: SiteContact }) {
  const Icon = contactIcons[contact.id];
  const external = contact.href.startsWith("http");

  return (
    <a
      href={contact.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex flex-col items-center gap-1.5 rounded-[2px] bg-[#2A2420] px-1 py-3 text-center text-[13px] font-semibold text-[#FFF6F1] transition-colors duration-200 hover:bg-[#3A312B] xl:grid xl:grid-cols-[44px_minmax(0,1fr)_auto] xl:items-center xl:gap-3.5 xl:p-3 xl:text-left"
    >
      <span className="text-[#FA7D54] xl:grid xl:size-11 xl:place-items-center xl:rounded-[2px] xl:bg-[#FA7D54] xl:text-[#1F1A17]">
        <Icon className="size-[22px] xl:size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="xl:hidden">{contact.short}</span>
        <span className="hidden text-[13px] font-normal text-[#B8ADA6] xl:block">
          {contact.label}
        </span>
        <span className="hidden truncate font-heading text-base font-semibold xl:block">
          {contact.value}
        </span>
      </span>
      <ArrowUpRight
        className="hidden size-[18px] text-[#FA7D54] xl:block"
        aria-hidden="true"
      />
    </a>
  );
}
