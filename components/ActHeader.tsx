"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LogoMark } from "./brand/Logo";
import type { StoryPlayer } from "@/lib/useStoryPlayer";

const subtitles: Record<string, string> = {
  introduction:
    "Meet the shipper, the carrier, the consignee, and the cargo at risk.",
  departure:
    "The eBL is minted on-chain. Sensors stream attestations every second.",
  "gps-anomaly":
    "The container drifts off the planned corridor. The contract listens.",
  temperature:
    "Cold-chain integrity collapses. Cumulative breach exceeds threshold.",
  seal: "Three sensors converge. Tamper confirmed at 99.7% confidence.",
  response:
    "Insurance pays out. Port blocks acceptance. Consignee alerted on-chain.",
  impact: "From anomaly to automated resolution: 47 minutes.",
};

export function ActHeader({ player }: { player: StoryPlayer }) {
  const act = player.acts[player.currentActIndex];
  const subtitle = subtitles[act?.id ?? ""] ?? "";
  const elapsed = player.elapsedInAct;
  const showIntroPill = elapsed < 3500; // larger card for first 3.5s of an act

  return (
    <>
      {/* Top-right persistent act badge */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed right-6 top-5 z-40 inline-flex items-center gap-3 rounded-full bg-white/85 px-4 py-2 backdrop-blur-md elevation"
      >
        <LogoMark size={32} />
        <span className="font-mono text-[10px] uppercase tracking-label font-medium text-muted">
          Act {player.currentActIndex + 1}/{player.acts.length}
        </span>
        <span className="block h-3 w-px bg-border" />
        <span className="text-[12px] font-medium text-fg">{act?.title}</span>
      </motion.div>

      {/* Center-top act intro card. Large at start of each act. */}
      <AnimatePresence>
        {showIntroPill && subtitle && (
          <motion.div
            key={act?.id}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed left-1/2 top-12 z-40 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-1 rounded-[16px] border border-border bg-white/90 px-6 py-3 elevation backdrop-blur-md">
              <span className="font-mono text-[10px] uppercase tracking-label font-medium text-accent">
                Act {String(player.currentActIndex + 1).padStart(2, "0")} ·{" "}
                {act?.title}
              </span>
              <span className="text-center text-[14px] font-light text-muted leading-tight max-w-[60ch]">
                {subtitle}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
