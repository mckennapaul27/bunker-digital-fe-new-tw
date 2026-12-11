"use client";

import { useState } from "react";
import type { ProcessGridComponent } from "@/lib/storyblok-types";
import {
  ProcessDesktop,
  ProcessSection,
  ProcessStepBody,
  stepsFrom,
} from "./process-grid-shared";

export default function ProcessGridDynamic({
  data,
}: {
  data: ProcessGridComponent;
}) {
  const steps = stepsFrom(data);
  const [active, setActive] = useState(0);

  if (!data.overline && !data.headline && !data.subheadline && steps.length === 0) {
    return null;
  }

  return (
    <ProcessSection
      data={data}
      steps={steps}
      desktop={
        <ProcessDesktop
          steps={steps}
          active={active}
          renderStep={(step, index) => (
            <div
              key={step.id}
              tabIndex={0}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="relative flex cursor-default flex-col gap-5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA7D54]"
            >
              <ProcessStepBody
                step={step}
                lit={index <= active}
                current={index === active}
              />
            </div>
          )}
        />
      }
    />
  );
}
