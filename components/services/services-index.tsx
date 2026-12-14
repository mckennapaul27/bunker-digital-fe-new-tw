import Image from "next/image";
import Link from "next/link";
import TrustBar from "@/components/sections/trust-bar";
import CtaOrangeSplit from "@/components/sections/cta-orange-split";
import type {
  Service,
  ServiceIndexGroupComponent,
  ServicesIndexContent,
} from "@/lib/storyblok-types";

interface ServicesIndexProps {
  page: ServicesIndexContent;
  services: Service[];
}

function tagsFrom(value?: string) {
  return (value || "")
    .split(/\n|,/)
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 3);
}

function numberFor(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function ServicesIndex({ page, services }: ServicesIndexProps) {
  let count = 0;
  const groups = (page.groups || [])
    .map((group) => {
      const items = services
        .filter((service) => service.content.index_group === group.group)
        .sort(
          (a, b) =>
            Number(a.content.index_position || 0) -
            Number(b.content.index_position || 0),
        )
        .map((service) => ({ service, number: numberFor(count++) }));
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);

  return (
    <>
      <section className="relative overflow-hidden bg-[#1A1614] pb-[100px] text-[#FFF6F1] lg:pb-[162px]">
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={460}
          height={434}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[100px] hidden w-[460px] opacity-[0.04] lg:block"
        />
        <div className="relative container mx-auto flex flex-col gap-4 px-6 pt-8 lg:gap-[26px] lg:pt-[72px] xl:grid xl:grid-cols-[minmax(0,1fr)_420px] xl:items-end xl:gap-24 xl:px-12">
          <div className="flex flex-col gap-4 lg:gap-[26px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5 font-heading text-[13px] font-medium text-[#B8ADA6] lg:text-sm">
                <li>
                  <Link href="/" className="hover:text-[#FFF6F1]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#5E544E]">
                  /
                </li>
                <li>
                  <span aria-current="page" className="font-semibold text-[#FA7D54]">
                    Services
                  </span>
                </li>
              </ol>
            </nav>
            {page.headline ? (
              <h1 className="font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-balance lg:text-[3.75rem] lg:leading-[1.08] lg:tracking-[-0.03em]">
                {page.headline}
              </h1>
            ) : null}
          </div>
          {page.intro ? (
            <p className="font-body text-base leading-[1.6] text-[#D9CFC9] lg:max-w-[640px] lg:text-[19px]">
              {page.intro}
            </p>
          ) : null}
        </div>
      </section>
      <TrustBar />
      <section className="relative z-0 bg-white pt-28 pb-12 lg:pt-[160px] lg:pb-[120px]">
        <div className="container mx-auto flex flex-col gap-12 px-6 lg:gap-[88px] xl:px-12">
          {groups.map((group) => (
            <ServiceGroup key={group._uid} group={group} />
          ))}
        </div>
      </section>
      <CtaOrangeSplit
        title={page.cta_title || "Not sure which service you need?"}
        description={
          page.cta_description ||
          "Tell us about your business and we'll recommend the simplest way to get more enquiries."
        }
        primaryLinkText={page.cta_label || "Discuss your project"}
        primaryHref={page.cta_href || "/discuss-project"}
      />
    </>
  );
}

function ServiceGroup({
  group,
}: {
  group: ServiceIndexGroupComponent & {
    items: { service: Service; number: string }[];
  };
}) {
  return (
    <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-20">
      <div className="flex flex-col gap-3 lg:gap-3.5 lg:pt-7">
        {/* {group.eyebrow ? (
          <p className="flex items-center gap-2.5 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:text-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#FA7D54]" />
            {group.eyebrow}
          </p>
        ) : null} */}
        {group.heading ? (
          <h2 className="font-heading text-[1.4375rem] leading-[1.2] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[1.875rem]">
            {group.heading}
          </h2>
        ) : null}
      </div>
      <ul className="border-t border-[#EADBD1]">
        {group.items.map(({ service, number }) => (
          <ServiceRow key={service.uuid} service={service} number={number} />
        ))}
      </ul>
    </div>
  );
}

function ServiceRow({ service, number }: { service: Service; number: string }) {
  const title = service.content.index_title || service.name;
  const description = service.content.index_description;
  const short = service.content.index_short || description;
  const tags = tagsFrom(service.content.index_tags);
  return (
    <li className="border-b border-[#EADBD1]">
      <Link
        href={`/services/${service.slug}`}
        className="group grid grid-cols-[40px_minmax(0,1fr)] gap-3 py-5 transition-[padding] duration-300 hover:pl-3 lg:grid-cols-[56px_minmax(0,1fr)] lg:gap-6 lg:py-7"
      >
        <span
          aria-hidden="true"
          className="pt-1 font-heading text-xs font-semibold text-[#E2643A] lg:pt-[5px] lg:text-[15px]"
        >
          {number}
        </span>
        <span className="flex min-w-0 flex-col gap-1.5 lg:gap-2">
          <h3 className="font-heading text-[19px] leading-[1.25] font-bold text-[#1A1614] transition-colors duration-300 group-hover:text-[#E2643A] lg:text-2xl">
            {title}
          </h3>
          {short ? (
            <p className="font-body text-[15px] leading-[1.6] text-[#4A4440] lg:hidden">{short}</p>
          ) : null}
          {description ? (
            <p className="hidden max-w-[620px] font-body text-base leading-[1.6] text-[#4A4440] lg:block">
              {description}
            </p>
          ) : null}
          {tags.length > 0 ? (
            <ul aria-hidden="true" className="mt-1 hidden flex-wrap gap-2 lg:flex">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex h-[30px] items-center rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] px-3 font-body text-[13px] font-semibold text-[#4A4440]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </span>
      </Link>
    </li>
  );
}
