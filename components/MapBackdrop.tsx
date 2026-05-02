"use client";

import { motion } from "framer-motion";
import { VoyageMap } from "./map/VoyageMap";
import { voyageStateFor } from "@/lib/storyTiming";
import type { StoryPlayer } from "@/lib/useStoryPlayer";

// One persistent map instance for the whole demo. Visibility fades based on
// which act is on screen. Avoids reloading tiles on every act transition.
export function MapBackdrop({ player }: { player: StoryPlayer }) {
  const act = player.acts[player.currentActIndex];
  const { hour, showDeviation, visible } = voyageStateFor(
    act?.id,
    player.elapsedInAct,
  );

  return (
    <motion.div
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden={!visible}
    >
      <VoyageMap hour={hour} showDeviation={showDeviation} />
    </motion.div>
  );
}
