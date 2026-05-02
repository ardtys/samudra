"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { Label } from "../primitives/Label";
import { SensorPanel } from "../dashboard/SensorPanel";
import { BlockchainLog } from "../dashboard/BlockchainLog";
import { generateSensorReadings } from "@/lib/sensorCurves";
import { txHashes } from "@/lib/mockData";

export function Act3_FirstAnomaly({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  // Hour progresses 12 → 22 across this act (10 hours over 36s)
  const hourProgress = 12 + Math.min(10, (t / 36) * 10);
  const sensors = useMemo(
    () => generateSensorReadings(hourProgress),
    [hourProgress],
  );

  const events =
    t >= 18
      ? [
          {
            id: "geofence-1",
            timestamp: "[14:32:08]",
            type: "GeofenceWarning",
            severity: "low" as const,
            details: [
              "Severity: LOW",
              "Action: Increase telemetry frequency 1Hz → 5Hz",
            ],
            txHash: txHashes.geofence,
          },
        ]
      : [];

  return (
    <div className="relative h-full w-full">
      {/* Map rendered persistently by MapBackdrop */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-12 top-12 flex flex-col gap-2"
      >
        <Label tone="warning">Step 2 · Route Divergence Detected</Label>
        <h2 className="tracking-subhead font-light text-[clamp(28px,3vw,40px)] text-fg">
          The ship drifts off the planned corridor.
        </h2>
      </motion.div>

      <AnimatePresence>
        {t > 10 && (
          <motion.div
            key="sensors"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 top-12 w-[360px]"
          >
            <SensorPanel state={sensors} layout="stack" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 18 && (
          <motion.div
            key="contract"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 bottom-32 w-[360px]"
          >
            <BlockchainLog
              title="Smart Contract"
              subtitle="Listening · escalation pending"
              events={events}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 25 && (
          <motion.div
            key="possibilities"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-12 top-[200px] w-[360px]"
          >
            <Label>What this could mean</Label>
            <ul className="mt-3 flex flex-col">
              {[
                {
                  label: "Weather avoidance",
                  tone: "text-success",
                  note: "legitimate",
                },
                {
                  label: "Mechanical issue",
                  tone: "text-warning",
                  note: "concerning",
                },
                {
                  label: "Unauthorized stop",
                  tone: "text-danger",
                  note: "critical",
                },
              ].map((p, i) => (
                <motion.li
                  key={p.label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.15,
                  }}
                  className="flex items-baseline justify-between border-t border-border py-3 first:border-t-0"
                >
                  <span className="text-[16px] font-light text-fg">
                    {p.label}
                  </span>
                  <span
                    className={`text-[11px] tracking-label uppercase font-medium ${p.tone}`}
                  >
                    {p.note}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 32 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-32 left-12 max-w-[640px]"
          >
            <p className="text-[18px] font-light text-fg leading-[1.5]">
              The contract does not yet escalate.{" "}
              <span className="font-medium text-fg">
                It listens. It waits for corroborating signals.
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
