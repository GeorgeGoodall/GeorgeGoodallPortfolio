"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section id is currently most visible in the viewport.
 * Sections must have matching `id` attributes.
 */
export function useScrollSpy(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibility = new Map<string, number>();

    const update = () => {
      let topId: string | null = null;
      let topRatio = 0;
      for (const [id, ratio] of visibility) {
        if (ratio > topRatio) {
          topRatio = ratio;
          topId = id;
        }
      }
      if (topId) setActiveId(topId);
    };

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibility.set(id, entry.intersectionRatio);
          }
          update();
        },
        {
          rootMargin: "-30% 0px -50% 0px",
          threshold: [0, 0.25, 0.5, 0.75, 1],
        }
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, [sectionIds]);

  return activeId;
}
