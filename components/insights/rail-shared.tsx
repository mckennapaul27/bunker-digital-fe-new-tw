import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, List } from "lucide-react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import { headingNumber, readingProgress } from "@/lib/insight-document";
import { cn } from "@/lib/utils";
import ShareLinks from "./share-links";

export function InsightRail({
  headings,
  activeId,
  mobileOpen,
  shareUrl,
  shareTitle,
  copy,
  onToggleMobile,
  onSelect,
}: {
  headings: CaseStudyHeading[];
  activeId?: string;
  mobileOpen: boolean;
  shareUrl: string;
  shareTitle: string;
  copy?: ReactNode;
  onToggleMobile?: () => void;
  onSelect?: (id: string) => void;
}) {
  const progress = readingProgress(headings, activeId);

  return (
    <div className="lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-8rem)] lg:flex-col lg:gap-7 lg:overflow-y-auto">
      {headings.length > 0 ? (
        <MobileContents
          headings={headings}
          open={mobileOpen}
          onToggle={onToggleMobile}
          onSelect={onSelect}
        />
      ) : null}
      <div className="hidden lg:flex lg:flex-col lg:gap-7">
        {headings.length > 0 ? (
          <DesktopContents
            headings={headings}
            activeId={activeId}
            progress={progress}
            onSelect={onSelect}
          />
        ) : null}
        {headings.length > 0 ? <div className="h-px bg-[#F0E2D9]" /> : null}
        <div className="flex flex-col gap-3">
          <span className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#8A7F78] uppercase">
            Share
          </span>
          <ShareLinks
            url={shareUrl}
            title={shareTitle}
            layout="row"
            copy={copy}
          />
        </div>
        <HelpCard />
      </div>
    </div>
  );
}

function HeadingLink({
  heading,
  index,
  className,
  numberClassName,
  onSelect,
}: {
  heading: CaseStudyHeading;
  index: number;
  className: string;
  numberClassName: string;
  onSelect?: (id: string) => void;
}) {
  return (
    <a
      href={`#${heading.id}`}
      className={className}
      onClick={
        onSelect
          ? (event) => {
              event.preventDefault();
              onSelect(heading.id);
            }
          : undefined
      }
    >
      <span className={numberClassName}>{headingNumber(index)}</span>
      {heading.label}
    </a>
  );
}

function MobileContents({
  headings,
  open,
  onToggle,
  onSelect,
}: {
  headings: CaseStudyHeading[];
  open: boolean;
  onToggle?: () => void;
  onSelect?: (id: string) => void;
}) {
  const summary = (
    <span className="flex h-[52px] w-full items-center justify-between px-4">
      <span className="flex items-center gap-2.5 font-heading text-[15px] font-semibold text-[#1A1614]">
        <List className="size-[18px] text-[#D2552B]" aria-hidden="true" />
        On this page
      </span>
      <ChevronDown
        className={cn(
          "size-[18px] text-[#1A1614] transition-transform duration-300",
          open && "rotate-180",
        )}
        aria-hidden="true"
      />
    </span>
  );

  return (
    <div className="mb-5 rounded-[2px] border border-[#EADBD1] lg:hidden">
      {onToggle ? (
        <button
          type="button"
          className="w-full text-left"
          aria-expanded={open}
          onClick={onToggle}
        >
          {summary}
        </button>
      ) : (
        <div>{summary}</div>
      )}
      <div hidden={!open}>
        <div className="flex flex-col px-2 pb-2">
          {headings.map((heading, index) => (
            <HeadingLink
              key={heading.id}
              heading={heading}
              index={index}
              onSelect={onSelect}
              className="grid grid-cols-[24px_minmax(0,1fr)] gap-2 border-t border-[#F5EDE8] px-2 py-2.5 text-sm leading-[1.4] text-[#1A1614]"
              numberClassName="font-heading text-xs font-semibold text-[#D2552B]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DesktopContents({
  headings,
  activeId,
  progress,
  onSelect,
}: {
  headings: CaseStudyHeading[];
  activeId?: string;
  progress: number;
  onSelect?: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <span className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#8A7F78] uppercase">
          On this page
        </span>
        <span className="font-heading text-[13px] font-semibold text-[#D2552B]">
          {progress}%
        </span>
      </div>
      <div className="h-[3px] overflow-hidden rounded-[2px] bg-[#F0E2D9]">
        <div
          className="h-full bg-[#FA7D54] transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-1 flex flex-col gap-0.5">
        {headings.map((heading, index) => {
          const active = heading.id === activeId;
          return (
            <HeadingLink
              key={heading.id}
              heading={heading}
              index={index}
              onSelect={onSelect}
              className={cn(
                "grid grid-cols-[24px_minmax(0,1fr)] gap-2 rounded-[2px] px-2.5 py-[9px] text-sm leading-[1.45] transition-colors",
                active
                  ? "bg-[#FFF6F1] font-semibold text-[#1A1614]"
                  : "text-[#6B615B] hover:text-[#1A1614]",
              )}
              numberClassName={cn(
                "pt-px font-heading text-xs font-semibold",
                active ? "text-[#D2552B]" : "text-[#A0958E]",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

function HelpCard() {
  return (
    <div className="relative overflow-hidden rounded-[2px] bg-[#1F1A17] p-[22px] text-[#FFF6F1]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[30px] -bottom-[30px] w-[120px] opacity-[0.12]"
      />
      <p className="relative font-heading text-base leading-snug font-bold">
        Need help with a project?
      </p>
      <Link
        href="/discuss-project"
        className="relative mt-3 inline-flex items-center gap-2 font-heading text-sm font-semibold text-[#FA7D54] hover:text-[#FFB59A]"
      >
        Discuss your project
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
