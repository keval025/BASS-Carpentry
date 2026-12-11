"use client";
import { useEffect, useState } from "react";

/** True once the preloader has finished (or immediately if it isn't showing). */
export function useSiteReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.preload !== "1") {
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener("preloader:done", on, { once: true });
    return () => window.removeEventListener("preloader:done", on);
  }, []);
  return ready;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
