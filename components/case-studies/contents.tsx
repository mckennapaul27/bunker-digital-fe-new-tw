"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import ContentsStatic from "./contents-static";

export default function Contents({
  headings,
}: {
  headings: CaseStudyHeading[];
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const ContentsDynamic = dynamic(() => import("./contents-dynamic"), {
    loading: () => <ContentsStatic headings={headings} />,
    ssr: false,
  });

  if (!isMounted) {
    return <ContentsStatic headings={headings} />;
  }

  return <ContentsDynamic headings={headings} />;
}
