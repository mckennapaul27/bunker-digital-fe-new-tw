import type { TextImageSectionComponent } from "@/lib/storyblok-types";
import TextImageFrame from "./text-image-frame";

interface TextImageSectionProps {
  data: TextImageSectionComponent;
}

export default function TextImageSection({ data }: TextImageSectionProps) {
  return <TextImageFrame data={data} />;
}
