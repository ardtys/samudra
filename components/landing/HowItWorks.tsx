"use client";

import { motion } from "framer-motion";
import {
  FileText,
  RadioTower,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Label } from "../primitives/Label";

const steps = [
  {
    icon: FileText,
    label: "Step 01",
    title: "eBL on-chain",
    body: "Every shipment starts as a tokenized electronic Bill of Lading. Cargo, value, route, and cold-chain bounds are written into a smart contract.",
  },
  {
    icon: RadioTower,
    label: "Step 02",
    title: "Continuous telemetry",
    body: "GPS, temperature, and electronic-seal sensors stream attestations to the contract throughout the voyage, not just at port.",
  },
  {
    icon: ShieldCheck,
    label: "Step 03",
    title: "Anomaly correlation",
    body: "The contract listens for cascades (route divergence plus cold-chain breach plus seal break) and assigns a confidence score in real time.",
  },
  {
    icon: Zap,
    label: "Step 04",
    title: "Automated response",
    body: "When the threshold trips: parametric insurance pays out, delivery acceptance is blocked at the port, and the consignee is alerted on-chain.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="relative w-full border-t border-border bg-bg"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[640px]"
        >
          <Label>How it works</Label>
          <h2 className="mt-4 text-[clamp(36px,4.5vw,64px)] font-light leading-[1.05] tracking-subhead text-fg">
            One container.{" "}
            <span className="font-medium">One promise.</span>{" "}
            <span className="font-bold">One verifiable truth.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col gap-6 bg-bg p-8"
              >
                <div className="flex items-center justify-between">
                  <Label>{step.label}</Label>
                  <Icon className="size-4 text-muted" strokeWidth={1.5} />
                </div>
                <h3 className="text-[22px] font-medium tracking-subhead text-fg leading-tight">
                  {step.title}
                </h3>
                <p className="text-[14px] font-light leading-[1.6] text-muted">
                  {step.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
