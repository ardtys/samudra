"use client";

import clsx from "clsx";
import { motion } from "framer-motion";

export function Divider({
  className,
  vertical = false,
}: {
  className?: string;
  vertical?: boolean;
}) {
  return (
    <div
      className={clsx(
        "bg-border",
        vertical ? "h-full w-px" : "h-px w-full",
        className,
      )}
    />
  );
}

export function DrawingLine({
  className,
  delay = 0,
  duration = 1.2,
}: {
  className?: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformOrigin: "center" }}
      className={clsx("h-px bg-fg/40", className)}
    />
  );
}
