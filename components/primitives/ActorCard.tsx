"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import type { Actor } from "@/types/story";
import { Label } from "./Label";
import { HashDisplay } from "./HashDisplay";

export function ActorCard({
  actor,
  delay = 0,
  className,
}: {
  actor: Actor;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "flex flex-col gap-2 rounded-[12px] border border-border bg-white px-6 py-5 elevation",
        className,
      )}
    >
      <Label tone="muted">{actor.role}</Label>
      <div className="text-[20px] font-medium tracking-subhead text-fg">
        {actor.name}
      </div>
      <div className="text-[14px] font-light text-muted">
        {actor.description}
      </div>
      <div className="mt-1">
        <HashDisplay hash={actor.walletAddress} lead={6} tail={4} />
      </div>
    </motion.div>
  );
}
