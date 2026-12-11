"use client";
import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

const TOTAL_INCHES = 96;

/** Tape-measure scroll indicator: inch ticks along the top and a counting readout. */
export default function TapeProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.0005 });
  const label = useRef<HTMLSpanElement>(null);
  const left = useTransform(smooth, (v) => `${v * 100}%`);

  useMotionValueEvent(smooth, "change", (v) => {
    if (label.current) label.current.textContent = `${(v * TOTAL_INCHES).toFixed(1)}″`;
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[26px] border-b border-charcoal/25 bg-cream-200/95 backdrop-blur-sm"
    >
      <motion.div className="absolute inset-0 origin-left bg-honey" style={{ scaleX: smooth }} />
      <div className="tape-ticks absolute inset-0" />
      <motion.div className="absolute inset-y-0" style={{ left }}>
        <span
          ref={label}
          className="absolute right-0 top-0 flex h-full items-center bg-charcoal px-2 font-mono text-[10px] leading-none tracking-wider text-cream"
        >
          0.0″
        </span>
      </motion.div>
    </div>
  );
}
