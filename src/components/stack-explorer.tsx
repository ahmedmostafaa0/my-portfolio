"use client";

import { cn } from "@/lib/cn";
import { useLayer } from "./layer-context";
import { layers, stackLayersClearMessage, type LayerKey } from "@/content/portfolio";

const DEFAULT_KEY: LayerKey = "frontend";

/**
 * "Interrogate the stack": picking a layer describes it, lists the exhibits
 * that prove it, and highlights those project cards (others dim) via context.
 */
export function StackExplorer() {
  const { active, setActive } = useLayer();
  const currentKey = active ?? DEFAULT_KEY;
  const current = layers.find((l) => l.key === currentKey) ?? layers[0];

  function select(key: LayerKey) {
    setActive(key);
  }

  function clear() {
    setActive(null);
  }

  return (
    <div className="border-[3px] border-ink bg-ink text-paper shadow-hard-red">
      <div className="flex flex-wrap items-baseline justify-between gap-2.5 px-5 pt-[26px] min-[721px]:px-[30px]">
        <h3 className="font-display text-[clamp(1.3rem,3vw,1.9rem)] uppercase">Pick a layer ↓</h3>
        <span className="font-mono text-[0.76rem] tracking-[0.08em] text-case-yellow uppercase">
          Exhibits will highlight below
        </span>
      </div>

      <div className="flex flex-wrap gap-2.5 px-5 pt-[22px] min-[721px]:px-[30px]" role="group" aria-label="Choose a technology layer">
        {layers.map((layer) => {
          const isActive = layer.key === currentKey;
          return (
            <button
              key={layer.key}
              type="button"
              onClick={() => select(layer.key)}
              aria-pressed={isActive}
              className={cn(
                "min-h-[46px] cursor-pointer border-[2.5px] border-paper bg-transparent px-[18px] py-2.5 font-mono text-[0.85rem] font-bold text-paper transition-colors hover:bg-white/15",
                isActive && "border-case-yellow bg-case-yellow text-ink hover:bg-case-yellow",
              )}
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      <div className="min-h-[132px] px-5 pt-[22px] pb-[30px] min-[721px]:px-[30px]">
        <p className="mb-4 max-w-[640px] text-[1.15rem]" aria-live="polite">
          {active === null ? stackLayersClearMessage : current.detail}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {(active === null ? [] : current.evidence).map((item) => (
            <span
              key={item}
              className="border-2 border-dashed border-case-yellow px-3 py-1.5 font-mono text-[0.8rem] text-case-yellow"
            >
              {item}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={clear}
          className="mt-2 min-h-10 cursor-pointer border-none bg-transparent px-0.5 py-1.5 font-mono text-[0.8rem] text-[#9b917b] underline hover:text-paper"
        >
          ↺ clear highlight — show all exhibits
        </button>
      </div>
    </div>
  );
}
