"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export function CTA() {
  return (
    <section className="relative w-full overflow-hidden border-t border-border bg-bg-dark text-fg-inverse">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 80% 30%, rgba(168,218,220,0.22), transparent 60%), radial-gradient(50% 60% at 10% 90%, rgba(244,162,97,0.18), transparent 60%)",
        }}
      />
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-start gap-10 px-5 py-16 md:px-8 md:py-24 lg:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[18ch] text-[clamp(48px,6vw,96px)] font-bold leading-[0.95] tracking-display"
        >
          See it happen
          <br />
          <span className="font-light text-ocean">
            in four minutes.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[60ch] text-[clamp(18px,1.4vw,22px)] font-light tracking-subhead text-fg-inverse/70 leading-[1.5]"
        >
          A vaccine shipment leaves Surabaya bound for Makassar. Mid-voyage,
          something goes wrong. Watch how the contract responds, before the
          ship even arrives.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-4"
        >
          <Link
            href="/demo"
            className="group inline-flex items-center gap-2 rounded-full bg-fg-inverse px-6 py-3.5 text-[15px] font-medium text-fg transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play
              className="size-4 translate-x-[1px]"
              strokeWidth={1.5}
              fill="currentColor"
            />
            Start the demo
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </Link>
          <span className="text-[13px] font-light text-fg-inverse/50">
            ~4 minutes · auto-plays · keyboard controls
          </span>
        </motion.div>
      </div>
    </section>
  );
}
