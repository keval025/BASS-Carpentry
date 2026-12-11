import { cn } from "@/lib/utils";

export type JointType = "tenon" | "dovetail" | "mortise" | "finger";

/** Decorative line drawings of woodworking joints. */
export default function Joint({ type, className }: { type: JointType; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className={cn("h-16 w-24", className)}>
      {type === "dovetail" && (
        <g {...common}>
          <path d="M8 18h28l-6 14 6 14 -6 14 6 0H8z" />
          <path d="M52 18h60v44H52l6-14-6-14 6-14z" strokeDasharray="3 3" />
          <path d="M36 18l-6 14 6 14-6 14" />
        </g>
      )}
      {type === "tenon" && (
        <g {...common}>
          <path d="M8 24h44v32H8z" />
          <path d="M52 34h18v12H52" />
          <path d="M70 12h42v56H70z" strokeDasharray="3 3" />
          <path d="M70 34h18v12H70z" />
        </g>
      )}
      {type === "mortise" && (
        <g {...common}>
          <path d="M10 12h100v56H10z" />
          <path d="M44 28h32v24H44z" strokeDasharray="3 3" />
          <path d="M44 28l-10-8M76 28l10-8M44 52l-10 8M76 52l10 8" />
        </g>
      )}
      {type === "finger" && (
        <g {...common}>
          <path d="M8 16h26v12h14v12H34v12h14v12H8z" />
          <path d="M112 16H86v12H72v12h14v12H72v12h40z" strokeDasharray="3 3" />
        </g>
      )}
    </svg>
  );
}
