"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui";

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
      <Button
        variant="utility"
        size="icon"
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
