"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { serviceArea } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MaskText";

const W = 560;
const H = 560;
const PAD = 60;

export default function ServiceArea() {
  const { pts, austin, scale, i35 } = useMemo(() => {
    const cities = serviceArea.cities;
    const kx = Math.cos((30.3 * Math.PI) / 180);
    const lats = cities.map((c) => c.lat);
    const lngs = cities.map((c) => c.lng);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
    const spanX = (maxLng - minLng) * kx;
    const spanY = maxLat - minLat;
    const scale = Math.min((W - PAD * 2) / spanX, (H - PAD * 2) / spanY);
    const offX = (W - spanX * scale) / 2;
    const offY = (H - spanY * scale) / 2;
    const project = (lat: number, lng: number) => ({
      x: offX + (lng - minLng) * kx * scale,
      y: offY + (maxLat - lat) * scale,
    });
    const pts = cities.map((c) => ({ ...c, ...project(c.lat, c.lng) }));
    const austin = pts.find((p) => p.hub)!;
    const byName = (n: string) => pts.find((p) => p.name === n)!;
    const i35 = ["San Marcos", "Kyle", "Buda", "Austin", "Pflugerville", "Round Rock", "Georgetown"]
      .map(byName)
      .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join("");
    return { pts, austin, scale, i35 };
  }, []);

  const miles = (m: number) => (m / 69) * scale;

  return (
    <section id="area" aria-labelledby="area-title" className="section-pad relative">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="area-title" label="SEC. 07 — 40 MI RADIUS" title={serviceArea.title} titleClassName="!text-[clamp(2.2rem,5vw,4.2rem)]" />
          <Reveal className="mt-8">
            <p className="max-w-md text-lg leading-relaxed text-charcoal/85">{serviceArea.intro}</p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3" aria-label="Cities we serve">
            {serviceArea.cities.map((c, i) => (
              <motion.li
                key={c.name}
                data-reveal
                className="flex items-center gap-3 border-b border-walnut/15 pb-2 font-serif text-xl text-walnut"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.6 }}
              >
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${c.hub ? "bg-honey-dark ring-4 ring-honey/30" : "bg-blueprint"}`} />
                {c.name}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <motion.div
            className="blueprint-bg relative overflow-hidden border border-blueprint-deep shadow-[0_30px_60px_-30px_rgba(34,55,80,0.7)]"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            data-reveal
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label="Stylized map showing Austin at the center with surrounding Central Texas cities we serve"
              className="block h-auto w-full"
            >
              {/* radius rings */}
              {[10, 20, 30, 40].map((m, i) => (
                <g key={m}>
                  <motion.circle
                    data-draw
                    cx={austin.x}
                    cy={austin.y}
                    r={miles(m)}
                    fill="none"
                    stroke="#F4EDE1"
                    strokeOpacity={0.3}
                    strokeDasharray="3 6"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, delay: i * 0.2 }}
                  />
                  <text x={austin.x + miles(m) * 0.707 + 4} y={austin.y - miles(m) * 0.707} fill="#F4EDE1" fillOpacity={0.7} fontSize="9" fontFamily="var(--font-mono)">
                    {m} MI
                  </text>
                </g>
              ))}

              {/* I-35 corridor */}
              <motion.path
                data-draw
                d={i35}
                fill="none"
                stroke="#E0B677"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.4, ease: "easeInOut" }}
              />

              {/* routes from the shop */}
              {pts
                .filter((p) => !p.hub)
                .map((p, i) => (
                  <motion.path
                    data-draw
                    key={p.name}
                    d={`M${austin.x} ${austin.y}L${p.x} ${p.y}`}
                    stroke="#F4EDE1"
                    strokeOpacity={0.45}
                    strokeWidth={1}
                    strokeDasharray="2 5"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 + i * 0.08 }}
                  />
                ))}

              {/* pins */}
              {pts.map((p, i) => {
                const onLeft = p.lng < austin.lng && !p.hub;
                return (
                  <g key={p.name}>
                    {p.hub ? (
                      <>
                        <circle cx={p.x} cy={p.y} r={10} fill="#C8924A" fillOpacity={0.5} className="animate-pulseRing" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                        <circle cx={p.x} cy={p.y} r={7} fill="#C8924A" stroke="#1C1A17" strokeWidth={2} />
                      </>
                    ) : (
                      <motion.circle
                        data-reveal
                        cx={p.x}
                        cy={p.y}
                        r={4.5}
                        fill="#F4EDE1"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 + i * 0.07, type: "spring", stiffness: 300, damping: 18 }}
                        style={{ transformBox: "fill-box", transformOrigin: "center" }}
                      />
                    )}
                    <text
                      x={p.hub ? p.x + 14 : p.x + (onLeft ? -10 : 10)}
                      y={p.hub ? p.y + 20 : p.y + 3.5}
                      textAnchor={p.hub || !onLeft ? "start" : "end"}
                      fill="#F4EDE1"
                      fontSize={p.hub ? 13 : 10}
                      fontWeight={p.hub ? 700 : 400}
                      fontFamily="var(--font-mono)"
                      letterSpacing="0.8"
                    >
                      {p.hub ? "AUSTIN · SHOP" : p.name.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {/* north arrow */}
              <g transform="translate(508 52)" stroke="#F4EDE1" fill="none" strokeWidth={1.2}>
                <circle r="18" strokeOpacity={0.5} />
                <path d="M0 -12L5 8L0 4L-5 8Z" fill="#F4EDE1" />
              </g>
              <text x="502" y="30" fill="#F4EDE1" fontSize="9" fontFamily="var(--font-mono)">N</text>
              <text x="22" y="540" fill="#F4EDE1" fillOpacity={0.7} fontSize="9" fontFamily="var(--font-mono)">NOT TO SCALE · I-35 CORRIDOR</text>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
