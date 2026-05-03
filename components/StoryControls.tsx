"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
} from "lucide-react";
import type { StoryPlayer } from "@/lib/useStoryPlayer";
import { Label } from "./primitives/Label";

export function StoryControls({
  player,
  onInspect,
  inspecting = false,
}: {
  player: StoryPlayer;
  onInspect?: () => void;
  inspecting?: boolean;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const show = () => {
      setVisible(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), 3000);
    };
    show();
    window.addEventListener("mousemove", show);
    window.addEventListener("keydown", show);
    return () => {
      window.removeEventListener("mousemove", show);
      window.removeEventListener("keydown", show);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const currentAct = player.acts[player.currentActIndex];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2"
        >
          <div
            className="flex h-16 w-[clamp(420px,90vw,540px)] items-center gap-2 rounded-full border border-border bg-white/85 px-4 elevation backdrop-blur-md"
            role="group"
            aria-label="Demo playback controls"
          >
            <ControlButton
              ariaLabel="Restart"
              onClick={player.restart}
            >
              <RotateCcw className="size-4" strokeWidth={1.5} />
            </ControlButton>
            <ControlButton
              ariaLabel="Previous act"
              onClick={player.prev}
            >
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </ControlButton>
            <button
              type="button"
              aria-label={player.isPlaying ? "Pause" : "Play"}
              onClick={player.toggle}
              className="flex size-10 items-center justify-center rounded-full bg-fg text-fg-inverse transition-transform hover:scale-105 active:scale-95"
            >
              {player.isPlaying ? (
                <Pause className="size-4" strokeWidth={1.5} />
              ) : (
                <Play className="size-4 translate-x-[1px]" strokeWidth={1.5} />
              )}
            </button>
            <ControlButton
              ariaLabel="Next act"
              onClick={player.next}
            >
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </ControlButton>
            <div className="ml-2 flex flex-1 flex-col items-end justify-center pr-2">
              <Label>
                Act {player.currentActIndex + 1} / {player.acts.length}
              </Label>
              <span className="mt-1 text-[12px] font-medium text-fg">
                {currentAct?.title}
              </span>
            </div>
            {onInspect && (
              <>
                <span className="block h-7 w-px bg-border" />
                <button
                  type="button"
                  onClick={onInspect}
                  aria-label="Open inspector"
                  aria-pressed={inspecting}
                  className={
                    inspecting
                      ? "flex size-10 items-center justify-center rounded-full bg-accent text-fg-inverse"
                      : "flex size-10 items-center justify-center rounded-full text-fg/70 transition-colors hover:bg-fg/[0.04] hover:text-fg"
                  }
                >
                  <Search className="size-4" strokeWidth={1.5} />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ControlButton({
  children,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="flex size-10 items-center justify-center rounded-full text-fg/70 transition-colors hover:bg-fg/[0.04] hover:text-fg"
    >
      {children}
    </button>
  );
}
