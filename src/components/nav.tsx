"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { profile } from "@/content/portfolio";

const links = [
  { href: "#summary", label: "Subject", id: "summary" },
  { href: "#stack", label: "The Stack", id: "stack" },
  { href: "#exhibits", label: "Exhibits", id: "exhibits" },
  { href: "#journey", label: "Chain of Custody", id: "journey" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const link of links) {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper">
      <div className="relative mx-auto flex min-h-[66px] max-w-[1180px] items-center justify-between gap-4 px-[22px]">
        <a
          href="#top"
          className="border-[2.5px] border-ink bg-case-yellow px-3 py-1.5 font-mono text-[0.95rem] font-bold shadow-hard-sm transition-transform hover:-translate-x-px hover:-translate-y-px"
        >
          FILE_001 // A.MOSTAFA
        </a>

        <button
          type="button"
          className="ml-auto flex h-11 w-[46px] shrink-0 cursor-pointer items-center justify-center border-[2.5px] border-ink bg-paper text-xl shadow-hard-sm min-[721px]:hidden"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav aria-label="Primary" className="max-[720px]:contents">
          <ul
            id="primary-nav"
            className={cn(
              "absolute top-full right-0 left-0 flex-col gap-0.5 border-b-[3px] border-ink bg-paper px-[18px] pt-3 pb-[18px]",
              "min-[721px]:static min-[721px]:flex min-[721px]:flex-row min-[721px]:items-center min-[721px]:gap-1.5 min-[721px]:border-b-0 min-[721px]:bg-transparent min-[721px]:p-0",
              open ? "flex" : "hidden min-[721px]:flex",
            )}
          >
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={activeId === link.id ? "true" : undefined}
                  className={cn(
                    "block px-3 py-3 text-[1.05rem] font-bold no-underline hover:bg-case-yellow min-[721px]:py-2 min-[721px]:text-[0.95rem]",
                    activeId === link.id && "shadow-[inset_0_-4px_0_0_var(--color-case-red)]",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 block border-[2.5px] border-ink bg-case-red px-4 py-3 text-center font-bold text-case-cream no-underline shadow-hard-sm transition-colors hover:bg-ink hover:text-case-yellow min-[721px]:mt-0 min-[721px]:ml-2 min-[721px]:inline-block min-[721px]:px-4 min-[721px]:py-2"
                style={{ transform: "rotate(-1.5deg)" }}
              >
                Hire the subject
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <span className="sr-only">Portfolio of {profile.name}, {profile.role}, based in {profile.location}.</span>
    </header>
  );
}
