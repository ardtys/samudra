"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useMemo } from "react";
import type { StoryPlayer } from "@/lib/useStoryPlayer";
import { generateSensorReadings } from "@/lib/sensorCurves";
import { voyageStateFor } from "@/lib/storyTiming";
import { actors, shipment, txHashes } from "@/lib/mockData";
import { Label } from "./primitives/Label";

// Inspector dumps the live state of the demo: which act we're in, the current
// voyage hour, the simulated sensor reading, the contract lifecycle stage, and
// the recent on-chain events. Pure read-only — gives a technical audience a
// view of what the contract would actually be processing.

export function InspectorPanel({
  open,
  onClose,
  player,
}: {
  open: boolean;
  onClose: () => void;
  player: StoryPlayer;
}) {
  const act = player.acts[player.currentActIndex];
  const { hour, showDeviation, visible: mapVisible } = voyageStateFor(
    act?.id,
    player.elapsedInAct,
  );

  const sensors = useMemo(
    () => (mapVisible ? generateSensorReadings(hour) : null),
    [hour, mapVisible],
  );

  const contractState = useMemo(() => {
    const t = player.elapsedInAct / 1000;
    if (act?.id === "introduction") return "PRE_ISSUANCE";
    if (act?.id === "departure") return "ISSUED";
    if (act?.id === "gps-anomaly") return t > 18 ? "ANOMALY_DETECTED" : "IN_TRANSIT";
    if (act?.id === "temperature") return t > 20 ? "ANOMALY_DETECTED" : "IN_TRANSIT";
    if (act?.id === "seal") return t > 18 ? "COMPROMISED" : "ANOMALY_DETECTED";
    if (act?.id === "response") return t > 32 ? "SETTLED" : "COMPROMISED";
    if (act?.id === "impact") return "SETTLED";
    return "PRE_ISSUANCE";
  }, [act?.id, player.elapsedInAct]);

  const recentEvents = useMemo(() => {
    const events: { ts: string; type: string; tx: string; severity: string }[] = [];
    const tNow = player.totalElapsed / 1000;
    if (tNow > 25) {
      events.push({
        ts: "[12:00:00]",
        type: "eBLIssued",
        tx: txHashes.ebLMint,
        severity: "INFO",
      });
    }
    if (tNow > 60 + 18) {
      events.push({
        ts: "[14:32:08]",
        type: "GeofenceWarning",
        tx: txHashes.geofence,
        severity: "LOW",
      });
    }
    if (tNow > 100 + 20) {
      events.push({
        ts: "[15:14:33]",
        type: "TemperatureExcursion",
        tx: txHashes.tempExcursion,
        severity: "HIGH",
      });
    }
    if (tNow > 145 + 18) {
      events.push({
        ts: "[15:29:14]",
        type: "TamperConfirmed",
        tx: txHashes.tamper,
        severity: "CRITICAL",
      });
    }
    if (tNow > 185 + 5) {
      events.push({
        ts: "[15:29:14]",
        type: "InsurancePayout",
        tx: txHashes.insurancePayout,
        severity: "INFO",
      });
    }
    return events.slice(-6).reverse();
  }, [player.totalElapsed]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="inspector-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-bg-dark/40 backdrop-blur-[1px]"
          />
          <motion.aside
            key="inspector-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-50 flex h-screen w-[clamp(320px,90vw,460px)] flex-col gap-5 overflow-y-auto border-l border-border bg-white px-5 py-6 elevation"
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <Label tone="accent">Inspector</Label>
                <span className="text-[18px] font-medium tracking-subhead text-fg">
                  Live program state
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inspector"
                className="flex size-9 items-center justify-center rounded-full text-fg/70 transition-colors hover:bg-fg/[0.05]"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            </div>

            <Section title="Story">
              <Row label="Act" value={`${player.currentActIndex + 1} / ${player.acts.length} · ${act?.title ?? ""}`} />
              <Row label="Elapsed in act" value={`${(player.elapsedInAct / 1000).toFixed(1)} s`} />
              <Row label="Total elapsed" value={`${(player.totalElapsed / 1000).toFixed(1)} s`} />
            </Section>

            <Section title="Lifecycle">
              <Row label="State" value={contractState} mono />
              <Row label="eBL token" value={`#${shipment.ebLTokenId}`} mono />
              <Row label="Mint" value={`${shipment.ebLMint.slice(0, 10)}…${shipment.ebLMint.slice(-4)}`} mono />
              <Row label="Container" value={shipment.containerId} mono />
              <Row label="Slot" value={`#${txHashes.slot.toLocaleString("en-US")}`} mono />
              <Row label="Network" value="Solana mainnet-beta" mono />
            </Section>

            {sensors && (
              <Section title="Telemetry">
                <Row
                  label="GPS"
                  value={`${sensors.gps.lat.toFixed(4)}°S, ${sensors.gps.lng.toFixed(4)}°E`}
                  mono
                />
                <Row
                  label="On corridor"
                  value={sensors.gps.onRoute ? "true" : "false"}
                  mono
                />
                <Row
                  label="Deviation"
                  value={`${sensors.gps.deviationNm.toFixed(2)} NM`}
                  mono
                />
                <Row
                  label="Temperature"
                  value={`${sensors.temperature.value.toFixed(1)} °C`}
                  mono
                />
                <Row
                  label="Cumulative breach"
                  value={`${sensors.temperature.cumulativeBreachMin.toFixed(0)} min`}
                  mono
                />
                <Row
                  label="Seal"
                  value={sensors.seal.intact ? "INTACT" : "BROKEN"}
                  mono
                />
                <Row label="Voyage hour" value={`${hour.toFixed(2)} h`} mono />
                <Row label="Show deviation path" value={showDeviation ? "true" : "false"} mono />
              </Section>
            )}

            <Section title="Counterparties">
              <Row label="Shipper" value={actors.shipper.name} />
              <Row label="Carrier" value={actors.carrier.name} />
              <Row label="Consignee" value={actors.consignee.name} />
              <Row label="Insurer" value={actors.insurer.name} />
            </Section>

            <Section title="On-chain log">
              {recentEvents.length === 0 ? (
                <span className="text-[12px] font-light text-muted">
                  No events yet at this moment.
                </span>
              ) : (
                <ul className="flex flex-col gap-2">
                  {recentEvents.map((e, i) => (
                    <li
                      key={i}
                      className="flex flex-col gap-0.5 rounded-[8px] border border-border bg-bg p-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] tabular text-muted">
                          {e.ts}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-label font-medium ${
                            e.severity === "CRITICAL"
                              ? "text-danger"
                              : e.severity === "HIGH"
                                ? "text-warning"
                                : e.severity === "LOW"
                                  ? "text-saffron"
                                  : "text-success"
                          }`}
                        >
                          {e.severity}
                        </span>
                      </div>
                      <span className="text-[13px] font-medium text-fg">
                        {e.type}
                      </span>
                      <span className="font-mono text-[10px] tabular text-muted-light truncate">
                        tx {e.tx.slice(0, 10)}…{e.tx.slice(-6)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Section>

            <p className="text-[11px] font-light text-muted-light leading-snug">
              Pure read-only view of the simulated contract state. In
              production, every value here is signed, attested, and committed
              to the chain. Story is paused while inspector is open.
            </p>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-t border-border pt-4 first:border-t-0 first:pt-0">
      <Label>{title}</Label>
      <div className="flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-[11px] tracking-label uppercase font-medium text-muted">
        {label}
      </span>
      <span
        className={
          mono
            ? "tabular font-mono text-[12px] text-fg text-right"
            : "text-[13px] text-fg text-right"
        }
      >
        {value}
      </span>
    </div>
  );
}
