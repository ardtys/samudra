"use client";

import { useEffect, useState } from "react";

const MIN_DESKTOP_WIDTH = 1024;

// Returns whether the current viewport is large enough to host the full demo.
// Defaults to `true` so that SSR/initial render ships the desktop layout — the
// hook flips to `false` after mount on smaller viewports, swapping in the
// mobile fallback. The brief flash is acceptable; suppressing it would require
// a content-flicker no-JS guard that doesn't fit a hackathon demo.
export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MIN_DESKTOP_WIDTH}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}
