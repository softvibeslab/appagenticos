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
 * Idle loop, Wave loop, or a frozen smile. Does not play the one-shot greeting:
 * that restarts only when its own token changes, not when this clip changes.
 */
export function syncBaseClip(input: {
  mixer: AnimationMixer;
  clips: AnimationClip[];
  root: Object3D;
  animation: CompanionAnimation;
  reducedMotion: boolean;
  invalidate: () => void;
}): () => void {
  const idle = actionFor(input.mixer, input.clips, input.root, CLIP_IDLE);
  const wave = actionFor(input.mixer, input.clips, input.root, CLIP_WAVE);
  if (!idle || !wave) return () => {};
  input.mixer.stopAllAction();

  if (input.reducedMotion) {
    holdStill(idle, input.mixer);
    input.invalidate();
    return () => {
      idle.paused = false;
      idle.stop();
    };
  }

  if (input.animation === "wave") {
    loop(wave, 0.25);
    input.mixer.update(0);
    return () => {
      wave.stop();
    };
  }

  loop(idle, 0.25);
  input.mixer.update(0);
  return () => {
    idle.stop();
  };
}

/** True only the first time this token should play. The ref lives above the keyed model. */
export function claimGreeting(played: { current: number }, token: number, allow: boolean): boolean {
  if (!allow || token === 0 || played.current === token) return false;
  played.current = token;
  return true;
}

/** Play Wave once, then hand the body back to Idle. Cleanup stops the clip; it does not pretend to fade. */
export function playGreetingWave(input: {
  mixer: AnimationMixer;
  clips: AnimationClip[];
  root: Object3D;
  onWaveEnd: () => void;
}): () => void {
  const idle = actionFor(input.mixer, input.clips, input.root, CLIP_IDLE);
  const wave = actionFor(input.mixer, input.clips, input.root, CLIP_WAVE);
  if (!idle || !wave) return () => {};

  wave.reset();
  wave.setLoop(LoopOnce, 1);
  wave.clampWhenFinished = true;
  wave.paused = false;
  wave.fadeIn(0.2).play();
  idle.fadeOut(0.2);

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
    wave.stop();
  };
}
