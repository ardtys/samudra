"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { StoryPlayer } from "@/lib/useStoryPlayer";

type Beat = { from: number; text: string };

const beats: Record<string, Beat[]> = {
  introduction: [
    { from: 0, text: "Indonesia, 2026. A typical inter-island voyage." },
    {
      from: 8,
      text: "Three counterparties. One vaccine shipment worth $280,000.",
    },
    {
      from: 14,
      text: "Cargo, route, and cold-chain bounds, written into a smart contract.",
    },
    { from: 22, text: "One container. One promise. One verifiable truth." },
  ],
  departure: [
    { from: 0, text: "The ship leaves Tanjung Perak. The eBL is minted on-chain." },
    {
      from: 10,
      text: "Smart contract registers the container, sensors, and counterparties.",
    },
    {
      from: 15,
      text: "GPS, temperature, and seal: all reading nominal.",
    },
    { from: 24, text: "Time accelerates: 1 second of demo equals 1 hour at sea." },
    {
      from: 31,
      text: "12 hours into the voyage. 720 attestations on-chain. All green.",
    },
  ],
  "gps-anomaly": [
    {
      from: 0,
      text: "Mid-voyage, the container starts drifting off the planned corridor.",
    },
    {
      from: 10,
      text: "GPS confirms 2.3 nautical miles south of the planned route.",
    },
    {
      from: 18,
      text: "The contract logs a low-severity warning and ramps telemetry to 5 Hz.",
    },
    {
      from: 25,
      text: "It could be weather, mechanical issue, or something worse. The contract waits.",
    },
    {
      from: 32,
      text: "One signal alone isn't evidence. The contract waits for corroboration.",
    },
  ],
  temperature: [
    { from: 0, text: "While the ship drifts, a second signal starts to fail." },
    {
      from: 4,
      text: "Temperature climbs past 5°C, then 8°C, out of the contract's bounds.",
    },
    {
      from: 12,
      text: "The chart shows a sustained breach above the 8°C threshold line.",
    },
    {
      from: 20,
      text: "The contract logs a high-severity TemperatureExcursion event.",
    },
    {
      from: 28,
      text: "Cumulative heat exposure threatens the WHO Vaccine Vial Monitor stage.",
    },
    {
      from: 36,
      text: "Two anomalies. The contract is no longer just listening; it's preparing.",
    },
  ],
  seal: [
    {
      from: 0,
      text: "The third signal arrives: the electronic seal has been broken.",
    },
    {
      from: 10,
      text: "All three sensors are now in critical state, side by side.",
    },
    {
      from: 18,
      text: "Tamper confirmed: 3 of 3 sensors correlate at 99.7% confidence.",
    },
    {
      from: 28,
      text: "The smart contract no longer needs human judgment. It executes.",
    },
  ],
  response: [
    { from: 0, text: "Four on-chain actions cascade automatically." },
    {
      from: 5,
      text: "Action 1: Parametric insurance pays $280,000 to PT Bio Farma instantly.",
    },
    {
      from: 8,
      text: "Action 2: Makassar New Port blocks delivery acceptance for this eBL.",
    },
    {
      from: 11,
      text: "Action 3: The consignee receives an on-chain alert. Standby for replacement.",
    },
    {
      from: 14,
      text: "Action 4: Full sensor history is anchored to IPFS for forensic record.",
    },
    {
      from: 25,
      text: "The contract state advances: ISSUED → ANOMALY → COMPROMISED → SETTLED.",
    },
    {
      from: 35,
      text: "The ship has not yet arrived. But everyone already knows.",
    },
  ],
  impact: [
    { from: 0, text: "Without Samudra: 36 hours to discover, weeks to settle." },
    {
      from: 5,
      text: "With Samudra: 47 minutes to detect, instant to respond.",
    },
    {
      from: 18,
      text: "From anomaly to automated resolution. Before the ship arrives.",
    },
    {
      from: 28,
      text: "In an archipelago of 17,000 islands, trust travels faster than ships.",
    },
  ],
};

// Per-act ms threshold after which the caption strip hides. The strip would
// otherwise collide with each scene's bottom-area content (closing typography,
// contract panels, the state machine in Act 6, the ReplayCard in Act 7).
// Each value is tuned so the strip clears the moment the scene's bottom
// region starts populating.
const HIDE_AFTER_MS: Record<string, number> = {
  introduction: 22000,
  departure: 31000,
  "gps-anomaly": 25000,
  temperature: 28000,
  seal: 28000,
  response: 25000,
  impact: 37000,
};

export function CaptionStrip({ player }: { player: StoryPlayer }) {
  const act = player.acts[player.currentActIndex];
  const seconds = player.elapsedInAct / 1000;
  const list = beats[act?.id ?? ""] ?? [];

  const hideAfter = HIDE_AFTER_MS[act?.id ?? ""] ?? 99_999;
  const inClosing = player.elapsedInAct >= hideAfter;

  let active: Beat | undefined;
  for (const b of list) {
    if (seconds >= b.from) active = b;
    else break;
  }

  return (
    <div className="pointer-events-none fixed bottom-28 left-1/2 z-40 -translate-x-1/2 px-6">
      <AnimatePresence mode="wait">
        {active && !inClosing && (
          <motion.div
            key={`${act?.id}-${active.from}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[860px]"
          >
            <div className="flex items-center gap-3 rounded-full bg-bg-dark/85 px-5 py-2.5 backdrop-blur-md">
              <span className="block size-1.5 shrink-0 rounded-full bg-fg-inverse/80 animate-pulse" />
              <span className="text-[14px] font-light leading-tight text-fg-inverse">
                {active.text}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
