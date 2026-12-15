"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui";
import { playSound } from "@/lib/sound";

const THEME_STORAGE_KEY = "krit-theme";
const THEME_EVENT = "krit-theme-change";

function getSavedTheme(): "light" | "dark" | null {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    return val === "dark" || val === "light" ? val : null;
  } catch {
    return null;
  }
}

function subscribeTheme(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleMediaChange = (e: MediaQueryListEvent) => {
    if (getSavedTheme() === null) {
      document.documentElement.classList.toggle("dark", e.matches);
      callback();
    }
  };

  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) {
      const nextDark =
        e.newValue === "dark" || (e.newValue === null && mediaQuery.matches);
      document.documentElement.classList.toggle("dark", nextDark);
      callback();
    }
  };

  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", handleStorageChange);
  mediaQuery.addEventListener("change", handleMediaChange);

  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", handleStorageChange);
    mediaQuery.removeEventListener("change", handleMediaChange);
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
    playSound(nextDark ? "toggleDark" : "toggleLight");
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
      <Button
        variant="utility"
        size="icon"
        sound={false}
        onClick={handleToggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="shrink-0"
      >
        <Icon
          className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover/btn:scale-105"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </Button>
    );
  }

  return (
    <Button
      variant="utility"
      size="sm"
      sound={false}
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="shrink-0"
    >
      <Icon
        className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover/btn:scale-105"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span>{isDark ? "LIGHT" : "DARK"}</span>
    </Button>
  );
}
