"use client";

import clsx from "clsx";
import { motion } from "framer-motion";

type Tone = "success" | "warning" | "danger" | "neutral";

const tones: Record<
  Tone,
  { bg: string; text: string; dot: string; ring: string }
> = {
  success: {
    bg: "bg-success/10",
    text: "text-success",
    dot: "bg-success",
    ring: "ring-success/20",
  },
  warning: {
    bg: "bg-warning/10",
    text: "text-warning",
    dot: "bg-warning",
    ring: "ring-warning/20",
  },
  danger: {
    bg: "bg-danger/10",
    text: "text-danger",
    dot: "bg-danger",
    ring: "ring-danger/20",
  },
  neutral: {
    bg: "bg-fg/[0.04]",
    text: "text-fg",
    dot: "bg-fg",
    ring: "ring-fg/10",
  },
};

export function StatusPill({
  tone = "success",
  pulse = false,
  children,
  className,
}: {
  tone?: Tone;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <motion.span
      layout
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-label ring-1",
        t.bg,
        t.text,
        t.ring,
        className,
      )}
    >
      <span
        className={clsx(
          "size-1.5 rounded-full",
          t.dot,
          pulse && "pulse-soft",
        )}
      />
      {children}
    </motion.span>
  );
}
