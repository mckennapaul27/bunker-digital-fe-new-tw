import React from "react";
import Image from "next/image";
import BeforeAfterWrapper from "@/components/before-after/wrapper";
import FAQContainer from "@/components/services/faq-container";
import {
  cardsFromStudies,
  CaseStudyInlineCard,
  resolvedCaseStudies,
} from "@/components/case-studies/shared";
import type {
  CaseStudySingleComponent,
  FAQContainerComponent,
} from "@/lib/storyblok-types";
import Link from "next/link";
import { isValidHref, warnInvalidHref, cn } from "@/lib/utils";
import InsightCode from "@/components/insights/code-block";
import { Check } from "lucide-react";
import {
  caseStudyHeadings,
  type CaseStudyHeading,
} from "@/lib/case-study-document";

// Storyblok Rich Text Types
interface RichTextMark {
  type: string;
  attrs?: Record<string, unknown>;
}

interface RichTextNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: RichTextNode[];
  text?: string;
  marks?: RichTextMark[];
}

interface RichTextContent {
  type: "doc";
  content: RichTextNode[];
}

type RichTextVariant =
  | "default"
  | "case-study"
  | "takeaways"
  | "insight"
  | "insight-lead"
  | "insight-takeaways"
  | "about"
  | "legal";

interface RichTextContext {
  variant: RichTextVariant;
  headings: CaseStudyHeading[];
  headingCursor: { current: number };
  paragraphCursor: { current: number };
  inList?: boolean;
  inTable?: boolean;
  inQuote?: boolean;
  listKind?: "ul" | "ol";
  listIndex?: number;
}

const defaultRichTextContext: RichTextContext = {
  variant: "default",
  headings: [],
  headingCursor: { current: 0 },
  paragraphCursor: { current: 0 },
};

function isInsight(variant: RichTextVariant) {
  return (
    variant === "insight" ||
    variant === "insight-lead" ||
    variant === "insight-takeaways"
  );
}

function nodePlainText(node: { text?: string; content?: { text?: string; content?: unknown[] }[] } | undefined): string {
  if (!node) return "";
  if (node.text) return node.text;
  if (!Array.isArray(node.content)) return "";
  return node.content.map((child) => nodePlainText(child as typeof node)).join("");
}

interface RenderRichTextOptions {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: RichTextContent | any; // Storyblok richtext type - using any as fallback for flexibility
  className?: string;
  variant?: RichTextVariant;
}

function renderEmbeddedBlok(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: any,
  key: string
): React.ReactNode {
  if (component?.component === "before_after") {
    const images = component.images;

    if (!images || !Array.isArray(images) || images.length < 2) {
      return null;
    }

    const beforeImage = images[0];
    const afterImage = images[1];

    if (!beforeImage?.filename || !afterImage?.filename) {
      return null;
    }

    return (
      <div key={key} className="my-8">
        <BeforeAfterWrapper
          beforeImage={{
            imageUrl: beforeImage.filename,
            alt: beforeImage.alt || "Before image",
          }}
          afterImage={{
            imageUrl: afterImage.filename,
            alt: afterImage.alt || "After image",
          }}
          caption={component.caption}
        />
      </div>
    );
  }

  if (component?.component === "faq_container") {
    return (
      <FAQContainer
        key={component._uid || key}
        data={component as FAQContainerComponent}
        embedded
      />
    );
  }

  if (component?.component === "case_study_single") {
    const cards = cardsFromStudies(
      resolvedCaseStudies(
        (component as CaseStudySingleComponent).case_study,
      ),
    );

    if (cards.length === 0) return null;

    return (
      <div key={key} className="my-1 flex flex-col gap-4 lg:my-2 lg:gap-5">
        {cards.map((card) => (
          <CaseStudyInlineCard key={card.id} card={card} />
        ))}
      </div>
    );
  }

  return null;
}

