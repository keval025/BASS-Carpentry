"use client";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

const container = (stagger: number, delay: number): Variants => ({
  hide: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
const rise = (duration: number): Variants => ({
  hide: { y: "112%", rotate: 3 },
  show: { y: "0%", rotate: 0, transition: { duration, ease: [0.16, 1, 0.3, 1] } },
});

interface Props {
  text: string;
  as?: Tag;
  className?: string;
  /** "words" (default) or "letters" for a finer staggered reveal */
  split?: "words" | "letters";
  delay?: number;
  stagger?: number;
  /** When provided the reveal is driven by this flag instead of scroll position */
  when?: boolean;
  /** Words wrapped in *asterisks* get this class (default: italic) */
  emClassName?: string;
  id?: string;
}

/** Text slides up out of a mask, word by word (or letter by letter). */
export default function MaskText({ text, as = "span", className, split = "words", delay = 0, stagger, when, emClassName = "italic", id }: Props) {
  const Comp = motion[as] as typeof motion.span;
  const words = text.split(" ");
  const s = stagger ?? (split === "letters" ? 0.025 : 0.07);
  const driven =
    when === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
      : { animate: when ? "show" : "hide" };

  return (
    <Comp
      id={id}
      aria-label={as.startsWith("h") ? text.replace(/\*/g, "") : undefined}
      className={className}
      initial="hide"
      variants={container(s, delay)}
      {...driven}
    >
      {words.map((raw, i) => {
        const em = raw.length > 2 && raw.startsWith("*") && raw.endsWith("*");
        const w = em ? raw.slice(1, -1) : raw;
        return (
        <span key={i} aria-hidden={as.startsWith("h") || undefined} className={cn("inline-block whitespace-nowrap", em && emClassName)}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            {split === "letters" ? (
              Array.from(w).map((ch, j) => (
                <motion.span key={j} data-reveal className="inline-block will-change-transform" variants={rise(0.9)}>
                  {ch}
                </motion.span>
              ))
            ) : (
              <motion.span data-reveal className="inline-block will-change-transform" variants={rise(1)}>
                {w}
              </motion.span>
            )}
          </span>
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
        );
      })}
    </Comp>
  );
}

/** A block (paragraph, card row…) that slides up from behind a mask. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
