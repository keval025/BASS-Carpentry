"use client";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { cn, scrollToHash } from "@/lib/utils";

type Variant = "primary" | "outline" | "dark";

interface Props {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  onDark?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
  onClick?: () => void;
  arrow?: boolean;
  size?: "md" | "sm";
}

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-70";

const styles: Record<Variant, { cls: string; fill: string }> = {
  primary: { cls: "bg-honey text-charcoal group-hover/btn:text-cream", fill: "bg-walnut" },
  dark: { cls: "bg-walnut text-cream group-hover/btn:text-charcoal", fill: "bg-honey" },
  outline: { cls: "border border-current text-inherit group-hover/btn:text-cream", fill: "bg-charcoal" },
};

export default function Button({
  children,
  href,
  variant = "primary",
  onDark,
  className,
  type = "button",
  disabled,
  external,
  onClick,
  arrow = true,
  size = "md",
}: Props) {
  const s = styles[variant];
  const fill = variant === "outline" && onDark ? "bg-honey" : s.fill;
  const outlineDark = variant === "outline" && onDark ? "group-hover/btn:!text-charcoal" : "";
  const cls = cn(base, size === "sm" ? "px-5 py-3" : "px-7 py-4", s.cls, outlineDark, className);

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-0 translate-y-full rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover/btn:translate-y-0",
          fill,
        )}
      />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow && <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />}
      </span>
    </>
  );

  return (
    <Magnetic>
      {href ? (
        <a
          href={href}
          className={cls}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={(e) => {
            if (href.startsWith("#")) {
              e.preventDefault();
              scrollToHash(href);
            }
            onClick?.();
          }}
        >
          {inner}
        </a>
      ) : (
        <button type={type} className={cls} disabled={disabled} onClick={onClick}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
}
