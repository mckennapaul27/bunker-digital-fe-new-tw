import { isValidHref, warnInvalidHref } from "@/lib/utils";
import CtaBigType from "./cta-big-type";
import CtaDark from "./cta-dark";
import CtaOrangeSplit from "./cta-orange-split";

export type CtaVariant = "big-type" | "dark" | "orange-split";

export interface CTAProps {
  title: string;
  description?: string;
  primaryLinkText: string;
  primaryHref: string;
  secondaryLinkText?: string;
  secondaryHref?: string;
  className?: string;
  variant?: CtaVariant | string;
  highlight?: string;
}

export type CtaVariantProps = {
  title: string;
  description?: string;
  primaryLinkText: string;
  primaryHref?: string;
  secondaryLinkText?: string;
  secondaryHref?: string;
  highlight?: string;
  className?: string;
};

function normalizeVariant(variant?: string): CtaVariant {
  if (variant === "dark" || variant === "orange-split" || variant === "big-type") {
    return variant;
  }
  return "big-type";
}

export default function CTA({
  title,
  description,
  primaryLinkText,
  primaryHref,
  secondaryLinkText,
  secondaryHref,
  className = "",
  variant,
  highlight,
}: CTAProps) {
  warnInvalidHref({
    href: primaryHref,
    context: "components/sections/cta.tsx primaryHref",
    extra: { title, primaryLinkText },
  });
  if (secondaryLinkText) {
    warnInvalidHref({
      href: secondaryHref,
      context: "components/sections/cta.tsx secondaryHref",
      extra: { title, secondaryLinkText },
    });
  }

  const props: CtaVariantProps = {
    title,
    description,
    primaryLinkText,
    primaryHref: isValidHref(primaryHref) ? primaryHref : undefined,
    secondaryLinkText,
    secondaryHref: isValidHref(secondaryHref) ? secondaryHref : undefined,
    highlight,
    className,
  };

  switch (normalizeVariant(variant)) {
    case "dark":
      return <CtaDark {...props} />;
    case "orange-split":
      return <CtaOrangeSplit {...props} />;
    default:
      return <CtaBigType {...props} />;
  }
}
