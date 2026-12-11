"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** "Planed wood" wipe: a clip-path sweep with a bright shaving edge leading it. */
export default function ImageReveal({
  children,
  className,
  delay = 0,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const ease = [0.76, 0, 0.24, 1] as const;
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial="hide"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -10% 0px" }}
    >
      <motion.div
        data-reveal
        className="absolute inset-0"
        variants={{
          hide: { clipPath: "inset(0 100% 0 0)" },
          show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.2, delay, ease } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{
            hide: { scale: 1.25 },
            show: { scale: 1, transition: { duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
      <motion.span
        data-shave
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-[3px] bg-honey shadow-[0_0_18px_4px_rgba(200,146,74,0.55)]"
        variants={{
          hide: { left: "0%", opacity: 1 },
          show: { left: "100%", opacity: [1, 1, 0], transition: { duration: 1.2, delay, ease } },
        }}
      />
    </motion.div>
  );
}
