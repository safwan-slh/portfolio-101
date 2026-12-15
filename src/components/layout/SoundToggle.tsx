"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui";
import { isSoundEnabled, subscribeSound, toggleSound } from "@/lib/sound";

function getServerSoundSnapshot(): boolean {
  return true;
}

interface SoundToggleProps {
  variant?: "desktop" | "mobile";
}

export function SoundToggle({ variant = "desktop" }: SoundToggleProps) {
  const enabled = useSyncExternalStore(
    subscribeSound,
    isSoundEnabled,
    getServerSoundSnapshot,
  );

  const Icon = enabled ? Volume2 : VolumeX;

  if (variant === "mobile") {
    return (
      <Button
        variant="utility"
        size="icon"
        sound={false}
        muted={!enabled}
        onClick={() => toggleSound()}
        aria-label={enabled ? "Mute UI click sounds" : "Enable UI click sounds"}
        aria-pressed={enabled}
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
      muted={!enabled}
      onClick={() => toggleSound()}
      aria-label={enabled ? "Mute UI click sounds" : "Enable UI click sounds"}
      aria-pressed={enabled}
      className="shrink-0"
    >
      <Icon
        className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover/btn:scale-105"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span>{enabled ? "SFX" : "MUTE"}</span>
    </Button>
  );
}
