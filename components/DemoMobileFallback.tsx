"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, RotateCcw, Smartphone, Monitor } from "lucide-react";
import { Wordmark } from "./brand/Logo";
import { Label } from "./primitives/Label";

export function DemoMobileFallback() {
  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col bg-bg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(168,218,220,0.22), transparent 60%), radial-gradient(60% 40% at 50% 100%, rgba(244,162,97,0.15), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="dot-grid-bg pointer-events-none absolute inset-0 opacity-40"
      />

      <header className="relative flex items-center justify-between px-5 pt-5">
        <Link href="/" aria-label="Back to home" className="inline-flex">
          <Wordmark size="sm" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-white/80 px-3 py-1.5 text-[12px] font-medium text-fg backdrop-blur"
        >
          <ChevronLeft className="size-3.5" strokeWidth={1.75} />
          Back
        </Link>
      </header>

      <div className="relative flex flex-1 flex-col items-center justify-center gap-7 px-6 py-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <Label tone="accent">Demo · Best on a wider screen</Label>

          <h1 className="max-w-[14ch] text-[clamp(32px,8vw,48px)] font-bold leading-[1.05] tracking-display text-fg">
            Open this on a <span className="text-accent">tablet</span> or{" "}
            <span className="text-accent">desktop</span>.
          </h1>

          <p className="max-w-[42ch] text-[15px] font-light leading-[1.55] text-muted">
            The Samudra demo is a 4-minute storyboard with maps, sensor
            dashboards, and on-chain logs. It needs at least a{" "}
            <span className="font-medium text-fg">1024 px</span> viewport to
            land cleanly. On a tablet, rotating to landscape usually works.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex w-full max-w-[320px] items-stretch gap-3"
        >
          <DeviceTile
            icon={<Smartphone className="size-4" strokeWidth={1.5} />}
            label="Phone"
            tone="muted"
            sub="< 1024 px"
          />
          <span className="self-center text-[18px] font-light text-muted-light">
            →
          </span>
          <DeviceTile
            icon={<Monitor className="size-4" strokeWidth={1.5} />}
            label="Tablet/Desktop"
            tone="accent"
            sub="≥ 1024 px"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex w-full max-w-[320px] flex-col gap-3"
        >
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-5 py-3.5 text-[14px] font-medium text-fg-inverse"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} />
            Back to landing
          </Link>
          <button
            type="button"
            onClick={() =>
              typeof window !== "undefined" && window.location.reload()
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-[13px] font-medium text-fg"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.5} />
            I rotated · re-check viewport
          </button>
        </motion.div>
      </div>

      <footer className="relative flex items-center justify-center pb-8">
        <span className="font-mono text-[10px] uppercase tracking-label font-medium text-muted-light">
          Samudra · Indonesian maritime trust · 2026
        </span>
      </footer>
    </main>
  );
}

function DeviceTile({
  icon,
  label,
  sub,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  tone: "muted" | "accent";
}) {
  return (
    <div
      className={
        tone === "accent"
          ? "flex flex-1 flex-col items-center gap-1.5 rounded-[12px] border-2 border-accent/40 bg-white px-3 py-3 elevation"
          : "flex flex-1 flex-col items-center gap-1.5 rounded-[12px] border border-border bg-white/60 px-3 py-3"
      }
    >
      <span
        className={
          tone === "accent"
            ? "flex size-8 items-center justify-center rounded-[8px] bg-accent/10 text-accent"
            : "flex size-8 items-center justify-center rounded-[8px] bg-fg/[0.04] text-muted"
        }
      >
        {icon}
      </span>
      <span
        className={
          tone === "accent"
            ? "text-[12px] font-medium text-fg leading-tight"
            : "text-[12px] font-medium text-muted leading-tight"
        }
      >
        {label}
      </span>
      <span className="font-mono text-[9px] uppercase tracking-label text-muted-light">
        {sub}
      </span>
    </div>
  );
}
