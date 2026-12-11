import { ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LegalSection } from "@/lib/legal-document";

export function LegalContents({
  sections,
  activeId,
  mobileOpen,
  email,
  onToggleMobile,
  onSelect,
}: {
  sections: LegalSection[];
  activeId?: string;
  mobileOpen: boolean;
  email: { value: string; href: string };
  onToggleMobile?: () => void;
  onSelect?: (id: string) => void;
}) {
  const links = sections.map((section) => {
    const active = section.id === activeId;
    return (
      <a
        key={section.id}
        href={`#${section.id}`}
        aria-current={active ? "true" : undefined}
        onClick={
          onSelect
            ? (event) => {
                event.preventDefault();
                onSelect(section.id);
              }
            : undefined
        }
        className={cn(
          "grid grid-cols-[22px_minmax(0,1fr)] gap-1.5 py-2.5 text-sm leading-[1.4] lg:ml-[-2px] lg:border-l-2 lg:py-[9px] lg:pl-4",
          active
            ? "font-semibold text-[#1A1614] lg:border-[#FA7D54]"
            : "text-[#6B615B] lg:border-transparent lg:hover:text-[#1A1614]",
        )}
      >
        <span className="pt-px font-heading text-xs font-semibold text-[#D2552B]">
          {section.number}
        </span>
        {section.title}
      </a>
    );
  });

  return (
    <>
      <div className="overflow-hidden rounded-[2px] border border-[#EADBD1] lg:hidden">
        <button
          type="button"
          className="flex h-[52px] w-full items-center justify-between px-4 text-left"
          aria-expanded={mobileOpen}
          onClick={onToggleMobile}
        >
          <span className="font-heading text-[15px] font-semibold text-[#1A1614]">
            Contents
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 text-[#1A1614] transition-transform duration-300 motion-reduce:transition-none",
              mobileOpen && "rotate-180",
            )}
          />
        </button>
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-[400ms] motion-reduce:transition-none",
            mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="divide-y divide-[#F5EDE8] px-3 pb-2">{links}</div>
          </div>
        </div>
      </div>

      <nav className="sticky top-24 hidden flex-col gap-3.5 lg:flex">
        <span className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#8A7F78] uppercase">
          Contents
        </span>
        <div className="flex flex-col border-l-2 border-[#F0E2D9]">{links}</div>
        <a
          href={email.href}
          className="mt-3 flex items-center gap-2.5 rounded-[2px] bg-[#FFF6F1] p-4 font-body text-sm leading-[1.45] text-[#1A1614]"
        >
          <Mail aria-hidden="true" className="size-[18px] shrink-0 text-[#D2552B]" />
          Questions? {email.value}
        </a>
      </nav>
    </>
  );
}
