"use client";

import { motion } from "framer-motion";
import { Label } from "../primitives/Label";
import { LandingMap, ARCHIPELAGO_BOUNDS } from "../map/LandingMap";

const ports = [
  { code: "SUB", name: "Tanjung Perak", city: "Surabaya", routes: 4380, dot: "bg-ocean" },
  { code: "MKS", name: "Makassar New Port", city: "Makassar", routes: 2210, dot: "bg-saffron" },
  { code: "TPP", name: "Tanjung Priok", city: "Jakarta", routes: 7110, dot: "bg-coral" },
  { code: "BTM", name: "Batu Ampar", city: "Batam", routes: 1840, dot: "bg-success" },
  { code: "BLP", name: "Balikpapan", city: "East Kalimantan", routes: 1320, dot: "bg-mint" },
  { code: "SOQ", name: "Sorong", city: "West Papua", routes: 640, dot: "bg-cream" },
];

const stats = [
  { label: "Islands", value: "17,508", color: "text-ocean" },
  { label: "Active ports", value: "112", color: "text-saffron" },
  { label: "Annual TEU", value: "14.8M", color: "text-cream" },
  { label: "Voyages tracked", value: "Live", color: "text-success" },
];

export function Archipelago() {
  return (
    <section
      id="archipelago"
      className="relative w-full border-t border-border bg-bg-dark text-fg-inverse"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <Label className="text-fg-inverse/60">Built for the archipelago</Label>
            <h2 className="text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead">
              Indonesia is{" "}
              <span className="font-bold">17,508 islands</span> connected by{" "}
              <span className="font-bold">ships</span>.
            </h2>
            <p className="max-w-[44ch] text-[18px] font-light leading-[1.6] text-fg-inverse/65">
              Inter-island cargo is the lifeline of the Indonesian economy,
              and the most trust-starved corner of global maritime trade.
              Samudra is designed for this geography first, not
              retrofitted from a North-Atlantic playbook.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-fg-inverse/15 bg-fg-inverse/15 md:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col gap-1.5 bg-bg-dark p-4"
                >
                  <span className="text-[10px] uppercase tracking-label font-medium text-fg-inverse/50">
                    {s.label}
                  </span>
                  <span
                    className={`tabular text-[22px] font-medium tracking-display leading-none ${s.color}`}
                  >
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="relative h-[400px] overflow-hidden rounded-[16px] border border-fg-inverse/15 bg-bg-dark">
              <LandingMap
                variant="dark"
                bounds={ARCHIPELAGO_BOUNDS}
                showRoute
                showDeviation
                showPorts
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-bg-dark/30 to-bg-dark/0" />
              <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-bg-dark/85 px-3 py-1.5 backdrop-blur">
                <span className="block size-1.5 rounded-full bg-warning animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-label font-medium text-fg-inverse">
                  Voyage 04829-A · drift detected
                </span>
              </div>
              <div className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-bg-dark/85 px-3 py-1.5 backdrop-blur">
                <span className="font-mono text-[10px] uppercase tracking-label font-medium text-fg-inverse/70">
                  17,508 islands · 5,120 km E–W
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
              {ports.map((p) => (
                <div
                  key={p.code}
                  className="flex flex-col gap-1 rounded-[10px] border border-fg-inverse/15 bg-bg-dark p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-label font-medium text-fg-inverse">
                      <span className={`block size-1.5 rounded-full ${p.dot}`} />
                      {p.code}
                    </span>
                    <span className="font-mono text-[10px] tabular text-fg-inverse/50">
                      {p.routes.toLocaleString("en-US")} voyages/yr
                    </span>
                  </div>
                  <span className="text-[14px] font-medium leading-tight">
                    {p.name}
                  </span>
                  <span className="text-[12px] font-light text-fg-inverse/55">
                    {p.city}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
