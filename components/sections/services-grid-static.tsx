import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import type { HomeServicesGridComponent } from "@/lib/storyblok-types";
import { cn } from "@/lib/utils";
import {
  BulletList,
  ServiceActions,
  servicesFrom,
  type ServiceItem,
} from "./services-grid-shared";

export default function ServicesGridStatic({
  data,
}: {
  data: HomeServicesGridComponent;
}) {
  const services = servicesFrom(data);
  const active = services[0];

  if (!data.eyebrow && !data.heading && services.length === 0) return null;

  return (
    <section className="relative z-50 overflow-hidden bg-[#FFF6F1] py-16 lg:py-20 xl:py-28">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="mb-7 flex items-end justify-between gap-8 lg:mb-14">
          <div className="flex max-w-[860px] flex-col gap-3.5 lg:gap-5">
            {/* {data.eyebrow ? (
              <p className="font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:text-sm">
                {data.eyebrow}
              </p>
            ) : null} */}
            {data.heading ? (
              <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
                {data.heading}
              </h2>
            ) : null}
          </div>
          {services.length > 1 ? (
            <div className="hidden shrink-0 gap-2.5 lg:flex">
              <CycleButton label="Previous service">
                <ArrowLeft className="size-5" aria-hidden="true" />
              </CycleButton>
              <CycleButton label="Next service" filled>
                <ArrowRight className="size-5" aria-hidden="true" />
              </CycleButton>
            </div>
          ) : null}
        </div>

        {services.length > 0 && active ? (
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-stretch lg:gap-8">
            <div
              role="tablist"
              aria-label="Services"
              aria-orientation="vertical"
              className="flex flex-col gap-1.5"
            >
              {services.map((service, index) => (
                <ServiceTab
                  key={service.id}
                  service={service}
                  active={index === 0}
                  panelId="services-desktop-panel"
                  tabId={`services-desktop-tab-${service.id}`}
                />
              ))}
            </div>
            <Spotlight
              service={active}
              services={services}
              panelId="services-desktop-panel"
              tabId={`services-desktop-tab-${active.id}`}
            />
          </div>
        ) : null}

        {services.length > 0 && active ? (
          <div className="lg:hidden">
            <div
              role="tablist"
              aria-label="Services"
              className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {services.map((service, index) => (
                <ServiceChip
                  key={service.id}
                  service={service}
                  active={index === 0}
                  panelId="services-mobile-panel"
                  tabId={`services-mobile-tab-${service.id}`}
                />
              ))}
            </div>
            <div className="mt-5">
              <MobileCard
                service={active}
                panelId="services-mobile-panel"
                tabId={`services-mobile-tab-${active.id}`}
                showCycles={services.length > 1}
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ServiceTab({
  service,
  active,
  panelId,
  tabId,
}: {
  service: ServiceItem;
  active: boolean;
  panelId: string;
  tabId: string;
}) {
  const Icon = service.icon;
  const className = cn(
    "flex items-center gap-4 rounded-2xl px-[18px] py-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA7D54]",
    active ? "bg-[#1F1A17] text-[#FFF6F1]" : "text-[#1A1614] hover:bg-white",
  );
  const body = (
    <>
      {/* <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300",
          active ? "bg-[#FA7D54] text-[#1F1A17]" : "bg-[#FFE7DD] text-[#D2552B]"
        )}
      >
        {Icon ? <Icon className="size-[22px]" aria-hidden="true" /> : null}
      </span> */}
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[17px] font-semibold">
          {service.title}
        </span>
        {service.tagline ? (
          <span
            className={cn(
              "block truncate text-[13px]",
              active ? "text-[#B8ADA6]" : "text-[#6B615B]",
            )}
          >
            {service.tagline}
          </span>
        ) : null}
      </span>
      <ChevronRight
        className={cn(
          "size-[18px] shrink-0 transition-opacity duration-300",
          active ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />
    </>
  );

  if (!service.href) {
    return (
      <div
        role="tab"
        id={tabId}
        aria-selected={active}
        aria-controls={panelId}
        className={className}
      >
        {body}
      </div>
    );
  }

  return (
    <Link
      href={service.href}
      role="tab"
      id={tabId}
      aria-selected={active}
      aria-controls={panelId}
      className={className}
    >
      {body}
    </Link>
  );
}

function ServiceChip({
  service,
  active,
  panelId,
  tabId,
}: {
  service: ServiceItem;
  active: boolean;
  panelId: string;
  tabId: string;
}) {
  const Icon = service.icon;
  const className = cn(
    "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border pr-4 pl-3 font-heading text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA7D54]",
    active
      ? "border-[#1F1A17] bg-[#1F1A17] text-[#FFF6F1]"
      : "border-[#F0E2D9] bg-white text-[#1A1614]",
  );
  const body = (
    <>
      {Icon ? (
        <Icon
          className={cn(
            "size-[18px]",
            active ? "text-[#FA7D54]" : "text-[#D2552B]",
          )}
          aria-hidden="true"
        />
      ) : null}
      {service.title}
    </>
  );

  if (!service.href) {
    return (
      <div
        role="tab"
        id={tabId}
        aria-selected={active}
        aria-controls={panelId}
        className={className}
      >
        {body}
      </div>
    );
  }

  return (
    <Link
      href={service.href}
      role="tab"
      id={tabId}
      aria-selected={active}
      aria-controls={panelId}
      className={className}
    >
      {body}
    </Link>
  );
}

function Spotlight({
  service,
  services,
  panelId,
  tabId,
}: {
  service: ServiceItem;
  services: ServiceItem[];
  panelId: string;
  tabId: string;
}) {
  const Icon = service.icon;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      className="grid overflow-hidden rounded-md bg-white shadow-[0_30px_60px_-40px_rgba(31,26,23,0.35)] lg:grid-cols-12"
    >
      <div className="flex flex-col gap-7 p-12 col-span-9 xl:col-span-8">
        {/* <span className="grid size-16 place-items-center rounded-[18px] bg-[#FFE7DD] text-[#D2552B]">
          {Icon ? <Icon className="size-[30px]" aria-hidden="true" /> : null}
        </span> */}
        <div className="flex flex-col gap-2.5">
          <h3 className="font-heading text-[2.5rem] leading-[1.1] font-bold tracking-[-0.02em] text-[#1A1614]">
            {service.title}
          </h3>
          {service.tagline ? (
            <p className="font-body text-lg text-[#6B615B]">
              {service.tagline}
            </p>
          ) : null}
        </div>
        <BulletList bullets={service.bullets} />
        <ServiceActions service={service} className="mt-auto" />
      </div>
      <div className="relative xl:flex xl:flex-col justify-between overflow-hidden bg-[#FA7D54] p-10 text-[#1F1A17] col-span-3 xl:col-span-4 hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pricing/bunker-mark.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-[90px] -bottom-[70px] w-[420px] opacity-[0.16] brightness-0"
        />
        <p className="relative flex items-baseline gap-2 font-heading">
          <span className="xl:text-[6.5rem] text-5xl leading-none font-bold tracking-[-0.04em]">
            {service.number.slice(0, 2)}
          </span>
          <span className="text-xl font-semibold">
            / {service.number.slice(5)}
          </span>
        </p>
        <div className="relative flex gap-1.5">
          {services.map((item, index) => (
            <span
              key={item.id}
              className={cn(
                "h-1.5 rounded-full bg-[#1F1A17]",
                index === 0 ? "w-8 opacity-100" : "w-1.5 opacity-35",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileCard({
  service,
  panelId,
  tabId,
  showCycles,
}: {
  service: ServiceItem;
  panelId: string;
  tabId: string;
  showCycles: boolean;
}) {
  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-40px_rgba(31,26,23,0.35)]"
    >
      <div className="relative flex items-center justify-between overflow-hidden bg-[#FA7D54] px-6 py-5 text-[#1F1A17]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pricing/bunker-mark.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-[30px] w-[180px] opacity-[0.16] brightness-0"
        />
        <p className="relative flex items-baseline gap-1.5 font-heading">
          <span className="text-5xl leading-none font-bold tracking-[-0.03em]">
            {service.number.slice(0, 2)}
          </span>
          <span className="text-[15px] font-semibold">
            / {service.number.slice(5)}
          </span>
        </p>
        {showCycles ? (
          <div className="relative flex gap-2">
            <CycleButton label="Previous service" size="sm">
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            </CycleButton>
            <CycleButton label="Next service" size="sm" filled>
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </CycleButton>
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-[22px] px-6 py-7">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-heading text-[1.625rem] leading-[1.15] font-bold tracking-[-0.01em] text-[#1A1614]">
            {service.title}
          </h3>
          {service.tagline ? (
            <p className="font-body text-[15px] text-[#6B615B]">
              {service.tagline}
            </p>
          ) : null}
        </div>
        <BulletList bullets={service.bullets} compact />
        <ServiceActions service={service} stacked />
      </div>
    </div>
  );
}

function CycleButton({
  label,
  filled = false,
  size = "md",
  children,
}: {
  label: string;
  filled?: boolean;
  size?: "md" | "sm";
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "grid place-items-center rounded-full transition-colors",
        size === "sm" ? "size-11" : "size-[52px]",
        filled
          ? "bg-[#1F1A17] text-[#FFF6F1] hover:bg-[#E2643A]"
          : "border border-[#E3D3C9] text-[#1F1A17] hover:border-[#FA7D54] hover:bg-white",
        size === "sm" &&
          !filled &&
          "border-[rgba(31,26,23,0.35)] hover:bg-transparent",
      )}
    >
      {children}
    </button>
  );
}
