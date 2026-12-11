import { getBeforeAfterGrid } from "@/lib/storyblok";
import type { BeforeAfterPairComponent } from "@/lib/storyblok-types";
import TransformationsWrapper from "./wrapper";

export default async function WebsiteTransformations() {
  const beforeAfterGrid = await getBeforeAfterGrid();

  if (!beforeAfterGrid || !beforeAfterGrid.content?.blocks) {
    return null;
  }

  const pairs = beforeAfterGrid.content.blocks.filter(
    (item): item is BeforeAfterPairComponent =>
      item.component === "before_after_pair"
  );

  if (pairs.length === 0) {
    return null;
  }

  return <TransformationsWrapper pairs={pairs} />;
}
