"use client";

import { useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Procedural label texture (no external font/image assets): a mono caption
 * drawn on a canvas, used as the slab's top face label.
 */
function makeLabelTexture(title: string, sub: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fffdf6";
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = "#16130e";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 502, 150);
  ctx.fillStyle = "#16130e";
  ctx.font = "700 44px 'JetBrains Mono', monospace";
  ctx.textBaseline = "top";
  ctx.fillText(title.toUpperCase(), 28, 26);
  ctx.font = "400 30px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#c62f08";
  ctx.fillText(sub, 28, 94);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

interface SlabDef {
  title: string;
  sub: string;
  color: string;
  y: number;
}

const SLABS: readonly SlabDef[] = [
  { title: "Frontend", sub: "React · Next.js · TS", color: "#1d39c4", y: 1.05 },
  { title: "Backend API", sub: "Node · Express", color: "#1e7b34", y: 0.35 },
  { title: "Payments · Auth", sub: "Stripe · NextAuth · JWT", color: "#c62f08", y: -0.35 },
  { title: "Databases", sub: "MongoDB · PostgreSQL", color: "#16130e", y: -1.05 },
];

function SlabLayer({ def }: { def: SlabDef }) {
  const texture = useMemo(() => makeLabelTexture(def.title, def.sub), [def.title, def.sub]);
  return (
    <group position={[0, def.y, 0]}>
      <mesh>
        <boxGeometry args={[3.4, 0.42, 2.1]} />
        {/* material order: right, left, top(label), bottom, front, back */}
        <meshStandardMaterial attach="material-0" color={def.color} roughness={0.55} metalness={0.05} />
        <meshStandardMaterial attach="material-1" color={def.color} roughness={0.55} metalness={0.05} />
        <meshStandardMaterial attach="material-2" map={texture} roughness={0.5} metalness={0.02} />
        <meshStandardMaterial attach="material-3" color={def.color} roughness={0.6} metalness={0.05} />
        <meshStandardMaterial attach="material-4" color={def.color} roughness={0.5} metalness={0.05} />
        <meshStandardMaterial attach="material-5" color={def.color} roughness={0.5} metalness={0.05} />
      </mesh>
    </group>
  );
}

function PointerRig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const { pointer } = state;
    target.current.x = pointer.x * 0.55;
    target.current.y = pointer.y * 0.35;
    // Smooth-follow the pointer; settle back to the idle angle when idle.
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.5 + target.current.x, 3.2, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.38 - target.current.y, 3.2, delta);
  });

  return <group ref={group}>{children}</group>;
}

/**
 * Interactive 3D stack: four labelled slabs (Frontend → Backend → Payments/Auth
 * → Databases) that gently float and lean toward the cursor. Decorative —
 * the same information is available as real text beside it.
 */
export function StackScene3D() {
  const reducedMotion = useReducedMotion();

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.6, 7.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
      role="presentation"
      style={{ pointerEvents: "auto" }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <directionalLight position={[-5, 2, -3]} intensity={0.45} color="#ffe45c" />
      <PointerRig>
        {reducedMotion ? (
          <group rotation={[0.38, -0.5, 0]}>
            {SLABS.map((def) => (
              <SlabLayer key={def.title} def={def} />
            ))}
          </group>
        ) : (
          <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.22} floatingRange={[-0.06, 0.1]}>
            {SLABS.map((def) => (
              <SlabLayer key={def.title} def={def} />
            ))}
          </Float>
        )}
      </PointerRig>
    </Canvas>
  );
}
