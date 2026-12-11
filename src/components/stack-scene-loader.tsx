"use client";

import dynamic from "next/dynamic";

/**
 * 3D scene is client-only and code-split: it loads after the page paints,
 * never blocking first content (fallback keeps the hero stable meanwhile).
 * The static text list beside it carries the same information for no-JS,
 * touch-only and reduced-motion users.
 */
export const StackSceneLoader = dynamic(
  () => import("./stack-scene-3d").then((m) => m.StackScene3D),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-full items-center justify-center font-mono text-[0.8rem] tracking-[0.1em] uppercase opacity-60"
      >
        Loading evidence…
      </div>
    ),
  },
);
