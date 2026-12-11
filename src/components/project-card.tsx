"use client";

import { useLayer } from "./layer-context";
import { Highlight } from "./highlight";
import { cn } from "@/lib/cn";
import type { Project } from "@/content/portfolio";

const btnBase =
  "inline-flex min-h-[52px] items-center gap-2 border-[3px] border-ink px-7 py-3 text-base font-bold no-underline shadow-hard transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

/**
 * One exhibit card. Dims (grayscale + faded) while the stack explorer is
 * interrogating a layer this project doesn't prove.
 */
export function ProjectCard({ project, tilt = 0 }: { project: Project; tilt?: number }) {
  const { active } = useLayer();
  const dimmed = active !== null && !project.layers.includes(active);

  return (
    <article
      data-exhibit={project.exhibit}
      className={cn(
        "relative grid gap-[42px] border-[3px] border-ink bg-card p-8 shadow-hard-lg transition-all duration-300 hover:!rotate-0 hover:-translate-y-[3px] hover:shadow-[14px_14px_0_0_var(--color-ink)] min-[941px]:grid-cols-[0.9fr_1.1fr] min-[941px]:p-11",
        dimmed && "opacity-30 grayscale",
      )}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* washi tape */}
      <span
        aria-hidden="true"
        className="absolute -top-[17px] left-1/2 z-[2] h-[30px] w-[130px] -translate-x-1/2 bg-case-yellow/75"
        style={{
          transform: "translateX(-50%) rotate(-2deg)",
          borderLeft: "2px dashed rgba(22,19,14,.25)",
          borderRight: "2px dashed rgba(22,19,14,.25)",
        }}
      />

      <div
        className={cn(
          "relative flex min-h-[270px] items-center justify-center overflow-hidden border-[3px] border-ink",
          project.artClass,
        )}
      >
        <span className="absolute top-4 right-4 rotate-[5deg] border-[3px] border-paper bg-ink/25 px-2.5 py-1 font-mono text-[0.72rem] font-bold tracking-[0.05em] text-paper">
          LIVE ✓ VERIFIED
        </span>
        <span aria-hidden="true" className="text-outline-light font-display text-[clamp(4.5rem,9vw,7.5rem)] leading-none">
          {project.exhibit}
        </span>
        <span className="absolute bottom-3.5 left-4 bg-ink px-2.5 py-1 font-mono text-[0.72rem] tracking-[0.06em] text-paper uppercase">
          {project.artLabel}
        </span>
      </div>

      <div>
        <h3 className="font-display text-[clamp(1.6rem,3.2vw,2.3rem)] uppercase">{project.name}</h3>
        <p className="mb-4 font-hand text-[1.5rem] text-case-red">{project.tagline}</p>

        <ul className="mb-5 ml-[22px] list-disc">
          {project.bullets.map((bullet, i) => (
            <li key={i} className="mb-2 text-[1.02rem]">
              <Highlight text={bullet} />
            </li>
          ))}
        </ul>

        <div className="mb-6 flex flex-wrap gap-2 font-mono text-[0.78rem]">
          {project.technologies.map((tech) => (
            <span key={tech} className="border-2 border-ink bg-paper2 px-2.5 py-1">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3.5">
          <a className={cn(btnBase, "bg-case-red text-case-cream hover:bg-case-red-bright")} href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Open live demo ↗
          </a>
          <a className={cn(btnBase, "bg-card hover:bg-case-yellow")} href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            Read the code ↗
          </a>
        </div>
      </div>
    </article>
  );
}
