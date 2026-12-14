import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, MousePointer2 } from "lucide-react";
import type {
  UseCaseGridComponent,
  UseCaseItemComponent,
} from "@/lib/storyblok-types";
import { getIcon } from "@/lib/icon-mapping";
import { cn } from "@/lib/utils";

export function useCaseItems(data: UseCaseGridComponent) {
  return (data.items || []).filter(
    (item) => item.title || item.description || item.outcome,
  );
}

function columnSpan(index: number, count: number): 2 | 3 | 6 {
  if (count === 1) return 6;
  const remainder = count % 3;
  if (remainder === 0) return 2;
  if (remainder === 2) return index < 2 ? 3 : 2;
  return index < 4 ? 3 : 2;
}

function spanClass(index: number, count: number) {
  const span = columnSpan(index, count);
  if (span === 6) return "lg:col-span-6";
  if (span === 3) return "lg:col-span-3";
  return "lg:col-span-2";
}

export function DesktopCard({
  item,
  index,
  count,
  revealed,
  onActivate,
  onDeactivate,
}: {
  item: UseCaseItemComponent;
  index: number;
  count: number;
  revealed: boolean;
  onActivate?: () => void;
  onDeactivate?: () => void;
}) {
  const Icon = item.icon_code ? getIcon(item.icon_code) : null;

  return (
    <div
      tabIndex={item.outcome ? 0 : undefined}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      className={cn(
        "group relative flex min-h-[300px] cursor-pointer flex-col gap-3.5 overflow-hidden rounded-[2px] bg-[#2A2420] p-9 outline-none focus-visible:ring-2 focus-visible:ring-[#FFF6F1]",
        spanClass(index, count),
      )}
    >
      {Icon ? (
        <span className="grid size-[52px] place-items-center rounded-[2px] bg-[rgba(250,125,84,0.16)] text-[#FA7D54]">
          <Icon className="size-[26px]" aria-hidden="true" />
        </span>
      ) : null}
      {item.title ? (
        <h3 className="mt-auto font-heading text-[22px] leading-[1.25] font-bold text-[#FFF6F1]">
          {item.title}
        </h3>
      ) : null}
      {item.description ? (
        <p className="font-body text-base leading-[1.6] text-[#C9BEB7]">
          {item.description}
        </p>
      ) : null}
      {item.outcome ? (
        <div
          className={cn(
            "absolute inset-0 flex translate-y-[101%] flex-col justify-between bg-[#FA7D54] p-9 text-[#1F1A17] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 motion-reduce:translate-y-0 motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-300 group-hover:motion-reduce:opacity-100 group-focus-within:motion-reduce:opacity-100",
            revealed && "translate-y-0 motion-reduce:opacity-100",
          )}
        >
          <Image
            src="/pricing/bunker-mark.svg"
            alt=""
            width={200}
            height={200}
            aria-hidden
            className="pointer-events-none absolute -right-10 -bottom-10 h-auto w-[200px] opacity-[0.18] brightness-0"
          />
          <span className="relative font-heading text-[13px] font-semibold tracking-[0.12em] uppercase">
            The outcome
          </span>
          <span className="relative max-w-[420px] font-heading text-[28px] leading-[1.2] font-bold tracking-[-0.01em]">
            {item.outcome}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function MobileCard({ item }: { item: UseCaseItemComponent }) {
  const Icon = item.icon_code ? getIcon(item.icon_code) : null;

  return (
    <article className="flex cursor-pointer flex-col gap-2.5 rounded-[2px] bg-[#2A2420] p-[22px]">
      <div className="flex items-center gap-3">
        {Icon ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-[2px] bg-[rgba(250,125,84,0.16)] text-[#FA7D54]">
            <Icon className="size-5" aria-hidden="true" />
          </span>
        ) : null}
        {item.title ? (
          <h3 className="font-heading text-[17px] leading-[1.25] font-bold text-[#FFF6F1]">
            {item.title}
          </h3>
        ) : null}
      </div>
      {item.description ? (
        <p className="font-body text-[15px] leading-[1.6] text-[#C9BEB7]">
          {item.description}
        </p>
      ) : null}
      {item.outcome ? (
        <div className="mt-2 grid grid-cols-[20px_minmax(0,1fr)] items-start gap-2.5 border-t border-[#FFF6F1]/10 pt-3.5">
          <ArrowRight
            className="mt-0.5 size-[18px] text-[#FA7D54]"
            aria-hidden="true"
          />
          <p className="font-heading text-[15px] leading-[1.35] font-semibold text-[#FFF6F1]">
            {item.outcome}
          </p>
        </div>
      ) : null}
    </article>
  );
}

export function UseCaseSection({
  data,
  items,
  cards,
}: {
  data: UseCaseGridComponent;
  items: UseCaseItemComponent[];
  cards: ReactNode;
}) {
  return (
    <section className="relative z-50 bg-[#1A1614] py-16 text-[#FFF6F1] lg:py-20 xl:py-28">
      <div className="container mx-auto flex flex-col gap-6 px-6 lg:gap-14 xl:px-12">
        <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-24">
          <div className="flex max-w-[880px] flex-col gap-3.5 lg:gap-5">
            {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#FA7D54] uppercase lg:gap-2.5 lg:text-sm">
              <span aria-hidden="true" className="h-0.5 w-5 bg-[#FA7D54] lg:w-6" />
              {data.overline || "Practical outcomes"}
            </p> */}
            {data.heading ? (
              <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#FFF6F1] lg:text-[3.25rem] lg:leading-[1.12]">
                {data.heading}
              </h2>
            ) : null}
          </div>
          <p className="hidden items-center justify-self-end gap-2.5 font-body text-[15px] text-[#C9BEB7] lg:flex">
            <MousePointer2 className="size-[18px]" aria-hidden="true" />
            Hover a card to see the outcome
          </p>
        </div>

        {items.length > 0 ? (
          <>
            <div className="hidden lg:grid lg:grid-cols-6 lg:gap-4">{cards}</div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
              {items.map((item) => (
                <MobileCard key={item._uid} item={item} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
