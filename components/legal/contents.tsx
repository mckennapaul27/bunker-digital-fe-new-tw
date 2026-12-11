"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { LegalSection } from "@/lib/legal-document";
import LegalContentsStatic from "./contents-static";

export default function LegalContentsNav({
  sections,
  email,
}: {
  sections: LegalSection[];
  email: { value: string; href: string };
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const ContentsDynamic = dynamic(() => import("./contents-dynamic"), {
    loading: () => <LegalContentsStatic sections={sections} email={email} />,
    ssr: false,
  });

  if (!isMounted) {
    return <LegalContentsStatic sections={sections} email={email} />;
  }

  return <ContentsDynamic sections={sections} email={email} />;
}
