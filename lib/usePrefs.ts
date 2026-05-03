"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
export type Lang = "en" | "id";

const THEME_KEY = "samudra:theme";
const LANG_KEY = "samudra:lang";
const PREFS_EVENT = "samudra:prefs-changed";

function subscribe(cb: () => void) {
  window.addEventListener(PREFS_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(PREFS_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function readTheme(): Theme {
  try {
    const v = window.localStorage.getItem(THEME_KEY);
    return v === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function readLang(): Lang {
  try {
    const v = window.localStorage.getItem(LANG_KEY);
    return v === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    readTheme,
    () => "light",
  );

  // Mirror to <html data-theme="…"> so CSS overrides take effect.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    try {
      window.localStorage.setItem(THEME_KEY, t);
    } catch {}
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  return [theme, setTheme];
}

export function useLang(): [Lang, (l: Lang) => void] {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    try {
      window.localStorage.setItem(LANG_KEY, l);
    } catch {}
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  return [lang, setLang];
}
