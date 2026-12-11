import type { ServiceIcon } from "@/content/site";

const P = { pathLength: 1 } as const;

/** Custom 48px line icons. Strokes draw themselves on hover (see .icon-draw in globals.css). */
export default function ServiceIconSvg({ id, className }: { id: ServiceIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`icon-draw ${className ?? ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "cabinetry" && (
        <>
          <path {...P} d="M4 9h40" />
          <rect {...P} x="7" y="9" width="34" height="29" />
          <rect {...P} x="11" y="13" width="12" height="21" />
          <rect {...P} x="25" y="13" width="12" height="21" />
          <circle {...P} cx="20.5" cy="24" r="1.2" />
          <circle {...P} cx="27.5" cy="24" r="1.2" />
          <path {...P} d="M11 38l-1 6M37 38l1 6" />
        </>
      )}
      {id === "builtins" && (
        <>
          <rect {...P} x="5" y="5" width="38" height="38" />
          <path {...P} d="M5 18h38M5 31h38M24 5v13" />
          <rect {...P} x="9" y="8" width="4" height="10" />
          <rect {...P} x="14" y="10" width="4" height="8" />
          <rect {...P} x="29" y="21" width="9" height="10" />
          <path {...P} d="M9 31v-7h8v7" />
        </>
      )}
      {id === "deck" && (
        <>
          <path {...P} d="M3 14h42M3 18h42" />
          <path {...P} d="M10 18v24M38 18v24" />
          <path {...P} d="M13 8v6M19 8v6M25 8v6M31 8v6M37 8v6" />
          <path {...P} d="M2 42h44M6 42v3M42 42v3" />
        </>
      )}
      {id === "furniture" && (
        <>
          <rect {...P} x="5" y="16" width="38" height="5" />
          <path {...P} d="M9 21l-2 22M39 21l2 22M12 25h24" />
          <path {...P} d="M18 16v-6h12v6" />
        </>
      )}
      {id === "millwork" && (
        <>
          <path {...P} d="M4 6h40v4H4z" />
          <path {...P} d="M7 10c0 4 4 3 4 7h26c0-4 4-3 4-7" />
          <rect {...P} x="8" y="23" width="14" height="15" />
          <rect {...P} x="26" y="23" width="14" height="15" />
          <path {...P} d="M4 40h40v4H4z" />
        </>
      )}
      {id === "repairs" && (
        <>
          <path {...P} d="M10 40l15-15" />
          <rect {...P} x="22" y="6" width="20" height="10" rx="1.5" transform="rotate(45 32 11)" />
          <path {...P} d="M6 43l4-3M32 37l8 8" />
          <circle {...P} cx="38" cy="38" r="4" />
        </>
      )}
    </svg>
  );
}
