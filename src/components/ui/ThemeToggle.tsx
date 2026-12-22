"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, getCurrentTheme } from "@/lib/theme";
import type { ThemeMode } from "@/types";

/** The theme lives on <html data-theme>; subscribe to it instead of copying it into state. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore<ThemeMode>(subscribe, getCurrentTheme, () => "dark");
  const next: ThemeMode = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      onClick={() => applyTheme(next)}
    >
      <i className={`bx ${theme === "dark" ? "bx-sun" : "bx-moon"}`} aria-hidden="true" />
    </button>
  );
}
