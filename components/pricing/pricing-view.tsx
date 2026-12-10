import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  MonitorSmartphone,
  Server,
  Store,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import { Button } from "@/components/ui/button";
import {
  PackageComparison,
  type CompareColumn,
  type CompareGroup,
} from "@/components/pricing/comparison";
import {
  QUOTE_HREF,
  comparisonRows,
  formatFlagshipPrice,
  formatGbp,
  formatServicePrice,
  numericPrice,
  overviewStories,
  packagePath,
  resolveFlagships,
  resolveServices,
  serviceHref,
  uuids,
  type PackageOverviewContent,
  type PricingData,
  type PricingFlagshipContent,
  type PricingServiceContent,
  type PricingStory,
} from "@/lib/pricing";

const shell = "container mx-auto px-6 xl:px-12";

const TIER_STYLES = [
  {
    header: "bg-[#FFF6F1] text-[#1A1614]",
    sub: "text-[#6B615B]",
    chip: "bg-white text-[#1A1614]",
    on: "bg-[#D2552B]",
    off: "bg-[#EADBD1]",
  },
  {
    header: "bg-[#FFE7DD] text-[#1A1614]",
    sub: "text-[#5A4A42]",
    chip: "bg-white text-[#1A1614]",
    on: "bg-[#D2552B]",
    off: "bg-[#F5C9B6]",
  },
  {
    header: "bg-[#FA7D54] text-[#1F1A17]",
    sub: "text-[#3A2A22]",
    chip: "bg-white/40 text-[#1F1A17]",
    on: "bg-[#1F1A17]",
    off: "bg-[#1F1A17]/20",
  },
  {
    header: "bg-[#1A1614] text-[#FFF6F1]",
    sub: "text-[#C9BEB7]",
    chip: "bg-[#FFF6F1]/10 text-[#FFF6F1]",
    on: "bg-[#FA7D54]",
    off: "bg-[#FFF6F1]/20",
  },
];

const WEBSITE_GROUPS: { title: string; keys: string[] }[] = [
  { title: "Scope", keys: ["website.pages", "website.hosting"] },
  {
    title: "Every website",
    keys: [
      "website.content-writing",
      "website.mobile",
      "website.performance",
      "website.technical-seo",
      "website.on-page-seo",
      "website.structured-data",
    ],
  },
  {
    title: "Content and tracking",
    keys: [
      "website.cms",
      "website.analytics-tracking",
      "website.migration",
      "website.redirects",
    ],
  },
  {
    title: "Design and growth",
    keys: [
      "website.bespoke-design",
      "website.advanced-cms",
      "website.blog",
      "website.case-studies",
      "website.enhanced-seo",
      "website.core-keywords",
    ],
  },
  {
    title: "Lead generation",
    keys: [
      "website.comprehensive-keywords",
      "website.competitor-research",
      "website.clustering",
      "website.service-location-strategy",
      "website.internal-linking",
      "website.aeo",
      "website.ads-ready",
    ],
  },
];

const SHORT_NAMES: Record<string, string> = {
  "starter-website": "Starter",
  "essential-business-website": "Essential",
  "professional-business-website": "Pro",
  "lead-generation-website": "Lead Gen",
  "essential-hosting": "Essential",
  "professional-hosting": "Pro",
  "standard-campaign-setup": "Setup",
  "campaign-setup-with-landing-pages": "Landing pages",
  "additional-platform-setup": "Extra platform",
  "ads-management-500": "Up to £500",
  "ads-management-1000": "Up to £1,000",
  "ads-management-10000": "Up to £10,000",
  "ads-management-over-10000": "Over £10,000",
  "additional-platform-management": "2nd platform",
  "local-seo-essentials": "Essentials",
  "local-seo-growth": "Growth",
  "local-seo-advanced": "Advanced",
  "gbp-setup": "Setup",
  "gbp-optimisation": "Optimise",
  "business-email-setup": "Setup",
  "business-email-migration": "Migration",
};

const FLAGSHIP_IMAGES: Record<string, string> = {
  "new-business-launch": "/pricing/flagship-new-business-launch.png",
  "business-relaunch": "/pricing/flagship-business-relaunch.png",
  "ultimate-growth": "/pricing/flagship-ultimate-growth.png",
  "lead-generation-starter": "/pricing/flagship-lead-generation-starter.png",
};

const FAMILY_ICONS: Record<string, LucideIcon> = {
  website: MonitorSmartphone,
  hosting: Server,
  ads_setup: TrendingUp,
  ads_management: TrendingUp,
  local_seo: MapPin,
  gbp: Store,
  email: Mail,
};

const BRAND_LOGOS = {
  "google-ads": "/pricing/google-ads.png",
  "google-business-profile": "/pricing/google-business-profile.png",
  microsoft: "/pricing/microsoft.png",
} as const;

function categoryLogo(path: string) {
  if (path.includes("google-ads")) return BRAND_LOGOS["google-ads"];
  if (path.includes("business-profile"))
    return BRAND_LOGOS["google-business-profile"];
  if (path.includes("email")) return BRAND_LOGOS.microsoft;
  return null;
}

function serviceLogo(service: PricingServiceContent) {
  if (service.service_id.includes("microsoft")) return BRAND_LOGOS.microsoft;
  if (service.family === "ads_setup" || service.family === "ads_management")
    return BRAND_LOGOS["google-ads"];
  if (service.family === "gbp") return BRAND_LOGOS["google-business-profile"];
  if (service.family === "email") return BRAND_LOGOS.microsoft;
  return null;
}

function SiteNav() {
  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
    </>
  );
}

