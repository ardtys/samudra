"use client";

import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Label } from "../primitives/Label";
import { HeroNumber } from "../primitives/HeroNumber";

export function Act7_Impact({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  const without = [
    { label: "Discovery time", value: "36 hours · at port arrival" },
    { label: "Insurance claim", value: "14–60 days · manual investigation" },
    {
      label: "Vaccine wastage",
      value: "12,000 doses · public health impact",
    },
    { label: "Liability disputes", value: "courts · months of delay" },
    { label: "Trust loss", value: "irreparable" },
  ];

  const withTwin = [
    { label: "Discovery time", value: "47 minutes · real-time" },
    { label: "Insurance payout", value: "instant · automatic" },
    {
      label: "Replacement triggered",
      value: "within hours",
    },
    { label: "Liability resolved", value: "cryptographic evidence" },
    { label: "Trust", value: "provable, not promised" },
  ];

  return (
    <div className="relative h-full w-full bg-bg">
      <AnimatePresence>
        {t < 5 && (
          <motion.div
            key="opener"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Label className="text-fg">Without Samudra</Label>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t >= 5 && t < 28 && (
          <motion.div
            key="comparison"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center px-20 py-16"
          >
            <div className="grid w-full max-w-[1100px] grid-cols-2 gap-10">
              <ComparisonCol
                title="Without Samudra"
                tone="muted"
                rows={without}
                animateDelay={0}
              />
              <ComparisonCol
                title="With Samudra"
                tone="accent"
                rows={withTwin}
                animateDelay={0.4}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t >= 18 && t < 38 && (
          <motion.div
            key="hero-number"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={clsx(
              "absolute left-1/2 -translate-x-1/2 text-center",
              t < 28 ? "bottom-32" : "top-1/2 -translate-y-1/2",
            )}
          >
            <HeroNumber
              from={0}
              to={47}
              duration={1600}
              decimals={0}
              className="text-[clamp(80px,12vw,160px)] text-fg"
              suffix=" minutes"
            />
            <p className="mt-2 text-[20px] font-light tracking-subhead text-muted">
              from anomaly to automated resolution.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {t >= 28 && (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex flex-col items-center justify-center px-20 text-center"
          >
            <p className="text-[clamp(28px,3.4vw,48px)] font-light tracking-subhead text-fg leading-[1.2]">
              In an archipelago of 17,000 islands,
            </p>
            <p className="mt-2 text-[clamp(36px,5vw,72px)] font-bold tracking-display text-fg leading-[1]">
              trust travels faster than ships.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Brand footer — hidden once the ReplayCard (which appears at t>=42)
          takes over the bottom region. */}
      <AnimatePresence>
        {t >= 38 && t < 41 && (
          <motion.div
            key="footer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute bottom-28 left-1/2 -translate-x-1/2 text-center"
          >
            <div className="text-[20px] font-medium text-fg">Samudra</div>
            <div className="mt-1 text-[14px] font-light text-muted">
              Built for Indonesia. Built for trust. Built on-chain.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ComparisonCol({
  title,
  tone,
  rows,
  animateDelay,
}: {
  title: string;
  tone: "muted" | "accent";
  rows: { label: string; value: string }[];
  animateDelay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: animateDelay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            "size-2 rounded-full",
            tone === "accent" ? "bg-accent" : "bg-muted-light",
          )}
        />
        <span
          className={clsx(
            "text-[11px] tracking-label uppercase font-medium",
            tone === "accent" ? "text-accent" : "text-muted",
          )}
        >
          {title}
        </span>
      </div>
      <div className="flex flex-col">
        {rows.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, x: tone === "accent" ? 8 : -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.6,
              delay: animateDelay + i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border-t border-border py-3 first:border-t-0"
          >
            <div className="text-[12px] tracking-label uppercase font-medium text-muted">
              {r.label}
            </div>
            <div
              className={clsx(
                "mt-1 text-[18px]",
                tone === "accent"
                  ? "font-medium text-fg"
                  : "font-light text-muted",
              )}
            >
              {r.value}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
