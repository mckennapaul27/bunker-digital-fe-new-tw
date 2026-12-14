import type { ReactNode } from "react";
import type { ProcessGridComponent } from "@/lib/storyblok-types";
import type { LucideIcon } from "lucide-react";
import { getIcon } from "@/lib/icon-mapping";
import { cn } from "@/lib/utils";

export type ProcessStep = {
  id: string;
  title?: string;
  description?: string;
  icon: LucideIcon | null;
  number: string;
};

export function stepsFrom(data: ProcessGridComponent): ProcessStep[] {
  const items = data.columns?.filter((item) => item.title || item.description) || [];

  return items.map((item, index) => ({
    id: item._uid,
    title: item.title,
    description: item.description,
    icon: item.icon_code ? getIcon(item.icon_code) : null,
    number: String(index + 1).padStart(2, "0"),
  }));
}

export function railFill(localIndex: number) {
  if (localIndex < 0) return "0px";
  if (localIndex > 2) return "100%";
  return `calc(${localIndex} * ((100% - 96px) / 3) + ${localIndex * 48 + 56}px)`;
}

function chunkSteps(steps: ProcessStep[]) {
  const rows: ProcessStep[][] = [];
  for (let index = 0; index < steps.length; index += 3) {
    rows.push(steps.slice(index, index + 3));
  }
  return rows;
}

export function ProcessSection({
  data,
  steps,
  desktop,
}: {
  data: ProcessGridComponent;
  steps: ProcessStep[];
  desktop: ReactNode;
}) {
  return (
    <section className="relative z-50 bg-[#1A1614] py-16 text-[#FFF6F1] lg:py-20 xl:py-28">
      <div className="container mx-auto flex flex-col gap-9 px-6 lg:gap-20 xl:px-12">
        <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-24">
          <div className="flex flex-col gap-3.5 lg:gap-5">
            {/* {data.overline ? (
              <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#FA7D54] uppercase lg:gap-2.5 lg:text-sm">
                <span aria-hidden="true" className="h-0.5 w-5 bg-[#FA7D54] lg:w-6" />
                {data.overline}
              </p>
            ) : null} */}
            {data.headline ? (
              <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#FFF6F1] lg:text-[3.25rem] lg:leading-[1.12]">
                {data.headline}
              </h2>
            ) : null}
          </div>
          {data.subheadline ? (
            <p className="font-body text-base leading-[1.6] text-[#C9BEB7] lg:text-lg">
              {data.subheadline}
            </p>
          ) : null}
        </div>
        {desktop}
        {steps.length > 0 ? <ProcessMobileList steps={steps} /> : null}
      </div>
    </section>
  );
}

export function ProcessDesktop({
  steps,
  active,
  renderStep,
}: {
  steps: ProcessStep[];
  active: number;
  renderStep: (step: ProcessStep, index: number) => ReactNode;
}) {
  if (steps.length === 0) return null;

  const rows = chunkSteps(steps);

  return (
    <div className="hidden flex-col gap-[72px] lg:flex">
      {rows.map((row, rowIndex) => {
        const start = rowIndex * 3;

        return (
          <div
            key={row[0]?.id ?? rowIndex}
            className="relative grid grid-cols-3 gap-12"
          >
            <div
              aria-hidden="true"
              className="absolute top-[27px] right-0 left-0 h-0.5 bg-[rgba(255,246,241,0.12)]"
            />
            <div
              aria-hidden="true"
              className="absolute top-[27px] left-0 h-0.5 bg-[#FA7D54] motion-safe:transition-[width] motion-safe:duration-[600ms] motion-safe:ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              style={{ width: railFill(active - start) }}
            />
            {row.map((step, index) => renderStep(step, start + index))}
          </div>
        );
      })}
    </div>
  );
}

export function ProcessStepBody({
  step,
  lit,
  current,
}: {
  step: ProcessStep;
  lit: boolean;
  current: boolean;
}) {
  const Icon = step.icon;

  return (
    <>
      <div className="relative z-10 flex items-center gap-3.5">
        <span
          className={cn(
            "grid size-14 place-items-center rounded-[2px] border-2 font-heading text-lg font-bold motion-safe:transition-colors motion-safe:duration-[400ms]",
            lit
              ? "border-[#FA7D54] bg-[#FA7D54] text-[#1F1A17]"
              : "border-[rgba(255,246,241,0.25)] bg-[#1A1614] text-[#C9BEB7]"
          )}
        >
          {step.number}
        </span>
        {Icon ? (
          <span className="grid place-items-center bg-[#1A1614] px-3">
            <Icon
              className={cn(
                "size-[26px] motion-safe:transition-colors motion-safe:duration-[400ms]",
                current ? "text-[#FA7D54]" : "text-[#8A7F78]"
              )}
              aria-hidden="true"
            />
          </span>
        ) : null}
      </div>
      {step.title ? (
        <h3 className="mt-2 font-heading text-2xl font-bold tracking-[-0.01em]">
          {step.title}
        </h3>
      ) : null}
      {step.description ? (
        <p className="max-w-[340px] font-body text-base leading-[1.6] text-[#C9BEB7]">
          {step.description}
        </p>
      ) : null}
    </>
  );
}

function ProcessMobileList({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="relative flex flex-col gap-8 lg:hidden">
      <div
        aria-hidden="true"
        className="absolute top-[22px] bottom-10 left-[21px] w-0.5 bg-gradient-to-b from-[#FA7D54] to-[rgba(255,246,241,0.12)]"
      />
      {steps.map((step) => (
        <div
          key={step.id}
          className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-[18px]"
        >
          <span className="relative z-10 grid size-11 place-items-center rounded-[2px] bg-[#FA7D54] font-heading text-[15px] font-bold text-[#1F1A17]">
            {step.number}
          </span>
          <div className="flex flex-col gap-1.5 pt-0.5">
            {step.title ? (
              <h3 className="font-heading text-lg font-bold">{step.title}</h3>
            ) : null}
            {step.description ? (
              <p className="font-body text-[15px] leading-[1.6] text-[#C9BEB7]">
                {step.description}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
