"use client";

import { motion } from "framer-motion";
import {
  Anchor,
  Coins,
  FileLock2,
  Gauge,
  PackageSearch,
  Radio,
  Scale,
  Stamp,
} from "lucide-react";
import { Label } from "../primitives/Label";

const items = [
  {
    icon: FileLock2,
    title: "eBL tokenization",
    body: "Trade documents become Metaplex NFTs on Solana. Endorsement, transfer, and surrender are on-chain operations, not faxed PDFs.",
    color: "text-accent",
    bg: "bg-accent/8",
  },
  {
    icon: Radio,
    title: "Telemetry attestation",
    body: "Every sensor reading is signed by a tamper-evident package and committed to the contract. Up to 5 Hz on anomaly.",
    color: "text-ocean-deep",
    bg: "bg-ocean/15",
  },
  {
    icon: Gauge,
    title: "Threshold rules",
    body: "Cold chain bounds, geofence corridors, and seal integrity are written as on-chain conditions, not vendor settings.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: PackageSearch,
    title: "Anomaly cascade",
    body: "Single signals are noise. Three corroborating signals become evidence; the contract assigns a confidence score.",
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    icon: Coins,
    title: "Parametric insurance",
    body: "When a verified breach occurs, the underwriter contract pays out instantly. No claim form, no investigation.",
    color: "text-coral",
    bg: "bg-coral/10",
  },
  {
    icon: Anchor,
    title: "Port acceptance gate",
    body: "Compromised cargo cannot be silently accepted. The receiving port reads the contract before clearance.",
    color: "text-accent",
    bg: "bg-accent/8",
  },
  {
    icon: Stamp,
    title: "Forensic record",
    body: "The full sensor history is anchored to IPFS with an on-chain commitment, usable in court, audit, and recall.",
    color: "text-ocean-deep",
    bg: "bg-ocean/15",
  },
  {
    icon: Scale,
    title: "Liability resolution",
    body: "Disputes shrink from months to minutes. Where the breach happened is no longer an opinion; it's a block.",
    color: "text-saffron",
    bg: "bg-saffron/10",
  },
];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative w-full border-t border-border bg-bg"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[760px]"
        >
          <Label>Capabilities</Label>
          <h2 className="mt-4 text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead text-fg">
            Eight primitives.{" "}
            <span className="font-medium">Every step of the voyage.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: (i % 4) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col gap-4 bg-bg p-7 transition-colors hover:bg-fg/[0.02]"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex size-9 items-center justify-center rounded-[10px] ${it.bg}`}
                  >
                    <Icon
                      className={`size-4 ${it.color}`}
                      strokeWidth={1.6}
                    />
                  </span>
                  <span className="font-mono text-[10px] tabular text-muted-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-[18px] font-medium tracking-subhead text-fg leading-tight">
                  {it.title}
                </h3>
                <p className="text-[13px] font-light leading-[1.6] text-muted">
                  {it.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
