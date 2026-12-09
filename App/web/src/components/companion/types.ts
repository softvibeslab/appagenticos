import type { RefObject } from "react";
import type { CompanionLod, CompanionVariant, LodPreference } from "./lod";
import type { ExpressionInput, VisemeInput } from "./expressions";

export type CompanionAnimation = "idle" | "wave";

export type CompanionAvatarProps = {
  className?: string;
  /** Accessible name. The canvas itself is hidden from the accessibility tree. */
  label?: string;
  /** `idle` loops Idle. `wave` loops Wave. Default `idle`. */
  animation?: CompanionAnimation;
  /** Play Wave once after load, then return to Idle. Ignored while `animation` is `wave`. */
  greet?: boolean;
  /** Increment to play Wave once more. Ignored with reduced motion. */
  waveSignal?: number;
  expression?: ExpressionInput;
  /** One viseme at a time. Unknown ids are ignored. */
  viseme?: VisemeInput | null;
  /**
   * 0–1 loudness. Opens the jaw when there is no viseme and no explicit `jawOpen`.
   * Pass `undefined` when no audio source is connected.
   */
  audioLevel?: number;
  /**
   * Sampled every frame. Use this instead of `audioLevel` when the level changes
   * at display rate, so the page does not re-render on each sample.
   * Wins over `audioLevel` while the ref is passed.
   */
  audioLevelRef?: RefObject<number | undefined>;
  /** `base` picks a LOD. `staff` always loads the LOD0 outfit with the badge and halo. */
  variant?: CompanionVariant;
  /** `auto` reads viewport, device memory, cores and Save-Data, then downloads one GLB. */
  lod?: LodPreference;
  onReady?: (info: { lod: CompanionLod; variant: CompanionVariant }) => void;
  onWaveEnd?: () => void;
};

export const CLIP_IDLE = "Idle";
export const CLIP_WAVE = "Wave";
/** Idle frame with a smile and open eyes (blink peaks later, near 1.75s). */
export const IDLE_STILL_TIME = 0.5;
