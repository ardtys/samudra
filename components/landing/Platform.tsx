"use client";

import { motion } from "framer-motion";
import { Label } from "../primitives/Label";
import { StatusPill } from "../primitives/StatusPill";
import { HashDisplay } from "../primitives/HashDisplay";
import { LiveTelemetry } from "../brand/LiveTelemetry";
import { ContractCode } from "../brand/ContractCode";
import { shipment, actors } from "@/lib/mockData";
import { formatCurrency } from "@/lib/formatters";

export function Platform() {
  return (
    <section
      id="platform"
      className="relative w-full overflow-hidden border-t border-border"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 80% at 50% 0%, rgba(168,218,220,0.20), transparent 60%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[760px]"
        >
          <Label>The platform</Label>
          <h2 className="mt-4 text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead text-fg">
            Three layers.{" "}
            <span className="font-medium">One coherent record.</span>
          </h2>
          <p className="mt-6 max-w-[58ch] text-[18px] font-light leading-[1.6] text-muted">
            The trade document, the IoT stream, and the response logic live in
            the same smart contract, so the truth about a shipment is one
            artifact, not three reports that can disagree.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Layer 1: eBL */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col gap-5 overflow-hidden rounded-[12px] border border-border bg-white p-6 elevation"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-accent" />
            <Header
              num="01"
              title="Electronic Bill of Lading"
              caption="Tokenized trade document"
              accent="accent"
            />
            <div className="flex flex-col gap-3 rounded-[10px] border border-border bg-bg p-4">
              <Row label="Token" value={`#${shipment.ebLTokenId}`} />
              <Row label="Container" value={shipment.containerId} mono />
              <Row label="Cargo" value={shipment.cargoDescription} />
              <Row
                label="Value"
                value={formatCurrency(shipment.declaredValue)}
              />
              <Row
                label="Cold chain"
                value={`${shipment.tempRangeMin}°C – ${shipment.tempRangeMax}°C`}
              />
              <Row
                label="Hash"
                value={<HashDisplay hash={shipment.ebLHash} />}
              />
              <Row
                label="Status"
                value={<StatusPill tone="success">Issued</StatusPill>}
              />
            </div>
          </motion.div>

          {/* Layer 2: Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col gap-5 overflow-hidden rounded-[12px] border border-border bg-white p-6 elevation"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-ocean-deep" />
            <Header
              num="02"
              title="Continuous IoT telemetry"
              caption="GPS · Temperature · Seal"
              accent="ocean"
            />
            <LiveTelemetry compact />
            <ul className="flex flex-col gap-2 text-[13px] font-light text-muted">
              <li>· 1 Hz nominal · 5 Hz on anomaly</li>
              <li>· Every reading attested cryptographically</li>
              <li>· Tamper-evident sensor packages</li>
            </ul>
          </motion.div>

          {/* Layer 3: Contract */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col gap-5 overflow-hidden rounded-[12px] border border-border bg-white p-6 elevation"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-coral" />
            <Header
              num="03"
              title="Cascade smart contract"
              caption="Anomaly correlation + automated response"
              accent="coral"
            />
            <ContractCode variant="anomaly" />
            <ul className="flex flex-col gap-2 text-[13px] font-light text-muted">
              <li>· Triggers parametric insurance payout</li>
              <li>· Blocks delivery acceptance at port</li>
              <li>· Notifies consignee on-chain</li>
              <li>· Anchors forensic record on IPFS</li>
            </ul>
          </motion.div>
        </div>

        {/* Counterparties strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-border bg-border md:grid-cols-4"
        >
          <Counterparty
            label="Shipper"
            name={actors.shipper.name}
            wallet={actors.shipper.walletAddress}
          />
          <Counterparty
            label="Carrier"
            name={actors.carrier.name}
            wallet={actors.carrier.walletAddress}
          />
          <Counterparty
            label="Consignee"
            name={actors.consignee.name}
            wallet={actors.consignee.walletAddress}
          />
          <Counterparty
            label="Insurer"
            name={actors.insurer.name}
            wallet={actors.insurer.walletAddress}
          />
        </motion.div>
      </div>
    </section>
  );
}

function Header({
  num,
  title,
  caption,
  accent = "accent",
}: {
  num: string;
  title: string;
  caption: string;
  accent?: "accent" | "ocean" | "coral";
}) {
  const accentClass =
    accent === "ocean"
      ? "text-ocean-deep"
      : accent === "coral"
        ? "text-coral"
        : "text-accent";
  return (
    <div className="flex flex-col gap-2 pt-1">
      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-[11px] uppercase tracking-label font-medium ${accentClass}`}
        >
          Layer {num}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-label text-muted">
          live
        </span>
      </div>
      <h3 className="text-[20px] font-medium tracking-subhead text-fg leading-tight">
        {title}
      </h3>
      <span className="text-[13px] font-light text-muted">{caption}</span>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[10px] tracking-label uppercase font-medium text-muted">
        {label}
      </span>
      <span
        className={
          mono
            ? "font-mono text-[12px] tabular text-fg text-right"
            : "text-[13px] text-fg text-right"
        }
      >
        {value}
      </span>
    </div>
  );
}

function Counterparty({
  label,
  name,
  wallet,
}: {
  label: string;
  name: string;
  wallet: string;
}) {
  return (
    <div className="flex flex-col gap-2 bg-bg p-5">
      <Label>{label}</Label>
      <span className="text-[15px] font-medium text-fg leading-tight">
        {name}
      </span>
      <HashDisplay hash={wallet} lead={6} tail={4} />
    </div>
  );
}
