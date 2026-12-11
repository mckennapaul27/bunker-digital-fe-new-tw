"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { BeforeAfterPairComponent } from "@/lib/storyblok-types";
import TransformationsStatic from "./static";

interface TransformationsWrapperProps {
  pairs: BeforeAfterPairComponent[];
}

export default function TransformationsWrapper({
  pairs,
}: TransformationsWrapperProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const TransformationsDynamic = dynamic(() => import("./dynamic"), {
    loading: () => <TransformationsStatic pairs={pairs} />,
    ssr: false,
  });

  if (!isMounted) {
    return <TransformationsStatic pairs={pairs} />;
  }

  return <TransformationsDynamic pairs={pairs} />;
}
