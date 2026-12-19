export type SoundKind =
  | "click"
  | "navTick"
  | "toggleDark"
  | "toggleLight"
  | "confirm";

const SFX_STORAGE_KEY = "safwan-sfx";
const SFX_EVENT = "safwan-sfx-change";
const MASTER_GAIN = 10;

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(SFX_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SFX_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Ignore storage errors in restricted environments
  }
  window.dispatchEvent(new Event(SFX_EVENT));
}

export function toggleSound(): boolean {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  if (next) {
    playSound("click");
  }
  return next;
}

export function subscribeSound(callback: () => void): () => void {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === SFX_STORAGE_KEY) callback();
  };
  window.addEventListener(SFX_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(SFX_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function scheduleTone(
  ctx: AudioContext,
  options: {
    startAt: number;
    duration: number;
    startFreq: number;
    endFreq: number;
    gain: number;
    type?: OscillatorType;
  },
) {
  const {
    startAt,
    duration,
    startFreq,
    endFreq,
    gain,
    type = "triangle",
  } = options;

  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, startAt);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(40, endFreq),
    startAt + duration,
  );

  // Fast attack + exponential decay eliminates audio popping
  amp.gain.setValueAtTime(0.0001, startAt);
  amp.gain.linearRampToValueAtTime(
    Math.min(1, gain * MASTER_GAIN),
    startAt + 0.002,
  );
  amp.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(startAt);
  osc.stop(startAt + duration + 0.005);
}

export function playSound(kind: SoundKind = "click"): void {
  if (typeof window === "undefined") return;
  if (!isSoundEnabled()) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (kind) {
    case "click":
      // Crisp 15ms mechanical micro-switch tick
      scheduleTone(ctx, {
        startAt: now,
        duration: 0.015,
        startFreq: 1350,
        endFreq: 460,
        gain: 0.055,
        type: "triangle",
      });
      break;

    case "navTick":
      // Tight 11ms rotary-dial detent tick for section & nav links
      scheduleTone(ctx, {
        startAt: now,
        duration: 0.011,
        startFreq: 1650,
        endFreq: 680,
        gain: 0.042,
        type: "triangle",
      });
      break;

    case "toggleDark":
      // Deeper mechanical relay click (lights off)
      scheduleTone(ctx, {
        startAt: now,
        duration: 0.022,
        startFreq: 620,
        endFreq: 230,
        gain: 0.06,
        type: "sine",
      });
      break;

    case "toggleLight":
      // Brighter shutter tick (lights on)
      scheduleTone(ctx, {
        startAt: now,
        duration: 0.018,
        startFreq: 860,
        endFreq: 1380,
        gain: 0.05,
        type: "triangle",
      });
      break;

    case "confirm":
      // Subtle 2-step confirmation micro-tick (copy / submit)
      scheduleTone(ctx, {
        startAt: now,
        duration: 0.014,
        startFreq: 880,
        endFreq: 760,
        gain: 0.045,
        type: "sine",
      });
      scheduleTone(ctx, {
        startAt: now + 0.048,
        duration: 0.016,
        startFreq: 1320,
        endFreq: 1180,
        gain: 0.048,
        type: "sine",
      });
      break;
  }
}
