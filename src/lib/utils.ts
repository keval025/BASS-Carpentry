export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function scrollToHash(hash: string): boolean {
  if (typeof window === "undefined") return false;
  const el = document.querySelector(hash);
  if (!el) return false;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }
  history.replaceState(null, "", hash);
  return true;
}
