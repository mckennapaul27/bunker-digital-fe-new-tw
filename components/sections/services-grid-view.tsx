"use client";

import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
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

export default function ServicesGridView({
  data,
  activeIndex,
  onSelect,
}: {
  data: HomeServicesGridComponent;
  activeIndex: number;
  onSelect?: (index: number) => void;
}) {
  const services = servicesFrom(data);
  const baseId = useId();
  const chipRowRef = useRef<HTMLDivElement>(null);
  const safeIndex =
    services.length === 0 ? 0 : Math.min(activeIndex, services.length - 1);
  const active = services[safeIndex];

  useEffect(() => {
    if (!onSelect) return;
    const row = chipRowRef.current;
    if (!row) return;

    const scrollActiveChip = () => {
      const chip = row.querySelectorAll<HTMLElement>('[role="tab"]')[safeIndex];
      if (!chip) return;
      const rowRect = row.getBoundingClientRect();
      const chipRect = chip.getBoundingClientRect();
      const left =
        row.scrollLeft +
        (chipRect.left - rowRect.left) -
        (rowRect.width - chipRect.width) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    };

    scrollActiveChip();
    window.addEventListener("resize", scrollActiveChip);
    return () => window.removeEventListener("resize", scrollActiveChip);
  }, [onSelect, safeIndex]);

  if (!data.eyebrow && !data.heading && services.length === 0) return null;

  const select = (index: number) => onSelect?.(index);

  const move = (event: KeyboardEvent<HTMLDivElement>, delta: number) => {
    if (!onSelect || services.length === 0) return;
    event.preventDefault();
    const next = (safeIndex + delta + services.length) % services.length;
    onSelect(next);
    const tabs =
      event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]');
    tabs[next]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") move(event, 1);
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") move(event, -1);
    if (!onSelect) return;
    if (event.key === "Home") {
      event.preventDefault();
      onSelect(0);
      event.currentTarget
        .querySelectorAll<HTMLElement>('[role="tab"]')[0]
        ?.focus();
    }
    if (event.key === "End") {
      event.preventDefault();
      const last = services.length - 1;
      onSelect(last);
      event.currentTarget
        .querySelectorAll<HTMLElement>('[role="tab"]')
        [last]?.focus();
    }
  };

  const cycle = (delta: number) => {
    if (!onSelect || services.length === 0) return;
    onSelect((safeIndex + delta + services.length) % services.length);
  };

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
              <CycleButton label="Previous service" onClick={() => cycle(-1)}>
                <ArrowLeft className="size-5" aria-hidden="true" />
              </CycleButton>
              <CycleButton label="Next service" filled onClick={() => cycle(1)}>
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
              onKeyDown={onTabKeyDown}
            >
              {services.map((service, index) => (
                <ServiceTab
                  key={service.id}
                  service={service}
                  active={index === safeIndex}
                  panelId={`${baseId}-desktop-panel`}
                  tabId={`${baseId}-desktop-tab-${index}`}
                  tabIndex={
                    onSelect ? (index === safeIndex ? 0 : -1) : undefined
                  }
                  onSelect={onSelect ? () => select(index) : undefined}
                />
              ))}
            </div>
            <Spotlight
              service={active}
              services={services}
              activeIndex={safeIndex}
              panelId={`${baseId}-desktop-panel`}
              tabId={`${baseId}-desktop-tab-${safeIndex}`}
              onSelect={onSelect ? select : undefined}
            />
          </div>
        ) : null}

        {services.length > 0 && active ? (
          <div className="lg:hidden">
            <div
              ref={chipRowRef}
              role="tablist"
              aria-label="Services"
              className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              onKeyDown={onTabKeyDown}
            >
              {services.map((service, index) => (
                <ServiceChip
                  key={service.id}
                  service={service}
                  active={index === safeIndex}
                  panelId={`${baseId}-mobile-panel`}
                  tabId={`${baseId}-mobile-tab-${index}`}
                  tabIndex={
                    onSelect ? (index === safeIndex ? 0 : -1) : undefined
                  }
                  onSelect={onSelect ? () => select(index) : undefined}
                />
              ))}
            </div>
            <div className="mt-5">
              <MobileCard
                service={active}
                onPrev={() => cycle(-1)}
                onNext={() => cycle(1)}
                panelId={`${baseId}-mobile-panel`}
                tabId={`${baseId}-mobile-tab-${safeIndex}`}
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
  tabIndex,
  onSelect,
}: {
  service: ServiceItem;
  active: boolean;
  panelId: string;
  tabId: string;
  tabIndex?: number;
  onSelect?: () => void;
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
          active
            ? "bg-[#FA7D54] text-[#1F1A17]"
            : "bg-[#FFE7DD] text-[#D2552B]",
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
      <button
        type="button"
        role="tab"
        id={tabId}
        aria-selected={active}
        aria-controls={panelId}
        tabIndex={tabIndex}
        className={className}
        onClick={onSelect}
        onMouseEnter={onSelect}
      >
        {body}
      </button>
    );
  }

  return (
    <Link
      href={service.href}
      role="tab"
      id={tabId}
      aria-selected={active}
      aria-controls={panelId}
      tabIndex={tabIndex}
      className={className}
      onClick={
        onSelect
          ? (event) => {
              event.preventDefault();
              onSelect();
            }
          : undefined
      }
      onMouseEnter={onSelect}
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
  tabIndex,
  onSelect,
}: {
  service: ServiceItem;
  active: boolean;
  panelId: string;
  tabId: string;
  tabIndex?: number;
  onSelect?: () => void;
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
      <button
        type="button"
        role="tab"
        id={tabId}
        aria-selected={active}
        aria-controls={panelId}
        tabIndex={tabIndex}
        className={className}
        onClick={onSelect}
      >
        {body}
      </button>
    );
  }

  return (
    <Link
      href={service.href}
      role="tab"
      id={tabId}
      aria-selected={active}
      aria-controls={panelId}
      tabIndex={tabIndex}
      className={className}
      onClick={
        onSelect
          ? (event) => {
              event.preventDefault();
              onSelect();
            }
          : undefined
      }
    >
      {body}
    </Link>
  );
}

function Spotlight({
  service,
  services,
  activeIndex,
  panelId,
  tabId,
  onSelect,
}: {
  service: ServiceItem;
  services: ServiceItem[];
  activeIndex: number;
  panelId: string;
  tabId: string;
  onSelect?: (index: number) => void;
}) {
  const Icon = service.icon;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      className="grid overflow-hidden rounded-md bg-white shadow-lg lg:grid-cols-12"
    >
      <div className="flex flex-col gap-7 p-12 col-span-12 xl:col-span-8">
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
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.title}`}
              onClick={() => onSelect?.(index)}
              className={cn(
                "h-1.5 rounded-full bg-[#1F1A17] transition-all duration-300",
                index === activeIndex ? "w-8 opacity-100" : "w-1.5 opacity-35",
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
  onPrev,
  onNext,
  panelId,
  tabId,
  showCycles,
}: {
  service: ServiceItem;
  onPrev: () => void;
  onNext: () => void;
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
            <CycleButton label="Previous service" size="sm" onClick={onPrev}>
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            </CycleButton>
            <CycleButton label="Next service" size="sm" filled onClick={onNext}>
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
  onClick,
  filled = false,
  size = "md",
  children,
}: {
  label: string;
  onClick: () => void;
  filled?: boolean;
  size?: "md" | "sm";
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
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
