"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Coins,
  Anchor,
  BellRing,
  Stamp,
  Zap,
} from "lucide-react";
import { Wordmark } from "../brand/Logo";
import { Label } from "../primitives/Label";
import { StatusPill } from "../primitives/StatusPill";
import { HashDisplay } from "../primitives/HashDisplay";
import { ContractCode } from "../brand/ContractCode";
import { txHashes, shipment } from "@/lib/mockData";
import { formatCurrency } from "@/lib/formatters";

type State = {
  temperature: number; // °C
  routeDeviationNm: number; // nautical miles off corridor
  sealBroken: boolean;
};

type Verdict = {
  routeFlag: boolean;
  tempFlag: boolean;
  sealFlag: boolean;
  confidenceBps: number; // 0..10000
  lifecycle: "ISSUED" | "IN_TRANSIT" | "ANOMALY_DETECTED" | "COMPROMISED" | "SETTLED";
  cumulativeBreachMin: number;
  responseTriggered: boolean;
};

function evaluate(s: State): Verdict {
  const tempFlag = s.temperature > shipment.tempRangeMax || s.temperature < shipment.tempRangeMin;
  const routeFlag = s.routeDeviationNm > 1.0;
  const sealFlag = s.sealBroken;

  let score = 0;
  if (routeFlag) score += 2500;
  if (tempFlag) score += 3500;
  if (sealFlag) score += 3700;
  if (score > 9970) score = 9970;

  // Synthetic cumulative breach from temperature distance over threshold.
  const overshoot = Math.max(0, s.temperature - shipment.tempRangeMax);
  const cumulativeBreachMin = Math.round(overshoot * 6);

  const responseTriggered = routeFlag && tempFlag && sealFlag;

  let lifecycle: Verdict["lifecycle"] = "ISSUED";
  if (routeFlag || tempFlag || sealFlag) lifecycle = "IN_TRANSIT";
  if (score >= 5000) lifecycle = "ANOMALY_DETECTED";
  if (responseTriggered) lifecycle = "COMPROMISED";

  return {
    routeFlag,
    tempFlag,
    sealFlag,
    confidenceBps: score,
    lifecycle,
    cumulativeBreachMin,
    responseTriggered,
  };
}

const LIFECYCLE_ORDER: Verdict["lifecycle"][] = [
  "ISSUED",
  "IN_TRANSIT",
  "ANOMALY_DETECTED",
  "COMPROMISED",
  "SETTLED",
];

