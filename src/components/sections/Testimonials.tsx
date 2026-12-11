"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = testimonials.length;
  const go = (to: number) => {
    setDir(to > i ? 1 : -1);
    setI((to + n) % n);
  };
  const t = testimonials[i];

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="wood-bg on-dark section-pad relative overflow-hidden text-cream">
      <svg aria-hidden="true" viewBox="0 0 200 160" className="absolute -right-10 -top-6 h-72 w-72 text-honey/15" fill="currentColor">
        <path d="M0 160V80C0 36 24 8 70 0l8 20C50 28 40 44 40 64h30v96zM110 160V80c0-44 24-72 70-80l8 20c-28 8-38 24-38 44h30v96z" />
      </svg>
      <div className="container-x">
        <SectionHeading id="testimonials-title" label="SEC. 06 — 60″ × 20″" title="Kind words from clients." tone="dark" />

        <div
          className="mt-14 grid gap-10 lg:grid-cols-12"
          role="group"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div className="relative min-h-[16rem] lg:col-span-9" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={i}
                custom={dir}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -60 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote className="font-serif text-[clamp(2rem,4.6vw,4rem)] font-light italic leading-[1.12]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="h-px w-12 bg-honey" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="label-mono mt-1 block text-honey-light">{t.detail}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex items-end gap-6 lg:col-span-3 lg:flex-col lg:items-end lg:justify-end">
            <p className="label-mono text-cream/80" aria-hidden="true">
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(i - 1)}
                className="grid h-14 w-14 place-items-center rounded-full border border-cream/40 transition-colors hover:bg-honey hover:text-charcoal"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(i + 1)}
                className="grid h-14 w-14 place-items-center rounded-full border border-cream/40 transition-colors hover:bg-honey hover:text-charcoal"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
