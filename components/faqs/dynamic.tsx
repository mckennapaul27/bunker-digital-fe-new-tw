"use client";

import { useState } from "react";
import FaqView, { type FAQProps } from "./layout";

export default function FAQ(props: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    props.faqs.length > 0 ? 0 : null
  );

  return (
    <FaqView
      {...props}
      openIndex={openIndex}
      onToggle={(index) =>
        setOpenIndex((current) => (current === index ? null : index))
      }
    />
  );
}
