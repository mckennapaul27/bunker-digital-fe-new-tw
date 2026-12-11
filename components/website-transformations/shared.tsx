import type { ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { BeforeAfterPairComponent } from "@/lib/storyblok-types";
import { cn } from "@/lib/utils";

export type TransformationProject = {
  id: string;
  title: string;
  description?: string;
  tags: string[];
  before?: string;
  after?: string;
  number: string;
  total: string;
};

export function projectsFrom(
  pairs: BeforeAfterPairComponent[]
): TransformationProject[] {
  const items = pairs || [];
  const total = String(items.length).padStart(2, "0");

  return items.map((pair, index) => {
    const images = pair.images?.filter((image) => image.filename) || [];

    return {
      id: pair._uid,
      title: pair.title || "Website transformation",
      description: pair.subtitle,
      tags:
        pair.highlights
          ?.split(",")
          .map((tag) => tag.trim())
          .filter(Boolean) || [],
      before: images[0]?.filename,
      after: images[1]?.filename,
      number: String(index + 1).padStart(2, "0"),
      total,
    };
  });
}

export function pageCount(total: number) {
  return Math.max(1, Math.ceil(total / 2));
}

export function toggleTrackClass(variant: "overlay" | "bar") {
  return cn(
    "flex rounded-full p-1",
    variant === "overlay"
      ? "bg-[rgba(31,26,23,0.88)] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]"
      : "bg-[rgba(255,246,241,0.08)]"
  );
}

export function toggleButtonClass(
  pressed: boolean,
  kind: "before" | "after",
  variant: "overlay" | "bar"
) {
  return cn(
    "cursor-pointer rounded-full font-heading text-sm font-semibold motion-safe:transition-colors motion-safe:duration-300",
    variant === "bar" ? "h-10 flex-1" : "px-5 py-2.5",
    pressed
      ? kind === "before"
        ? "bg-[#FFF6F1] text-[#1F1A17]"
        : "bg-[#FA7D54] text-[#1F1A17]"
      : "bg-transparent text-[#C9BEB7]"
  );
}

export function TransformationCard({
  project,
  showAfter,
  variant,
  toggle,
}: {
  project: TransformationProject;
  showAfter: boolean;
  variant: "desktop" | "mobile";
  toggle: ReactNode;
}) {
  const desktop = variant === "desktop";

  return (
    <article
      className={cn(
        "flex flex-col bg-[#1F1A17] text-[#FFF6F1]",
        desktop
          ? "h-full gap-7 rounded-[2px] p-9"
          : "w-[84vw] max-w-[326px] shrink-0 snap-start gap-5 rounded-[2px] p-3"
      )}
    >
      {desktop ? (
        <>
          <ProjectCopy project={project} desktop />
          <ProjectTags tags={project.tags} desktop />
        </>
      ) : null}
      <div
        className={cn(
          "relative aspect-[840/537] overflow-hidden rounded-[2px] bg-[#2A2420]",
          desktop && "mt-auto"
        )}
      >
        <ProjectImages project={project} showAfter={showAfter} />
        {desktop && project.after ? (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">{toggle}</div>
        ) : null}
      </div>
      {!desktop && project.after ? toggle : null}
      {!desktop ? (
        <>
          <div className="px-2">
            <ProjectCopy project={project} />
          </div>
          <div className="px-2 pb-2">
            <ProjectTags tags={project.tags} />
          </div>
        </>
      ) : null}
    </article>
  );
}

function ProjectCopy({
  project,
  desktop = false,
}: {
  project: TransformationProject;
  desktop?: boolean;
}) {
  return (
    <div className={cn("flex flex-col", desktop ? "gap-3" : "gap-2")}>
      <p
        className={cn(
          "font-heading font-semibold tracking-[0.1em] text-[#FA7D54]",
          desktop ? "text-[13px]" : "text-xs"
        )}
      >
        {project.number} / {project.total}
      </p>
      <h3
        className={cn(
          "font-heading font-bold text-balance",
          desktop ? "text-[1.75rem] leading-[1.2]" : "text-xl leading-[1.25]"
        )}
      >
        {project.title}
      </h3>
      {project.description ? (
        <p
          className={cn(
            "font-body text-[#C9BEB7]",
            desktop ? "text-[17px] leading-[1.55]" : "text-[15px] leading-[1.5]"
          )}
        >
          {project.description}
        </p>
      ) : null}
    </div>
  );
}

function ProjectTags({ tags, desktop = false }: { tags: string[]; desktop?: boolean }) {
  if (tags.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap", desktop ? "gap-2" : "gap-1.5")}>
      {tags.map((tag) => (
        <li
          key={tag}
          className={cn(
            "inline-flex items-center rounded-full bg-[rgba(255,246,241,0.07)] text-[#EDE4DF]",
            desktop
              ? "gap-2 py-2 pr-3.5 pl-2.5 text-sm"
              : "gap-1.5 py-1.5 pr-[11px] pl-2 text-xs"
          )}
        >
          <Check
            className={cn("text-[#FA7D54]", desktop ? "size-3.5" : "size-3")}
            aria-hidden="true"
          />
          {tag}
        </li>
      ))}
    </ul>
  );
}

function ProjectImages({
  project,
  showAfter,
}: {
  project: TransformationProject;
  showAfter: boolean;
}) {
  if (!project.before && !project.after) return null;

  return (
    <>
      {project.before ? (
        <Image
          src={project.before}
          alt={`${project.title} before`}
          fill
          sizes="(max-width: 1024px) 84vw, 40vw"
          className={cn(
            "object-cover object-top motion-safe:transition-opacity motion-safe:duration-500",
            showAfter && project.after ? "opacity-0" : "opacity-100"
          )}
        />
      ) : null}
      {project.after ? (
        <Image
          src={project.after}
          alt={`${project.title} after`}
          fill
          sizes="(max-width: 1024px) 84vw, 40vw"
          className={cn(
            "object-cover object-top motion-safe:transition-opacity motion-safe:duration-500",
            showAfter ? "opacity-100" : "opacity-0"
          )}
        />
      ) : null}
    </>
  );
}
