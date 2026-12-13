"use client";

import { useId } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQProps {
  faqs: FAQItem[];
  heading?: string;
  subheading?: string;
  className?: string;
  embedded?: boolean;
  overline?: string;
  ctaHref?: string;
  contactNote?: string;
}

export default function FaqView({
  faqs,
  heading,
  subheading,
  className = "",
  embedded = false,
  overline = "Frequently asked questions",
  ctaHref = "/contact",
  contactNote = "Speak to us directly. No call centres, no account handlers.",
  openIndex,
  onToggle,
}: FAQProps & {
  openIndex: number | null;
  onToggle?: (index: number) => void;
}) {
  const idPrefix = useId();
  const numbered = !embedded;
  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper
      className={
        embedded
          ? cn("not-prose my-10", className)
          : cn("relative z-50 bg-white py-20 xl:py-28", className)
      }
    >
      <div className={embedded ? "" : "container mx-auto px-6 xl:px-12"}>
        <div
          className={cn(
            "flex flex-col gap-y-5",
            !embedded &&
              "lg:grid lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:items-start lg:gap-x-12 lg:gap-y-0 xl:gap-x-24",
          )}
        >
          <div
            className={
              embedded
                ? "contents"
                : "contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6"
            }
          >
            <div className="flex flex-col gap-5 lg:gap-6">
              {overline ? (
                <p className="flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#1A1614] lg:gap-2.5 lg:text-sm">
                  <span
                    className="size-2 shrink-0 rounded-full bg-[#FA7D54]"
                    aria-hidden="true"
                  />
                  {overline}
                </p>
              ) : null}
              {heading ? (
                <h2 className="font-heading text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#1A1614] lg:text-[2.5rem] lg:leading-[1.12] xl:text-5xl">
                  {heading}
                </h2>
              ) : null}
              {subheading ? (
                <p className="font-body text-[15px] leading-[1.6] text-[#4A4440] lg:text-lg">
                  {subheading}
                </p>
              ) : null}
            </div>

            <div
              className={cn(
                "order-3 mt-2",
                !embedded && "lg:order-none lg:mt-4",
              )}
            >
              <ContactCard href={ctaHref} note={contactNote} />
            </div>
          </div>

          {faqs.length > 0 ? (
            <div
              className={cn(
                "order-2 min-w-0 border-t border-[#EADBD1]",
                !embedded && "lg:order-none",
              )}
            >
              {faqs.map((faq, index) => (
                <FaqRow
                  key={`${faq.question}-${index}`}
                  faq={faq}
                  index={index}
                  open={openIndex === index}
                  numbered={numbered}
                  idPrefix={idPrefix}
                  onToggle={onToggle}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </Wrapper>
  );
}

function ContactCard({ href, note }: { href: string; note: string }) {
  return (
    <div className="relative overflow-hidden rounded-[2px] bg-[#1F1A17] p-5 text-[#FFF6F1] lg:p-7">
      {/* Decorative mark, same asset used on dark pricing cards. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 hidden w-[180px] opacity-10 lg:block"
      />
      <div className="relative flex flex-col gap-3 lg:gap-4">
        <p className="font-heading text-[17px] font-bold lg:text-xl">
          Still have a question?
        </p>
        <p className="hidden font-body text-[15px] leading-[1.55] text-[#C9BEB7] lg:block">
          {note}
        </p>
        <Link
          href={href}
          className="flex h-12 items-center justify-center rounded-[2px] bg-[#FA7D54] font-heading text-sm font-semibold text-[#1F1A17] transition-colors hover:bg-[#FFA07F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA7D54]"
        >
          Get in contact
        </Link>
      </div>
    </div>
  );
}

function FaqRow({
  faq,
  index,
  open,
  numbered,
  idPrefix,
  onToggle,
}: {
  faq: FAQItem;
  index: number;
  open: boolean;
  numbered: boolean;
  idPrefix: string;
  onToggle?: (index: number) => void;
}) {
  const questionId = `${idPrefix}-question-${index}`;
  const answerId = `${idPrefix}-answer-${index}`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="border-b border-[#EADBD1]">
      <h3>
        <button
          type="button"
          id={questionId}
          aria-expanded={open}
          aria-controls={answerId}
          onClick={onToggle ? () => onToggle(index) : undefined}
          className={cn(
            "grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_44px] items-center gap-3.5 py-[18px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA7D54]",
            numbered &&
              "lg:grid-cols-[48px_minmax(0,1fr)_44px] lg:gap-5 lg:py-5",
          )}
        >
          {numbered ? (
            <span
              aria-hidden="true"
              className={cn(
                "hidden font-heading text-sm font-semibold transition-colors duration-300 lg:block",
                open ? "text-[#D2552B]" : "text-[#A0958E]",
              )}
            >
              {number}
            </span>
          ) : null}
          <span
            className={cn(
              "min-w-0 font-heading text-base font-semibold leading-[1.35] text-[#1A1614]",
              numbered && "lg:text-lg",
            )}
          >
            {faq.question}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-11 shrink-0 place-items-center rounded-[2px] border transition-colors duration-300",
              open
                ? "border-[#FA7D54] bg-[#FA7D54]"
                : "border-[#EADBD1] bg-white",
            )}
          >
            <Plus
              className={cn(
                "size-4 text-[#1F1A17] transition-transform duration-[350ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none lg:size-[18px]",
                open && "rotate-45",
              )}
              strokeWidth={2}
            />
          </span>
        </button>
      </h3>
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p
            className={cn(
              "pb-5 font-body text-[15px] leading-[1.65] whitespace-pre-line text-[#4A4440]",
              numbered &&
                "lg:pr-16 lg:pb-7 lg:pl-[68px] lg:text-[17px] lg:leading-[1.7]",
            )}
          >
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
