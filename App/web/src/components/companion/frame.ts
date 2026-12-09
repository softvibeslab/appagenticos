import type { RefObject } from "react";
import type { AnimationMixer, SkinnedMesh } from "three";
import { applyMorphOverrides, expressionOverrides, type ExpressionInput, type VisemeInput } from "./expressions";

/** One displayed frame. Mutates the face mesh; kept out of the React component so the clip and the overrides stay in one place. */
export function stepCompanionFrame(input: {
  face: SkinnedMesh | null;
  mixer: AnimationMixer;
  delta: number;
  reducedMotion: boolean;
  stillPose: { current: Float32Array | null };
  morphMemory: Map<string, number>;
  expression: ExpressionInput | undefined;
  viseme: VisemeInput | null | undefined;
  audioLevel: number | undefined;
  audioLevelRef: RefObject<number | undefined> | undefined;
}) {
  const influences = input.face?.morphTargetInfluences;
  const dictionary = input.face?.morphTargetDictionary;
  if (!input.reducedMotion) {
    input.mixer.update(Math.min(input.delta, 0.05));
    input.stillPose.current = null;
  } else if (influences) {
    if (!input.stillPose.current) input.stillPose.current = Float32Array.from(influences);
    else {
      for (let index = 0; index < influences.length; index += 1) influences[index] = input.stillPose.current[index] ?? 0;
    }
  }
  if (!dictionary || !influences) return;
  const level = input.audioLevelRef ? input.audioLevelRef.current : input.audioLevel;
  const overrides = expressionOverrides({ expression: input.expression, viseme: input.viseme, audioLevel: level });
  const smoothing = input.reducedMotion ? 1 : 1 - Math.exp(-Math.min(input.delta, 0.05) * 14);
  applyMorphOverrides(dictionary, influences, overrides, input.morphMemory, smoothing);
}
