"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { Label } from "../primitives/Label";

const states = [
  { id: "ISSUED", label: "ISSUED" },
  { id: "IN_TRANSIT", label: "IN_TRANSIT" },
  { id: "ANOMALY_DETECTED", label: "ANOMALY_DETECTED" },
  { id: "COMPROMISED", label: "COMPROMISED" },
  { id: "SETTLED", label: "SETTLED" },
];

export function SmartContractView({
  current,
  className,
}: {
  current:
    | "ISSUED"
    | "IN_TRANSIT"
    | "ANOMALY_DETECTED"
    | "COMPROMISED"
    | "SETTLED";
  className?: string;
}) {
  const currentIndex = states.findIndex((s) => s.id === current);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "flex flex-col gap-3 rounded-[12px] border border-border bg-white px-6 py-5 elevation",
        className,
      )}
    >
      <Label>Contract State Machine</Label>
      <div className="flex items-center gap-1 overflow-x-auto">
        {states.map((s, i) => {
          const reached = i <= currentIndex;
          const isCurrent = i === currentIndex;
          return (
            <div key={s.id} className="flex items-center gap-1">
              <div
                className={clsx(
                  "rounded-full px-3 py-1 font-mono text-[11px] tracking-tight transition-colors",
                  reached
                    ? "bg-fg text-fg-inverse"
                    : "bg-fg/[0.04] text-muted",
                  isCurrent && "ring-2 ring-accent/30",
                )}
              >
                {s.label}
              </div>
              {i < states.length - 1 && (
                <div
                  className={clsx(
                    "h-px w-6 transition-colors",
                    reached ? "bg-fg" : "bg-border",
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
