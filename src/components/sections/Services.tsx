"use client";
import { services } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MaskText";
import TiltCard from "@/components/ui/TiltCard";
import ServiceIconSvg from "@/components/ui/ServiceIcons";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          label="SEC. 02 — 36″ × 24″"
          title="Everything wood, built right."
          titleClassName="max-w-3xl"
        />
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1400 }}>
          {services.map((s, i) => (
            <li key={s.id}>
              <Reveal delay={(i % 3) * 0.09} className="h-full">
                <TiltCard className="group h-full">
                  <article className="relative flex h-full min-h-[22rem] flex-col overflow-hidden border border-walnut/20 bg-cream-200/60 p-7 transition-colors duration-500 group-hover:border-walnut sm:p-8">
                    {/* walnut fill rises on hover */}
                    <span
                      aria-hidden="true"
                      className="wood-bg absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[600ms] ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100 group-focus-within:scale-y-100"
                    />
                    <div className="relative z-10 flex h-full flex-col text-walnut transition-colors duration-500 group-hover:text-cream group-focus-within:text-cream">
                      <div className="flex items-start justify-between">
                        <ServiceIconSvg id={s.id} className="h-14 w-14 text-honey-dark transition-colors duration-500 group-hover:text-honey" />
                        <span className="label-mono text-blueprint transition-colors duration-500 group-hover:text-honey-light">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="mt-auto pt-14 font-serif text-3xl font-normal leading-tight">{s.title}</h3>
                      <p className="mt-3 text-[0.97rem] leading-relaxed opacity-85">{s.description}</p>
                      <p className="label-mono mt-6 border-t border-current/25 pt-4 !text-[0.65rem] opacity-80">
                        {s.spec}
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
