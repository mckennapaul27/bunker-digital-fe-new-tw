import FAQWrapper from "./wrapper";
import type { FAQItem, FAQProps } from "./layout";

export function faqJsonLd(faqs: FAQItem[]) {
  return {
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
}

export default function FAQ(props: FAQProps) {
  return (
    <>
      {props.faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd(props.faqs)).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
      ) : null}
      <FAQWrapper {...props} />
    </>
  );
}
