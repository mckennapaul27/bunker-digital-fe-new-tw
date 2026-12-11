import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { HomeServicesGridComponent } from "@/lib/storyblok-types";
import type { LucideIcon } from "lucide-react";
import { getIcon } from "@/lib/icon-mapping";
import { Button } from "@/components/ui/button";
import { cn, isValidHref, warnInvalidHref } from "@/lib/utils";

export const DISCUSS_HREF = "/discuss-project";

export type ServiceItem = {
  id: string;
  title: string;
  tagline?: string;
  href?: string;
  cta: string;
  bullets: string[];
  icon: LucideIcon | null;
  number: string;
};

export function servicesFrom(data: HomeServicesGridComponent): ServiceItem[] {
  const items = data.items?.filter((item) => item.title) || [];
  const total = String(items.length).padStart(2, "0");

  return items.map((item, index) => {
    warnInvalidHref({
      href: item.href,
      context: "components/sections/services-grid.tsx service.href",
      extra: { uid: item._uid, title: item.title },
    });

    return {
      id: item._uid,
      title: item.title as string,
      tagline: item.tagline,
      href: isValidHref(item.href) ? item.href : undefined,
      cta: item.cta_text || "Learn more",
      bullets:
        item.bullets
          ?.map((bullet) => bullet.text)
          .filter((text): text is string => Boolean(text)) || [],
      icon: getIcon(item.icon_code),
      number: `${String(index + 1).padStart(2, "0")} / ${total}`,
    };
  });
}

export function BulletList({
  bullets,
  compact = false,
}: {
  bullets: string[];
  compact?: boolean;
}) {
  if (bullets.length === 0) return null;

  return (
    <ul className={cn("flex flex-col", compact ? "gap-3" : "gap-3.5")}>
      {bullets.map((bullet) => (
        <li
          key={bullet}
          className={cn(
            "flex gap-3 font-body leading-[1.55] text-[#4A4440]",
            compact ? "text-[15px]" : "text-base"
          )}
        >
          <span
            className={cn(
              "mt-px grid shrink-0 place-items-center rounded-full bg-[#FA7D54] text-[#1F1A17]",
              compact ? "size-5" : "size-[22px]"
            )}
          >
            <Check className={compact ? "size-3" : "size-[13px]"} aria-hidden="true" />
          </span>
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceActions({
  service,
  className,
  stacked = false,
}: {
  service: ServiceItem;
  className?: string;
  stacked?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex gap-2.5",
        stacked ? "flex-col" : "flex-row flex-wrap",
        className
      )}
    >
      {service.href ? (
        <Button
          asChild
          variant="charcoal"
          size="lg"
          className={stacked ? "w-full" : undefined}
        >
          <Link href={service.href}>
            {service.cta}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      ) : null}
      <Button
        asChild
        variant="charcoal-outline"
        size="lg"
        className={stacked ? "w-full" : undefined}
      >
        <Link href={DISCUSS_HREF}>Discuss your project</Link>
      </Button>
    </div>
  );
}
