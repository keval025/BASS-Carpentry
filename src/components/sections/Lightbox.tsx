"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { projects } from "@/content/site";
import Button from "@/components/ui/Button";
import { scrollToHash } from "@/lib/utils";

export default function Lightbox({ projectIndex, onClose }: { projectIndex: number; onClose: () => void }) {
  const project = projects[projectIndex];
  const [shot, setShot] = useState(0);
  const [dir, setDir] = useState(1);
  const [visible, setVisible] = useState(true);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (n: number) => {
      const len = project.images.length;
      setDir(n > shot ? 1 : -1);
      setShot((n + len) % len);
    },
    [project.images.length, shot],
  );

  const requestClose = useCallback(() => setVisible(false), []);

  useEffect(() => {
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return requestClose();
      if (e.key === "ArrowRight") return go(shot + 1);
      if (e.key === "ArrowLeft") return go(shot - 1);
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(
          panel.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"),
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [go, shot, requestClose]);

  return (
    <AnimatePresence onExitComplete={onClose}>
      {visible && (
        <motion.div
          key="lightbox"
          className="on-dark fixed inset-0 z-[110] flex items-center justify-center bg-charcoal/92 p-3 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.target === e.currentTarget && requestClose()}
        >
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            data-lenis-prevent
            className="relative grid max-h-full w-full max-w-6xl overflow-y-auto bg-walnut text-cream shadow-2xl lg:grid-cols-[1.45fr_1fr]"
            initial={{ y: 60, scale: 0.96, clipPath: "inset(12% 0 12% 0)" }}
            animate={{ y: 0, scale: 1, clipPath: "inset(0% 0 0% 0)" }}
            exit={{ y: 40, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative bg-charcoal">
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[28rem]">
                <AnimatePresence initial={false} custom={dir} mode="popLayout">
                  <motion.div
                    key={shot}
                    custom={dir}
                    className="absolute inset-0"
                    variants={{
                      enter: (d: number) => ({ x: `${d * 18}%`, opacity: 0 }),
                      center: { x: 0, opacity: 1 },
                      exit: (d: number) => ({ x: `${d * -18}%`, opacity: 0 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={project.images[shot]}
                      alt={`${project.title}, photo ${shot + 1} of ${project.images.length}`}
                      fill
                      sizes="(min-width:1024px) 60vw, 100vw"
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                  <div className="flex gap-2" role="group" aria-label="Project photos">
                    {project.images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Show photo ${i + 1}`}
                        aria-current={i === shot}
                        onClick={() => go(i)}
                        className={`h-1.5 rounded-full transition-all ${i === shot ? "w-10 bg-honey" : "w-5 bg-cream/60 hover:bg-cream"}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => go(shot - 1)}
                      className="grid h-11 w-11 place-items-center rounded-full bg-charcoal/70 text-cream backdrop-blur hover:bg-honey hover:text-charcoal"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => go(shot + 1)}
                      className="grid h-11 w-11 place-items-center rounded-full bg-charcoal/70 text-cream backdrop-blur hover:bg-honey hover:text-charcoal"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="wood-bg relative flex flex-col p-7 sm:p-10">
              <button
                ref={closeBtn}
                type="button"
                aria-label="Close project"
                onClick={requestClose}
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-cream/40 hover:bg-cream hover:text-charcoal"
              >
                <X size={20} />
              </button>
              <p className="label-mono text-honey-light">
                {String(projectIndex + 1).padStart(2, "0")} — {project.category}
              </p>
              <h3 id="lightbox-title" className="mt-4 pr-12 font-serif text-4xl font-light leading-tight">
                {project.title}
              </h3>
              <p className="mt-5 leading-relaxed text-cream/85">{project.description}</p>
              <dl className="label-mono mt-8 space-y-3 border-t border-cream/25 pt-6 !text-[0.68rem] text-cream/85">
                <div className="flex justify-between gap-4">
                  <dt className="text-honey-light">Materials</dt>
                  <dd className="text-right">{project.materials}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-honey-light">Location</dt>
                  <dd className="text-right">{project.location}</dd>
                </div>
              </dl>
              <div className="mt-auto pt-10">
                <Button
                  onClick={() => {
                    setVisible(false);
                    window.setTimeout(() => scrollToHash("#contact"), 500);
                  }}
                >
                  Start a similar project
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
