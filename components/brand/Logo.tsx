"use client";

import Image from "next/image";
import clsx from "clsx";

// The brand mark: a navy ocean wave with a discrete signal point at the end.
// Rendered as Next/Image so it stays crisp at every density.
export function LogoMark({
  size = 40,
  className,
  tone = "default",
}: {
  size?: number;
  className?: string;
  tone?: "default" | "inverse";
}) {
  return (
    <Image
      src="/samudra-logo.png"
      alt=""
      width={size}
      height={size}
      priority
      className={clsx(
        "shrink-0 object-contain",
        // Inverts the navy mark to white for placement on dark surfaces.
        tone === "inverse" && "[filter:brightness(0)_invert(1)]",
        className,
      )}
      aria-hidden
    />
  );
}

export function Wordmark({
  className,
  size = "md",
  tone = "default",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "default" | "inverse";
}) {
  const textSize =
    size === "sm"
      ? "text-[15px]"
      : size === "lg"
        ? "text-[22px]"
        : "text-[17px]";
  const markSize = size === "sm" ? 30 : size === "lg" ? 52 : 40;
  const textColor = tone === "inverse" ? "text-fg-inverse" : "text-fg";
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2.5",
        textColor,
        className,
      )}
    >
      <LogoMark size={markSize} tone={tone} />
      <span
        className={clsx(
          "font-medium tracking-tight leading-none",
          textSize,
        )}
      >
        Samudra
      </span>
    </span>
  );
}
