"use client";

import { useEffect, useState, type RefObject } from "react";

// Every browser able to run this site (module workers, for Pyodide) has
// IntersectionObserver, so there is no fallback path to keep alive.
export function useNearViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "600px",
): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true);
      },
      { rootMargin },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, rootMargin, near]);

  return near;
}
