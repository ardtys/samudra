"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { RotateCcw, Share2, Home, Check } from "lucide-react";
import type { StoryPlayer } from "@/lib/useStoryPlayer";
import { Wordmark } from "../brand/Logo";

const stats = [
  { label: "Discovery time", value: "47 minutes" },
  { label: "Insurance payout", value: "USD 280,000" },
  { label: "Confidence", value: "99.7%" },
  { label: "Sensors correlated", value: "3 of 3" },
];

export function ReplayCard({ player }: { player: StoryPlayer }) {
  const [copied, setCopied] = useState(false);
  const isLastAct = player.currentActIndex === player.acts.length - 1;
  const inEnding = isLastAct && player.elapsedInAct >= 42_000;

  async function handleShare() {
    if (typeof navigator === "undefined") return;
    const url = window.location.origin + "/demo";
    const text =
      "From anomaly to automated resolution in 47 minutes. Watch the Samudra demo.";
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((navigator as any).share) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (navigator as any).share({
          title: "Samudra",
          text,
          url,
        });
        return;
      }
    } catch {}
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <AnimatePresence>
      {inEnding && (
        <motion.div
          key="replay-card"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-auto fixed bottom-32 left-1/2 z-30 -translate-x-1/2 px-4"
        >
          <div className="flex w-[clamp(320px,86vw,720px)] flex-col gap-5 rounded-[16px] border border-border bg-white/95 p-5 elevation backdrop-blur-md md:p-6">
            <div className="flex items-center justify-between">
              <Wordmark size="sm" />
              <span className="font-mono text-[10px] uppercase tracking-label font-medium text-muted">
                Story complete
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-[10px] tracking-label uppercase font-medium text-muted">
                    {s.label}
                  </span>
                  <span className="tabular text-[18px] font-medium tracking-subhead text-fg leading-none">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => player.restart()}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-fg-inverse transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <RotateCcw className="size-3.5" strokeWidth={1.75} />
                Replay
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-[13px] font-medium text-fg transition-colors hover:bg-fg/[0.03]"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5" strokeWidth={1.75} />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="size-3.5" strokeWidth={1.75} />
                    Share story
                  </>
                )}
              </button>
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-[13px] font-medium text-fg transition-colors hover:bg-fg/[0.03]"
              >
                Try the playground
              </Link>
              <Link
                href="/"
                className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-medium text-muted transition-colors hover:text-fg"
              >
                <Home className="size-3.5" strokeWidth={1.75} />
                Home
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
