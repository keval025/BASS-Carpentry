"use client";
import { motion } from "framer-motion";

const pencil = "#3B2A1E";

/** Outline (the "pencil" pass) + a faint, offset second stroke for the sketched feel. */
function Line({
  d,
  delay,
  play,
  dur = 0.9,
  sketch = true,
}: {
  d: string;
  delay: number;
  play: boolean;
  dur?: number;
  sketch?: boolean;
}) {
  const t = { duration: dur, delay, ease: [0.65, 0, 0.35, 1] as const };
  return (
    <>
      {sketch && (
        <motion.path
          data-draw
          d={d}
          fill="none"
          stroke={pencil}
          strokeWidth={0.8}
          strokeOpacity={0.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(1.6 -1.2) rotate(-0.25 210 210)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: play ? 1 : 0 }}
          transition={{ ...t, delay: delay + 0.08 }}
        />
      )}
      <motion.path
        data-draw
        d={d}
        fill="none"
        stroke={pencil}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={t}
      />
    </>
  );
}

const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;

const TOP = rect(30, 120, 360, 22);
const BODY = rect(46, 142, 328, 170);
const LEG_L = "M62 312L92 312L86 392L68 392Z";
const LEG_R = "M328 312L358 312L352 392L334 392Z";

export default function HeroCabinet({ play }: { play: boolean }) {
  return (
    <svg viewBox="0 0 420 440" role="img" aria-label="Line drawing of a custom oak sideboard that fills in with wood grain" className="h-auto w-full overflow-visible">
      <defs>
        <linearGradient id="oak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9A25B" />
          <stop offset="0.55" stopColor="#C8924A" />
          <stop offset="1" stopColor="#A9742F" />
        </linearGradient>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.38" numOctaves="3" seed="11" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.24  0 0 0 0 0.15  0 0 0 0 0.07  0 0 0 2.2 -0.85"
          />
        </filter>
        <clipPath id="cabClip">
          <path d={TOP} />
          <path d={BODY} />
          <path d={LEG_L} />
          <path d={LEG_R} />
        </clipPath>
        <mask id="rise" maskUnits="userSpaceOnUse" x="0" y="0" width="420" height="440">
          <motion.rect
            data-draw
            x="0"
            width="420"
            height="440"
            fill="#fff"
            initial={{ y: 440 }}
            animate={{ y: play ? 0 : 440 }}
            transition={{ duration: 1.5, delay: 2.5, ease: [0.76, 0, 0.24, 1] }}
          />
        </mask>
      </defs>

      {/* Wood fill: rises like a stain soaking in, after the pencil pass */}
      <g mask="url(#rise)">
        <g clipPath="url(#cabClip)">
          <rect width="420" height="440" fill="url(#oak)" />
          <rect width="420" height="440" filter="url(#grain)" opacity="0.55" />
          {/* door panels get a recessed look */}
          <rect x="74" y="170" width="110" height="114" fill="#000" opacity="0.1" />
          <rect x="236" y="170" width="110" height="114" fill="#000" opacity="0.1" />
          <rect x="30" y="120" width="360" height="6" fill="#fff" opacity="0.18" />
          <rect x="46" y="300" width="328" height="12" fill="#000" opacity="0.14" />
        </g>
      </g>

      {/* Floor line */}
      <Line d="M10 392H410" delay={0.1} play={play} dur={0.8} sketch={false} />
      {/* Pencil pass */}
      <Line d={TOP} delay={0.2} play={play} />
      <Line d={BODY} delay={0.5} play={play} />
      <Line d="M210 142V312" delay={0.8} play={play} dur={0.5} />
      <Line d={rect(62, 158, 134, 138)} delay={1.0} play={play} />
      <Line d={rect(224, 158, 134, 138)} delay={1.1} play={play} />
      <Line d={rect(74, 170, 110, 114)} delay={1.35} play={play} dur={0.7} />
      <Line d={rect(236, 170, 110, 114)} delay={1.45} play={play} dur={0.7} />
      <Line d={LEG_L} delay={1.6} play={play} dur={0.7} />
      <Line d={LEG_R} delay={1.7} play={play} dur={0.7} />
      <Line d="M186 228m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" delay={2.0} play={play} dur={0.5} sketch={false} />
      <Line d="M234 228m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" delay={2.05} play={play} dur={0.5} sketch={false} />

      {/* Blueprint dimension lines */}
      <g stroke="#2F4A6B" fill="none" strokeWidth={1}>
        <Dim d="M30 420H390" tick1="M30 414v12" tick2="M390 414v12" delay={2.1} play={play} />
        <Dim d="M10 120V392" tick1="M4 120h12" tick2="M4 392h12" delay={2.3} play={play} />
      </g>
      <motion.g
        data-reveal
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="font-mono"
        fill="#2F4A6B"
        fontSize="11"
        letterSpacing="1.5"
      >
        <rect x="178" y="412" width="64" height="16" fill="#F4EDE1" />
        <text x="210" y="424" textAnchor="middle">72″ W</text>
        <text transform="translate(26 256) rotate(-90)" textAnchor="middle">34″ H</text>
      </motion.g>
    </svg>
  );
}

function Dim({
  d,
  tick1,
  tick2,
  delay,
  play,
}: {
  d: string;
  tick1: string;
  tick2: string;
  delay: number;
  play: boolean;
}) {
  return (
    <>
      {[d, tick1, tick2].map((p, i) => (
        <motion.path
          data-draw
          key={i}
          d={p}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: play ? 1 : 0 }}
          transition={{ duration: 0.7, delay: delay + i * 0.05, ease: "easeOut" }}
        />
      ))}
    </>
  );
}
