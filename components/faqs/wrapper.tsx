"use client";

import { useEffect, useState, type ComponentType } from "react";
import FAQStatic from "./static";
import type { FAQProps } from "./layout";

export default function FAQWrapper(props: FAQProps) {
  const [DynamicFAQ, setDynamicFAQ] = useState<ComponentType<FAQProps> | null>(
    null
  );

  useEffect(() => {
    let active = true;
    void import("./dynamic").then((mod) => {
      if (active) setDynamicFAQ(() => mod.default);
    });
    return () => {
      active = false;
    };
  }, []);

  const View = DynamicFAQ ?? FAQStatic;
  return <View {...props} />;
}
