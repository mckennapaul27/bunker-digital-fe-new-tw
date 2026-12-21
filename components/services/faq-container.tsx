import type { FAQContainerComponent } from "@/lib/storyblok-types";
import FAQ from "../faqs/faq";

interface FAQContainerProps {
  data: FAQContainerComponent;
  embedded?: boolean;
}

export default function FAQContainer({
  data,
  embedded = false,
}: FAQContainerProps) {
  const faqs =
    data.questions
      ?.filter((item) => item.question && item.answer)
      .map((item) => ({
        question: item.question as string,
        answer: item.answer as string,
      })) || [];

  if (!embedded && faqs.length === 0) return null;
  if (embedded && faqs.length === 0 && !data.heading && !data.subheading) {
    return null;
  }

  return (
    <FAQ
      faqs={faqs}
      heading={data.heading}
      subheading={data.subheading}
      embedded={embedded}
    />
  );
}
