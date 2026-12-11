"use client";
import Image from "next/image";
import { about, stats } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MaskText";
import ImageReveal from "@/components/ui/ImageReveal";
import Counter from "@/components/ui/Counter";

function PortraitPlaceholder() {
  return (
    <div className="blueprint-faint relative grid h-full w-full place-items-center bg-cream-200">
      <svg viewBox="0 0 200 240" className="w-2/3 text-walnut" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* hand plane */}
        <path d="M30 150h140l10-18H50z" />
        <path d="M50 132c10-14 24-20 40-20h30c10 0 14 6 14 20" />
        <path d="M110 112c4-14 12-22 24-22 8 0 12 6 10 14" />
        <path d="M70 150v10h92v-10" />
        {/* curl of shaving */}
        <path d="M96 168c10 10 28 8 30-4s-14-14-22-6" stroke="#8A5A1E" />
        {/* head & shoulders silhouette */}
        <circle cx="100" cy="52" r="22" strokeDasharray="4 5" />
        <path d="M52 108c4-24 24-32 48-32s44 8 48 32" strokeDasharray="4 5" />
      </svg>
      <p className="label-mono absolute inset-x-6 bottom-6 text-center text-walnut/80">{about.portraitCaption}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="relative lg:sticky lg:top-32">
            <ImageReveal className="aspect-[4/5] border border-walnut/30">
              {about.portraitSrc ? (
                <Image
                  src={about.portraitSrc}
                  alt="Portrait of the owner of Bass Carpentry at the workbench"
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </ImageReveal>
            {/* vertical tape-measure edge */}
            <div
              aria-hidden="true"
              className="absolute -right-5 top-0 hidden h-full w-3 sm:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, #3B2A1E 0 1px, transparent 1px 12px), repeating-linear-gradient(to bottom, #3B2A1E 0 1px, transparent 1px 48px)",
                backgroundSize: "6px 100%, 12px 100%",
                backgroundRepeat: "no-repeat",
              }}
            />
            <p className="label-mono mt-4 text-blueprint">FIG. 02 — THE BENCH</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading id="about-title" label="SEC. 05 — 24″ × 30″" title={about.title} />
          <div className="mt-10 max-w-2xl space-y-6 text-lg leading-relaxed text-charcoal/85">
            {about.paragraphs.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{t}</p>
              </Reveal>
            ))}
            <Reveal>
              <p className="pt-2 font-serif text-3xl italic text-walnut">{about.signature}</p>
            </Reveal>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-walnut/25 pt-10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="order-first font-serif text-5xl font-light text-honey-dark sm:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="label-mono mt-3 !text-[0.65rem] text-walnut">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
