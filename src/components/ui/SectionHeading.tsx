"use client";
import { motion } from "framer-motion";
import MaskText from "@/components/ui/MaskText";
import { cn } from "@/lib/utils";

/** Mono measurement label + pencil rule + masked serif title. */
export default function SectionHeading({
  label,
  title,
  tone = "light",
  className,
  as = "h2",
  titleClassName,
  id,
}: {
  label: string;
  title: string;
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
  titleClassName?: string;
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <header className={cn("max-w-4xl", className)}>
      <div className={cn("flex items-center gap-4", dark ? "text-honey-light" : "text-blueprint")}>
        <span className="label-mono whitespace-nowrap">{label}</span>
        <motion.span
          data-reveal
          className="pencil-rule block h-px flex-1 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <MaskText
        as={as}
        id={id}
        text={title}
        className={cn(
          "mt-6 font-serif text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.02] tracking-tight",
          dark ? "text-cream" : "text-walnut",
          titleClassName,
        )}
      />
    </header>
  );
}
