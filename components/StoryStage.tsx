"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { useStoryPlayer } from "@/lib/useStoryPlayer";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { ProgressRail } from "./ProgressRail";
import { StoryControls } from "./StoryControls";
import { KeyboardHints } from "./KeyboardHints";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { ActHeader } from "./ActHeader";
import { CaptionStrip } from "./CaptionStrip";
import { MapBackdrop } from "./MapBackdrop";
import { DemoMobileFallback } from "./DemoMobileFallback";
import { InspectorPanel } from "./InspectorPanel";
import { ReplayCard } from "./scenes/ReplayCard";
import { Act1_Introduction } from "./scenes/Act1_Introduction";
import { Act2_DepartureNormal } from "./scenes/Act2_DepartureNormal";
import { Act3_FirstAnomaly } from "./scenes/Act3_FirstAnomaly";
import { Act4_TemperatureBreach } from "./scenes/Act4_TemperatureBreach";
import { Act5_SealCompromised } from "./scenes/Act5_SealCompromised";
import { Act6_AutomatedResponse } from "./scenes/Act6_AutomatedResponse";
import { Act7_Impact } from "./scenes/Act7_Impact";

export function StoryStage() {
  const isDesktop = useIsDesktop();
  if (!isDesktop) return <DemoMobileFallback />;
  return <DemoFullStage />;
}

function DemoFullStage() {
  const player = useStoryPlayer();
  const [inspecting, setInspecting] = useState(false);

  // Auto-pause story while the inspector is open so the dump matches the frame
  // the user is looking at.
  useEffect(() => {
    if (inspecting && player.isPlaying) player.pause();
  }, [inspecting, player]);

  // Allow "i" keyboard shortcut to toggle.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      if (e.key === "i" || e.key === "I") {
        e.preventDefault();
        setInspecting((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const SceneComponents = [
    Act1_Introduction,
    Act2_DepartureNormal,
    Act3_FirstAnomaly,
    Act4_TemperatureBreach,
    Act5_SealCompromised,
    Act6_AutomatedResponse,
    Act7_Impact,
  ];

  const Current = SceneComponents[player.currentActIndex] ?? Act1_Introduction;
  const sceneKey = player.acts[player.currentActIndex]?.id ?? "act-0";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-bg">
      <ProgressRail player={player} />

      <div className="relative h-screen w-full">
        {/* Persistent map backdrop. Mounts once, fades in/out per act. */}
        <MapBackdrop player={player} />

        <AnimatePresence mode="wait">
          <motion.div
            key={sceneKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-10"
          >
            <SceneErrorBoundary onFallback={() => player.next()}>
              <Current elapsed={player.elapsedInAct} />
            </SceneErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </div>

      <Link
        href="/"
        aria-label="Back to landing"
        className="group fixed left-6 top-5 z-40 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[12px] font-medium text-fg backdrop-blur-md elevation transition-colors hover:bg-white"
      >
        <ChevronLeft
          className="size-3.5 transition-transform group-hover:-translate-x-0.5"
          strokeWidth={1.75}
        />
        Back
      </Link>

      <ActHeader player={player} />
      <CaptionStrip player={player} />
      <ReplayCard player={player} />
      <StoryControls
        player={player}
        onInspect={() => setInspecting((v) => !v)}
        inspecting={inspecting}
      />
      <KeyboardHints />
      <InspectorPanel
        open={inspecting}
        onClose={() => setInspecting(false)}
        player={player}
      />
    </div>
  );
}
