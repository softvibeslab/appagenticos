/** Morph targets authored on `Compa_Face` (ARKit names, extra mouth shapes, Oculus visemes). */
export const VISEMES = ["sil", "PP", "FF", "TH", "DD", "kk", "CH", "SS", "nn", "RR", "aa", "E", "I", "O", "U"] as const;

export type VisemeId = (typeof VISEMES)[number];

/** How open the jaw is for each viseme, before the caller's weight. */
const VISEME_JAW: Record<VisemeId, number> = {
  sil: 0,
  PP: 0.04,
  FF: 0.14,
  TH: 0.2,
  DD: 0.26,
  kk: 0.32,
  CH: 0.28,
  SS: 0.1,
  nn: 0.18,
  RR: 0.3,
  aa: 0.72,
  E: 0.4,
  I: 0.22,
  O: 0.55,
  U: 0.34,
};

/** Idle and Wave raise the outer brows to this weight at a full smile. */
export const SMILE_BROW = 0.8;

export type ExpressionInput = {
  /** 0–1. Drives the smile and, at 0.8× that weight, the outer brows. Omit to keep the clip. */
  smile?: number;
  /** 0–1. Drives both eye blinks. Omit to keep the clip's blinks. */
  blink?: number;
  /** 0–1. Wins over visemes and `audioLevel`. */
  jawOpen?: number;
};

export type VisemeInput = {
  /** `aa`, `viseme_aa`, `PP`, `sil`, … */
  id: string;
  /** 0–1. Defaults to 1. */
  weight?: number;
};

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

/** Accepts `aa` or `viseme_aa`, case-insensitive. Unknown ids return null. */
export function canonicalViseme(id: string): VisemeId | null {
  const bare = id.trim().toLowerCase().replace(/^viseme_/, "");
  return VISEMES.find((viseme) => viseme.toLowerCase() === bare) ?? null;
}

export function visemeMorphName(id: VisemeId): string {
  return `viseme_${id}`;
}

/**
 * Channels the caller takes over. Anything omitted stays under the playing clip
 * (Idle/Wave already blink and smile). Viseme beats `audioLevel`. `jawOpen` beats both.
 */
export function expressionOverrides(input: {
  expression?: ExpressionInput;
  viseme?: VisemeInput | null;
  audioLevel?: number;
}): Record<string, number> {
  const set: Record<string, number> = {};
  const smile = input.expression?.smile;
  if (smile !== undefined) {
    const weight = clamp01(smile);
    set.mouthSmile = weight;
    set.mouthSmileLeft = weight;
    set.mouthSmileRight = weight;
    set.browOuterUpLeft = weight * SMILE_BROW;
    set.browOuterUpRight = weight * SMILE_BROW;
  }

  const blink = input.expression?.blink;
  if (blink !== undefined) {
    const weight = clamp01(blink);
    set.eyeBlinkLeft = weight;
    set.eyeBlinkRight = weight;
  }

  const visemeId = input.viseme ? canonicalViseme(input.viseme.id) : null;
  const visemeWeight = clamp01(input.viseme?.weight ?? 1);
  if (visemeId) {
    for (const viseme of VISEMES) set[visemeMorphName(viseme)] = 0;
    set[visemeMorphName(visemeId)] = visemeWeight;
  }

  const explicitJaw = input.expression?.jawOpen;
  if (explicitJaw !== undefined) {
    set.jawOpen = clamp01(explicitJaw);
  } else if (visemeId) {
    const jaw = clamp01(VISEME_JAW[visemeId] * visemeWeight);
    set.jawOpen = jaw;
    set.mouthOpen = clamp01(jaw * 0.85);
  } else if (input.audioLevel !== undefined) {
    const level = clamp01(input.audioLevel);
    set.jawOpen = level;
    set.mouthOpen = clamp01(level * 0.75);
  }

  return set;
}

/**
 * Write overrides on top of whatever the clip just stored in `influences`.
 * Smoothing remembers the previous override, because the mixer resets those
 * channels every frame — blending from `influences` would stall around the first step.
 * Names that disappear from `overrides` are left untouched and forgotten, so the
 * clip (or a restored still pose) shows through again.
 */
export function applyMorphOverrides(
  dictionary: Record<string, number> | undefined,
  influences: ArrayLike<number> & { [index: number]: number },
  overrides: Record<string, number>,
  memory: Map<string, number>,
  smoothing: number,
): void {
  if (!dictionary) return;
  const blend = clamp01(smoothing);
  const active = new Set<string>();
  for (const [name, value] of Object.entries(overrides)) {
    const index = dictionary[name];
    if (index === undefined) continue;
    active.add(name);
    const current = memory.has(name) ? memory.get(name)! : (influences[index] ?? 0);
    const next = current + (value - current) * blend;
    memory.set(name, next);
    influences[index] = next;
  }
  for (const name of memory.keys()) {
    if (!active.has(name)) memory.delete(name);
  }
}
