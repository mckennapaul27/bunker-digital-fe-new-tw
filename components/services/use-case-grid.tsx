"use client";

import dynamic from "next/dynamic";
import { useInView } from "react-intersection-observer";
import type { UseCaseGridComponent } from "@/lib/storyblok-types";
import UseCaseGridStatic from "./use-case-grid-static";

interface UseCaseGridProps {
  data: UseCaseGridComponent;
}

export default function UseCaseGrid({ data }: UseCaseGridProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const UseCaseGridDynamic = dynamic(() => import("./use-case-grid-dynamic"), {
    loading: () => <UseCaseGridStatic data={data} />,
    ssr: false,
  });

  return (
    <div ref={ref}>
      {inView ? (
        <UseCaseGridDynamic data={data} />
      ) : (
        <UseCaseGridStatic data={data} />
      )}
    </div>
  );
}
