"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { processSteps } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Joint from "@/components/ui/Joinery";
import { cn } from "@/lib/utils";

const dashed =
  "repeating-linear-gradient(to bottom, currentColor 0 8px, transparent 8px 16px)";

export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 65%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const clip = useTransform(p, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);

  return (
    <section id="process" aria-labelledby="process-title" className="blueprint-bg on-dark section-pad relative overflow-hidden text-cream">
      {/* blueprint title block corner */}
      <div
        aria-hidden="true"
        className="label-mono absolute right-5 top-14 hidden border border-cream/40 px-4 py-3 !text-[0.6rem] text-cream/80 sm:block lg:right-12"
      >
        <p>DWG. NO. BC-04</p>
        <p>SCALE 1:1 · REV. A</p>
      </div>

      <div className="container-x">
        <SectionHeading id="process-title" label='SEC. 04 — 48″ × 36″' title="From first sketch to final fit." tone="dark" />

        <ol ref={list} className="relative mt-20 sm:mt-28">
          {/* the line: faint dashed track + honey dashes drawn with scroll */}
          <div aria-hidden="true" className="absolute inset-y-0 left-5 w-px -translate-x-1/2 lg:left-1/2">
            <div className="absolute inset-0 text-cream/25" style={{ backgroundImage: dashed, backgroundSize: "1px 16px", width: 2, marginLeft: -1 }} />
            <motion.div
              data-reveal
              className="absolute inset-0 text-honey"
              style={{ backgroundImage: dashed, backgroundSize: "1px 16px", width: 2, marginLeft: -1, clipPath: clip }}
            />
          </div>

          {processSteps.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <li key={s.step} className="relative pb-16 last:pb-0 lg:pb-24">
                <motion.span
                  data-reveal
                  aria-hidden="true"
                  className="absolute left-5 top-6 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border-2 border-honey bg-blueprint-deep font-mono text-sm text-honey lg:left-1/2"
                  initial={{ scale: 0.4, opacity: 0, backgroundColor: "#223750", color: "#C8924A" }}
                  whileInView={{ scale: 1, opacity: 1, backgroundColor: "#C8924A", color: "#1C1A17" }}
                  viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {s.step}
                </motion.span>

                <div className={cn("pl-16 lg:grid lg:grid-cols-2 lg:pl-0")}>
                  <motion.div
                    data-reveal
                    className={cn(
                      "relative border border-cream/30 bg-blueprint-deep/70 p-7 backdrop-blur-sm sm:p-9",
                      right ? "lg:col-start-2 lg:ml-16" : "lg:mr-16",
                    )}
                    initial={{ opacity: 0, x: right ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* corner marks */}
                    <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-honey" />
                    <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-honey" />
                    {/* dashed connector to the line */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-[2.15rem] hidden h-px w-16 border-t border-dashed border-honey/70 lg:block",
                        right ? "-left-16" : "-right-16",
                      )}
                    />
                    <p className="label-mono text-honey-light">{s.dims}</p>
                    <div className="mt-4 flex items-start justify-between gap-6">
                      <h3 className="font-serif text-4xl font-light sm:text-5xl">{s.title}</h3>
                      <Joint type={s.joint} className="mt-1 shrink-0 text-honey-light" />
                    </div>
                    <p className="mt-5 max-w-md leading-relaxed text-cream/90">{s.description}</p>
                  </motion.div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
