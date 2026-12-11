import Image from "next/image";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";
import type { TextImageSectionComponent } from "@/lib/storyblok-types";
import { cn } from "@/lib/utils";

const tickMark = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23D2552B' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E")`;

function imageIsRight(
  position: TextImageSectionComponent["image_position"] | string | undefined,
) {
  const value = Array.isArray(position) ? position[0] : position;
  return (value || "right").toLowerCase() === "right";
}

export default function TextImageFrame({
  data,
}: {
  data: TextImageSectionComponent;
}) {
  if (!data.title && !data.text && !data.image?.filename) {
    return null;
  }

  const imageRight = imageIsRight(data.image_position);

  return (
    <section className="relative z-50 bg-white py-14 pb-[4.5rem] lg:py-20 xl:py-28">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-28">
          {data.image?.filename ? (
            <div className={cn("order-1", imageRight ? "lg:order-2" : "lg:order-1")}>
              <div
                className={cn(
                  "relative pb-4",
                  imageRight ? "pl-4 lg:pb-8 lg:pl-8" : "pr-4 lg:pr-8 lg:pb-8",
                )}
              >
                <div
                  className={cn(
                    "absolute top-4 overflow-hidden rounded-[2px] bg-[#FA7D54]",
                    imageRight
                      ? "right-4 bottom-0 left-0 lg:top-8 lg:right-8"
                      : "right-0 bottom-0 left-4 lg:top-8 lg:left-8",
                  )}
                >
                  <Image
                    src="/pricing/bunker-mark.svg"
                    alt=""
                    width={280}
                    height={280}
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -bottom-[70px] hidden h-auto w-[280px] opacity-25 brightness-0 lg:block",
                      imageRight ? "-left-[60px]" : "-right-[60px]",
                    )}
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-[2px] bg-[#F7F3F0] lg:shadow-[0_30px_60px_-40px_rgba(31,26,23,0.4)]">
                  <Image
                    src={data.image.filename}
                    alt={data.image.alt || data.title || ""}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          ) : null}

          <div
            className={cn(
              "order-2 flex flex-col gap-4 lg:gap-6",
              imageRight ? "lg:order-1" : "lg:order-2",
            )}
            style={{ ["--tick" as string]: tickMark }}
          >
            {data.title ? (
              <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[2.875rem] lg:leading-[1.12]">
                {data.title}
              </h2>
            ) : null}
            {data.text
              ? renderStoryblokRichText({
                  content: data.text,
                  className: [
                    "prose-p:my-0 prose-p:font-body prose-p:text-[15px] prose-p:leading-[1.65] prose-p:text-[#4A4440]",
                    "lg:prose-p:text-lg",
                    "[&_p+p]:mt-4",
                    "prose-ul:my-2 prose-ul:list-none prose-ul:border-t prose-ul:border-[#F0E2D9] prose-ul:pl-0",
                    "prose-li:my-0 prose-li:list-none",
                    "[&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:border-b [&_li]:border-[#F0E2D9] [&_li]:py-3.5 lg:[&_li]:gap-3.5 lg:[&_li]:py-4",
                    "[&_li_p]:m-0 [&_li_p]:text-[15px] [&_li_p]:leading-[1.5] [&_li_p]:text-[#1A1614] lg:[&_li_p]:text-base lg:[&_li_p]:leading-[1.55]",
                    "[&_li]:before:mt-px [&_li]:before:size-[22px] [&_li]:before:shrink-0 [&_li]:before:rounded-[2px] [&_li]:before:bg-[#FFE7DD] [&_li]:before:bg-[length:13px] [&_li]:before:bg-center [&_li]:before:bg-no-repeat [&_li]:before:[background-image:var(--tick)] [&_li]:before:content-[''] lg:[&_li]:before:size-6 lg:[&_li]:before:bg-[length:14px]",
                  ].join(" "),
                })
              : null}
          </div>
        </div>
      </div>
    </section>
  );
}
