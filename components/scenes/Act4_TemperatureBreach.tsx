"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { Label } from "../primitives/Label";
import { SensorPanel } from "../dashboard/SensorPanel";
import { BlockchainLog } from "../dashboard/BlockchainLog";
import { TemperatureChart } from "../dashboard/TemperatureChart";
import { generateSensorReadings } from "@/lib/sensorCurves";
import { txHashes } from "@/lib/mockData";

export function Act4_TemperatureBreach({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  // Hour progresses 22 → 27 across this act
  const hourProgress = 22 + Math.min(5, (t / 40) * 5);
  const sensors = useMemo(
    () => generateSensorReadings(hourProgress),
    [hourProgress],
  );

  const events =
    t >= 20
      ? [
          {
            id: "geofence-prev",
            timestamp: "[14:32:08]",
            type: "GeofenceWarning",
            severity: "low" as const,
            details: ["Severity: LOW", "Telemetry up-rated to 5Hz"],
            txHash: txHashes.geofence,
          },
          {
            id: "temp-excursion",
            timestamp: "[15:14:33]",
            type: "TemperatureExcursion",
            severity: "high" as const,
            details: [
              "Severity: HIGH",
              "Duration above threshold: 13m 22s",
              "Cumulative heat exposure: 18.4 °C·min",
              "WHO Vaccine Vial Monitor: APPROACHING DISCARD",
            ],
            txHash: txHashes.tempExcursion,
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
        <Label tone="danger">Step 3 · Cold Chain Integrity at Risk</Label>
        <h2 className="tracking-subhead font-light text-[clamp(28px,3vw,40px)] text-fg">
          Temperature crosses the contract threshold.
        </h2>
      </motion.div>

      <AnimatePresence>
        {t > 4 && (
          <motion.div
            key="sensors"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 top-12 w-[360px]"
          >
            <SensorPanel state={sensors} show={["temp", "gps"]} layout="stack" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 12 && (
          <motion.div
            key="chart"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-12 top-[200px] w-[420px]"
          >
            <TemperatureChart fromHour={22} toHour={hourProgress} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 20 && (
          <motion.div
            key="contract"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 bottom-32 w-[420px]"
          >
            <BlockchainLog
              events={events}
              subtitle="Two anomalies converging"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 28 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-44 left-12 max-w-[420px]"
          >
            <p className="text-[15px] font-light text-fg leading-[1.55]">
              Cumulative time above 8°C now exceeds the threshold defined in
              the contract.{" "}
              <span className="font-medium">
                The vaccines may already be compromised.
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t > 36 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-32 left-12 max-w-[640px]"
          >
            <p className="text-[20px] font-light text-fg leading-[1.4]">
              Two anomalies. Two coordinates of suspicion.{" "}
              <span className="font-medium">The contract begins to act.</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
