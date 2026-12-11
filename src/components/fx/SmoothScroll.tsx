"use client";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/ready";

/** Lenis smooth scrolling, wired into GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cancelled = false;
    let teardown: (() => void) | undefined;

    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);

      // Honour a #hash on first load
      if (window.location.hash) {
        const el = document.querySelector(window.location.hash);
        if (el) setTimeout(() => lenis.scrollTo(el as HTMLElement, { immediate: true }), 400);
      }

      teardown = () => {
        window.removeEventListener("load", onLoad);
        gsap.ticker.remove(tick);
        lenis.destroy();
        delete window.__lenis;
      };
    })();

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, []);
  return null;
}
