"use client";

import dynamic from "next/dynamic";
import { CompanionFallback } from "./CompanionFallback";
import type { CompanionAvatarProps } from "./types";

const CompanionAvatar = dynamic(() => import("./CompanionAvatar").then((mod) => mod.CompanionAvatar), {
  ssr: false,
  loading: () => <CompanionFallback />,
});

/** Client island. The three.js chunk loads only when this slot is on the page. */
export function CompanionSlot({ className, ...props }: CompanionAvatarProps) {
  return (
    <div className={`h-full min-h-0 w-full ${className ?? ""}`}>
      <CompanionAvatar {...props} />
    </div>
  );
}