export function Playground() {
  const [state, setState] = useState<State>({
    temperature: 4.5,
    routeDeviationNm: 0.0,
    sealBroken: false,
  });
  const verdict = useMemo(() => evaluate(state), [state]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-bg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 50% at 80% 20%, rgba(168,218,220,0.20), transparent 60%), radial-gradient(40% 50% at 10% 90%, rgba(244,162,97,0.14), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="dot-grid-bg pointer-events-none absolute inset-0 opacity-40"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 pt-5 md:px-8 md:pt-6">
        <Link href="/" className="inline-flex">
          <Wordmark size="sm" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-white/80 px-3 py-1.5 text-[12px] font-medium text-fg backdrop-blur transition-colors hover:bg-white"
        >
          <ChevronLeft className="size-3.5" strokeWidth={1.75} />
          Home
        </Link>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-24 pt-10 md:px-8 md:pt-12">
        <div className="flex flex-col gap-3">
          <Label tone="accent">Playground · Live Solana program</Label>
          <h1 className="max-w-[18ch] text-[clamp(36px,5vw,64px)] font-bold leading-[1.02] tracking-display text-fg">
            Pull the inputs.{" "}
            <span className="font-light text-muted">Watch the program decide.</span>
          </h1>
          <p className="max-w-[58ch] text-[16px] font-light leading-[1.55] text-muted">
            This is the same cascade detector that runs in the demo, exposed
            without the storyboard. Change a sensor reading and the Anchor
            program&rsquo;s lifecycle state, confidence score, and response
            actions update in real time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: inputs */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <PanelHeader num="01" title="Inputs" />
            <SliderControl
              label="Temperature"
              suffix="°C"
              min={-2}
              max={14}
              step={0.1}
              value={state.temperature}
              onChange={(v) => setState((s) => ({ ...s, temperature: v }))}
              boundLabel={`Range ${shipment.tempRangeMin}°C – ${shipment.tempRangeMax}°C`}
              flagged={verdict.tempFlag}
            />
            <SliderControl
              label="Route deviation"
              suffix=" NM"
              min={0}
              max={8}
              step={0.1}
              value={state.routeDeviationNm}
              onChange={(v) =>
                setState((s) => ({ ...s, routeDeviationNm: v }))
              }
              boundLabel="Corridor tolerance 1.0 NM"
              flagged={verdict.routeFlag}
            />
            <SealToggle
              broken={state.sealBroken}
              onToggle={() =>
                setState((s) => ({ ...s, sealBroken: !s.sealBroken }))
              }
            />

            <button
              type="button"
              onClick={() =>
                setState({
                  temperature: 4.5,
                  routeDeviationNm: 0,
                  sealBroken: false,
                })
              }
              className="self-start text-[12px] font-medium text-muted underline underline-offset-4 transition-colors hover:text-fg"
            >
              Reset to nominal
            </button>
          </div>

          {/* RIGHT: program evaluation */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <PanelHeader num="02" title="Live program evaluation" />

            {/* Confidence + lifecycle */}
            <div className="flex flex-col gap-4 rounded-[12px] border border-border bg-white p-5 elevation">
              <div className="flex items-center justify-between gap-3">
                <Label>Cascade detector</Label>
                <StatusPill
                  tone={
                    verdict.responseTriggered
                      ? "danger"
                      : verdict.confidenceBps >= 5000
                        ? "warning"
                        : verdict.confidenceBps > 0
                          ? "warning"
                          : "success"
                  }
                  pulse={verdict.responseTriggered}
                >
                  {verdict.responseTriggered
                    ? "Tamper confirmed"
                    : verdict.confidenceBps >= 5000
                      ? "Anomaly detected"
                      : verdict.confidenceBps > 0
                        ? "Listening"
                        : "Nominal"}
                </StatusPill>
              </div>

              <ConfidenceBar score={verdict.confidenceBps} />

              <div className="grid grid-cols-3 gap-3">
                <SignalChip
                  label="Route"
                  flag={verdict.routeFlag}
                  weight={2500}
                />
                <SignalChip
                  label="Cold chain"
                  flag={verdict.tempFlag}
                  weight={3500}
                />
                <SignalChip
                  label="Seal"
                  flag={verdict.sealFlag}
                  weight={3700}
                />
              </div>

              <LifecycleStrip current={verdict.lifecycle} />

              <div className="flex items-center justify-between border-t border-border pt-3 text-[12px] font-light text-muted">
                <span>
                  Cumulative breach{" "}
                  <span className="tabular text-fg">
                    {verdict.cumulativeBreachMin.toFixed(0)} min
                  </span>
                </span>
                <span>
                  eBL{" "}
                  <span className="tabular text-fg">
                    #{shipment.ebLTokenId}
                  </span>
                </span>
              </div>
            </div>

            {/* Response actions */}
            <div className="flex flex-col gap-3 rounded-[12px] border border-border bg-white p-5 elevation">
              <Label>Response cascade</Label>
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <ActionRow
                  icon={<Coins className="size-3.5" strokeWidth={1.75} />}
                  label="Parametric payout"
                  detail={`${formatCurrency(shipment.declaredValue)} ${shipment.currencyLabel}`}
                  triggered={verdict.responseTriggered}
                  txHash={txHashes.insurancePayout}
                />
                <ActionRow
                  icon={<Anchor className="size-3.5" strokeWidth={1.75} />}
                  label="Port acceptance"
                  detail="Block delivery"
                  triggered={verdict.responseTriggered}
                  txHash={txHashes.deliveryHold}
                />
                <ActionRow
                  icon={<BellRing className="size-3.5" strokeWidth={1.75} />}
                  label="Consignee alert"
                  detail="On-chain notification"
                  triggered={verdict.responseTriggered}
                  txHash={txHashes.consigneeAlert}
                />
                <ActionRow
                  icon={<Stamp className="size-3.5" strokeWidth={1.75} />}
                  label="Forensic snapshot"
                  detail="IPFS + on-chain hash"
                  triggered={verdict.responseTriggered}
                  txHash={txHashes.forensicArchive}
                />
              </div>
              {verdict.responseTriggered && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 flex items-center gap-2 rounded-full bg-danger/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-label text-danger"
                >
                  <Zap className="size-3.5" strokeWidth={2} />
                  ExecuteResponseProtocol() called
                </motion.div>
              )}
            </div>

            <ContractCode variant="anomaly" />
          </div>
        </div>

        <footer className="mt-16 flex flex-col gap-2 border-t border-border pt-8 text-[12px] font-light text-muted md:flex-row md:items-center md:justify-between">
          <span>
            Same cascade detector. Logic from{" "}
            <a
              href="/Samudra.rs"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-accent underline underline-offset-4"
            >
              Samudra.rs ↗
            </a>{" "}
            (Anchor program on Solana).
          </span>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1.5 font-medium text-fg transition-colors hover:bg-fg/[0.03]"
          >
            Watch the storyboard
            <ChevronLeft className="size-3 rotate-180" strokeWidth={1.75} />
          </Link>
        </footer>
      </div>
    </main>
  );
}

