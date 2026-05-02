"use client";

import { motion } from "framer-motion";
import { Label } from "../primitives/Label";

const facts = [
  {
    headline: "36 hours",
    body: "to discover that a container has been tampered with, usually only when it arrives at port.",
    color: "text-danger",
    chip: "bg-danger/10 text-danger",
    chipLabel: "Discovery delay",
  },
  {
    headline: "14–60 days",
    body: "to settle a marine cargo insurance claim through manual investigation and disputed paperwork.",
    color: "text-warning",
    chip: "bg-warning/10 text-warning",
    chipLabel: "Claim cycle",
  },
  {
    headline: "17,000 islands",
    body: "across Indonesia move millions of containers each year, with limited end-to-end visibility.",
    color: "text-accent",
    chip: "bg-accent/10 text-accent",
    chipLabel: "Scale",
  },
];

export function Problem() {
  return (
    <section
      id="problem"
      className="relative w-full border-t border-border bg-bg"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5"
          >
            <Label>The problem</Label>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead text-fg">
              In maritime trade, the truth arrives last.
            </h2>
            <p className="mt-6 max-w-[44ch] text-[18px] font-light leading-[1.6] text-muted">
              Bills of lading are still mostly paper. IoT sensors stream into
              private dashboards, not contracts. By the time anyone notices a
              cold-chain breach or a broken seal, the cargo has already been
              accepted, and the dispute has already begun.
            </p>
          </motion.div>

          <div className="md:col-span-7">
            <ul className="flex flex-col">
              {facts.map((f, i) => (
                <motion.li
                  key={f.headline}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col gap-3 border-t border-border py-8 first:border-t-0 md:flex-row md:items-start md:gap-10"
                >
                  <div className="flex flex-col gap-2 md:min-w-[220px]">
                    <span
                      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-label font-medium ${f.chip}`}
                    >
                      <span className="block size-1 rounded-full bg-current" />
                      {f.chipLabel}
                    </span>
                    <span
                      className={`block text-[clamp(40px,4vw,56px)] font-bold tracking-display leading-none ${f.color}`}
                    >
                      {f.headline}
                    </span>
                  </div>
                  <span className="text-[17px] font-light leading-[1.55] text-muted">
                    {f.body}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
