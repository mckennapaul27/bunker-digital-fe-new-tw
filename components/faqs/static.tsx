import FaqView, { type FAQProps } from "./layout";

export default function FAQ(props: FAQProps) {
  return (
    <FaqView
      {...props}
      openIndex={props.faqs.length > 0 ? 0 : null}
    />
  );
}
