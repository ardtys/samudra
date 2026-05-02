"use client";

import { motion } from "framer-motion";
import type { SensorState } from "@/types/story";
import { SensorReadout } from "../primitives/SensorReadout";
import { formatCoord, formatTemperature } from "@/lib/formatters";
import { HashDisplay } from "../primitives/HashDisplay";
import { txHashes } from "@/lib/mockData";

export function SensorPanel({
  state,
  show = ["gps", "temp", "seal"],
  layout = "stack",
}: {
  state: SensorState;
  show?: ("gps" | "temp" | "seal")[];
  layout?: "stack" | "row";
}) {
  const containerCls =
    layout === "stack"
      ? "flex flex-col gap-3 w-full"
      : "grid grid-cols-3 gap-3 w-full";

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={containerCls}
    >
      {show.includes("gps") && (
        <SensorReadout
          label="GPS"
          status={state.gps.status}
          pillText={
            state.gps.onRoute
              ? "ON ROUTE"
              : state.gps.deviationNm > 5
                ? "OFF CORRIDOR"
                : "DEVIATING"
          }
          value={
            <span className="text-[18px] tabular leading-snug">
              {formatCoord(state.gps.lat, "lat")},{" "}
              {formatCoord(state.gps.lng, "lng")}
            </span>
          }
          sub={
            state.gps.onRoute
              ? "Within planned corridor"
              : `${state.gps.deviationNm.toFixed(1)} NM off planned corridor`
          }
          pulse={state.gps.status !== "normal"}
        />
      )}
      {show.includes("temp") && (
        <SensorReadout
          label="Temperature"
          status={state.temperature.status}
          pillText={
            state.temperature.status === "normal"
              ? "WITHIN RANGE"
              : state.temperature.status === "warning"
                ? "ABOVE THRESHOLD"
                : "EXCURSION"
          }
          value={formatTemperature(state.temperature.value)}
          sub={
            state.temperature.status === "normal"
              ? "Range 2°C – 8°C"
              : `Cumulative breach: ${state.temperature.cumulativeBreachMin.toFixed(0)} min above 8°C`
          }
          pulse={state.temperature.status === "critical"}
        />
      )}
      {show.includes("seal") && (
        <SensorReadout
          label="Electronic Seal"
          status={state.seal.status}
          pillText={state.seal.intact ? "INTACT" : "BROKEN"}
          value={
            <span className="text-[22px] font-medium">
              {state.seal.intact ? "INTACT" : "BROKEN"}
            </span>
          }
          sub={
            state.seal.intact ? (
              <span className="flex flex-wrap items-center gap-1">
                <span>ID</span>
                <HashDisplay hash={txHashes.sealId} lead={6} tail={4} />
              </span>
            ) : (
              <span>
                Tamper signature verified cryptographically · {state.seal.brokenAt}
              </span>
            )
          }
          pulse={!state.seal.intact}
        />
      )}
    </motion.div>
  );
}
