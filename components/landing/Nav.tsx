"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, Menu, X, Play } from "lucide-react";
import { Wordmark } from "../brand/Logo";
import { ThemeToggle, LangToggle } from "./PrefsToggle";
import { useT } from "@/lib/i18n";

export function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#problem", label: t("nav.problem") },
    { href: "#platform", label: t("nav.platform") },
    { href: "#architecture", label: "How it works" },
    { href: "#archipelago", label: t("nav.archipelago") },
    { href: "/playground", label: t("nav.playground") },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock background scroll when drawer is open.
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 w-full border-b border-border/60 bg-bg/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-5 md:h-20 md:px-8">
        <Link
          href="/"
          aria-label="Samudra home"
          className="group inline-flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="md:hidden">
            <Wordmark size="sm" />
          </span>
          <span className="hidden md:inline-block">
            <Wordmark />
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-light text-muted transition-colors hover:text-fg"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <span className="hidden md:inline-flex">
            <LangToggle />
          </span>
          <span className="hidden md:inline-flex">
            <ThemeToggle />
          </span>
          <Link
            href="/demo"
            className="group ml-1 inline-flex items-center gap-1.5 rounded-full bg-fg px-3 py-2 text-[13px] font-medium text-fg-inverse transition-transform hover:scale-[1.02] active:scale-[0.98] md:px-4"
          >
            <span className="hidden sm:inline">{t("nav.watch_demo")}</span>
            <span className="sm:hidden">{t("nav.demo")}</span>
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>

          {/* Hamburger only on mobile */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex size-10 items-center justify-center rounded-full text-fg transition-colors hover:bg-fg/[0.04] md:hidden"
          >
            {open ? (
              <X className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-b border-border bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <nav className="mx-auto flex w-full max-w-[1280px] flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[10px] px-4 py-3 text-[15px] font-medium text-fg transition-colors hover:bg-fg/[0.04]"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-between rounded-[10px] border border-border px-3 py-2">
                <span className="text-[12px] tracking-label uppercase font-medium text-muted">
                  Preferences
                </span>
                <span className="flex items-center gap-1">
                  <LangToggle />
                  <ThemeToggle />
                </span>
              </div>
              <Link
                href="/demo"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-fg px-4 py-3 text-[14px] font-medium text-fg-inverse"
              >
                <Play
                  className="size-3.5 translate-x-px"
                  strokeWidth={1.5}
                  fill="currentColor"
                />
                {t("nav.watch_demo")}
                <ArrowRight className="size-3.5" strokeWidth={1.5} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
