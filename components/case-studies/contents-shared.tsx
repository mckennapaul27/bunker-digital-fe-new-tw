import Link from "next/link";
import { ChevronDown, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import { cn } from "@/lib/utils";

export function ContentsNav({
  headings,
  activeId,
  mobileOpen,
  onToggleMobile,
  onSelect,
}: {
  headings: CaseStudyHeading[];
  activeId?: string;
  mobileOpen: boolean;
  onToggleMobile?: () => void;
  onSelect?: (id: string) => void;
}) {
  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <MobileContents
        headings={headings}
        open={mobileOpen}
        onToggle={onToggleMobile}
        onSelect={onSelect}
      />
      <DesktopContents
        headings={headings}
        activeId={activeId}
        onSelect={onSelect}
      />
    </div>
  );
}

function HeadingLink({
  heading,
  className,
  onSelect,
}: {
  heading: CaseStudyHeading;
  className: string;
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
    <span className="flex w-full items-center gap-3 px-4 py-3.5">
      <List className="size-5 shrink-0 text-[#E2643A]" aria-hidden="true" />
      <span className="font-heading text-[15px] font-bold text-[#1A1614]">
        On this page
      </span>
      <ChevronDown
        className={cn(
          "ml-auto size-5 shrink-0 text-[#1A1614] transition-transform duration-200",
          open && "rotate-180",
        )}
        aria-hidden="true"
      />
    </span>
  );

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#E8D9D0] bg-white lg:hidden">
      {onToggle ? (
        <button
          type="button"
          className="w-full cursor-pointer text-left"
          aria-expanded={open}
          onClick={onToggle}
        >
          {summary}
        </button>
      ) : (
        summary
      )}
      <div
        hidden={open ? undefined : true}
        className="border-t border-[#F3E6DE] px-4 py-1"
      >
        {headings.map((heading) => (
          <HeadingLink
            key={heading.id}
            heading={heading}
            onSelect={onSelect}
            className="block py-2.5 font-heading text-[15px] leading-snug font-semibold text-[#1A1614]"
          />
        ))}
      </div>
    </div>
  );
}

function DesktopContents({
  headings,
  activeId,
  onSelect,
}: {
  headings: CaseStudyHeading[];
  activeId?: string;
  onSelect?: (id: string) => void;
}) {
  return (
    <nav aria-label="On this page" className="hidden flex-col gap-6 lg:flex">
      <p className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#8A7F78] uppercase">
        On this page
      </p>
      <div className="flex flex-col border-l-2 border-[#F0E2D9]">
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <HeadingLink
              key={heading.id}
              heading={heading}
              onSelect={onSelect}
              className={cn(
                "-ml-0.5 border-l-2 py-2.5 pr-2 pl-[18px] font-heading text-[15px] leading-snug font-semibold",
                active
                  ? "border-[#FA7D54] text-[#1A1614]"
                  : "border-transparent text-[#6B615B] hover:text-[#1A1614]",
              )}
            />
          );
        })}
      </div>
      <Button asChild variant="charcoal" className="h-12 w-full">
        <Link href="/discuss-project">Discuss your project</Link>
      </Button>
    </nav>
  );
}
