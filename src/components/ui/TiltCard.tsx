"use client";
import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/** Card that tilts in 3D toward the pointer, with light sheen like varnished wood. */
export default function TiltCard({
  children,
  className,
  max = 6,
  dataCursor,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  dataCursor?: string;
}) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,240,210,0.28), transparent 55%)`;
  const [sheen, setSheen] = useState(0);

  return (
    <motion.div
      data-cursor={dataCursor}
      className={cn("group/tilt relative [transform-style:preserve-3d]", className)}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setSheen((n) => n + 1)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        mx.set(px * 100);
        my.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <motion.div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100" style={{ background: glare }} />
        {sheen > 0 && (
          <span
            key={sheen}
            className="absolute inset-y-0 left-0 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        )}
      </div>
    </motion.div>
  );
}
