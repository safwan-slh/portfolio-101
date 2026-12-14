"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { CornerBrackets } from "@/components/ui";

const THEME_STORAGE_KEY = "krit-theme";
const THEME_EVENT = "krit-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot(): boolean {
  return false;
}

interface ThemeToggleProps {
  variant?: "desktop" | "mobile";
}

export function ThemeToggle({ variant = "desktop" }: ThemeToggleProps) {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function handleToggle() {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const Icon = isDark ? Sun : Moon;

  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="group relative inline-flex items-center justify-center p-1.5 bg-surface text-on-surface hover:bg-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring shrink-0"
      >
        <CornerBrackets size="sm" tone="outline" hoverPrimary />
        <Icon
          className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:scale-105"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface font-mono text-label-sm text-on-surface uppercase hover:bg-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring shrink-0"
    >
      <CornerBrackets size="sm" tone="outline" hoverPrimary />
      <Icon
        className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:scale-105"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span>{isDark ? "LIGHT" : "DARK"}</span>
    </button>
  );
}
