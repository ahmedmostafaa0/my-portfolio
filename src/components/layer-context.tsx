"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { LayerKey } from "@/content/portfolio";

interface LayerState {
  /** Currently interrogated layer, or null when showing every exhibit. */
  active: LayerKey | null;
  setActive: (key: LayerKey | null) => void;
}

const LayerContext = createContext<LayerState>({ active: null, setActive: () => {} });

export function LayerProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<LayerKey | null>(null);
  const value = useMemo(() => ({ active, setActive }), [active]);
  return <LayerContext.Provider value={value}>{children}</LayerContext.Provider>;
}

export function useLayer(): LayerState {
  return useContext(LayerContext);
}
