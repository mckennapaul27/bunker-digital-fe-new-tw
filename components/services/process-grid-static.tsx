import type { ProcessGridComponent } from "@/lib/storyblok-types";
import {
  ProcessDesktop,
  ProcessSection,
  ProcessStepBody,
  stepsFrom,
} from "./process-grid-shared";

export default function ProcessGridStatic({
  data,
}: {
  data: ProcessGridComponent;
}) {
  const steps = stepsFrom(data);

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
          active={0}
          renderStep={(step, index) => (
            <div key={step.id} className="relative flex flex-col gap-5">
              <ProcessStepBody step={step} lit={index <= 0} current={index === 0} />
            </div>
          )}
        />
      }
    />
  );
}
