"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Instagram from "@/components/ui/InstagramIcon";
import { instagramCta, projects, site } from "@/content/site";
import MaskText from "@/components/ui/MaskText";
import Button from "@/components/ui/Button";

// Decorative preview tiles. Swap for real post photos whenever you like.
const tiles = [projects[0], projects[3], projects[1], projects[5]];
const tilt = [-5, 3, -2, 5];

export default function InstagramCta() {
  return (
    <section aria-labelledby="ig-title" className="relative overflow-hidden bg-honey py-24 text-charcoal sm:py-32">
      <div className="wood-bg pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="label-mono flex items-center gap-3 !text-charcoal">
            <Instagram size={16} aria-hidden="true" /> SEC. 08 — {site.instagram.handle}
          </p>
          <MaskText
            as="h2"
            id="ig-title"
            text={instagramCta.title}
            className="mt-6 font-serif text-[clamp(2.4rem,6vw,5.2rem)] font-light leading-[1.02] tracking-tight"
          />
          <p className="mt-6 max-w-md text-lg leading-relaxed">{instagramCta.body}</p>
          <div className="mt-10">
            <Button href={site.instagram.url} external variant="dark">
              Follow {site.instagram.handle}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6" aria-hidden="true">
          <ul className="grid grid-cols-2 gap-4 sm:gap-6">
            {tiles.map((p, i) => (
              <motion.li
                key={p.id}
                data-reveal
                className={`relative aspect-square overflow-hidden border-[6px] border-cream shadow-xl ${i % 2 ? "mt-8" : ""}`}
                initial={{ opacity: 0, y: 60, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt[i] }}
                whileHover={{ rotate: 0, scale: 1.04 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image src={p.cover} alt="" fill sizes="(min-width:1024px) 22vw, 44vw" className="object-cover" />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
