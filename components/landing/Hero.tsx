"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { LiveTelemetry } from "../brand/LiveTelemetry";
import { ContractCode } from "../brand/ContractCode";
import { LandingMap } from "../map/LandingMap";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-cream/40">
      {/* Soft radial wash + dot grid for warm tropical character */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 75% 25%, rgba(168,218,220,0.28), transparent 60%), radial-gradient(50% 80% at 10% 90%, rgba(244,162,97,0.18), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="dot-grid-bg pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-12 px-5 pt-12 pb-20 md:gap-16 md:px-8 md:pt-20 md:pb-28 lg:grid-cols-12 lg:gap-12 lg:pt-28 lg:pb-32">
        {/* LEFT: brand text */}
        <div className="flex flex-col gap-8 lg:col-span-7 lg:pr-8">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/70 px-3 py-1 backdrop-blur">
              <span className="block size-1.5 rounded-full bg-success animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-label font-medium text-fg">
                Live · 4,829,103 blocks · 12,402 vessels
              </span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(48px,8vw,108px)] font-bold leading-[0.92] tracking-display text-fg"
          >
            <span className="text-accent">The digital twin</span>
            <br />
            <span className="text-muted font-light">for </span>maritime trust.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[58ch] text-[clamp(18px,1.45vw,22px)] font-light tracking-subhead text-muted leading-[1.55]"
          >
            Samudra pairs every Indonesian inter-island shipment with an
            on-chain replica. Electronic Bills of Lading, GPS, temperature, and
            seal telemetry, fused in a single smart contract that detects
            tampering and resolves disputes{" "}
            <span className="font-medium text-fg">before the ship arrives</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/demo"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-[15px] font-medium text-fg-inverse elevation transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play
                className="size-4 translate-x-[1px]"
                strokeWidth={1.5}
                fill="currentColor"
              />
              Watch the 4-minute story
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
            <a
              href="#platform"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-[14px] font-medium text-fg transition-colors hover:bg-fg/[0.02]"
            >
              See the platform
            </a>
          </motion.div>

          {/* Provenance badges. Colored dots so they read as a feature constellation. */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 font-mono text-[11px] tabular text-muted"
          >
            <Badge dotClass="bg-accent">EVM compatible</Badge>
            <Badge dotClass="bg-success">WHO VVM stage tracking</Badge>
            <Badge dotClass="bg-ocean-deep">IMO container ID</Badge>
            <Badge dotClass="bg-saffron">IPFS evidence anchor</Badge>
          </motion.div>
        </div>

        {/* RIGHT: live product preview stack */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col gap-4 lg:col-span-5"
        >
          {/* Map mini */}
          <div className="relative h-[200px] overflow-hidden rounded-[16px] border border-border bg-white elevation">
            <LandingMap variant="light" showRoute showPorts />
            <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 backdrop-blur">
              <span className="block size-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[10px] uppercase tracking-label font-medium text-fg">
                Voyage · Surabaya → Makassar
              </span>
            </div>
          </div>
          <LiveTelemetry />
          <ContractCode variant="anomaly" />
        </motion.div>
      </div>
    </section>
  );
}

function Badge({
  children,
  dotClass = "bg-fg/30",
}: {
  children: React.ReactNode;
  dotClass?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`block size-1.5 rounded-full ${dotClass}`} />
      <span className="uppercase tracking-tight">{children}</span>
    </span>
  );
}
