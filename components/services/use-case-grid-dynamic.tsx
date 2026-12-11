"use client";

import { useEffect, useMemo, useState } from "react";
import type { UseCaseGridComponent } from "@/lib/storyblok-types";
import {
  DesktopCard,
  UseCaseSection,
  useCaseItems,
} from "./use-case-grid-shared";

const CYCLE_MS = 3000;

export default function UseCaseGridDynamic({
  data,
}: {
  data: UseCaseGridComponent;
}) {
  const items = useMemo(() => useCaseItems(data), [data]);
  const outcomeIndexes = useMemo(
    () => items.flatMap((item, index) => (item.outcome ? [index] : [])),
    [items],
  );
  const [cycle, setCycle] = useState<number | null>(null);
  const [pausedOn, setPausedOn] = useState<number | null>(null);

  useEffect(() => {
    if (outcomeIndexes.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCycle(outcomeIndexes[0]);
      return;
    }
    const frame = requestAnimationFrame(() => setCycle(outcomeIndexes[0]));
    return () => cancelAnimationFrame(frame);
  }, [outcomeIndexes]);

  useEffect(() => {
    if (outcomeIndexes.length < 2 || pausedOn !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setCycle((current) => {
        const position = current === null ? -1 : outcomeIndexes.indexOf(current);
        const next = (position + 1) % outcomeIndexes.length;
        return outcomeIndexes[next];
      });
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [outcomeIndexes, pausedOn]);

  if (!data.overline && !data.heading && items.length === 0) {
    return null;
  }

  const shown = pausedOn ?? cycle;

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
          revealed={shown === index}
          onActivate={
            item.outcome
              ? () => setPausedOn(index)
              : undefined
          }
          onDeactivate={item.outcome ? () => setPausedOn(null) : undefined}
        />
      ))}
    />
  );
}
