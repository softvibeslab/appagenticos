"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { CompanionError, CompanionFallback } from "./CompanionFallback";
import type { CompanionAvatarProps } from "./types";

function loadCompanion() {
  return import("./CompanionAvatar").then((mod) => mod.CompanionAvatar);
}

function createCompanion() {
  return dynamic(loadCompanion, { ssr: false, loading: () => <CompanionFallback /> });
}

const initialCompanion = createCompanion();

type BoundaryProps = { onError: () => void; children: ReactNode };
type BoundaryState = { failed: boolean };

/** A failed three.js chunk must not take down the greeting around the avatar. */
class ChunkBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

/** Client island. The three.js chunk loads only when this slot is on the page. */
export function CompanionSlot({ className, ...props }: CompanionAvatarProps) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  const [Avatar, setAvatar] = useState(() => initialCompanion);

  return (
    <div className={`min-h-0 ${className ?? "h-full w-full"}`}>
      {failed ? (
        <div className="companion-stage h-full min-h-48 overflow-hidden rounded-[24px] border border-acero">
          <CompanionError
            onRetry={() => {
              // A new lazy boundary retries a rejected chunk import. Created in the click, not during render.
              setAvatar(() => createCompanion());
              setFailed(false);
              setAttempt((value) => value + 1);
            }}
          />
        </div>
      ) : (
        <ChunkBoundary key={attempt} onError={() => setFailed(true)}>
          <Avatar {...props} />
        </ChunkBoundary>
      )}
    </div>
  );
}
