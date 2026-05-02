"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export function HeroText({
  children,
  className,
  delay = 0,
  weight = 700,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  weight?: 300 | 500 | 700;
}) {
  const weightClass =
    weight === 300 ? "font-light" : weight === 500 ? "font-medium" : "font-bold";
  return (
    <motion.h1
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={clsx(
        "tracking-display leading-[1] text-[clamp(56px,8vw,120px)]",
        weightClass,
        className,
      )}
    >
      {children}
    </motion.h1>
  );
}

export function SubheadText({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "tracking-subhead font-light text-[clamp(22px,2.4vw,36px)] leading-[1.2] text-fg",
        className,
      )}
    >
      {children}
    </motion.p>
  );
}

export function BodyText({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "font-light text-[18px] leading-[1.6] text-fg",
        className,
      )}
    >
      {children}
    </motion.p>
  );
}
