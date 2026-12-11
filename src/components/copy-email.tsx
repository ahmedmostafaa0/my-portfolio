"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard can be unavailable (permissions/insecure context);
      // the toast still points at the mailto button beside this one.
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2600);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="min-h-[52px] cursor-pointer border-[3px] border-dashed border-[#8a8069] bg-transparent px-6 py-3 font-mono text-[0.88rem] font-bold text-paper transition-colors hover:border-case-yellow hover:text-case-yellow"
      >
        Copy email address
      </button>
      {mounted &&
        createPortal(
          <span
            role="status"
            aria-live="polite"
            aria-hidden={!copied}
            style={{ transform: copied ? "translate(-50%, 0)" : "translate(-50%, 96px)" }}
            className={cn(
              "pointer-events-none fixed bottom-6 left-1/2 z-[100] border-[3px] border-ink bg-case-yellow px-6 py-3 font-mono font-bold text-ink opacity-0 shadow-hard transition-all duration-300",
              copied && "opacity-100",
            )}
          >
            Email copied ✓ — go on, use it.
          </span>,
          document.body,
        )}
    </>
  );
}
