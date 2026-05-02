"use client";

import clsx from "clsx";
import { useState } from "react";
import { formatHash } from "@/lib/formatters";

export function HashDisplay({
  hash,
  className,
  lead = 6,
  tail = 4,
  prefix,
}: {
  hash: string;
  className?: string;
  lead?: number;
  tail?: number;
  prefix?: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={hash}
      className={clsx(
        "tabular cursor-default font-mono text-[12px] tracking-tight transition-colors",
        hovered ? "text-fg" : "text-muted",
        className,
      )}
    >
      {prefix ? <span className="mr-1">{prefix}</span> : null}
      {formatHash(hash, lead, tail)}
    </span>
  );
}
