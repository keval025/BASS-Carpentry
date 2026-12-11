"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";
import TiltCard from "@/components/ui/TiltCard";

const Lightbox = dynamic(() => import("@/components/sections/Lightbox"), { ssr: false });

export default function Work() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const stRef = useRef<{ start: number; end: number } | null>(null);
  const drag = useRef({ down: false, moved: false, startX: 0, startY: 0 });
  const [active, setActive] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Pinned horizontal scroll (desktop, motion allowed). Mobile gets a native swipe carousel.
  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !pinRef.current || !trackRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current!;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current!,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => (stRef.current = { start: self.start, end: self.end }),
            onUpdate: (self) => {
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
              if (countRef.current) {
                const n = Math.min(projects.length, Math.floor(self.progress * projects.length) + 1);
                countRef.current.textContent = String(n).padStart(2, "0");
              }
            },
          },
        });
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        return () => {
          window.removeEventListener("load", refresh);
          tween.scrollTrigger?.kill();
          tween.kill();
          stRef.current = null;
        };
      });
      revert = () => mm.revert();
    })();
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  // Click-and-drag the gallery (desktop): drags the page scroll through the pinned range.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stRef.current) return;
    drag.current = { down: true, moved: false, startX: e.clientX, startY: window.scrollY };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const st = stRef.current;
    if (!d.down || !st) return;
    const dx = d.startX - e.clientX;
    if (Math.abs(dx) > 6) d.moved = true;
    const target = Math.min(st.end, Math.max(st.start, d.startY + dx * 1.35));
    if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
  };
  const endDrag = () => {
    drag.current.down = false;
  };

  const open = (i: number, el: HTMLElement) => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    lastFocus.current = el;
    setActive(i);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="on-dark relative bg-charcoal text-cream">
      <div ref={pinRef} className="flex flex-col justify-center overflow-hidden py-24 sm:py-28 lg:h-screen lg:py-0 lg:pt-24">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="work-title" label="SEC. 03 — 96″ × 48″" title="Featured work, built in our shop." tone="dark" titleClassName="max-w-3xl !text-[clamp(2.2rem,5vw,4.2rem)]" />
          <p className="label-mono hidden items-center gap-3 text-cream/80 lg:flex" aria-hidden="true">
            <span ref={countRef}>01</span>
            <span className="relative block h-px w-32 bg-cream/25">
              <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-honey" />
            </span>
            <span>{String(projects.length).padStart(2, "0")}</span>
          </p>
          <p className="label-mono flex items-center gap-2 text-cream/80 lg:hidden" aria-hidden="true">
            Swipe <ArrowRight size={14} />
          </p>
        </div>

        <div
          data-cursor="drag"
          className="mt-10 select-none lg:mt-12"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
        >
          <ul
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:gap-8 lg:overflow-visible lg:px-12 lg:pb-0"
            style={{ touchAction: "pan-x pan-y" }}
            aria-label="Featured projects"
          >
            {projects.map((p, i) => (
              <li key={p.id} className="w-[80vw] flex-none snap-center sm:w-[46vw] lg:w-[30vw] lg:max-w-[560px]">
                <TiltCard dataCursor="view" max={4}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View project: ${p.title}`}
                    onClick={(e) => open(i, e.currentTarget)}
                    className="group block w-full text-left"
                  >
                    <ImageReveal className="aspect-[4/5] bg-walnut lg:aspect-[5/6] lg:max-h-[52vh] lg:w-full">
                      <Image
                        src={p.cover}
                        alt={`${p.title}: ${p.category.toLowerCase()} by Bass Carpentry`}
                        fill
                        sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 80vw"
                        draggable={false}
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                      <span className="label-mono absolute left-4 top-4 bg-charcoal/70 px-2 py-1 text-cream backdrop-blur">
                        {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </span>
                    </ImageReveal>
                    <span className="mt-5 flex items-start justify-between gap-4">
                      <span>
                        <span className="block font-serif text-2xl font-light leading-tight sm:text-3xl">{p.title}</span>
                        <span className="label-mono mt-2 block text-honey-light">{p.category}</span>
                      </span>
                      <span className="label-mono mt-1 max-w-[9rem] text-right !text-[0.62rem] text-cream/75">
                        {p.materials}
                      </span>
                    </span>
                  </button>
                </TiltCard>
              </li>
            ))}
            <li aria-hidden="true" className="hidden w-4 flex-none lg:block" />
          </ul>
        </div>
      </div>

      {active !== null && (
        <Lightbox
          projectIndex={active}
          onClose={() => {
            setActive(null);
            window.setTimeout(() => lastFocus.current?.focus(), 0);
          }}
        />
      )}
    </section>
  );
}
