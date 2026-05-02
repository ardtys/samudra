"use client";

import { motion } from "framer-motion";
import { Label } from "../primitives/Label";

const without = [
  ["Discovery time", "36 hours · at port arrival"],
  ["Insurance claim", "14–60 days · manual investigation"],
  ["Vaccine wastage", "12,000 doses lost"],
  ["Liability disputes", "courts · months of delay"],
  ["Trust loss", "irreparable"],
];

const withTwin = [
  ["Discovery time", "47 minutes · real-time"],
  ["Insurance payout", "instant · automatic"],
  ["Replacement triggered", "within hours"],
  ["Liability resolved", "cryptographic evidence"],
  ["Trust", "provable, not promised"],
];

export function Difference() {
  return (
    <section
      id="difference"
      className="relative w-full overflow-hidden border-t border-border bg-bg"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 80% 50%, rgba(52,199,89,0.12), transparent 60%), radial-gradient(40% 60% at 20% 50%, rgba(255,59,48,0.08), transparent 60%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[760px]"
        >
          <Label>The difference</Label>
          <h2 className="mt-4 text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead text-fg">
            From{" "}
            <span className="text-muted line-through decoration-1">
              36 hours
            </span>{" "}
            <span className="font-bold">to 47 minutes.</span>
          </h2>
          <p className="mt-6 max-w-[58ch] text-[18px] font-light leading-[1.6] text-muted">
            The same shipment, run through the same voyage, with and without
            Samudra. Watch the demo to see the cascade unfold in real
            time.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <Column
            title="Without Samudra"
            tone="muted"
            rows={without}
            delay={0}
          />
          <Column
            title="With Samudra"
            tone="accent"
            rows={withTwin}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}

function Column({
  title,
  tone,
  rows,
  delay,
}: {
  title: string;
  tone: "muted" | "accent";
  rows: string[][];
  delay: number;
}) {
  const isAccent = tone === "accent";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={
        isAccent
          ? "relative flex flex-col gap-6 overflow-hidden rounded-[12px] border-2 border-accent/30 bg-white p-8 elevation"
          : "relative flex flex-col gap-6 overflow-hidden rounded-[12px] border border-border bg-white/60 p-8"
      }
    >
      {isAccent && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(168,218,220,0.18), rgba(52,199,89,0.10))",
          }}
        />
      )}
      <div className="relative flex items-center gap-3">
        <span
          className={`block size-2 rounded-full ${
            isAccent ? "bg-success" : "bg-muted-light"
          }`}
        />
        <span
          className={`text-[11px] tracking-label uppercase font-medium ${
            isAccent ? "text-accent" : "text-muted"
          }`}
        >
          {title}
        </span>
        {isAccent && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-label font-medium text-success">
            <span className="block size-1 rounded-full bg-success" />
            Recommended
          </span>
        )}
      </div>
      <div className="relative flex flex-col">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className={`flex flex-col gap-1 py-4 first:border-t-0 md:flex-row md:items-baseline md:justify-between md:gap-6 ${
              isAccent ? "border-t border-accent/15" : "border-t border-border"
            }`}
          >
            <span className="text-[12px] tracking-label uppercase font-medium text-muted">
              {label}
            </span>
            <span
              className={`text-[18px] text-right ${
                isAccent
                  ? "font-medium text-accent"
                  : "font-light text-muted line-through decoration-1 decoration-muted-light/60"
              }`}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