function renderInsightTable(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  node: any,
  key: number,
  context: RichTextContext,
) {
  const rows = (node.content || []).filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (row: any) =>
      row.type === "tableRow" || row.type === "table_row" || row.type === "tr",
  );
  if (rows.length === 0) return null;

  const headerTypes = ["tableHeader", "table_header", "th"];
  const firstIsHeader = (rows[0].content || []).every(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (cell: any) => headerTypes.includes(cell.type),
  );
  const headerRow = firstIsHeader ? rows[0] : null;
  const bodyRows = headerRow ? rows.slice(1) : rows;
  const headers = headerRow
    ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (headerRow.content || []).map((cell: any) =>
        nodePlainText(cell).replace(/\s+/g, " ").trim(),
      )
    : [];
  const tableContext = { ...context, inTable: true };

  return (
    <div key={key}>
      <div className="hidden overflow-hidden rounded-[2px] border border-[#F0E2D9] lg:block">
        <table className="w-full border-collapse text-[15px]">
          {headerRow ? (
            <thead>
              <tr className="bg-[#1F1A17] font-heading text-sm font-semibold text-[#FFF6F1]">
                {headers.map((header: string, index: number) => (
                  <th key={index} className="px-[18px] py-3.5 text-left font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {bodyRows.map((row: any, rowIndex: number) => (
              <tr
                key={rowIndex}
                className={rowIndex % 2 === 1 ? "bg-[#FFF6F1]" : "bg-white"}
              >
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {(row.content || []).map((cell: any, cellIndex: number) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      "border-t border-[#F0E2D9] px-[18px] py-3.5 align-top",
                      cellIndex === 0
                        ? "font-semibold text-[#1A1614]"
                        : "font-[family-name:var(--font-jetbrains),ui-monospace,monospace] text-sm text-[#4A4440]",
                    )}
                  >
                    {(cell.content || []).map(
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (child: any, childIndex: number) =>
                        renderNode(child, childIndex, tableContext),
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-2 lg:hidden">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {bodyRows.map((row: any, rowIndex: number) => (
          <div
            key={rowIndex}
            className="flex flex-col gap-1.5 rounded-[2px] border border-[#F0E2D9] p-3.5 text-sm"
          >
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {(row.content || []).map((cell: any, cellIndex: number) => {
              const text = nodePlainText(cell).replace(/\s+/g, " ").trim();
              if (cellIndex === 0) {
                return (
                  <span key={cellIndex} className="font-heading font-bold text-[#1A1614]">
                    {text}
                  </span>
                );
              }
              const label = headers[cellIndex];
              return (
                <span key={cellIndex} className="text-[#4A4440]">
                  {label ? `${label}: ` : null}
                  <span className="font-[family-name:var(--font-jetbrains),ui-monospace,monospace]">
                    {text}
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Recursively renders rich text nodes, converting images to Next.js Image components
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function renderNode(
  node: RichTextNode | any,
  key: number = 0,
  context: RichTextContext = defaultRichTextContext
): React.ReactNode {
  if (!node) return null;

  // Handle blok nodes (Storyblok components embedded in rich text)
  if (node.type === "blok") {
    const attrs = node.attrs || {};
    const body = attrs.body;

    // return null;

    if (!body || !Array.isArray(body) || body.length === 0) {
      return null;
    }

    const blocks = body
      .map((component: any, index: number) =>
        renderEmbeddedBlok(component, `${key}-${index}`)
      )
      .filter(Boolean);

    if (blocks.length === 0) return null;

    return <React.Fragment key={key}>{blocks}</React.Fragment>;
  }

  // Handle image nodes
  if (node.type === "image") {
    const attrs = node.attrs || {};
    const src = attrs.src;
    // Alt text from Storyblok
    const alt = attrs.alt || "";
    // Title/Caption from Storyblok (stored in title field)
    const caption = attrs.title || "";

    if (!src) return null;

    // Extract dimensions from Storyblok URL if available
    // Storyblok URLs often have format: /f/{space_id}/{width}x{height}/{hash}/{filename}
    const urlMatch = src.match(/\/(\d+)x(\d+)\//);
    const width = urlMatch ? parseInt(urlMatch[1]) : 800;
    const height = urlMatch ? parseInt(urlMatch[2]) : 600;

    if (context.variant === "case-study" || context.variant === "insight") {
      return (
        <figure key={key} className="flex flex-col gap-2 lg:gap-3">
          <div className="flex justify-center rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] p-2 lg:p-4">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              className="h-auto max-h-[420px] w-auto max-w-full rounded-[2px] object-contain lg:max-h-[560px]"
              unoptimized={src.includes("a.storyblok.com")}
            />
          </div>
          {caption ? (
            <figcaption className="flex gap-2.5 text-[13px] leading-normal text-[#6B615B] lg:text-sm">
              <span
                aria-hidden="true"
                className="mt-[9px] h-0.5 w-4 shrink-0 bg-[#FA7D54]"
              />
              {caption}
            </figcaption>
          ) : null}
        </figure>
      );
    }

    return (
      <figure key={key} className={`${width} my-6`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="shadow-lg rounded-lg"
          unoptimized={src.includes("a.storyblok.com")}
        />
        {caption && (
          <figcaption className="text-sm text-gray-600 mt-3">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Handle paragraph nodes
  if (node.type === "paragraph") {
    if (!node.content || node.content.length === 0) {
      return null;
    }

    // Check if paragraph contains any images
    const hasImages = node.content.some((child: any) => child.type === "image");

    // If paragraph only contains an image, render image directly without paragraph wrapper
    if (node.content.length === 1 && node.content[0]?.type === "image") {
      return renderNode(node.content[0], key, context);
    }

    // If paragraph contains images mixed with other content, split them
    if (hasImages) {
      const textContent: any[] = [];
      const imageContent: any[] = [];

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      node.content.forEach((child: any, idx: number) => {
        if (child.type === "image") {
          imageContent.push(renderNode(child, idx, context));
        } else {
          textContent.push(renderNode(child, idx, context));
        }
      });

      return (
        <React.Fragment key={key}>
          {textContent.length > 0 && (
            <p
              className={
                context.variant === "case-study"
                  ? "font-body text-[15px] leading-[1.75] text-pretty text-[#4A4440] lg:text-lg"
                  : node.attrs?.textAlign
                    ? `text-${node.attrs.textAlign}`
                    : ""
              }
            >
              {textContent}
            </p>
          )}
          {imageContent}
        </React.Fragment>
      );
    }

    // Regular paragraph with no images
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;

    const align = node.attrs?.textAlign ? `text-${node.attrs.textAlign}` : "";
    const insight = isInsight(context.variant);
    let lead = false;
    if (
      (context.variant === "insight-lead" || context.variant === "about") &&
      !context.inList &&
      !context.inTable
    ) {
      lead = context.paragraphCursor.current === 0;
      context.paragraphCursor.current += 1;
    }
    const paragraphClass =
      context.inQuote
        ? cn(
            "m-0 font-body text-[15px] leading-[1.7] text-pretty text-[#1A1614] italic lg:text-[17px]",
            align,
          )
        : context.variant === "takeaways" ||
            context.variant === "insight-takeaways" ||
            context.inTable ||
            ((context.variant === "case-study" ||
              context.variant === "legal" ||
              insight) &&
              context.inList)
          ? "m-0"
        : lead && context.variant === "about"
          ? cn(
              "font-heading text-[17px] leading-[1.55] font-medium text-[#1A1614] lg:text-[21px]",
              align,
            )
          : lead
            ? cn(
                "font-body text-[17px] leading-[1.7] text-[#1A1614] lg:text-xl",
                align,
              )
            : context.variant === "legal"
              ? cn(
                  "font-body text-[15px] leading-[1.75] text-pretty text-[#4A4440] lg:text-[17px]",
                  align,
                )
              : context.variant === "about"
              ? cn(
                  "font-body text-[15px] leading-[1.75] text-pretty text-[#4A4440] lg:text-lg",
                  align,
                )
              : context.variant === "case-study" ||
                  context.variant === "insight" ||
                  context.variant === "insight-lead"
                ? cn(
                    "font-body text-[15px] leading-[1.75] text-pretty text-[#4A4440] lg:text-lg",
                    align,
                  )
                : align;

    return (
      <p key={key} className={paragraphClass}>
        {children}
      </p>
    );
  }

  // Handle heading nodes
  if (node.type === "heading") {
    const level = node.attrs?.level || 2;
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;

    if (context.variant === "takeaways" || context.variant === "insight-takeaways") {
      return null;
    }

    if (
      (context.variant === "case-study" || context.variant === "insight") &&
      level === 2
    ) {
      const anchor = context.headings[context.headingCursor.current];
      context.headingCursor.current += 1;
      const isFirst = context.headingCursor.current === 1;

      if (context.variant === "insight") {
        const number = String(context.headingCursor.current).padStart(2, "0");
        return (
          <div
            key={key}
            className={cn(
              "flex flex-col gap-2 lg:gap-3",
              !isFirst && "mt-6 lg:mt-10",
            )}
          >
            <span className="font-heading text-[13px] font-semibold text-[#D2552B] lg:text-sm">
              {number}
            </span>
            <h2
              id={anchor?.id}
              className="scroll-mt-28 font-heading text-[1.625rem] leading-[1.25] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[2.125rem] lg:leading-[1.2]"
            >
              {children}
            </h2>
          </div>
        );
      }

      return (
        <div
          key={key}
          className={cn(
            "flex flex-col gap-2.5 lg:gap-3.5",
            !isFirst && "mt-3 lg:mt-6",
          )}
        >
          <span aria-hidden="true" className="h-[3px] w-8 bg-[#FA7D54] lg:h-1 lg:w-10" />
          <h2
            id={anchor?.id}
            className="scroll-mt-28 font-heading text-[1.625rem] leading-[1.15] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[2.375rem]"
          >
            {children}
          </h2>
        </div>
      );
    }

    const headingClass =
      context.variant === "case-study"
        ? "scroll-mt-28 font-heading text-xl leading-snug font-bold text-[#1A1614] lg:text-2xl"
        : context.variant === "insight" || context.variant === "insight-lead"
          ? "mt-3 scroll-mt-28 font-heading text-lg leading-[1.3] font-bold text-[#1A1614] lg:text-[1.375rem]"
          : undefined;

    if (level === 1) return <h1 key={key} className={headingClass}>{children}</h1>;
    if (level === 2) return <h2 key={key} className={headingClass}>{children}</h2>;
    if (level === 3) return <h3 key={key} className={headingClass}>{children}</h3>;
    if (level === 4) return <h4 key={key} className={headingClass}>{children}</h4>;
    if (level === 5) return <h5 key={key} className={headingClass}>{children}</h5>;
    if (level === 6) return <h6 key={key} className={headingClass}>{children}</h6>;
    return <h2 key={key} className={headingClass}>{children}</h2>;
  }

  // Handle text nodes
  if (node.type === "text") {
    let text: React.ReactNode = node.text || "";

    // Apply marks (bold, italic, etc.) - apply in reverse order
    if (node.marks && Array.isArray(node.marks)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      node.marks.reverse().forEach((mark: any) => {
        if (mark.type === "bold") {
          text = (
            <strong
              key={key}
              className={
                isInsight(context.variant) || context.variant === "legal"
                  ? "font-bold text-[#1A1614]"
                  : undefined
              }
            >
              {text}
            </strong>
          );
        } else if (mark.type === "italic") {
          text = <em key={key}>{text}</em>;
        } else if (mark.type === "code") {
          text = (
            <code
              key={key}
              className={
                isInsight(context.variant)
                  ? "font-[family-name:var(--font-jetbrains),ui-monospace,monospace] text-[0.9em]"
                  : undefined
              }
            >
              {text}
            </code>
          );
        } else if (mark.type === "link") {
          const href = mark.attrs?.href;
          warnInvalidHref({
            href,
            context: "lib/storyblok-richtext.tsx mark.type=link",
            extra: { attrs: mark.attrs },
          });

          if (isValidHref(href)) {
            //   const target = mark.attrs?.target || "_self";
            text = (
              <Link
                key={key}
                href={href}
                target={href.startsWith("http") ? "_blank" : "_self"}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className={
                  context.variant === "default"
                    ? "hover:text-[var(--color-primary)] transition-colors"
                    : "font-semibold text-[#B8431C] underline decoration-[#B8431C]/40 underline-offset-2 hover:text-[#1A1614]"
                }
                aria-label={`Link to ${href}`}
              >
                {text}
              </Link>
            );
          }
        }
      });
    }

    return <React.Fragment key={key}>{text}</React.Fragment>;
  }

  // Handle bullet list
  if (node.type === "bullet_list") {
    const listContext = { ...context, inList: true, listKind: "ul" as const };
    const listChildren = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) =>
          renderNode(child, idx, listContext),
        )
      : null;

    if (context.variant === "takeaways") {
      return (
        <ul
          key={key}
          className="grid list-none grid-cols-1 border-t border-[#EADBD1] lg:grid-cols-2 lg:gap-x-14"
        >
          {listChildren}
        </ul>
      );
    }

    if (context.variant === "insight-takeaways") {
      return (
        <ul key={key} className="flex list-none flex-col gap-3">
          {listChildren}
        </ul>
      );
    }

    return (
      <ul
        key={key}
        className={
          context.variant === "case-study"
            ? "list-disc space-y-2 pl-5 font-body text-[15px] leading-[1.75] text-[#4A4440] marker:text-[#FA7D54] lg:text-lg"
            : context.variant === "insight" || context.variant === "insight-lead"
              ? "flex list-none flex-col gap-2.5 lg:gap-3"
              : context.variant === "legal"
                ? "flex list-none flex-col gap-2.5"
                : "list-square text-charcoal [&>li::marker]:text-charcoal"
        }
      >
        {listChildren}
      </ul>
    );
  }

  // Handle ordered list
  if (node.type === "ordered_list") {
    const listContext = { ...context, inList: true, listKind: "ol" as const };
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) =>
          renderNode(child, idx, { ...listContext, listIndex: idx }),
        )
      : null;

    if (context.variant === "insight-takeaways") {
      return (
        <ul key={key} className="flex list-none flex-col gap-3">
          {children}
        </ul>
      );
    }

    return (
      <ol
        key={key}
        className={
          context.variant === "case-study"
            ? "list-decimal space-y-2 pl-5 font-body text-[15px] leading-[1.75] text-[#4A4440] lg:text-lg"
            : context.variant === "insight" || context.variant === "insight-lead"
              ? "flex list-none flex-col gap-2.5 lg:gap-3"
              : undefined
        }
      >
        {children}
      </ol>
    );
  }

  // Handle list item
  if (node.type === "list_item") {
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    if (context.variant === "insight-takeaways") {
      return (
        <li
          key={key}
          className="flex gap-3 font-body text-sm leading-[1.55] text-[#1A1614] lg:text-base lg:leading-[1.6]"
        >
          <Check
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0 text-[#D2552B] lg:mt-1 lg:size-4"
          />
          <span>{children}</span>
        </li>
      );
    }

    if (
      (context.variant === "insight" || context.variant === "insight-lead") &&
      context.listKind === "ol"
    ) {
      return (
        <li
          key={key}
          className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-2 font-body text-[15px] leading-[1.6] text-[#4A4440] lg:grid-cols-[1.5rem_minmax(0,1fr)] lg:gap-2.5 lg:text-[17px] lg:leading-[1.65]"
        >
          <span className="font-heading text-sm font-bold text-[#D2552B] lg:text-base">
            {(context.listIndex ?? 0) + 1}.
          </span>
          <span>{children}</span>
        </li>
      );
    }

    if (context.variant === "legal" && context.listKind === "ul") {
      return (
        <li
          key={key}
          className="flex gap-3.5 font-body text-[15px] leading-[1.65] text-[#4A4440] lg:text-[17px]"
        >
          <span
            aria-hidden="true"
            className="mt-[11px] size-1.5 shrink-0 bg-[#FA7D54]"
          />
          <span className="min-w-0">{children}</span>
        </li>
      );
    }

    if (
      (context.variant === "insight" || context.variant === "insight-lead") &&
      context.listKind === "ul"
    ) {
      return (
        <li
          key={key}
          className="flex gap-3 font-body text-[15px] leading-[1.6] text-[#4A4440] lg:gap-3.5 lg:text-[17px] lg:leading-[1.65]"
        >
          <span
            aria-hidden="true"
            className="mt-[9px] size-1.5 shrink-0 bg-[#FA7D54] lg:mt-2.5 lg:size-[7px]"
          />
          <span className="min-w-0">{children}</span>
        </li>
      );
    }

    if (context.variant === "takeaways") {
      return (
        <li
          key={key}
          className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-3 border-b border-[#EADBD1] py-4 font-body text-[15px] leading-[1.55] text-pretty text-[#1A1614] lg:grid-cols-[22px_minmax(0,1fr)] lg:gap-4 lg:py-6 lg:text-[17px] lg:leading-[1.6]"
        >
          <span
            aria-hidden="true"
            className="mt-px grid size-5 place-items-center rounded-full bg-[#FA7D54] text-[#1F1A17] lg:mt-0.5 lg:size-[22px]"
          >
            <svg viewBox="0 0 24 24" className="size-3 lg:size-[13px]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <span>{children}</span>
        </li>
      );
    }

    return (
      <li key={key} className={context.variant === "case-study" ? "" : "text-charcoal"}>
        {children}
      </li>
    );
  }

  // Handle hard break
  if (node.type === "hard_break") {
    return <br key={key} />;
  }

  // Handle blockquote
  if (node.type === "blockquote") {
    const quoteContext = { ...context, inQuote: true };
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) =>
          renderNode(child, idx, quoteContext),
        )
      : null;
    const styledQuote =
      context.variant === "insight" ||
      context.variant === "insight-lead" ||
      context.variant === "case-study" ||
      context.variant === "about" ||
      context.variant === "legal";

    return (
      <blockquote
        key={key}
        className={
          styledQuote
            ? "m-0 rounded-[2px] border-l-[3px] border-[#FA7D54] bg-[#FFF6F1] px-4 py-3.5 lg:px-6 lg:py-5 [&_p+p]:mt-3 [&_p:first-of-type]:before:mr-1 [&_p:first-of-type]:before:font-heading [&_p:first-of-type]:before:text-[1.35em] [&_p:first-of-type]:before:leading-none [&_p:first-of-type]:before:font-semibold [&_p:first-of-type]:before:not-italic [&_p:first-of-type]:before:text-[#D2552B] [&_p:first-of-type]:before:content-['“'] [&_p:last-of-type]:after:content-['”']"
            : "border-l-4 border-[#FA7D54] pl-4 italic before:content-['“'] after:content-['”']"
        }
      >
        {children}
      </blockquote>
    );
  }

  // Handle code block
  if (node.type === "code_block") {
    if (isInsight(context.variant)) {
      const code = (node.content || [])
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((child: any) => child.text || "")
        .join("");
      return <InsightCode key={key} code={code} />;
    }
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    return (
      <pre key={key}>
        <code>{children}</code>
      </pre>
    );
  }

  // Handle table (support both "table" and variations)
  if (node.type === "table" || node.type === "table_wrapper") {
    if (context.variant === "insight" || context.variant === "insight-lead") {
      return renderInsightTable(node, key, context);
    }
    if (!node.content || !Array.isArray(node.content)) {
      return null;
    }

    // Render children first
    const children = node.content.map((child: any, idx: number) =>
      renderNode(child, idx, context)
    );

    // Check if any direct children are table rows (not wrapped in tbody/thead)
    // We check the raw node.content structure, not the rendered children
    const hasDirectRows = node.content.some(
      (child: any) =>
        child.type === "table_row" ||
        child.type === "tableRow" ||
        child.type === "tr"
    );

    // Check if any direct children are wrappers (tbody/thead)
    const hasWrapper = node.content.some(
      (child: any) =>
        child.type === "table_body" ||
        child.type === "tableBody" ||
        child.type === "tbody" ||
        child.type === "table_head" ||
        child.type === "tableHead" ||
        child.type === "thead"
    );

    // If we have direct rows and no wrapper, wrap them in tbody
    // This ensures valid HTML structure and prevents hydration errors
    const tableContent =
      hasDirectRows && !hasWrapper ? (
        <tbody key="tbody">{children}</tbody>
      ) : (
        children
      );

    return (
      <div
        key={key}
        className="my-8 overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0"
      >
        <div className="inline-block min-w-full align-middle">
          <table className="min-w-full border-collapse border border-gray-300 text-sm bg-white shadow-sm">
            {tableContent}
          </table>
        </div>
      </div>
    );
  }

  // Handle table head
  if (
    node.type === "table_head" ||
    node.type === "tableHead" ||
    node.type === "thead"
  ) {
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    return <thead key={key}>{children}</thead>;
  }

  // Handle table body
  if (
    node.type === "table_body" ||
    node.type === "tableBody" ||
    node.type === "tbody"
  ) {
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    return <tbody key={key}>{children}</tbody>;
  }

  // Handle table row (support both snake_case and camelCase)
  if (
    node.type === "table_row" ||
    node.type === "tableRow" ||
    node.type === "tr"
  ) {
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    return (
      <tr key={key} className="border-b border-gray-300 hover:bg-gray-50">
        {children}
      </tr>
    );
  }

  // Handle table header cell (support both snake_case and camelCase)
  if (
    node.type === "table_header" ||
    node.type === "tableHeader" ||
    node.type === "th"
  ) {
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    return (
      <th
        key={key}
        className="border border-gray-300 px-4 py-3 bg-gray-100 font-semibold text-left text-charcoal"
      >
        {children}
      </th>
    );
  }

  // Handle table cell (support both snake_case and camelCase)
  if (
    node.type === "table_cell" ||
    node.type === "tableCell" ||
    node.type === "td"
  ) {
    const children = node.content
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        node.content.map((child: any, idx: number) => renderNode(child, idx, context))
      : null;
    // Handle empty cells
    const cellContent =
      children && children.length > 0 ? children : <>&nbsp;</>;
    return (
      <td key={key} className="border border-gray-300 px-4 py-3 text-gray-700">
        {cellContent}
      </td>
    );
  }

  // For any other node types, try to render children if they exist
  if (node.content && Array.isArray(node.content)) {
    return (
      <React.Fragment key={key}>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {node.content.map((child: any, idx: number) => renderNode(child, idx, context))}
      </React.Fragment>
    );
  }

  return null;
}

/**
 * Renders Storyblok rich text content with Tailwind Typography prose classes
 * Images are rendered using Next.js Image component
 */
export function renderStoryblokRichText({
  content,
  className = "",
  variant = "default",
}: RenderRichTextOptions): React.ReactElement | null | undefined {
  if (!content || !content.content || content.content.length === 0) {
    return null;
  }

  const context: RichTextContext = {
    variant,
    headings:
      variant === "case-study" || variant === "insight"
        ? caseStudyHeadings(content)
        : [],
    headingCursor: { current: 0 },
    paragraphCursor: { current: 0 },
  };

  // Combine prose classes with any additional classes
  const proseClasses =
    variant === "default"
      ? `prose lg:prose-lg max-w-none ${className}`
      : cn(
          (variant === "case-study" ||
            variant === "insight" ||
            variant === "insight-lead") &&
            "flex max-w-none flex-col gap-4 lg:gap-[22px]",
          variant === "about" && "flex max-w-none flex-col gap-[18px] lg:gap-7",
          variant === "case-study" && "max-w-[760px]",
          className,
        );

  // Render nodes recursively and filter out null/undefined values
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderedContent: React.ReactNode[] = [];
  content.content.forEach((node: any, index: number) => {
    const rendered = renderNode(node, index, context);
    if (rendered !== null && rendered !== undefined) {
      renderedContent.push(rendered);
    }
  });

  // If no valid content after filtering, return null
  if (renderedContent.length === 0) {
    return null;
  }

  return <div className={proseClasses}>{renderedContent}</div>;
}
