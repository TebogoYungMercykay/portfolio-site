import { ThemeMode } from "@/types";

const STORAGE_KEY = "default_theme";

/** Runs in <head> before paint so the stored theme never flashes. */
export const themeBootScript = `try{var t=localStorage.getItem("${STORAGE_KEY}");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}document.documentElement.classList.add("js")`;

export function getCurrentTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function applyTheme(mode: ThemeMode): void {
  document.documentElement.dataset.theme = mode;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* storage unavailable: the theme still applies for this visit */
  }
}
