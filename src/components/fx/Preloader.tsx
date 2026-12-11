"use client";
import { useEffect, useRef } from "react";

/**
 * First-visit intro (<2.5s): a pencil draws the wordmark, then two planks slide apart.
 * Visibility is gated by an inline <head> script (html[data-preload="1"]) so there is no flash.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const word = useRef<SVGTextElement>(null);
  const underline = useRef<SVGPathElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.preload !== "1") return;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("bass-preloaded", "1");
      } catch {}
      html.removeAttribute("data-preload");
      window.dispatchEvent(new Event("preloader:done"));
    };
    const failsafe = window.setTimeout(finish, 4200);

    (async () => {
      const { gsap } = await import("gsap");
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failsafe);
          finish();
        },
      });
      tl.set(word.current, { strokeDashoffset: 900, fillOpacity: 0 })
        .set(underline.current, { strokeDashoffset: 1 })
        .to(word.current, { strokeDashoffset: 0, duration: 1.05, ease: "power2.inOut" })
        .to(underline.current, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" }, "-=0.25")
        .to(word.current, { fillOpacity: 1, duration: 0.3, ease: "power1.out" }, "-=0.35")
        .addLabel("split", "+=0.08")
        .call(() => {
          // Let the hero start revealing as the planks open
          window.dispatchEvent(new Event("preloader:done"));
        }, undefined, "split+=0.15")
        .to(stage.current, { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.in" }, "split")
        .to(left.current, { xPercent: -101, duration: 0.8, ease: "power4.inOut" }, "split")
        .to(right.current, { xPercent: 101, duration: 0.8, ease: "power4.inOut" }, "split");
    })();

    return () => window.clearTimeout(failsafe);
  }, []);

  return (
    <div ref={root} className="preloader on-dark fixed inset-0 z-[100]" aria-hidden="true">
      <div ref={left} className="wood-bg absolute inset-y-0 left-0 w-1/2 border-r border-honey/50" />
      <div ref={right} className="wood-bg absolute inset-y-0 right-0 w-1/2 border-l border-honey/50" />
      <div ref={stage} className="absolute inset-0 grid place-items-center px-4">
        <div className="w-full max-w-3xl">
          <svg viewBox="0 0 900 210" className="w-full overflow-visible" role="presentation">
            <text
              ref={word}
              x="450"
              y="130"
              textAnchor="middle"
              fontSize="112"
              strokeWidth="1.6"
              stroke="#F4EDE1"
              fill="#F4EDE1"
              strokeLinejoin="round"
              strokeDasharray="900"
              style={{ fontFamily: "var(--font-fraunces), Georgia, serif", fontWeight: 500 }}
            >
              Bass Carpentry
            </text>
            <path
              ref={underline}
              d="M120 168 C 300 156, 560 176, 780 160"
              fill="none"
              stroke="#C8924A"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
            />
          </svg>
          <p className="label-mono mt-6 text-center text-cream/70">Measured twice · cut once</p>
        </div>
      </div>
    </div>
  );
}
