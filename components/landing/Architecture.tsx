"use client";

import { motion } from "framer-motion";
import {
  Box,
  Radio,
  Cpu,
  Zap,
  Coins,
  Anchor,
  BellRing,
  Stamp,
  ArrowRight,
} from "lucide-react";
import { Label } from "../primitives/Label";

// "How it works" — a literal flow diagram. Reads left to right: physical
// container, oracle attestation layer, on-chain contract, then 4 response
// channels that fan out simultaneously when the cascade triggers.

const layers = [
  {
    num: "01",
    label: "Physical",
    icon: Box,
    title: "Container + sensors",
    body: "Tamper-evident package: GPS, temperature probe, electronic seal. Powered by replaceable LiFePO4 cells.",
    specs: [
      { k: "GPS", v: "u-blox NEO-M9N · ±2.5m" },
      { k: "Temp", v: "−20°C to +60°C · ±0.3°C" },
      { k: "Seal", v: "Cryptographic, NFC re-arm" },
      { k: "Uplink", v: "LTE-M / Iridium SBD" },
    ],
    color: "text-accent",
    bg: "bg-accent/8",
    ring: "border-accent/30",
  },
  {
    num: "02",
    label: "Oracle",
    icon: Radio,
    title: "Attestation aggregator",
    body: "Multi-sig oracle network signs each reading and batches them into the chain. Frequency adapts to risk level.",
    specs: [
      { k: "Signers", v: "5-of-9 BLS multisig" },
      { k: "Cadence", v: "1 Hz nominal · 5 Hz on anomaly" },
      { k: "Batch", v: "256 readings / commit" },
      { k: "Latency", v: "<2s end-to-end" },
    ],
    color: "text-ocean-deep",
    bg: "bg-ocean/15",
    ring: "border-ocean/40",
  },
  {
    num: "03",
    label: "Program",
    icon: Cpu,
    title: "Samudra cascade",
    body: "Anchor program on Solana evaluates each batch. Score in basis points. Three corroborating signals trigger the protocol.",
    specs: [
      { k: "Network", v: "Solana mainnet-beta" },
      { k: "Framework", v: "Anchor · Rust" },
      { k: "Threshold", v: "9700 bps (3-of-3)" },
      { k: "Compute", v: "~22k CU / attestation" },
    ],
    color: "text-saffron",
    bg: "bg-saffron/10",
    ring: "border-saffron/40",
  },
  {
    num: "04",
    label: "Response",
    icon: Zap,
    title: "Automated cascade",
    body: "Once tamper is confirmed, four downstream actions execute in the same transaction.",
    specs: [
      {
        k: "Insurance",
        v: "Parametric payout to shipper",
        icon: Coins,
      },
      {
        k: "Port",
        v: "Block delivery acceptance",
        icon: Anchor,
      },
      {
        k: "Consignee",
        v: "On-chain alert + email",
        icon: BellRing,
      },
      {
        k: "Forensics",
        v: "IPFS snapshot + on-chain hash",
        icon: Stamp,
      },
    ],
    color: "text-coral",
    bg: "bg-coral/10",
    ring: "border-coral/40",
  },
];

export function Architecture() {
  return (
    <section
      id="architecture"
      className="relative w-full overflow-hidden border-t border-border bg-bg"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 0%, rgba(168,218,220,0.16), transparent 60%)",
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
          <Label tone="accent">How it works</Label>
          <h2 className="mt-4 text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead text-fg">
            From the container{" "}
            <span className="font-medium">to the chain.</span>{" "}
            <span className="font-bold text-accent">In under 2 seconds.</span>
          </h2>
          <p className="mt-6 max-w-[58ch] text-[18px] font-light leading-[1.6] text-muted">
            Every reading travels the same four-layer path. The first three
            layers run continuously at 1 Hz; the fourth fires only when the
            cascade detector confirms tamper at &gt; 99% confidence.
          </p>
        </motion.div>

        {/* Animated data-flow rail */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-14 hidden h-1 w-full overflow-hidden rounded-full bg-border lg:block"
        >
          <motion.span
            className="absolute top-0 h-full w-[28%] rounded-full bg-gradient-to-r from-accent via-ocean-deep to-coral"
            animate={{ x: ["-30%", "360%"] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>

        {/* 4-stage flow */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-3 lg:items-stretch">
          {layers.map((layer, i) => (
            <FlowStage key={layer.num} layer={layer} index={i} />
          ))}
        </div>

        {/* Tech spec strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.7,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-border bg-border md:grid-cols-4"
        >
          <SpecCell label="End-to-end latency" value="< 2 s" sub="signed reading → on-chain" />
          <SpecCell label="Cost / reading" value="~ $0.00001" sub="Solana batched signatures" />
          <SpecCell label="Detection threshold" value="99.7%" sub="3-of-3 signal correlation" />
          <SpecCell label="Settlement time" value="instant" sub="atomic CPI in one tx" />
        </motion.div>
      </div>
    </section>
  );
}

function FlowStage({
  layer,
  index,
}: {
  layer: (typeof layers)[number];
  index: number;
}) {
  const Icon = layer.icon;
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.7,
          delay: index * 0.12,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`relative flex flex-col gap-4 rounded-[12px] border-2 ${layer.ring} bg-white p-5 elevation`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`flex size-10 items-center justify-center rounded-[10px] ${layer.bg}`}
          >
            <Icon className={`size-5 ${layer.color}`} strokeWidth={1.5} />
          </span>
          <span
            className={`font-mono text-[10px] uppercase tracking-label font-medium ${layer.color}`}
          >
            {layer.label} · {layer.num}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3 className="text-[17px] font-medium tracking-subhead text-fg leading-tight">
            {layer.title}
          </h3>
          <p className="text-[13px] font-light leading-[1.55] text-muted">
            {layer.body}
          </p>
        </div>
        <ul className="flex flex-col gap-1.5 border-t border-border pt-3">
          {layer.specs.map((s, i) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const SpecIcon = (s as any).icon as
              | (typeof Icon)
              | undefined;
            return (
              <li
                key={i}
                className="flex items-baseline justify-between gap-2 text-[11px]"
              >
                <span className="inline-flex items-center gap-1.5 tracking-label uppercase font-medium text-muted">
                  {SpecIcon ? (
                    <SpecIcon
                      className={`size-3 ${layer.color}`}
                      strokeWidth={1.75}
                    />
                  ) : null}
                  {s.k}
                </span>
                <span className="tabular font-mono text-fg text-right">
                  {s.v}
                </span>
              </li>
            );
          })}
        </ul>
      </motion.div>
      {index < layers.length - 1 && (
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.5,
            delay: index * 0.12 + 0.15,
          }}
          aria-hidden
          className="hidden items-center justify-center text-muted-light lg:flex"
        >
          <ArrowRight className="size-5" strokeWidth={1.5} />
        </motion.span>
      )}
    </>
  );
}

function SpecCell({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="flex flex-col gap-1 bg-bg p-5">
      <span className="text-[10px] uppercase tracking-label font-medium text-muted">
        {label}
      </span>
      <span className="tabular text-[22px] font-medium tracking-display text-fg leading-none">
        {value}
      </span>
      <span className="text-[11px] font-light text-muted-light">{sub}</span>
    </div>
  );
}
