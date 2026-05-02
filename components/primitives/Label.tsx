"use client";

import clsx from "clsx";

export function Label({
  children,
  className,
  tone = "muted",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "muted" | "fg" | "danger" | "warning" | "success" | "accent";
}) {
  const toneClass = {
    muted: "text-muted",
    fg: "text-fg",
    danger: "text-danger",
    warning: "text-warning",
    success: "text-success",
    accent: "text-accent",
  }[tone];
  return (
    <span
      className={clsx(
        "tracking-label text-[11px] font-medium uppercase",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}
