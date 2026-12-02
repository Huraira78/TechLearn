"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { STORAGE_KEYS, THEMES, type Theme } from "@/lib/constants";
import styles from "./ThemeToggle.module.scss";

const DARK_QUERY = "(prefers-color-scheme: dark)";

function readTheme(): Theme {
  const attr = document.documentElement.dataset.theme;
  if (attr === THEMES.light || attr === THEMES.dark) return attr;
  return window.matchMedia(DARK_QUERY).matches ? THEMES.dark : THEMES.light;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const mql = window.matchMedia(DARK_QUERY);
  mql.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    mql.removeEventListener("change", onChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);
  const next = theme === THEMES.dark ? THEMES.light : THEMES.dark;

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // Storage unavailable (private mode); the theme still applies for this visit.
    }
  }

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {theme === THEMES.dark ? <Sun aria-hidden size={20} /> : <Moon aria-hidden size={20} />}
    </button>
  );
}