function PanelHeader({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-[11px] uppercase tracking-label font-medium text-accent">
        {num}
      </span>
      <h2 className="text-[20px] font-medium tracking-subhead text-fg">
        {title}
      </h2>
    </div>
  );
}

function SliderControl({
  label,
  suffix,
  min,
  max,
  step,
  value,
  onChange,
  boundLabel,
  flagged,
}: {
  label: string;
  suffix: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  boundLabel: string;
  flagged: boolean;
}) {
  return (
    <div
      className={
        flagged
          ? "flex flex-col gap-2.5 rounded-[12px] border border-danger/40 bg-danger/[0.03] p-4 elevation"
          : "flex flex-col gap-2.5 rounded-[12px] border border-border bg-white p-4 elevation"
      }
    >
      <div className="flex items-center justify-between">
        <Label tone={flagged ? "danger" : "muted"}>{label}</Label>
        <span className="tabular text-[20px] font-medium tracking-display text-fg leading-none">
          {value.toFixed(1)}
          <span className="text-[12px] text-muted">{suffix}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="accent-accent w-full"
      />
      <span className="text-[11px] tracking-label uppercase font-medium text-muted-light">
        {boundLabel}
      </span>
    </div>
  );
}

function SealToggle({
  broken,
  onToggle,
}: {
  broken: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={broken}
      className={
        broken
          ? "flex items-center justify-between gap-2 rounded-[12px] border border-danger/40 bg-danger/[0.03] p-4 elevation transition-colors"
          : "flex items-center justify-between gap-2 rounded-[12px] border border-border bg-white p-4 elevation transition-colors hover:bg-fg/[0.02]"
      }
    >
      <div className="flex flex-col items-start gap-1">
        <Label tone={broken ? "danger" : "muted"}>Electronic seal</Label>
        <span className="text-[11px] font-light text-muted">
          Tap to toggle integrity
        </span>
      </div>
      <span
        className={
          broken
            ? "rounded-full bg-danger px-3 py-1 font-mono text-[11px] uppercase tracking-label font-medium text-fg-inverse"
            : "rounded-full bg-success/15 px-3 py-1 font-mono text-[11px] uppercase tracking-label font-medium text-success"
        }
      >
        {broken ? "BROKEN" : "INTACT"}
      </span>
    </button>
  );
}

