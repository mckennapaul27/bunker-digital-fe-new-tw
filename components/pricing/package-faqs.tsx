import FAQWrapper from "@/components/faqs/wrapper";
import { QUOTE_HREF } from "@/lib/pricing";
import { packageFaqs } from "@/lib/package-faqs";

export default function PackageFaqs({ path }: { path: string }) {
  const faqs = packageFaqs[path.replace(/\/$/, "")];
  if (!faqs?.length) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <FAQWrapper
        faqs={faqs}
        heading="Common questions"
        ctaHref={QUOTE_HREF}
        className="border-t border-[#F0E2D9]"
      />
    </>
  );
}
