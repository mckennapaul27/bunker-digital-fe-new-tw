import type { UseCaseGridComponent } from "@/lib/storyblok-types";
import {
  DesktopCard,
  UseCaseSection,
  useCaseItems,
} from "./use-case-grid-shared";

export default function UseCaseGridStatic({
  data,
}: {
  data: UseCaseGridComponent;
}) {
  const items = useCaseItems(data);

  if (!data.overline && !data.heading && items.length === 0) {
    return null;
  }

  return (
    <UseCaseSection
      data={data}
      items={items}
      cards={items.map((item, index) => (
        <DesktopCard
          key={item._uid}
          item={item}
          index={index}
          count={items.length}
          revealed={false}
        />
      ))}
    />
  );
}