function ConfidenceBar({ score }: { score: number }) {
  const pct = (score / 10000) * 100;
  const tone = score >= 9000 ? "danger" : score >= 5000 ? "warning" : "muted";
  const fill =
    tone === "danger"
      ? "bg-danger"
      : tone === "warning"
        ? "bg-warning"
        : "bg-muted-light";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <Label>Confidence</Label>
        <span className="tabular text-[16px] font-medium text-fg">
          {(score / 100).toFixed(1)}%
        </span>
      </div>
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-border">
        <motion.span
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`block h-full ${fill}`}
        />
      </div>
    </div>
  );
}

function SignalChip({
  label,
  flag,
  weight,
}: {
  label: string;
  flag: boolean;
  weight: number;
}) {
  return (
    <div
      className={
        flag
          ? "flex flex-col gap-1 rounded-[10px] border border-danger/30 bg-danger/[0.04] p-3"
          : "flex flex-col gap-1 rounded-[10px] border border-border bg-bg p-3"
      }
    >
      <span
        className={`text-[10px] tracking-label uppercase font-medium ${
          flag ? "text-danger" : "text-muted"
        }`}
      >
        {label}
      </span>
      <span
        className={`text-[14px] font-medium ${flag ? "text-danger" : "text-muted"}`}
      >
        {flag ? "Flagged" : "Nominal"}
      </span>
      <span className="font-mono text-[10px] tabular text-muted-light">
        +{weight} bps
      </span>
    </div>
  );
}

function LifecycleStrip({
  current,
}: {
  current: Verdict["lifecycle"];
}) {
  const idx = LIFECYCLE_ORDER.indexOf(current);
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1">
      {LIFECYCLE_ORDER.map((s, i) => {
        const reached = i <= idx;
        const isCurrent = i === idx;
        return (
          <div key={s} className="flex items-center gap-1">
            <span
              className={
                reached
                  ? isCurrent
                    ? "rounded-full bg-fg px-2.5 py-1 font-mono text-[10px] tracking-tight font-medium text-fg-inverse ring-2 ring-accent/30"
                    : "rounded-full bg-fg px-2.5 py-1 font-mono text-[10px] tracking-tight font-medium text-fg-inverse"
                  : "rounded-full bg-fg/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-tight text-muted"
              }
            >
              {s}
            </span>
            {i < LIFECYCLE_ORDER.length - 1 && (
              <span
                className={`h-px w-3 ${reached ? "bg-fg" : "bg-border"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function ActionRow({
  icon,
  label,
  detail,
  triggered,
  txHash,
}: {
  icon: React.ReactNode;
  label: string;
  detail: string;
  triggered: boolean;
  txHash: string;
}) {
  return (
    <div
      className={
        triggered
          ? "flex items-center justify-between gap-3 rounded-[10px] border border-success/40 bg-success/[0.05] p-3"
          : "flex items-center justify-between gap-3 rounded-[10px] border border-border bg-bg p-3 opacity-70"
      }
    >
      <div className="flex items-center gap-2.5">
        <span
          className={
            triggered
              ? "flex size-7 items-center justify-center rounded-[8px] bg-success/15 text-success"
              : "flex size-7 items-center justify-center rounded-[8px] bg-fg/[0.05] text-muted"
          }
        >
          {icon}
        </span>
        <div className="flex flex-col">
          <span className="text-[12px] font-medium text-fg leading-tight">
            {label}
          </span>
          <span className="text-[11px] font-light text-muted leading-tight">
            {detail}
          </span>
        </div>
      </div>
      <AnimatePresence>
        {triggered && (
          <motion.span
            key="hash"
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <HashDisplay hash={txHash} prefix="tx" />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
