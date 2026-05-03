"use client";

import { Sun, Moon } from "lucide-react";
import { useLang, useTheme, type Lang } from "@/lib/usePrefs";

export function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="flex size-9 items-center justify-center rounded-full text-fg/70 transition-colors hover:bg-fg/[0.05] hover:text-fg"
    >
      {theme === "light" ? (
        <Moon className="size-4" strokeWidth={1.5} />
      ) : (
        <Sun className="size-4" strokeWidth={1.5} />
      )}
    </button>
  );
}

export function LangToggle() {
  const [lang, setLang] = useLang();
  const next: Lang = lang === "en" ? "id" : "en";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={`Switch language to ${next === "en" ? "English" : "Bahasa Indonesia"}`}
      className="inline-flex h-9 items-center gap-1 rounded-full px-2.5 font-mono text-[11px] uppercase tracking-label font-medium text-fg/70 transition-colors hover:bg-fg/[0.05] hover:text-fg"
    >
      <span className={lang === "en" ? "text-fg" : "text-muted-light"}>EN</span>
      <span className="text-muted-light">·</span>
      <span className={lang === "id" ? "text-fg" : "text-muted-light"}>ID</span>
    </button>
  );
}
