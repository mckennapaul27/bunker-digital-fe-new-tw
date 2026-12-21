import FAQ from "@/components/faqs/faq";
import { QUOTE_HREF } from "@/lib/pricing";
import { packageFaqs } from "@/lib/package-faqs";

export default function PackageFaqs({ path }: { path: string }) {
  const faqs = packageFaqs[path.replace(/\/$/, "")];
  if (!faqs?.length) return null;

  return (
    <FAQ
      faqs={faqs}
      heading="Common questions"
      ctaHref={QUOTE_HREF}
      className="border-t border-[#F0E2D9]"
    />
  );
}
