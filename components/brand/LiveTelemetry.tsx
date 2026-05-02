"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Label } from "../primitives/Label";
import { StatusPill } from "../primitives/StatusPill";

// A self-contained "live" telemetry widget used as the signature visual
// element of the brand. Loops a deterministic short cycle so the demo always
// feels alive in the hero, but never fights the actual story timeline.

type TickFrame = {
  lat: string;
  lng: string;
  temp: string;
  seal: "INTACT" | "INTACT" | "INTACT";
  attestations: number;
};

function frameAt(t: number): TickFrame {
  const phase = t / 1000;
  // Lat oscillates near -7.10°S, lng near 113.40°E (Madura strait area)
  const lat = (-7.1 + Math.sin(phase * 0.3) * 0.04).toFixed(4);
  const lng = (113.4 + Math.cos(phase * 0.27) * 0.05).toFixed(4);
  const temp = (4.4 + Math.sin(phase * 0.55) * 0.4).toFixed(1);
  const attestations = 718 + Math.floor((phase * 1.5) % 12);
  return { lat, lng, temp, seal: "INTACT", attestations };
}

export function LiveTelemetry({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      setTick(now - start);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const f = frameAt(tick);

  return (
    <div
      className={clsx(
        "rounded-[16px] border border-border bg-white elevation overflow-hidden",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="block size-2 rounded-full bg-success animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-label font-medium text-fg">
            LIVE · TELEMETRY
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-tight text-muted">
          BIOF · 4892014
        </span>
      </div>

      {/* Body */}
      <div className={clsx("flex flex-col", compact ? "gap-3 p-4" : "gap-4 p-5")}>
        <div className="grid grid-cols-3 gap-3">
          <Cell
            label="GPS"
            value={
              <span className="font-mono text-[11px] tabular text-fg leading-tight">
                {f.lat}°S
                <br />
                {f.lng}°E
              </span>
            }
          />
          <Cell
            label="Temp"
            value={
              <span className="tabular text-[22px] font-medium tracking-display text-fg leading-none">
                {f.temp}
                <span className="text-[12px] text-muted ml-0.5">°C</span>
              </span>
            }
          />
          <Cell
            label="Seal"
            value={
              <span className="text-[14px] font-medium text-fg leading-tight">
                {f.seal}
              </span>
            }
          />
        </div>

        <Pulseline tick={tick} />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StatusPill tone="success" pulse>
              On Route · 2°C – 8°C
            </StatusPill>
          </div>
          <span className="font-mono text-[10px] tabular text-muted">
            {f.attestations.toLocaleString("en-US")} attestations
          </span>
        </div>
      </div>
    </div>
  );
}

function Cell({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>
      <div className="flex h-[28px] items-end">{value}</div>
    </div>
  );
}

function Pulseline({ tick }: { tick: number }) {
  // 32 vertical bars whose heights slowly cycle.
  const N = 32;
  return (
    <div className="flex h-7 items-end gap-[3px]">
      {Array.from({ length: N }).map((_, i) => {
        const phase = (tick / 700 + i * 0.35) % (Math.PI * 2);
        const h = 4 + (Math.sin(phase) * 0.5 + 0.5) * 22;
        return (
          <motion.span
            key={i}
            className="block w-[3px] bg-fg/15"
            style={{ height: `${h}px` }}
          />
        );
      })}
    </div>
  );
}
