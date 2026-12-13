"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  formatPlanPrice,
  type Product,
  type Subscription,
} from "@/components/dashboard/billing-context";

export function PageHeading({
  title,
  lede,
}: {
  title: string;
  lede: string;
}) {
  return (
    <div className="mb-8">
      <h1 className="font-heading text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] text-[#1A1614] xl:text-[2rem]">
        {title}
      </h1>
      <p className="mt-2 max-w-xl font-body text-[15px] leading-relaxed text-[#4A4440]">
        {lede}
      </p>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const label =
    status.charAt(0).toUpperCase() + status.slice(1).replaceAll("_", " ");
  const tone =
    status === "active" || status === "trialing"
      ? "bg-[#E7F0E6] text-[#2F5D38]"
      : status === "past_due"
        ? "bg-[#F8E8E4] text-[#8C3A2F]"
        : "bg-[#F5EDE8] text-[#4A4440]";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] px-2 py-0.5 font-heading text-xs font-semibold",
        tone
      )}
    >
      {label}
    </span>
  );
}

export function DashButton({
  children,
  onClick,
  disabled,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  href?: string;
  variant?: "primary" | "secondary";
}) {
  const className = cn(
    "inline-flex h-11 items-center justify-center rounded-[2px] px-5 font-heading text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary"
      ? "bg-[#FA7D54] text-[#1F1A17] hover:bg-[#FF946F]"
      : "border border-[#E0D3CA] bg-white text-[#1F1A17] hover:border-[#FA7D54]"
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}

export function PlanCard({
  title,
  detail,
  status,
  action,
}: {
  title: string;
  detail: string;
  status?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-[2px] border border-[#F0E2D9] bg-white px-5 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="font-heading text-base font-semibold text-[#1A1614]">
            {title}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-sm text-[#6B615B]">
            <span>{detail}</span>
            {status ? <StatusPill status={status} /> : null}
          </p>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}

export function subscriptionDetail(
  sub: Subscription,
  price: string
) {
  const renews = sub.currentPeriodEnd
    ? new Date(sub.currentPeriodEnd).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const amount = price ? `${price} per month` : "Monthly";
  return renews ? `${amount} · Renews ${renews}` : amount;
}

export function pendingDetail(product: Product) {
  return `${formatPlanPrice(product.price, product.currency)} per month`;
}
