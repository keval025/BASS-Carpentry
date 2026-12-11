"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "default" | "link" | "view" | "drag";

/** Custom cursor: grows on interactive elements, shows VIEW / DRAG over [data-cursor]. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    setEnabled(true);
    document.body.classList.add("cursor-on");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const c = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (c === "view" || c === "drag") return setMode(c);
      setMode(t?.closest("a,button,[role='button'],input,select,textarea,label") ? "link" : "default");
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      document.body.classList.remove("cursor-on");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const labelled = mode === "view" || mode === "drag";
  const size = labelled ? 88 : mode === "link" ? 36 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full"
        animate={{
          width: size,
          height: size,
          backgroundColor: labelled ? "#C8924A" : "#F4EDE1",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        style={{ mixBlendMode: labelled ? "normal" : "difference" }}
      >
        <span
          className="font-mono text-[11px] font-medium uppercase tracking-measure text-charcoal"
          style={{ opacity: labelled ? 1 : 0, transition: "opacity .2s" }}
        >
          {mode === "drag" ? "Drag" : "View"}
        </span>
      </motion.div>
    </motion.div>
  );
}
