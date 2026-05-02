"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Label } from "./Label";
import { StatusPill } from "./StatusPill";
import type { SensorStatus } from "@/types/story";

const toneFor = (s: SensorStatus) =>
  s === "normal" ? "success" : s === "warning" ? "warning" : "danger";

const bgFor = (s: SensorStatus) =>
  s === "normal"
    ? "bg-white"
    : s === "warning"
      ? "bg-warning/[0.04]"
      : "bg-danger/[0.05]";

export function SensorReadout({
  label,
  value,
  unit,
  sub,
  status,
  pillText,
  pulse,
  className,
}: {
  label: string;
  value: React.ReactNode;
  unit?: string;
  sub?: React.ReactNode;
  status: SensorStatus;
  pillText: string;
  pulse?: boolean;
  className?: string;
}) {
  const tone = toneFor(status);
  return (
    <motion.div
      layout
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "flex flex-col gap-3 rounded-[12px] border border-border px-5 py-4 elevation",
        bgFor(status),
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Label>{label}</Label>
        <StatusPill tone={tone} pulse={pulse}>
          {pillText}
        </StatusPill>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="tabular text-[36px] font-medium tracking-display text-fg leading-none">
          {value}
        </span>
        {unit ? (
          <span className="text-[16px] font-light text-muted">{unit}</span>
        ) : null}
      </div>
      {sub ? (
        <div className="text-[12px] font-light text-muted leading-snug">
          {sub}
        </div>
      ) : null}
    </motion.div>
  );
}
