"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Instagram from "@/components/ui/InstagramIcon";
import { navLinks, site } from "@/content/site";
import Button from "@/components/ui/Button";
import { cn, scrollToHash } from "@/lib/utils";

export function Wordmark({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="Bass Carpentry, back to top"
      onClick={(e) => {
        e.preventDefault();
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0 });
      }}
      className={cn("flex items-center gap-3", className)}
    >
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <rect width="40" height="40" rx="8" className={onDark ? "fill-honey" : "fill-walnut"} />
        <path
          d="M12 9v22M12 9h9a5.5 5.5 0 0 1 0 11H12m0 0h10a5.5 5.5 0 0 1 0 11H12"
          fill="none"
          className={onDark ? "stroke-walnut" : "stroke-honey"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-serif text-[1.35rem] font-medium tracking-tight", onDark ? "text-cream" : "text-walnut")}>
          Bass Carpentry
        </span>
        <span className={cn("label-mono mt-1 block !text-[0.6rem]", onDark ? "text-honey-light" : "text-blueprint")}>
          Austin · TX
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (open) return;
    if (y > prev && y > 160) setHidden(true);
    else if (y < prev) setHidden(false);
  });

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Lock scroll + keyboard handling while the full-screen menu is open
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    window.setTimeout(() => focusables()[0]?.focus(), 80);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = [toggleRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [open, close]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToHash(href), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-[26px] z-[70]"
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      >
        <div
          className={cn(
            "transition-[background-color,box-shadow,backdrop-filter] duration-500",
            scrolled ? "bg-cream/90 shadow-[0_1px_0_rgba(59,42,30,0.12)] backdrop-blur-md" : "bg-transparent",
          )}
        >
          <nav aria-label="Primary" className="container-x flex h-[76px] items-center justify-between">
            <Wordmark />
            <ul className="hidden items-center gap-9 lg:flex">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={go(l.href)}
                    className="group relative py-2 font-sans text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-walnut"
                  >
                    {l.label}
                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-honey-dark transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <Button href="#contact" size="sm" variant="dark">
                  Get a Quote
                </Button>
              </div>
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => (open ? close() : setOpen(true))}
                className={cn(
                  "relative z-[90] grid h-11 w-11 place-items-center rounded-full border lg:hidden",
                  open ? "border-cream/40 text-cream" : "border-walnut/40 text-walnut",
                )}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-lenis-prevent
            className="on-dark wood-bg fixed inset-0 z-[85] overflow-y-auto text-cream lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 66px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 66px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 66px)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="blueprint-faint absolute inset-0 opacity-30 mix-blend-screen" aria-hidden="true" />
            <div className="container-x relative flex min-h-full flex-col justify-between pb-10 pt-32">
              <ul className="space-y-1">
                {navLinks.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <motion.a
                      href={l.href}
                      onClick={go(l.href)}
                      className="group flex items-baseline gap-4 py-2 font-serif text-[clamp(2.6rem,12vw,4.5rem)] font-light leading-none"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="label-mono text-honey">0{i + 1}</span>
                      <span className="transition-colors group-hover:text-honey">{l.label}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-14 space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <Button href="#contact" onClick={() => setOpen(false)}>
                  Get a Quote
                </Button>
                <div className="label-mono space-y-2 text-cream/80">
                  <p>
                    <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
                  </p>
                  <p>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </p>
                  <p>
                    <a
                      href={site.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <Instagram size={14} aria-hidden="true" /> {site.instagram.handle}
                    </a>
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
