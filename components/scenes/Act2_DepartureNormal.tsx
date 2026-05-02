"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { Label } from "../primitives/Label";
import { HashDisplay } from "../primitives/HashDisplay";
import { StatusPill } from "../primitives/StatusPill";
import { SensorPanel } from "../dashboard/SensorPanel";
import { generateSensorReadings } from "@/lib/sensorCurves";
import { shipment } from "@/lib/mockData";

export function Act2_DepartureNormal({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  // Hour progression: 0 → 12 across the act (0s → 32s)
  const hourProgress = Math.min(12, (t / 32) * 12);
  const sensors = useMemo(
    () => generateSensorReadings(hourProgress),
    [hourProgress],
  );

  return (
    <div className="relative h-full w-full">
      {/* Map is rendered persistently by StoryStage's MapBackdrop. */}

      {/* Top-left header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-12 top-12 flex flex-col gap-2"
      >
        <Label tone="muted">Step 1 · Departure</Label>
        <h2 className="tracking-subhead font-light text-[clamp(28px,3vw,40px)] text-fg">
          eBL issued and anchored on-chain.
        </h2>
      </motion.div>

      {/* Right-side smart contract panel */}
      <AnimatePresence>
        {t > 10 && (
          <motion.div
            key="contract-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 top-12 w-[360px] rounded-[12px] border border-border bg-white px-5 py-4 elevation"
          >
            <Label>Smart Contract</Label>
            <div className="mt-3 flex flex-col gap-2 text-[13px] font-light">
              <Row label="Token" value={`#${shipment.ebLTokenId}`} />
              <Row
                label="Hash"
                value={<HashDisplay hash={shipment.ebLHash} />}
              />
              <Row
                label="Status"
                value={<StatusPill tone="success">Issued</StatusPill>}
              />
              <Row
                label="Sensors"
                value="GPS · TEMP · SEAL"
              />
              <Row
                label="Block"
                value={
                  <span className="tabular text-muted">
                    #{shipment.issuedBlock.toLocaleString("en-US")}
                  </span>
                }
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right-side sensor panel below contract */}
      <AnimatePresence>
        {t > 14 && (
          <motion.div
            key="sensor-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 top-[280px] w-[360px]"
          >
            <SensorPanel state={sensors} layout="stack" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Time accelerator pill */}
      <AnimatePresence>
        {t > 24 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-12 top-[200px]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] tracking-label uppercase font-medium text-fg elevation">
              <span className="size-1.5 rounded-full bg-accent" />
              1 second = 1 hour
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom caption */}
      <AnimatePresence>
        {t > 31 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-32 left-12 max-w-[640px]"
          >
            <p className="text-[18px] font-light text-fg leading-[1.5]">
              12 hours into voyage.{" "}
              <span className="text-muted">
                All sensors nominal. Blockchain receives 720 attestations.
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[11px] tracking-label uppercase font-medium text-muted">
        {label}
      </span>
      <span className="text-[13px] text-fg">{value}</span>
    </div>
  );
}
