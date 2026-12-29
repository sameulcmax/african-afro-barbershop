import { useEffect, useState } from "react";

/** Subscribe to a CSS media query. SSR-safe, returns `initial` until mounted. */
export function useMedia(query: string, initial = false): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? initial : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");
export const useIsDesktop = () => useMedia("(min-width: 1024px)");
export const useIsTabletUp = () => useMedia("(min-width: 768px)");
