"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type {
  CaseStudy,
  CaseStudyContainerComponent,
} from "@/lib/storyblok-types";
import CaseStudyContainerStatic from "./case-study-container-static";

export default function CaseStudyContainerWrapper({
  data,
  studies,
}: {
  data: CaseStudyContainerComponent;
  studies: CaseStudy[];
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const CaseStudyContainerDynamic = dynamic(
    () => import("./case-study-container-dynamic"),
    {
      loading: () => (
        <CaseStudyContainerStatic data={data} studies={studies} />
      ),
      ssr: false,
    },
  );

  if (!isMounted) {
    return <CaseStudyContainerStatic data={data} studies={studies} />;
  }

  return <CaseStudyContainerDynamic data={data} studies={studies} />;
}
