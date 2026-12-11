import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type {
  ProjectBrandingComponent,
  StoryblokAsset,
} from "@/lib/storyblok-types";

type Colour = {
  name: string;
  hex: string;
};

function coloursFrom(branding: ProjectBrandingComponent | null): Colour[] {
  if (!branding) return [];

  const named = [
    { name: "Primary", hex: branding.primary_color },
    { name: "Secondary", hex: branding.secondary_color },
    { name: "Accent", hex: branding.accent_color },
  ].filter((colour): colour is Colour => Boolean(colour.hex));

  const extras = (branding.color_theme || [])
    .filter((hex) => hex && !named.some((colour) => colour.hex === hex))
    .map((hex) => ({ name: "Colour", hex }));

  return [...named, ...extras];
}

function Cover({
  image,
  alt,
  className,
}: {
  image: StoryblokAsset;
  alt: string;
  className: string;
}) {
  return (
    <Image
      src={image.filename}
      alt={alt}
      fill
      priority
      className={className}
      unoptimized={image.filename.includes("a.storyblok.com")}
    />
  );
}

export default function StudyHero({
  title,
  clientName,
  logo,
  skills,
  branding,
  coverSm,
  coverLg,
}: {
  title: string;
  clientName: string;
  logo?: StoryblokAsset;
  skills: string[];
  branding: ProjectBrandingComponent | null;
  coverSm?: StoryblokAsset;
  coverLg?: StoryblokAsset;
}) {
  const colours = coloursFrom(branding);
  const font = branding?.primary_font;
  const showAssets = Boolean(font) || colours.length > 0;
  const logoSize = logo?.filename.match(/\/(\d+)x(\d+)\//);

  return (
    <section className="relative overflow-hidden bg-[#1A1614] text-[#FFF6F1]">
      <Image
        src="/pricing/bunker-mark.svg"
        alt=""
        width={520}
        height={491}
        aria-hidden
        className="pointer-events-none absolute -top-[100px] -right-[120px] hidden h-auto w-[520px] opacity-[0.06] lg:block"
      />
      <div className="container relative mx-auto flex flex-col gap-[22px] px-6 pt-10 lg:gap-12 lg:pt-[72px] xl:px-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 text-sm text-[#B8ADA6]">
          <Link href="/case-studies" className="transition-colors hover:text-[#FFF6F1]">
            Case studies
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-[#FFF6F1]">{clientName}</span>
        </nav>

        <div className="flex flex-col gap-[22px] lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <div className="flex flex-col gap-4 lg:gap-6">
            {logo?.filename ? (
              <Image
                src={logo.filename}
                alt={clientName}
                width={logoSize ? parseInt(logoSize[1]) : 56}
                height={logoSize ? parseInt(logoSize[2]) : 56}
                priority
                className="h-11 w-auto max-w-[180px] shrink-0 self-start object-contain lg:h-14"
              />
            ) : null}
            <h1 className="font-heading text-[1.875rem] leading-[1.12] font-bold tracking-[-0.02em] text-balance lg:text-[3.5rem] lg:leading-[1.08] lg:tracking-[-0.025em]">
              {title}
            </h1>
          </div>
          {skills.length > 0 ? (
            <div className="flex flex-col gap-3 lg:gap-3.5 lg:pb-2">
              <p className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#B8ADA6] uppercase">
                Skills & services
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-[2px] bg-[rgba(255,246,241,0.08)] px-2.5 py-1.5 font-heading text-xs font-semibold text-[#EDE4DF] lg:px-3 lg:py-[7px] lg:text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {showAssets ? (
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-3">
            {font ? (
              <div className="col-span-2 flex flex-col gap-2 rounded-[2px] bg-[#2A2420] p-4 lg:col-span-1 lg:gap-3 lg:px-6 lg:py-[22px]">
                <p className="text-[13px] text-[#B8ADA6] lg:text-sm">Primary font</p>
                <p className="font-heading text-xl leading-8 font-bold lg:text-2xl">{font}</p>
              </div>
            ) : null}
            {colours.map((colour) => (
              <div
                key={`${colour.name}-${colour.hex}`}
                className="flex flex-col gap-2 rounded-[2px] bg-[#2A2420] p-4 lg:gap-3 lg:px-6 lg:py-[22px]"
              >
                <p className="text-[13px] text-[#B8ADA6] lg:text-sm">{colour.name}</p>
                <div className="flex items-center gap-2.5 lg:gap-3.5">
                  <span
                    aria-hidden="true"
                    className="size-[26px] rounded-[2px] lg:size-8"
                    style={{ backgroundColor: colour.hex }}
                  />
                  <span className="font-heading text-[15px] font-semibold lg:text-lg">
                    {colour.hex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {coverSm?.filename || coverLg?.filename ? (
        <div className="relative mt-[22px] h-[200px] lg:mt-12 lg:h-[460px]">
          {coverSm?.filename ? (
            <Cover
              image={coverSm}
              alt={title}
              className={
                coverLg?.filename
                  ? "object-cover lg:hidden"
                  : "object-cover"
              }
            />
          ) : null}
          {coverLg?.filename ? (
            <Cover
              image={coverLg}
              alt={title}
              className={
                coverSm?.filename
                  ? "hidden object-cover lg:block"
                  : "object-cover"
              }
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
