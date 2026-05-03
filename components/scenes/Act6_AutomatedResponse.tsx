"use client";

import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Label } from "../primitives/Label";
import { HashDisplay } from "../primitives/HashDisplay";
import { StatusPill } from "../primitives/StatusPill";
import { SmartContractView } from "../dashboard/SmartContractView";
import { txHashes, actors, shipment } from "@/lib/mockData";
import { formatCurrency } from "@/lib/formatters";

type Action = {
  id: string;
  label: string;
  title: string;
  rows: { label: string; value: React.ReactNode }[];
  txHash?: string;
};

export function Act6_AutomatedResponse({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  const actions: Action[] = [
    {
      id: "insurance",
      label: "Insurance Payout",
      title: "Parametric Insurance triggered",
      rows: [
        { label: "Underwriter", value: actors.insurer.name },
        {
          label: "Payout",
          value: (
            <span className="font-medium">
              {formatCurrency(shipment.declaredValue)} {shipment.currencyLabel} → {actors.shipper.name}
            </span>
          ),
        },
        { label: "Settlement", value: "Instant on-chain" },
      ],
      txHash: txHashes.insurancePayout,
    },
    {
      id: "delivery-hold",
      label: "Delivery Hold",
      title: `${shipment.destination.name} blocked`,
      rows: [
        {
          label: "Status",
          value: <StatusPill tone="danger">Blocked</StatusPill>,
        },
        { label: "Reason", value: "eBL flagged · cargo integrity compromised" },
        { label: "Customs", value: "Notified automatically" },
      ],
      txHash: txHashes.deliveryHold,
    },
    {
      id: "consignee-alert",
      label: "Consignee Alert",
      title: "Replacement standby requested",
      rows: [
        { label: "Recipient", value: actors.consignee.name },
        { label: "Channels", value: "On-chain + redundant email" },
        { label: "Estimated delay", value: "72 hours" },
      ],
      txHash: txHashes.consigneeAlert,
    },
    {
      id: "forensic",
      label: "Forensic Snapshot",
      title: "Immutable record archived",
      rows: [
        { label: "Records", value: "Full sensor history" },
        { label: "Use case", value: "Investigation · liability · audit" },
        { label: "Anchored", value: "IPFS + on-chain hash" },
      ],
      txHash: txHashes.forensicArchive,
    },
  ];

  // Action card show-times
  const showAt = (i: number) => 3 + i * 1.5;
  // Pulse/lit times
  const litAt = (i: number) => showAt(i) + 0.4;

  // Smart contract state machine appears at 25s
  const smState =
    t >= 32
      ? "SETTLED"
      : t >= 25
        ? "COMPROMISED"
        : t >= 16
          ? "ANOMALY_DETECTED"
          : "IN_TRANSIT";

  // Caption builds 35–50s
  const captionStage =
    t > 45 ? 3 : t > 40 ? 2 : t > 35 ? 1 : 0;

  return (
    <div className="relative h-full w-full bg-bg">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-12 top-12 flex flex-col gap-2"
      >
        <Label tone="accent">Step 5 · On-Chain Response</Label>
        <h2 className="tracking-subhead font-light text-[clamp(28px,3vw,40px)] text-fg">
          The contract executes a cascade of actions.
        </h2>
      </motion.div>

      {/* 4 action cards in 2x2 grid */}
      <div className="absolute left-12 right-12 top-[200px] grid grid-cols-2 gap-5">
        {actions.map((a, i) => {
          const visible = t > showAt(i);
          const lit = t > litAt(i) && t < litAt(i) + 0.6;
          return (
            <AnimatePresence key={a.id}>
              {visible && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={clsx(
                    "relative flex flex-col gap-3 rounded-[12px] border bg-white px-5 py-4 elevation transition-colors",
                    lit ? "border-success" : "border-border",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <Label>{a.label}</Label>
                    {a.txHash ? (
                      <HashDisplay hash={a.txHash} prefix="tx" />
                    ) : null}
                  </div>
                  <div className="text-[18px] font-medium tracking-subhead text-fg">
                    {a.title}
                  </div>
                  <div className="flex flex-col gap-1.5 border-t border-border pt-2">
                    {a.rows.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-baseline justify-between gap-3"
                      >
                        <span className="text-[11px] tracking-label uppercase font-medium text-muted">
                          {r.label}
                        </span>
                        <span className="text-[13px] text-fg text-right">
                          {r.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          );
        })}
      </div>

      <AnimatePresence>
        {t > 25 && (
          <motion.div
            key="state-machine"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-12 right-12 bottom-32"
          >
            <SmartContractView current={smState} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {captionStage > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-44 left-12 right-12 text-center"
          >
            <p className="text-[20px] font-light text-fg leading-[1.4]">
              <span
                className={clsx(captionStage >= 1 ? "opacity-100" : "opacity-0")}
              >
                The ship has not yet arrived.
              </span>{" "}
              <span
                className={clsx(captionStage >= 2 ? "opacity-100" : "opacity-0")}
              >
                The vaccines may be lost.
              </span>{" "}
              <span
                className={clsx(
                  "font-medium",
                  captionStage >= 3 ? "opacity-100" : "opacity-0",
                )}
              >
                But the system has already responded, and everyone knows.
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
