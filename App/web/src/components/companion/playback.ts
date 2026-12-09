import {
  AnimationMixer,
  LoopOnce,
  LoopRepeat,
  type AnimationAction,
  type AnimationClip,
  type Object3D,
} from "three";
import { CLIP_IDLE, CLIP_WAVE, IDLE_STILL_TIME, type CompanionAnimation } from "./types";

function actionFor(mixer: AnimationMixer, clips: AnimationClip[], root: Object3D, name: string): AnimationAction | null {
  const clip = clips.find((item) => item.name === name);
  return clip ? mixer.clipAction(clip, root) : null;
}

function loop(action: AnimationAction, fade: number) {
  action.reset();
  action.setLoop(LoopRepeat, Infinity);
  action.clampWhenFinished = false;
  action.paused = false;
  action.fadeIn(fade).play();
}

/** Pose the smile frame and stop there. Idle's blink peaks later, so 0.5s is eyes-open. */
function holdStill(action: AnimationAction, mixer: AnimationMixer) {
  action.reset();
  action.setLoop(LoopRepeat, Infinity);
  action.clampWhenFinished = false;
  action.paused = false;
  action.play();
  action.time = IDLE_STILL_TIME;
  mixer.update(0);
  action.paused = true;
}

/**
 * Skeleton playback for one mounted model. Morph targets are applied separately
 * so a caller can override the clip's blink and smile.
 */
export function syncPlayback(input: {
  mixer: AnimationMixer;
  clips: AnimationClip[];
  root: Object3D;
  animation: CompanionAnimation;
  reducedMotion: boolean;
  waveToken: number;
  invalidate: () => void;
  onWaveEnd: () => void;
}): () => void {
  const idle = actionFor(input.mixer, input.clips, input.root, CLIP_IDLE);
  const wave = actionFor(input.mixer, input.clips, input.root, CLIP_WAVE);
  if (!idle || !wave) return () => {};
  input.mixer.stopAllAction();

  if (input.reducedMotion) {
    wave.stop();
    holdStill(idle, input.mixer);
    input.invalidate();
    return () => {
      idle.paused = false;
      idle.stop();
    };
  }

  if (input.animation === "wave") {
    idle.fadeOut(0.2);
    loop(wave, 0.25);
    input.mixer.update(0);
    return () => {
      wave.fadeOut(0.2);
    };
  }

  loop(idle, 0.25);
  if (input.waveToken === 0) {
    input.mixer.update(0);
    return () => {
      idle.fadeOut(0.2);
    };
  }

  wave.reset();
  wave.setLoop(LoopOnce, 1);
  wave.clampWhenFinished = true;
  wave.paused = false;
  wave.fadeIn(0.2).play();
  idle.fadeOut(0.2);
  input.mixer.update(0);

  let active = true;
  const onFinished = (event: { action: AnimationAction }) => {
    if (!active || event.action !== wave) return;
    loop(idle, 0.25);
    wave.fadeOut(0.25);
    input.onWaveEnd();
  };
  input.mixer.addEventListener("finished", onFinished);
  return () => {
    active = false;
    input.mixer.removeEventListener("finished", onFinished);
  };
}
