"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { Label } from "../primitives/Label";
import { SensorPanel } from "../dashboard/SensorPanel";
import { BlockchainLog } from "../dashboard/BlockchainLog";
import { generateSensorReadings } from "@/lib/sensorCurves";
import { txHashes } from "@/lib/mockData";

export function Act5_SealCompromised({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  // Hour progresses 27 → 29 across this act (seal break at hour 28)
  const hourProgress = 27 + Math.min(2, (t / 36) * 2);
  const sensors = useMemo(
    () => generateSensorReadings(hourProgress),
    [hourProgress],
  );

  const events =
    t >= 18
      ? [
          {
            id: "tamper",
            timestamp: "[15:29:14]",
            type: "TamperConfirmed",
            severity: "critical" as const,
            details: [
              "Severity: CRITICAL",
              "Anomaly correlation: 3 of 3 sensors",
              "Confidence: 99.7%",
              "Trigger: ExecuteResponseProtocol",
            ],
            txHash: txHashes.tamper,
            block: txHashes.block,
          },
        ]
      : [];

  return (
    <div className="relative h-full w-full text-fg-inverse">
      {/* Map is rendered by MapBackdrop. Tint it dark for the tamper moment. */}
      <div className="pointer-events-none absolute inset-0 bg-bg-dark/65" />

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-12 top-12 flex flex-col gap-2"
      >
        <Label tone="danger">Step 4 · Physical Tampering Confirmed</Label>
        <h2 className="tracking-subhead font-light text-[clamp(28px,3vw,40px)] text-fg-inverse">
          The seal has been broken.
        </h2>
      </motion.div>

      <AnimatePresence>
        {t > 10 && (
          <motion.div
            key="three-sensors"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-12 right-12 top-[200px]"
          >
            <div className="grid grid-cols-3 gap-4">
              <SensorPanel state={sensors} show={["gps"]} layout="stack" />
              <SensorPanel state={sensors} show={["temp"]} layout="stack" />
              <SensorPanel state={sensors} show={["seal"]} layout="stack" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 18 && (
          <motion.div
            key="contract"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-12 right-12 bottom-44"
          >
            <BlockchainLog events={events} subtitle="Escalation" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 28 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-32 left-1/2 -translate-x-1/2 text-center"
          >
            <p className="text-[24px] font-light text-fg-inverse/80 leading-[1.3]">
              The smart contract no longer needs human judgment.
            </p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: t > 32 ? 1 : 0, y: t > 32 ? 0 : 8 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-[40px] font-bold tracking-display text-fg-inverse leading-[1]"
            >
              It executes.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
