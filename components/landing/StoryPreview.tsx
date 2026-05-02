"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Label } from "../primitives/Label";

const acts = [
  {
    n: "01",
    t: "0:00",
    title: "Introduction",
    body: "PT Bio Farma ships USD 280k of vaccines from Surabaya to Makassar.",
    dot: "bg-muted-light",
    tone: "Setup",
  },
  {
    n: "02",
    t: "0:25",
    title: "Departure",
    body: "eBL is minted on-chain. Sensors report nominal. 720 attestations.",
    dot: "bg-success",
    tone: "Nominal",
  },
  {
    n: "03",
    t: "1:00",
    title: "Route divergence",
    body: "Container drifts 2.3 NM south. Contract listens, doesn't yet escalate.",
    dot: "bg-saffron",
    tone: "Caution",
  },
  {
    n: "04",
    t: "1:40",
    title: "Cold chain breach",
    body: "Temperature climbs past 8°C. Cumulative breach exceeds threshold.",
    dot: "bg-warning",
    tone: "Warning",
  },
  {
    n: "05",
    t: "2:25",
    title: "Tamper confirmed",
    body: "The seal is broken. Three signals correlate at 99.7% confidence.",
    dot: "bg-danger",
    tone: "Critical",
  },
  {
    n: "06",
    t: "3:05",
    title: "Automated response",
    body: "Insurance pays out. Port blocks acceptance. Consignee alerted.",
    dot: "bg-ocean-deep",
    tone: "Response",
  },
  {
    n: "07",
    t: "3:55",
    title: "Impact",
    body: "From anomaly to resolution: 47 minutes, before the ship arrives.",
    dot: "bg-success",
    tone: "Resolution",
  },
];

export function StoryPreview() {
  return (
    <section className="relative w-full border-t border-border bg-cream/50">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <Label>The story you&rsquo;re about to watch</Label>
            <h2 className="text-[clamp(36px,4.5vw,56px)] font-light leading-[1.05] tracking-subhead text-fg">
              Seven acts.{" "}
              <span className="font-medium">Four minutes.</span>{" "}
              <span className="font-bold">One container.</span>
            </h2>
            <p className="max-w-[44ch] text-[17px] font-light leading-[1.6] text-muted">
              The demo follows a real cargo flow: a vaccine shipment that goes
              wrong mid-voyage, and the contract that resolves it before the
              ship reaches port. Each act shows you exactly which signal the
              contract is acting on.
            </p>
            <Link
              href="/demo"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-fg px-5 py-3 text-[14px] font-medium text-fg-inverse transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play
                className="size-3.5 translate-x-[1px]"
                strokeWidth={1.5}
                fill="currentColor"
              />
              Begin storyboard
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </motion.div>

          <div className="lg:col-span-7">
            <ol className="flex flex-col">
              {acts.map((a, i) => (
                <motion.li
                  key={a.n}
                  initial={{ opacity: 0, x: 8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-[24px_44px_60px_1fr] items-baseline gap-4 border-t border-border py-5 first:border-t-0"
                >
                  <span className="flex h-3 items-center justify-center">
                    <span
                      className={`block size-2 rounded-full ${a.dot}`}
                      title={a.tone}
                    />
                  </span>
                  <span className="font-mono text-[12px] tabular font-medium text-muted">
                    {a.n}
                  </span>
                  <span className="font-mono text-[12px] tabular text-muted-light">
                    {a.t}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="flex items-baseline gap-2">
                      <span className="text-[16px] font-medium tracking-subhead text-fg leading-tight">
                        {a.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-label text-muted-light">
                        {a.tone}
                      </span>
                    </span>
                    <span className="text-[14px] font-light leading-[1.5] text-muted">
                      {a.body}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