function idealForLines(value?: string) {
  return (value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function tierStyle(index: number, total: number) {
  if (total <= 1) return TIER_STYLES[0];
  if (total >= TIER_STYLES.length)
    return TIER_STYLES[Math.min(index, TIER_STYLES.length - 1)];
  const last = TIER_STYLES.length - 1;
  const step = last / (total - 1);
  return TIER_STYLES[Math.round(index * step)];
}

function priceParts(service: PricingServiceContent) {
  const full = formatServicePrice(service);
  if (service.price_qualifier === "from" && full.startsWith("From ")) {
    return { qualifier: "From", amount: full.slice(5) };
  }
  return {
    qualifier: service.price_qualifier === "custom" ? "" : "",
    amount: full,
  };
}

function shortName(service: PricingServiceContent) {
  return (
    SHORT_NAMES[service.service_id] ||
    service.display_name.split(" ").slice(0, 2).join(" ")
  );
}

function scopeChip(service: PricingServiceContent) {
  return service.allowance || service.price_context || "";
}

function lowestAmount(services: PricingStory<PricingServiceContent>[]) {
  let best: {
    amount: number;
    service: PricingStory<PricingServiceContent>;
  } | null = null;
  for (const service of services) {
    const amount = numericPrice(
      service.content.price_gbp,
      service.content.price_qualifier,
      service.content.billing_type,
    );
    if (amount === null) continue;
    if (!best || amount < best.amount) best = { amount, service };
  }
  return best;
}

function serviceById(data: PricingData, id: string) {
  for (const service of data.servicesByUuid.values()) {
    if (service.content.service_id === id) return service;
  }
  return undefined;
}

function overviewForService(
  data: PricingData,
  service: PricingStory<PricingServiceContent>,
) {
  return data.packages.find(
    (story): story is PricingStory<PackageOverviewContent> => {
      if (story.content.component !== "package_overview") return false;
      const content = story.content;
      return [
        ...uuids(content.services),
        ...uuids(content.secondary_services),
      ].includes(service.uuid);
    },
  );
}

function groupedComparison(
  services: PricingStory<PricingServiceContent>[],
  data: PricingData,
): CompareGroup[] {
  const rows = comparisonRows(services, data);
  const byKey = new Map(rows.map((row) => [row.key, row]));
  const website = services.some(
    (service) => service.content.family === "website",
  );
  const groups: CompareGroup[] = [];
  const used = new Set<string>();

  if (website) {
    for (const group of WEBSITE_GROUPS) {
      const groupRows = group.keys
        .map((key) => byKey.get(key))
        .filter((row): row is (typeof rows)[number] => Boolean(row));
      groupRows.forEach((row) => used.add(row.key));
      if (groupRows.length > 0) {
        groups.push({
          title: group.title,
          rows: groupRows.map((row) => ({
            label: row.label,
            cells: row.cells,
          })),
        });
      }
    }
  }

  const rest = rows.filter((row) => !used.has(row.key));
  if (rest.length > 0) {
    groups.push({
      title: groups.length > 0 ? "More" : "",
      rows: rest.map((row) => ({ label: row.label, cells: row.cells })),
    });
  }
  return groups;
}

function compareColumns(
  services: PricingStory<PricingServiceContent>[],
): CompareColumn[] {
  return services.map((service) => ({
    name: service.content.display_name,
    price: formatServicePrice(service.content),
    short: shortName(service.content),
    href: serviceHref(service),
  }));
}

function flagshipSaving(flagship: PricingStory<PricingFlagshipContent>) {
  const row = (flagship.content.features || []).find(
    (feature) => feature.feature === "flagship.saving",
  );
  return row?.label?.trim() || "";
}

function flagshipChips(
  flagship: PricingStory<PricingFlagshipContent>,
  data: PricingData,
) {
  return (flagship.content.features || [])
    .filter(
      (feature) => feature.feature && feature.feature !== "flagship.saving",
    )
    .map(
      (feature) =>
        feature.label?.trim() ||
        data.featureLabels.get(feature.feature) ||
        feature.feature,
    )
    .slice(0, 4);
}

function includedGroups(
  service: PricingStory<PricingServiceContent>,
  family: PricingStory<PricingServiceContent>[],
  data: PricingData,
) {
  if (service.content.family !== "website") {
    const rows = (service.content.features || [])
      .filter((feature) => feature.feature)
      .map((feature) => {
        const label =
          data.featureLabels.get(feature.feature) || feature.feature;
        return feature.label?.trim()
          ? `${label}: ${feature.label.trim()}`
          : label;
      });
    return rows.length
      ? [{ title: "What's included", rows, exclusive: false }]
      : [];
  }

  const mine = new Set(
    (service.content.features || []).map((feature) => feature.feature),
  );
  const others = family.filter((item) => item.uuid !== service.uuid);
  return WEBSITE_GROUPS.map((group) => {
    const keys = group.keys.filter((key) => mine.has(key));
    const rows = keys.map((key) => {
      const feature = (service.content.features || []).find(
        (item) => item.feature === key,
      );
      const label = data.featureLabels.get(key) || key;
      return feature?.label?.trim()
        ? `${label}: ${feature.label.trim()}`
        : label;
    });
    const exclusive =
      keys.length > 0 &&
      keys.every((key) =>
        others.every(
          (item) =>
            !(item.content.features || []).some(
              (feature) => feature.feature === key,
            ),
        ),
      );
    return { title: group.title, rows, exclusive };
  }).filter((group) => group.rows.length > 0);
}

function glanceRows(service: PricingServiceContent, data: PricingData) {
  const rows: { label: string; value: string }[] = [];
  for (const feature of service.features || []) {
    if (!feature.feature) continue;
    const label = data.featureLabels.get(feature.feature) || feature.feature;
    if (feature.label?.trim())
      rows.push({ label, value: feature.label.trim() });
  }
  if (rows.length < 3 && service.allowance)
    rows.unshift({ label: "Scope", value: service.allowance });
  for (const feature of service.features || []) {
    if (rows.length >= 4) break;
    if (!feature.feature || feature.label?.trim()) continue;
    rows.push({
      label: data.featureLabels.get(feature.feature) || feature.feature,
      value: "Included",
    });
  }
  return rows.slice(0, 4);
}

function Mark({ className }: { className: string }) {
  return (
    // The site mark is decorative on dark surfaces only.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/pricing/bunker-mark.svg"
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}

function QuoteButton({
  label = "Request a quote",
  variant = "default",
  className,
}: {
  label?: string;
  variant?: "default" | "charcoal" | "charcoal-outline" | "ghost";
  className?: string;
}) {
  return (
    <Button variant={variant} size="lg" className={className} asChild>
      <Link href={QUOTE_HREF}>{label}</Link>
    </Button>
  );
}

function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#B8ADA6]">
        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-1.5"
          >
            {index > 0 ? (
              <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
            ) : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-[#FFF6F1]">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#E6DCD6]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function TierMeter({
  index,
  total,
  on,
  off,
}: {
  index: number;
  total: number;
  on: string;
  off: string;
}) {
  return (
    <div className="flex gap-1" aria-label={`Tier ${index + 1} of ${total}`}>
      {Array.from({ length: total }, (_, segment) => (
        <span
          key={segment}
          className={`h-1.5 w-[18px] rounded-[1px] ${segment <= index ? on : off}`}
        />
      ))}
    </div>
  );
}

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-sm leading-snug text-[#3A332F]">
      <Check
        className="mt-0.5 size-3.5 shrink-0 text-[#D2552B]"
        aria-hidden="true"
      />
      <span>{children}</span>
    </li>
  );
}

function TierCard({
  service,
  index,
  total,
  linkToDetails,
}: {
  service: PricingStory<PricingServiceContent>;
  index: number;
  total: number;
  linkToDetails: boolean;
}) {
  const tier = tierStyle(index, total);
  const price = priceParts(service.content);
  const href = linkToDetails ? serviceHref(service) : null;
  const ideal = idealForLines(service.content.ideal_for);
  const chip = scopeChip(service.content);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-white">
      <div className={`flex flex-col gap-3.5 px-6 py-7 ${tier.header}`}>
        <div className="flex items-center justify-between gap-3">
          <TierMeter index={index} total={total} on={tier.on} off={tier.off} />
          {chip ? (
            <span
              className={`rounded-[2px] px-2.5 py-1 text-xs font-semibold ${tier.chip}`}
            >
              {chip}
            </span>
          ) : null}
        </div>
        <h3 className="font-heading text-xl font-bold leading-snug lg:min-h-[3.25rem] lg:text-[21px]">
          {service.content.display_name}
        </h3>
        <p className="flex items-baseline gap-1.5">
          {price.qualifier ? (
            <span className={`text-sm ${tier.sub}`}>{price.qualifier}</span>
          ) : null}
          <span className="font-heading text-[2rem] font-bold leading-none tracking-tight lg:text-[40px]">
            {price.amount}
          </span>
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-6 py-5">
        {service.content.headline ? (
          <p className="font-heading text-base font-semibold leading-snug">
            {service.content.headline}
          </p>
        ) : null}
        {service.content.summary ? (
          <p className="text-sm leading-relaxed text-[#4A4440]">
            {service.content.summary}
          </p>
        ) : null}
        {ideal.length > 0 ? (
          <>
            <p className="mt-1 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#6B615B]">
              Ideal for
            </p>
            <ul className="flex flex-col gap-2">
              {ideal.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
          </>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5 px-6 pb-6">
        {href ? (
          <Button variant="charcoal" size="lg" className="w-full" asChild>
            <Link href={href}>View details</Link>
          </Button>
        ) : (
          <QuoteButton variant="charcoal" className="w-full" />
        )}
        {href ? <QuoteButton variant="charcoal-outline" className="w-full" /> : null}
      </div>
    </article>
  );
}

function ComparisonBlock({
  title,
  services,
  data,
}: {
  title: string;
  services: PricingStory<PricingServiceContent>[];
  data: PricingData;
}) {
  const groups = groupedComparison(services, data);
  if (groups.length === 0) return null;
  return (
    <div className="mt-4 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl">
          {title}
        </h2>
      </div>
      <PackageComparison columns={compareColumns(services)} groups={groups} />
    </div>
  );
}

function TypeIndex({
  services,
  linkToDetails,
  data,
  compareTitle,
  compact = false,
}: {
  services: PricingStory<PricingServiceContent>[];
  linkToDetails: boolean;
  data: PricingData;
  compareTitle: string;
  compact?: boolean;
}) {
  if (services.length === 0) return null;
  const columns =
    services.length >= 4
      ? "lg:grid-cols-4"
      : services.length === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-2";
  return (
    <section
      className={`${shell} ${compact ? "pt-8 pb-16 lg:pb-24" : "py-16 lg:py-24"}`}
    >
      <div className={`grid gap-4 ${columns}`}>
        {services.map((service, index) => (
          <TierCard
            key={service.uuid}
            service={service}
            index={index}
            total={services.length}
            linkToDetails={linkToDetails}
          />
        ))}
      </div>
      <div className="mt-16 lg:mt-20">
        <ComparisonBlock title={compareTitle} services={services} data={data} />
      </div>
    </section>
  );
}

function DarkOptionalCard({
  title,
  text,
  price,
  period,
  href,
  linkLabel,
}: {
  title: string;
  text?: string;
  price: string;
  period?: string;
  href?: string | null;
  linkLabel: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[2px] bg-[#1F1A17] p-6 text-[#FFF6F1] lg:p-8">
      <Mark className="pointer-events-none absolute -right-10 -bottom-12 w-48 opacity-[0.08]" />
      <div className="relative flex flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-8">
        <div>
          <h3 className="font-heading text-xl font-bold">{title}</h3>
          {text ? (
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#C9BEB7]">
              {text}
            </p>
          ) : null}
          {href ? (
            <Link
              href={href}
              className="mt-4 inline-block border-b-2 border-[#FA7D54] pb-0.5 font-heading text-sm font-semibold hover:text-[#FA7D54]"
            >
              {linkLabel}
            </Link>
          ) : null}
        </div>
        <p className="flex items-baseline gap-1.5 border-t border-[#FFF6F1]/10 pt-4 lg:border-0 lg:pt-0">
          <span className="font-heading text-3xl font-bold leading-none text-[#FA7D54] lg:text-4xl">
            {price}
          </span>
          {period ? (
            <span className="text-sm text-[#C9BEB7]">{period}</span>
          ) : null}
        </p>
      </div>
    </div>
  );
}

function categoryIcon(path: string) {
  if (path.includes("hosting")) return Server;
  if (path.includes("google-ads")) return TrendingUp;
  if (path.includes("local-seo")) return MapPin;
  if (path.includes("business-profile")) return Store;
  if (path.includes("email")) return Mail;
  return MonitorSmartphone;
}

function categoryPrice(
  story: PricingStory<PackageOverviewContent>,
  data: PricingData,
) {
  const secondary = resolveServices(data, story.content.secondary_services);
  const management = secondary.filter((service) =>
    service.content.service_id.startsWith("ads-management-"),
  );
  if (management.length > 0) {
    const best = lowestAmount(management);
    return {
      label: "Management from",
      price: best ? `${formatGbp(best.amount)}/mo` : "£125/mo",
    };
  }
  const best = lowestAmount(resolveServices(data, story.content.services));
  if (!best) return { label: "From", price: "Quote" };
  const monthly = best.service.content.billing_type === "monthly";
  return {
    label: "From",
    price: `${formatGbp(best.amount)}${monthly ? "/mo" : ""}`,
  };
}

function categoryCount(services: PricingStory<PricingServiceContent>[]) {
  const family = services[0]?.content.family;
  const noun =
    family === "ads_setup"
      ? "setup"
      : family === "hosting" || family === "local_seo"
        ? "plan"
        : family === "website"
          ? "package"
          : "service";
  const count = services.length;
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

export function PricingIndex({ data }: { data: PricingData }) {
  const overviews = overviewStories(data);
  const flagship = overviews.find(
    (story) => packagePath(story.full_slug) === "/packages/growth",
  );
  const categories = overviews.filter((story) => story !== flagship);
  const flagships = flagship
    ? resolveFlagships(data, flagship.content.flagships)
    : [];
  const lowestFlagship = flagships.reduce<number | null>((lowest, story) => {
    const amount = numericPrice(story.content.price_gbp, "from", "one_off");
    if (amount === null) return lowest;
    return lowest === null || amount < lowest ? amount : lowest;
  }, null);

  return (
    <div className="bg-white text-[#1A1614]">
      <SiteNav />
      <section className="relative overflow-hidden bg-[#1A1614] text-[#FFF6F1]">
        <Mark className="pointer-events-none absolute -top-16 -right-16 w-72 opacity-[0.08] lg:-top-[120px] lg:-right-[120px] lg:w-[620px] lg:opacity-[0.07]" />
        <div
          className={`${shell} relative grid items-end gap-10 py-16 lg:grid-cols-[minmax(0,1.4fr)_auto] lg:py-24`}
        >
          <div className="flex max-w-3xl flex-col gap-5">
            <h1 className="font-heading text-[1.9rem] font-bold leading-[1.08] tracking-tight lg:text-[56px]">
              Website, hosting and marketing packages
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#C9BEB7] lg:text-lg">
              Guide prices for typical projects. Choose a package, or ask for a
              quotation that fits the work you actually need.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <QuoteButton className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <section className="bg-[#FFF6F1]">
        <div className={`${shell} flex flex-col gap-5 py-12 lg:py-24`}>
          {flagship ? (
            <Link
              href="/packages/growth"
              className="group grid overflow-hidden rounded-[2px] bg-[#1F1A17] text-[#FFF6F1] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
            >
              <div className="flex flex-col gap-4 p-6 lg:p-12">
                <span className="w-fit rounded-[2px] bg-[#FA7D54] px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wide text-[#1F1A17]">
                  Best value
                </span>
                <h2 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl">
                  {flagship.content.display_name}
                </h2>
                {flagship.content.introduction ? (
                  <p className="text-base leading-relaxed text-[#C9BEB7]">
                    {flagship.content.introduction}
                  </p>
                ) : null}
                <div className="mt-auto flex flex-col items-start gap-4 border-t border-[#FFF6F1]/10 pt-5 lg:flex-row lg:items-center lg:justify-between">
                  <span className="text-[15px] text-[#E6DCD6]">
                    From{" "}
                    <span className="font-heading text-2xl font-bold text-[#FA7D54]">
                      {lowestFlagship !== null
                        ? formatGbp(lowestFlagship)
                        : "£445"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 font-heading text-[15px] font-semibold text-[#FA7D54] underline-offset-4 group-hover:underline">
                    View flagship packages{" "}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-0.5 bg-[#1F1A17] p-0.5">
                {flagships.map((story) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={story.uuid}
                    src={
                      FLAGSHIP_IMAGES[story.content.package_id] ||
                      "/logo-svg-pattern.svg"
                    }
                    alt=""
                    className="aspect-[1288/918] h-full w-full object-cover"
                  />
                ))}
              </div>
            </Link>
          ) : null}

          <div className="hidden gap-5 lg:grid lg:grid-cols-3">
            {categories.map((story) => {
              const href = packagePath(story.full_slug);
              const Icon = categoryIcon(href);
              const logo = categoryLogo(href);
              const price = categoryPrice(story, data);
              const services = resolveServices(data, story.content.services);
              return (
                <Link
                  key={story.uuid}
                  href={href}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-white text-[#1A1614]"
                >
                  <div className="relative flex h-36 items-start justify-between overflow-hidden bg-[#1A1614] p-7">
                    <Mark className="pointer-events-none absolute -right-14 -bottom-20 w-60 opacity-[0.09]" />
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={logo}
                        alt=""
                        className="relative size-16 object-contain"
                      />
                    ) : (
                      <span className="relative grid size-16 place-items-center rounded-[2px] bg-[#FA7D54] text-[#1F1A17]">
                        <Icon className="size-7" aria-hidden="true" />
                      </span>
                    )}
                    <span className="relative rounded-[2px] border border-[#FFF6F1]/20 px-2.5 py-1 text-xs font-semibold text-[#E6DCD6]">
                      {categoryCount(services)}
                    </span>
                    <span className="absolute bottom-0 left-0 h-[3px] w-1/3 bg-[#FA7D54]" />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-7">
                    <h3 className="font-heading text-[22px] font-bold leading-snug">
                      {story.content.display_name}
                    </h3>
                    {story.content.introduction ? (
                      <p className="text-[15px] leading-relaxed text-[#4A4440]">
                        {story.content.introduction}
                      </p>
                    ) : null}
                    <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                      <div>
                        <p className="text-[13px] text-[#6B615B]">
                          {price.label}
                        </p>
                        <p className="font-heading text-3xl font-bold tracking-tight">
                          {price.price}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-[#1A1A1A] underline-offset-4 group-hover:underline">
                        View{" "}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 lg:hidden">
            {categories.map((story) => {
              const href = packagePath(story.full_slug);
              const Icon = categoryIcon(href);
              const logo = categoryLogo(href);
              const price = categoryPrice(story, data);
              return (
                <Link
                  key={story.uuid}
                  href={href}
                  className="group flex items-start justify-between gap-3 rounded-[2px] border border-[#F0E2D9] bg-white p-4 sm:grid sm:grid-cols-[44px_minmax(0,1fr)_18px] sm:items-center sm:gap-3.5"
                >
                  <span className="flex min-w-0 flex-1 flex-col items-start gap-3 sm:contents">
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logo} alt="" className="size-11 object-contain" />
                    ) : (
                      <span className="grid size-11 place-items-center rounded-[2px] bg-[#FFE7DD] text-[#D2552B]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block font-heading text-base font-bold underline-offset-4 group-hover:underline">
                        {story.content.display_name}
                      </span>
                      <span className="text-[13px] text-[#6B615B]">
                        {price.label}{" "}
                        <strong className="text-[#1A1614]">{price.price}</strong>
                      </span>
                    </span>
                  </span>
                  <ChevronRight
                    className="mt-1 size-4 shrink-0 text-[#D2552B] sm:mt-0"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function PageHero({
  title,
  text,
  items,
}: {
  title: string;
  text?: string;
  items: { href?: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-[#1A1614] text-[#FFF6F1]">
      <Mark className="pointer-events-none absolute -top-16 -right-16 w-72 opacity-[0.08] lg:-top-[100px] lg:-right-[100px] lg:w-[480px] lg:opacity-[0.07]" />
      <div className={`${shell} relative flex flex-col gap-6 py-10 lg:gap-8 lg:py-16`}>
        <Breadcrumb items={items} />
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.4fr)_auto]">
        <div className="flex max-w-3xl flex-col gap-5">
          <h1 className="font-heading text-[1.9rem] font-bold leading-[1.08] tracking-tight lg:text-[56px]">
            {title}
          </h1>
          {text ? (
            <p className="max-w-2xl text-base leading-relaxed text-[#C9BEB7] lg:text-lg">
              {text}
            </p>
          ) : null}
        </div>
        <QuoteButton className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}

function SpendTable({
  services,
}: {
  services: PricingStory<PricingServiceContent>[];
}) {
  return (
    <div className="overflow-x-auto rounded-[2px] border border-[#F0E2D9]">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <thead className="bg-[#1F1A17] text-[#FFF6F1]">
          <tr>
            <th className="px-5 py-4 font-heading font-semibold">
              Monthly advertising spend
            </th>
            <th className="px-5 py-4 font-heading font-semibold">
              Management fee
            </th>
          </tr>
        </thead>
        <tbody>
          {services.map((service, index) => (
            <tr
              key={service.uuid}
              className={index % 2 === 0 ? "bg-white" : "bg-[#FFF6F1]"}
            >
              <th className="px-5 py-3.5 text-left font-medium">
                {service.content.service_id === "additional-platform-management"
                  ? "Additional advertising platform"
                  : service.content.price_context}
              </th>
              <td className="px-5 py-3.5 font-heading font-semibold">
                {formatServicePrice(service.content)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdsManagement({
  heading,
  introduction,
  services,
  data,
}: {
  heading?: string;
  introduction?: string;
  services: PricingStory<PricingServiceContent>[];
  data: PricingData;
}) {
  const bands = services.filter((service) =>
    service.content.service_id.startsWith("ads-management-"),
  );
  const extra = services.find(
    (service) =>
      service.content.service_id === "additional-platform-management",
  );
  const microsoft = serviceById(data, "microsoft-ads-management");
  const google = bands[0];
  const cards = [
    google
      ? {
          service: google,
          title: "Google Ads Management",
          price: "From £125/month",
          context: "Priced by monthly advertising spend",
          index: 3,
          total: 4,
        }
      : null,
    microsoft
      ? {
          service: microsoft,
          title: microsoft.content.display_name,
          price: formatServicePrice(microsoft.content),
          context: microsoft.content.price_context || "",
          index: 2,
          total: 4,
        }
      : null,
    extra
      ? {
          service: extra,
          title: extra.content.display_name,
          price: formatServicePrice(extra.content),
          context: extra.content.price_context || "",
          index: 1,
          total: 4,
        }
      : null,
  ].filter((card): card is NonNullable<typeof card> => card !== null);

  return (
    <section className={`${shell} py-16 lg:py-24`}>
      <div className="max-w-3xl">
        <h2 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl">
          {heading || "Monthly management"}
        </h2>
        {introduction ? (
          <p className="mt-4 text-base leading-relaxed text-[#4A4440]">
            {introduction}
          </p>
        ) : null}
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {cards.map((card) => {
          const tier = TIER_STYLES[card.index];
          const ideal = idealForLines(card.service.content.ideal_for);
          return (
            <article
              key={card.title}
              className="flex h-full flex-col overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-white"
            >
              <div className={`flex flex-col gap-3 px-6 py-7 ${tier.header}`}>
                <TierMeter
                  index={card.index}
                  total={card.total}
                  on={tier.on}
                  off={tier.off}
                />
                <h3 className="font-heading text-xl font-bold leading-snug">
                  {card.title}
                </h3>
                <p className="font-heading text-[2rem] font-bold leading-none tracking-tight">
                  {card.price.replace(/^From /, "")}
                </p>
                {card.context ? (
                  <p className={`text-sm ${tier.sub}`}>{card.context}</p>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col gap-3 px-6 py-5">
                {card.service.content.headline ? (
                  <p className="font-heading font-semibold">
                    {card.service.content.headline}
                  </p>
                ) : null}
                {card.service.content.summary ? (
                  <p className="text-sm leading-relaxed text-[#4A4440]">
                    {card.service.content.summary}
                  </p>
                ) : null}
                {ideal.length > 0 ? (
                  <ul className="mt-2 flex flex-col gap-2">
                    {ideal.map((item) => (
                      <CheckItem key={item}>{item}</CheckItem>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="px-6 pb-6">
                <QuoteButton variant="charcoal" className="w-full" />
              </div>
            </article>
          );
        })}
      </div>
      <h3 className="mt-14 font-heading text-2xl font-bold">Management fees</h3>
      <div className="mt-4">
        <SpendTable services={[...bands, ...(extra ? [extra] : [])]} />
      </div>
      <div className="mt-14">
        <ComparisonBlock
          title="Compare management"
          services={services}
          data={data}
        />
      </div>
    </section>
  );
}

export function OverviewPage({
  story,
  data,
}: {
  story: PricingStory<PackageOverviewContent>;
  data: PricingData;
}) {
  const services = resolveServices(data, story.content.services);
  const secondary = resolveServices(data, story.content.secondary_services);
  const flagships = resolveFlagships(data, story.content.flagships);
  const adsManagement =
    secondary.length > 0 &&
    secondary.every((service) => service.content.family === "ads_management");
  const ongoing = secondary.find(
    (service) => service.content.service_id === "gbp-ongoing-management",
  );

  return (
    <div className="bg-white text-[#1A1614]">
      <SiteNav />
      <PageHero
        title={story.content.display_name}
        text={story.content.introduction}
        items={[
          { href: "/packages", label: "Packages" },
          { label: story.content.display_name },
        ]}
      />
      {adsManagement ? (
        <AdsManagement
          heading={story.content.secondary_heading}
          introduction={story.content.secondary_introduction}
          services={secondary}
          data={data}
        />
      ) : null}
      {services.length > 0 ? (
        <div className={adsManagement ? "border-t border-[#F0E2D9]" : ""}>
          {adsManagement ? (
            <div className={`${shell} pt-16 lg:pt-20`}>
              <h2 className="font-heading text-3xl font-bold tracking-tight">
                Campaign setup
              </h2>
            </div>
          ) : null}
          <TypeIndex
            services={services}
            linkToDetails={Boolean(story.content.show_detail_links)}
            data={data}
            compareTitle={
              adsManagement
                ? "Compare campaign setup"
                : `Compare ${story.content.display_name.toLowerCase()}`
            }
            compact={adsManagement}
          />
        </div>
      ) : null}
      {ongoing ? (
        <section className={`${shell} pb-16 lg:pb-24`}>
          <DarkOptionalCard
            title={ongoing.content.display_name}
            text={ongoing.content.summary}
            price={formatServicePrice(ongoing.content).replace("/month", "")}
            period="per month"
            href={ongoing.content.detail_path || "/packages/local-seo"}
            linkLabel="View Local SEO packages"
          />
        </section>
      ) : null}
      {flagships.length > 0 ? (
        <FlagshipIndex
          flagships={flagships}
          data={data}
          embedded={services.length > 0}
        />
      ) : null}
    </div>
  );
}

function FlagshipIndex({
  flagships,
  data,
  embedded = false,
}: {
  flagships: PricingStory<PricingFlagshipContent>[];
  data: PricingData;
  embedded?: boolean;
}) {
  return (
    <section className={`${shell} ${embedded ? "pb-16" : "py-16 lg:py-24"}`}>
      <div className="grid gap-6 lg:grid-cols-2">
        {flagships.map((flagship) => {
          const image = FLAGSHIP_IMAGES[flagship.content.package_id];
          const save = flagshipSaving(flagship);
          const chips = flagshipChips(flagship, data);
          const href = packagePath(flagship.full_slug);
          const amount = formatGbp(
            numericPrice(flagship.content.price_gbp, "from", "one_off") || 0,
          );
          return (
            <article
              key={flagship.uuid}
              className="flex flex-col overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-white"
            >
              <Link href={href} className="relative block bg-[#F7F3F0]">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image}
                    alt={flagship.content.display_name}
                    className="aspect-[1288/918] w-full object-cover"
                  />
                ) : null}
                {save ? (
                  <span className="absolute top-4 right-4 rounded-[2px] bg-[#1F1A17] px-3 py-2 font-heading text-[13px] font-bold text-[#FFF6F1]">
                    Save {save}
                  </span>
                ) : null}
              </Link>
              <div className="flex items-center justify-between gap-3 p-5 lg:hidden">
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    {flagship.content.display_name}
                  </h3>
                  <p className="text-sm text-[#6B615B]">
                    From <strong className="text-[#1A1A1A]">{amount}</strong>
                  </p>
                </div>
                <Button variant="charcoal" size="icon" asChild>
                  <Link
                    href={href}
                    aria-label={`View ${flagship.content.display_name}`}
                  >
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
              <div className="hidden flex-1 flex-col gap-3.5 p-8 lg:flex">
                <div className="flex items-end justify-between gap-4">
                  <h3 className="font-heading text-[26px] font-bold leading-tight">
                    {flagship.content.display_name}
                  </h3>
                  <p className="text-right">
                    <span className="block text-[13px] text-[#6B615B]">
                      From
                    </span>
                    <span className="font-heading text-4xl font-bold leading-none tracking-tight text-[#D2552B]">
                      {amount}
                    </span>
                  </p>
                </div>
                {flagship.content.summary ? (
                  <p className="text-[15px] leading-relaxed text-[#4A4440]">
                    {flagship.content.summary}
                  </p>
                ) : null}
                {chips.length > 0 ? (
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#FFF6F1] px-2.5 py-1.5 text-[13px] font-semibold"
                      >
                        <Check
                          className="size-3.5 text-[#D2552B]"
                          aria-hidden="true"
                        />
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                  <Button variant="charcoal" size="lg" asChild>
                    <Link href={href}>View details</Link>
                  </Button>
                  <QuoteButton variant="charcoal-outline" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Glance({
  name,
  meter,
  rows,
  price,
  save,
}: {
  name: string;
  meter?: ReactNode;
  rows: { label: string; value: string; muted?: boolean }[];
  price: string;
  save?: string;
}) {
  return (
    <aside className="overflow-hidden rounded-[2px] border border-[#F0E2D9] lg:sticky lg:top-6 xl:top-24">
      <div className="relative overflow-hidden bg-[#1A1614] px-6 py-6 text-[#FFF6F1]">
        <Mark className="pointer-events-none absolute -top-10 -right-10 w-36 opacity-[0.09]" />
        <p className="relative font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#FA7D54]">
          {save ? "Price breakdown" : "At a glance"}
        </p>
        <p className="relative mt-2 font-heading text-lg font-bold">{name}</p>
        {meter ? <div className="relative mt-3">{meter}</div> : null}
      </div>
      <div className="px-6 py-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 border-b border-[#F5EDE8] py-3.5 text-[15px]"
          >
            <span className="text-[#4A4440]">{row.label}</span>
            <span
              className={`text-right font-heading font-semibold ${row.muted ? "text-[#6B615B] line-through" : ""}`}
            >
              {row.value}
            </span>
          </div>
        ))}
        <div className="flex items-baseline justify-between py-4">
          <span className="font-heading text-[15px] font-semibold">
            Package price
          </span>
          <span className="font-heading text-4xl font-bold leading-none text-[#D2552B]">
            {price}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-6 pb-6">
        {save ? (
          <span className="w-fit rounded-[2px] bg-[#1F1A17] px-2.5 py-1.5 font-heading text-[13px] font-bold text-[#FFF6F1]">
            You save {save} at this scope
          </span>
        ) : null}
        <QuoteButton label="Discuss this package" className="w-full" />
      </div>
    </aside>
  );
}

export function DetailPage({
  service,
  data,
}: {
  service: PricingStory<PricingServiceContent>;
  data: PricingData;
}) {
  const overview = overviewForService(data, service);
  const family = overview
    ? resolveServices(data, overview.content.services)
    : [service];
  const index = Math.max(
    family.findIndex((item) => item.uuid === service.uuid),
    0,
  );
  const tier = tierStyle(index, family.length);
  const price = priceParts(service.content);
  const parentHref = overview
    ? packagePath(overview.full_slug)
    : "/packages/websites";
  const parentLabel = overview?.content.display_name || "Website packages";
  const hostingFeature = (service.content.features || []).find(
    (feature) => feature.feature === "website.hosting",
  );
  const hosting = hostingFeature
    ? serviceById(
        data,
        hostingFeature.label?.includes("15")
          ? "essential-hosting"
          : "professional-hosting",
      )
    : undefined;
  const groups = includedGroups(service, family, data);
  const ladder = [...family].reverse();

  return (
    <div className="bg-white text-[#1A1614]">
      <SiteNav />
      <section className="relative overflow-hidden bg-[#1A1614] text-[#FFF6F1]">
        <Mark className="pointer-events-none absolute -top-16 -right-16 w-72 opacity-[0.08] lg:hidden" />
        <Mark className="pointer-events-none absolute -bottom-[200px] -left-[140px] hidden w-[520px] opacity-[0.06] lg:block" />
        <div className={`${shell} relative py-10 lg:py-16`}>
          <Breadcrumb
            items={[
              { href: "/packages", label: "Packages" },
              { href: parentHref, label: parentLabel },
              { label: service.content.display_name },
            ]}
          />
          <div className="mt-6 grid items-center gap-10 lg:mt-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between lg:hidden">
              <TierMeter
                index={index}
                total={family.length}
                on="bg-[#FA7D54]"
                off="bg-[#FFF6F1]/20"
              />
              {scopeChip(service.content) ? (
                <span className="rounded-[2px] border border-[#FFF6F1]/20 px-2.5 py-1 text-xs font-semibold">
                  {scopeChip(service.content)}
                </span>
              ) : null}
            </div>
            <h1 className="font-heading text-[1.9rem] font-bold leading-[1.08] tracking-tight lg:text-[56px]">
              {service.content.display_name}
            </h1>
            {service.content.headline ? (
              <p className="max-w-xl text-lg leading-snug text-[#E6DCD6]">
                {service.content.headline}
              </p>
            ) : null}
            <p className="mt-2 flex items-baseline gap-2.5">
              {price.qualifier ? (
                <span className="text-[15px] text-[#B8ADA6]">
                  {price.qualifier}
                </span>
              ) : null}
              <span className="font-heading text-4xl font-bold leading-none tracking-tight text-[#FA7D54] lg:text-[52px]">
                {price.amount}
              </span>
            </p>
            <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <QuoteButton className="w-full sm:w-auto" />
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white bg-transparent text-white shadow-none hover:bg-white/10 hover:text-white dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white/10 dark:hover:text-white sm:w-auto"
                asChild
              >
                <Link href={parentHref}>Compare packages</Link>
              </Button>
            </div>
          </div>
          <div className="hidden flex-col gap-1.5 lg:flex">
            <p className="mb-2 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#B8ADA6]">
              Where it sits in the range
            </p>
            {ladder.map((item) => {
              const current = item.uuid === service.uuid;
              const itemIndex = family.findIndex(
                (entry) => entry.uuid === item.uuid,
              );
              const itemPrice = priceParts(item.content);
              return current ? (
                <div
                  key={item.uuid}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-[2px] border border-[#FA7D54] bg-[#FA7D54] px-5 py-4 text-[#1F1A17]"
                >
                  <TierMeter
                    index={itemIndex}
                    total={family.length}
                    on="bg-[#1F1A17]"
                    off="bg-[#1F1A17]/20"
                  />
                  <span>
                    <span className="block font-heading font-bold">
                      {item.content.display_name}
                    </span>
                    <span className="text-[13px] text-[#3A2A22]">
                      {scopeChip(item.content)} · {itemPrice.qualifier}{" "}
                      {itemPrice.amount}
                    </span>
                  </span>
                  <span className="font-heading text-xs font-bold">
                    This package
                  </span>
                </div>
              ) : (
                <Link
                  key={item.uuid}
                  href={serviceHref(item) || parentHref}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-[2px] border border-[#FFF6F1]/12 bg-[#FFF6F1]/4 px-5 py-4"
                >
                  <TierMeter
                    index={itemIndex}
                    total={family.length}
                    on="bg-[#FA7D54]"
                    off="bg-[#FFF6F1]/20"
                  />
                  <span>
                    <span className="block font-heading font-bold underline-offset-4 group-hover:underline">
                      {item.content.display_name}
                    </span>
                    <span className="text-[13px] text-[#B8ADA6]">
                      {scopeChip(item.content)} · {itemPrice.qualifier}{" "}
                      {itemPrice.amount}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      <section
        className={`${shell} grid gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-20 lg:py-24`}
      >
        <div className="flex flex-col gap-14">
          {service.content.summary ? (
            <p className="font-heading text-xl font-medium leading-relaxed lg:text-[22px]">
              {service.content.summary}
            </p>
          ) : null}
          {idealForLines(service.content.ideal_for).length > 0 ? (
            <div>
              <h2 className="font-heading text-[28px] font-bold leading-[1.08]">Ideal for</h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {idealForLines(service.content.ideal_for).map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-[2px] bg-[#FFF6F1] p-4 text-[15px] leading-snug"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#D2552B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          {groups.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-[28px] font-bold leading-[1.08]">
                What&apos;s included
              </h2>
              {groups.map((group) => (
                <div
                  key={group.title}
                  className={`overflow-hidden rounded-[2px] border ${group.exclusive ? "border-[#1A1614]" : "border-[#F0E2D9]"}`}
                >
                  <div
                    className={`flex items-center justify-between gap-4 px-5 py-4 ${group.exclusive ? "bg-[#1A1614]" : "bg-[#FFF6F1]"}`}
                  >
                    <span
                      className={`font-heading text-[13px] font-bold uppercase tracking-[0.12em] ${group.exclusive ? "text-[#FA7D54]" : "text-[#1A1A1A]"}`}
                    >
                      {group.title}
                    </span>
                    {group.exclusive ? (
                      <span className="text-[13px] font-semibold text-[#E6DCD6]">
                        Only in this package
                      </span>
                    ) : null}
                  </div>
                  <ul className="grid gap-3 px-5 py-5 sm:grid-cols-2">
                    {group.rows.map((row) => (
                      <li
                        key={row}
                        className="flex gap-2.5 text-[15px] leading-snug"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-[#D2552B]"
                          aria-hidden="true"
                        />
                        <span>{row}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {service.content.conditions ? (
                <p className="text-sm leading-relaxed text-[#6B615B]">
                  {service.content.conditions}
                </p>
              ) : null}
            </div>
          ) : null}
          {hosting ? (
            <div>
              <h2 className="font-heading text-[28px] font-bold leading-[1.08]">
                Optional monthly service
              </h2>

              <div className="mt-4">
                <DarkOptionalCard
                  title="Hosting and maintenance"
                  text={hosting.content.summary}
                  price={formatGbp(
                    numericPrice(
                      hosting.content.price_gbp,
                      hosting.content.price_qualifier,
                      hosting.content.billing_type,
                    ) || 0,
                  )}
                  period="per month"
                  href="/packages/hosting"
                  linkLabel="View hosting plans"
                />
              </div>
            </div>
          ) : null}
        </div>
        <Glance
          name={service.content.display_name}
          meter={
            <TierMeter
              index={index}
              total={family.length}
              on={tier.on}
              off={tier.off}
            />
          }
          rows={glanceRows(service.content, data)}
          price={price.amount}
        />
      </section>

      {family.filter((item) => item.uuid !== service.uuid).length > 0 ? (
        <section className="bg-[#FFF6F1]">
          <div className={`${shell} py-16 lg:py-24`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl">
                Other {parentLabel.toLowerCase()}
              </h2>
              <Link
                href={parentHref}
                className="inline-flex items-center gap-2 font-heading font-semibold text-[#1A1A1A] underline-offset-4 hover:underline"
              >
                Compare all <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {family
                .filter((item) => item.uuid !== service.uuid)
                .map((item) => {
                  const itemIndex = family.findIndex(
                    (entry) => entry.uuid === item.uuid,
                  );
                  const itemTier = tierStyle(itemIndex, family.length);
                  const itemPrice = priceParts(item.content);
                  const href = serviceHref(item);
                  return (
                    <Link
                      key={item.uuid}
                      href={href || parentHref}
                      className={`group flex flex-col gap-3.5 rounded-[2px] border border-[#F0E2D9] p-6 ${itemTier.header}`}
                    >
                      <div className="flex items-center justify-between">
                        <TierMeter
                          index={itemIndex}
                          total={family.length}
                          on={itemTier.on}
                          off={itemTier.off}
                        />
                        {scopeChip(item.content) ? (
                          <span
                            className={`rounded-[2px] px-2.5 py-1 text-xs font-semibold ${itemTier.chip}`}
                          >
                            {scopeChip(item.content)}
                          </span>
                        ) : null}
                      </div>
                      <span className="font-heading text-xl font-bold">
                        {item.content.display_name}
                      </span>
                      <span className="flex items-baseline gap-1.5">
                        {itemPrice.qualifier ? (
                          <span className={`text-sm ${itemTier.sub}`}>
                            {itemPrice.qualifier}
                          </span>
                        ) : null}
                        <span className="font-heading text-[32px] font-bold leading-none">
                          {itemPrice.amount}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold underline-offset-4 group-hover:underline">
                        View details{" "}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function FlagshipPage({
  story,
  data,
}: {
  story: PricingStory<PricingFlagshipContent>;
  data: PricingData;
}) {
  const included = resolveServices(data, story.content.included_services);
  const optional = resolveServices(data, story.content.optional_services);
  const includedTotal = included.reduce((sum, service) => {
    const amount = numericPrice(
      service.content.price_gbp,
      service.content.price_qualifier,
      service.content.billing_type,
    );
    return amount === null ? sum : sum + amount;
  }, 0);
  const packageAmount = numericPrice(
    story.content.price_gbp,
    "from",
    "one_off",
  );
  const saving =
    flagshipSaving(story) ||
    (packageAmount !== null && includedTotal > packageAmount
      ? formatGbp(includedTotal - packageAmount)
      : "");
  const image = FLAGSHIP_IMAGES[story.content.package_id];
  const breakdown = [
    ...included.map((service) => ({
      label: service.content.display_name,
      value: formatServicePrice(service.content),
      muted: false,
    })),
    {
      label: "Individual guide value",
      value: formatGbp(includedTotal),
      muted: true,
    },
  ];

  return (
    <div className="bg-white text-[#1A1614]">
      <SiteNav />
      <section className="relative overflow-hidden bg-[#1A1614] text-[#FFF6F1]">
        <Mark className="pointer-events-none absolute -top-16 -right-16 w-72 opacity-[0.08] lg:-top-[100px] lg:-right-[100px] lg:w-[480px] lg:opacity-[0.07]" />
        <div className={`${shell} relative py-10 lg:py-16`}>
          <Breadcrumb
            items={[
              { href: "/packages", label: "Packages" },
              { href: "/packages/growth", label: "Flagship packages" },
              { label: story.content.display_name },
            ]}
          />
          <div className="mt-6 grid items-center gap-8 lg:mt-8 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <h1 className="font-heading text-[1.9rem] font-bold leading-[1.08] tracking-tight lg:text-[56px]">
              {story.content.display_name}
            </h1>
            {story.content.headline ? (
              <p className="text-lg leading-snug text-[#E6DCD6]">
                {story.content.headline}
              </p>
            ) : null}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <span className="text-[15px] text-[#B8ADA6]">From</span>
              <span className="font-heading text-4xl font-bold leading-none tracking-tight text-[#FA7D54] lg:text-[52px]">
                {packageAmount !== null
                  ? formatGbp(packageAmount)
                  : formatFlagshipPrice(story.content)}
              </span>
              {saving ? (
                <span className="rounded-[2px] bg-[#FA7D54]/15 px-2.5 py-1.5 font-heading text-[13px] font-bold text-[#FFB59A]">
                  Save {saving}
                </span>
              ) : null}
            </div>
            <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <QuoteButton className="w-full sm:w-auto" />
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white bg-transparent text-white shadow-none hover:bg-white/10 hover:text-white dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white/10 dark:hover:text-white sm:w-auto"
                asChild
              >
                <Link href="/packages/growth">Compare packages</Link>
              </Button>
            </div>
          </div>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={story.content.display_name}
              className="w-full rounded-[2px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]"
            />
          ) : null}
        </div>
        </div>
      </section>

      <section
        className={`${shell} grid gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-20 lg:py-24`}
      >
        <div className="flex flex-col gap-14">
          {story.content.summary ? (
            <p className="font-heading text-xl font-medium leading-relaxed lg:text-[22px]">
              {story.content.summary}
            </p>
          ) : null}
          {idealForLines(story.content.ideal_for).length > 0 ? (
            <div>
              <h2 className="font-heading text-[28px] font-bold leading-[1.08]">Ideal for</h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {idealForLines(story.content.ideal_for).map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-[2px] bg-[#FFF6F1] p-4 text-[15px] leading-snug"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#D2552B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          <div className="flex flex-col gap-4">
            <h2 className="font-heading text-[28px] font-bold leading-[1.08]">
              What&apos;s included
            </h2>
            {included.map((service) => {
              const Icon =
                FAMILY_ICONS[service.content.family] || MonitorSmartphone;
              const logo = serviceLogo(service.content);
              return (
                <div
                  key={service.uuid}
                  className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-4 rounded-[2px] border border-[#F0E2D9] p-5 lg:p-6"
                >
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logo}
                      alt=""
                      className="size-[52px] object-contain"
                    />
                  ) : (
                    <span className="grid size-[52px] place-items-center rounded-[2px] bg-[#FFE7DD] text-[#D2552B]">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                  )}
                  <div>
                    <h3 className="font-heading text-lg font-bold">
                      {service.content.display_name}
                    </h3>
                    {service.content.summary ? (
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#4A4440]">
                        {service.content.summary}
                      </p>
                    ) : null}
                    <p className="mt-3 border-t border-[#F5EDE8] pt-3 text-sm text-[#6B615B]">
                      Worth{" "}
                      <strong className="font-heading text-[#1A1614]">
                        {formatServicePrice(service.content)}
                      </strong>{" "}
                      if bought on its own
                    </p>
                  </div>
                </div>
              );
            })}
            {story.content.included_note ? (
              <p className="text-sm leading-relaxed text-[#6B615B]">
                {story.content.included_note}
              </p>
            ) : null}
          </div>
          {optional.length > 0 ? (
            <div>
              <h2 className="font-heading text-[28px] font-bold leading-[1.08]">
                Optional monthly services
              </h2>
              <p className="mt-1 text-[15px] text-[#4A4440]">
                These are separate choices. The package price does not include
                them.
              </p>
              <div className="mt-4 flex flex-col gap-4">
                {optional.map((service) => {
                  const amount = numericPrice(
                    service.content.price_gbp,
                    service.content.price_qualifier,
                    service.content.billing_type,
                  );
                  return (
                    <DarkOptionalCard
                      key={service.uuid}
                      title={service.content.display_name}
                      text={service.content.summary}
                      price={
                        amount !== null
                          ? formatGbp(amount)
                          : formatServicePrice(service.content)
                      }
                      period={
                        service.content.billing_type === "monthly"
                          ? "per month"
                          : undefined
                      }
                      href={serviceHref(service)}
                      linkLabel="View this service"
                    />
                  );
                })}
              </div>
              {story.content.optional_note ? (
                <p className="mt-4 text-sm leading-relaxed text-[#6B615B]">
                  {story.content.optional_note}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
        <Glance
          name={story.content.display_name}
          rows={breakdown}
          price={
            packageAmount !== null
              ? formatGbp(packageAmount)
              : formatFlagshipPrice(story.content)
          }
          save={saving}
        />
      </section>
    </div>
  );
}

export function offerJsonLd(
  name: string,
  description: string | undefined,
  price: number | null,
) {
  const offer =
    price === null
      ? undefined
      : {
          "@type": "Offer",
          priceCurrency: "GBP",
          price: String(price),
          description: "Guide price. The final quotation confirms the scope.",
        };
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: { "@id": "https://www.bunkerdigital.co.uk/#bunker-digital" },
    ...(offer ? { offers: offer } : {}),
  };
}
