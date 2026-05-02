"use client";

import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Label } from "../primitives/Label";
import { HashDisplay } from "../primitives/HashDisplay";
import type { BlockchainEvent } from "@/types/story";

const severityTone: Record<
  BlockchainEvent["severity"],
  { dot: string; text: string }
> = {
  info: { dot: "bg-muted", text: "text-muted" },
  low: { dot: "bg-warning/70", text: "text-warning" },
  high: { dot: "bg-warning", text: "text-warning" },
  critical: { dot: "bg-danger", text: "text-danger" },
};

export function BlockchainLog({
  title = "Smart Contract",
  subtitle,
  events,
  className,
}: {
  title?: string;
  subtitle?: string;
  events: BlockchainEvent[];
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "flex flex-col gap-4 rounded-[12px] border border-border bg-white px-5 py-4 elevation",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <Label>{title}</Label>
        {subtitle ? (
          <span className="text-[13px] font-light text-muted">{subtitle}</span>
        ) : null}
      </div>
      <div className="flex flex-col">
        <AnimatePresence initial={false}>
          {events.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: idx * 0.05,
              }}
              className={clsx(
                "border-t border-border py-3 first:border-t-0",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={clsx(
                      "size-1.5 rounded-full",
                      severityTone[evt.severity].dot,
                    )}
                  />
                  <span className="font-mono text-[11px] tabular text-muted">
                    {evt.timestamp}
                  </span>
                  <span className="text-[13px] font-medium text-fg">
                    {evt.type}
                  </span>
                </div>
                <span
                  className={clsx(
                    "text-[10px] uppercase tracking-label font-medium",
                    severityTone[evt.severity].text,
                  )}
                >
                  {evt.severity}
                </span>
              </div>
              <ul className="mt-1.5 flex flex-col gap-0.5 pl-4 text-[12px] font-light text-muted">
                {evt.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
              <div className="mt-1.5 flex items-center gap-3 pl-4 text-[11px]">
                <HashDisplay hash={evt.txHash} prefix="tx" />
                {evt.block ? (
                  <span className="text-muted-light">
                    block #{evt.block.toLocaleString("en-US")}
                  </span>
                ) : null}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
