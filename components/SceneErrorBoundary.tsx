"use client";

import React from "react";

type Props = {
  children: React.ReactNode;
  onFallback?: () => void;
};

type State = { hasError: boolean };

export class SceneErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };
  timer: ReturnType<typeof setTimeout> | null = null;

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(err: Error) {
    // Log only. Never disrupt auto-play UX with error UI.
    console.error("[SceneError]", err);
    if (this.props.onFallback) {
      this.timer = setTimeout(() => this.props.onFallback?.(), 2000);
    }
  }

  componentDidUpdate(prev: Props, prevState: State) {
    if (prevState.hasError && !this.state.hasError && this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  componentWillUnmount() {
    if (this.timer) clearTimeout(this.timer);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center text-muted text-[12px] uppercase tracking-label">
          Loading next moment…
        </div>
      );
    }
    return this.props.children;
  }
}
