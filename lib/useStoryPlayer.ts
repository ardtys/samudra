"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { acts, getActStartTime, totalDuration } from "@/lib/story";

export type PlayerState = {
  currentActIndex: number;
  elapsedInAct: number;
  isPlaying: boolean;
  totalElapsed: number;
};

export type PlayerControls = {
  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  restart: () => void;
  seekToAct: (index: number) => void;
};

export type StoryPlayer = PlayerState &
  PlayerControls & {
    acts: typeof acts;
    totalDuration: number;
  };

// Resolves a ?act=N permalink into a 0-based index. Only safe to call on
// the client — guarded by `typeof window` so any accidental SSR call returns
// the default. Initial state is always 0 so the prerendered HTML matches the
// first client render; the deep-link is applied in a mount effect below.
function readUrlActIndex(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = new URLSearchParams(window.location.search).get("act");
    if (raw == null) return 0;
    const n = parseInt(raw, 10);
    if (Number.isNaN(n)) return 0;
    return Math.max(0, Math.min(acts.length - 1, n - 1));
  } catch {
    return 0;
  }
}

export function useStoryPlayer(autoStartDelayMs = 600): StoryPlayer {
  const [currentActIndex, setCurrentActIndex] = useState(0);
  const [elapsedInAct, setElapsedInAct] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number | null>(null);
  const actIndexRef = useRef(0);
  const elapsedRef = useRef(0);
  const playingRef = useRef(false);
  const startedRef = useRef(false);

  // Keep refs in sync with state for the rAF loop.
  useEffect(() => {
    actIndexRef.current = currentActIndex;
  }, [currentActIndex]);
  useEffect(() => {
    elapsedRef.current = elapsedInAct;
  }, [elapsedInAct]);
  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  // Tick is held in a ref so the self-recursive rAF call can reach it without
  // a forward-reference. Updated in an effect to satisfy react-hooks/refs.
  const tickRef = useRef<(now: number) => void>(() => {});
  useEffect(() => {
    tickRef.current = (now: number) => {
      if (!playingRef.current) {
        lastTickRef.current = null;
        rafRef.current = null;
        return;
      }
      if (lastTickRef.current == null) lastTickRef.current = now;
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;

      let idx = actIndexRef.current;
      let el = elapsedRef.current + dt;

      // Advance through acts if we overflow.
      while (idx < acts.length && el >= acts[idx].duration) {
        el -= acts[idx].duration;
        idx += 1;
      }

      if (idx >= acts.length) {
        // End of story. Pin to end of last act.
        idx = acts.length - 1;
        el = acts[idx].duration;
        actIndexRef.current = idx;
        elapsedRef.current = el;
        setCurrentActIndex(idx);
        setElapsedInAct(el);
        playingRef.current = false;
        setIsPlaying(false);
        rafRef.current = null;
        lastTickRef.current = null;
        return;
      }

      actIndexRef.current = idx;
      elapsedRef.current = el;
      setCurrentActIndex(idx);
      setElapsedInAct(el);

      rafRef.current = requestAnimationFrame((t) => tickRef.current(t));
    };
  });

  const startLoop = useCallback(() => {
    if (rafRef.current != null) return;
    lastTickRef.current = null;
    rafRef.current = requestAnimationFrame((t) => tickRef.current(t));
  }, []);

  const play = useCallback(() => {
    if (playingRef.current) return;
    playingRef.current = true;
    setIsPlaying(true);
    startLoop();
  }, [startLoop]);

  const pause = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    lastTickRef.current = null;
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) pause();
    else play();
  }, [pause, play]);

  const seekToAct = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(acts.length - 1, index));
    actIndexRef.current = clamped;
    elapsedRef.current = 0;
    setCurrentActIndex(clamped);
    setElapsedInAct(0);
    lastTickRef.current = null;
  }, []);

  const next = useCallback(() => {
    seekToAct(actIndexRef.current + 1);
  }, [seekToAct]);

  const prev = useCallback(() => {
    if (elapsedRef.current > 2000) {
      elapsedRef.current = 0;
      setElapsedInAct(0);
      lastTickRef.current = null;
      return;
    }
    seekToAct(actIndexRef.current - 1);
  }, [seekToAct]);

  const restart = useCallback(() => {
    seekToAct(0);
    play();
  }, [play, seekToAct]);

  // Auto-start on mount. URL deep-link `?act=N` is applied here (not at
  // useState init) so the SSR/initial-render output stays consistent with
  // the client and we avoid React hydration mismatches.
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const urlIdx = readUrlActIndex();
    if (urlIdx > 0) {
      actIndexRef.current = urlIdx;
      // Updating state inside an effect is intentional here: this is a
      // one-shot post-hydration sync with an external system (the URL).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentActIndex(urlIdx);
    }
    const id = window.setTimeout(() => play(), autoStartDelayMs);
    return () => window.clearTimeout(id);
  }, [autoStartDelayMs, play]);

  // Mirror current act to the URL so links can be shared. Skipped during the
  // very first render so we don't clobber a deep-link before the auto-start
  // effect has read it.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!startedRef.current) return;
    const url = new URL(window.location.href);
    url.searchParams.set("act", String(currentActIndex + 1));
    window.history.replaceState({}, "", url);
  }, [currentActIndex]);

  // Cleanup on unmount.
  useEffect(() => {
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        restart();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, restart, toggle]);

  const totalElapsed = getActStartTime(currentActIndex) + elapsedInAct;

  return {
    currentActIndex,
    elapsedInAct,
    isPlaying,
    totalElapsed,
    acts,
    totalDuration,
    play,
    pause,
    toggle,
    next,
    prev,
    restart,
    seekToAct,
  };
}
