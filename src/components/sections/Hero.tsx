"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { hero } from "@/content/site";
import MaskText from "@/components/ui/MaskText";
import Button from "@/components/ui/Button";
import HeroCabinet from "@/components/sections/HeroCabinet";
import { useSiteReady } from "@/lib/ready";

export default function Hero() {
  const ready = useSiteReady();
  const [parallax, setParallax] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const cabX = useTransform(sx, (v) => v * -14);
  const cabY = useTransform(sy, (v) => v * -10);
  const noteX = useTransform(sx, (v) => v * 26);
  const noteY = useTransform(sy, (v) => v * 18);
  const gridX = useTransform(sx, (v) => v * 8);
  const gridY = useTransform(sy, (v) => v * 6);

  useEffect(() => {
    setParallax(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-36 sm:pt-40"
      onPointerMove={(e) => {
        if (!parallax) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="blueprint-faint absolute -inset-10 -z-10"
        style={{ x: gridX, y: gridY, maskImage: "radial-gradient(ellipse at 70% 45%, #000 15%, transparent 72%)" }}
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            data-reveal
            className="label-mono flex items-center gap-3 text-blueprint"
            initial={{ opacity: 0, x: -16 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="h-px w-10 bg-blueprint" aria-hidden="true" />
            {hero.eyebrow}
          </motion.p>

          <MaskText
            as="h1"
            split="letters"
            when={ready}
            delay={0.15}
            emClassName="italic text-honey-dark"
            id="hero-title"
            text="Handcrafted woodwork, built to *outlast* *trends.*"
            className="mt-7 font-serif text-[clamp(2.9rem,8.4vw,7.6rem)] font-light leading-[0.98] tracking-[-0.03em] text-walnut"
          />

          <motion.p
            data-reveal
            className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/80"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {hero.subline}
          </motion.p>

          <motion.div
            data-reveal
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline" arrow={false} className="text-walnut">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>

        <div className="relative lg:col-span-5">
          <motion.div style={{ x: cabX, y: cabY }} className="mx-auto w-full max-w-[520px]">
            <HeroCabinet play={ready} />
          </motion.div>
          <motion.p
            aria-hidden="true"
            style={{ x: noteX, y: noteY }}
            className="label-mono absolute -top-2 right-0 hidden text-blueprint/90 sm:block"
          >
            FIG. 01 — OAK SIDEBOARD
          </motion.p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="label-mono absolute bottom-6 left-5 hidden text-walnut/70 sm:block sm:left-8 lg:left-12"
      >
        SEC. 01 — 72″ × 34″
      </p>
      <p
        aria-hidden="true"
        className="label-mono absolute bottom-6 right-5 flex items-center gap-2 text-walnut/70 sm:right-8 lg:right-12"
      >
        Scroll <span className="inline-block h-px w-10 bg-walnut/60" />
      </p>
    </section>
  );
}
