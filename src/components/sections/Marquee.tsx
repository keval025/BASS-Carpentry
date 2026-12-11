import { marqueeItems } from "@/content/site";

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      className={`flex shrink-0 items-center ${hidden ? "marquee-dup" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {marqueeItems.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-8 font-serif text-3xl font-light italic tracking-tight sm:text-5xl">{item}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-honey" aria-hidden="true">
            <path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Services we offer" className="relative overflow-hidden py-10">
      <div className="-rotate-1 border-y border-honey/40 bg-walnut py-5 text-cream shadow-[0_18px_40px_-20px_rgba(28,26,23,0.55)]">
        <div className="marquee-track flex w-max animate-marquee hover:[animation-play-state:paused]">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  );
}
