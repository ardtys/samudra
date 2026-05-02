"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

type Props = {
  from?: number;
  to: number;
  duration?: number; // ms
  delay?: number; // ms
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
};

export function HeroNumber({
  from = 0,
  to,
  duration = 1200,
  delay = 0,
  decimals = 0,
  suffix = "",
  prefix = "",
  className,
}: Props) {
  const [value, setValue] = useState(from);

  useEffect(() => {
    let raf = 0;
    let cancelled = false;
    const startTimer = window.setTimeout(() => {
      const startTs = performance.now();
      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - startTs) / duration);
        // ease-out-expo. At t=0 the produced value is exactly `from`, so the
        // first painted frame doubles as the reset to the start value.
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setValue(from + (to - from) * eased);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      cancelAnimationFrame(raf);
    };
  }, [from, to, duration, delay]);

  const display =
    decimals === 0
      ? Math.round(value).toLocaleString("en-US")
      : value.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });

  return (
    <span
      className={clsx(
        "tabular tracking-display font-bold leading-[1]",
        className,
      )}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
