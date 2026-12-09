/** One file per visit. The base GLBs share skeleton, clips and morph targets. */
export type CompanionLod = "high" | "medium" | "low";

export type CompanionVariant = "base" | "staff";

export const COMPANION_MODELS: Record<CompanionLod, string> = {
  high: "/models/compa/compa_v2.glb",
  medium: "/models/compa/compa_v2_lod1.glb",
  low: "/models/compa/compa_v2_lod2.glb",
};

/** Staff outfit only ships as LOD0 (badge + floating Halo bone). */
export const COMPANION_STAFF_MODEL = "/models/compa/compa_v2_staff.glb";

export function companionModelUrl(variant: CompanionVariant, lod: CompanionLod): string {
  if (variant === "staff") return COMPANION_STAFF_MODEL;
  return COMPANION_MODELS[lod];
}

export type LodPreference = "auto" | CompanionLod;

export type LodSignals = {
  preference?: LodPreference;
  viewportWidth: number;
  /** `navigator.deviceMemory`, in GB, when the browser exposes it. */
  deviceMemoryGb?: number;
  hardwareConcurrency?: number;
  saveData?: boolean;
};

/**
 * Pick a single LOD before download. Explicit preference wins. Otherwise
 * save-data, a narrow viewport, or a modest device steps down.
 */
export function selectCompanionLod(signals: LodSignals): CompanionLod {
  if (signals.preference && signals.preference !== "auto") return signals.preference;
  if (signals.saveData) return "low";

  const width = signals.viewportWidth;
  const cores = signals.hardwareConcurrency ?? 8;
  const memory = signals.deviceMemoryGb;

  if (width < 480 || cores <= 2 || (memory !== undefined && memory <= 2)) return "low";
  if (width < 1024 || (memory !== undefined && memory <= 4)) return "medium";
  return "high";
}

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

export function readLodSignals(preference: LodPreference = "auto"): LodSignals {
  const nav = navigator as NavigatorWithHints;
  return {
    preference,
    viewportWidth: window.innerWidth,
    deviceMemoryGb: nav.deviceMemory,
    hardwareConcurrency: navigator.hardwareConcurrency,
    saveData: Boolean(nav.connection?.saveData),
  };
}
