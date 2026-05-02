"use client";

import clsx from "clsx";
import type { StoryPlayer } from "@/lib/useStoryPlayer";
import { getActStartTime } from "@/lib/story";

export function ProgressRail({ player }: { player: StoryPlayer }) {
  const pct = Math.min(
    100,
    (player.totalElapsed / player.totalDuration) * 100,
  );

  return (
    <div className="fixed left-0 right-0 top-0 z-50 select-none">
      <div className="relative h-[2px] w-full bg-border">
        <div
          className="h-full bg-accent"
          style={{
            width: `${pct}%`,
            transition: "width 80ms linear",
          }}
        />
      </div>
      <div className="pointer-events-none absolute left-0 right-0 top-0">
        {player.acts.map((act, idx) => {
          const left =
            (getActStartTime(idx) / player.totalDuration) * 100;
          const reached = idx <= player.currentActIndex;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => player.seekToAct(idx)}
              aria-label={`Jump to ${act.title}`}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: "1px" }}
            >
              <span
                className={clsx(
                  "block size-1.5 rounded-full transition-colors",
                  reached ? "bg-accent" : "bg-border",
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
