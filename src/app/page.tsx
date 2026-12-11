import { evidenceStats, journey, particulars, profile, projects, skillGroups, summaryParagraphs } from "@/content/portfolio";
import { Highlight } from "@/components/highlight";
import { ProjectCard } from "@/components/project-card";
import { StackExplorer } from "@/components/stack-explorer";
import { StackSceneLoader } from "@/components/stack-scene-loader";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";

const heroStackRows = [
  { term: "Frontend", value: "React · Next.js · TS" },
  { term: "Backend", value: "Node · Express" },
  { term: "Real-time", value: "Socket.IO" },
  { term: "Payments", value: "Stripe" },
  { term: "Auth", value: "NextAuth · JWT" },
  { term: "Data", value: "MongoDB · PostgreSQL" },
] as const;

function SectionHead({ no, title }: { no: string; title: string }) {
  return (
    <div className="mb-3 flex flex-wrap items-end gap-[18px]">
      <span className="rotate-[-2deg] bg-ink px-3 py-1.5 font-mono text-[0.85rem] font-bold text-case-yellow">{no}</span>
      <h2 className="font-display text-[clamp(2.1rem,5vw,3.4rem)] uppercase">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="top">
      {/* ================= HERO ================= */}
      <div className="relative pt-[74px] pb-[30px]">
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <span className="inline-block rotate-[-2deg] rounded-lg border-[3px] border-case-blue bg-case-blue/[0.06] px-4 py-[7px] font-mono text-[0.8rem] font-bold tracking-[0.06em] text-case-blue uppercase">
            Case file №001 — subject at large in Cairo
          </span>

          <div className="mt-[26px] grid items-start gap-[52px] min-[941px]:grid-cols-[1.25fr_0.75fr]">
            <div>
              <h1 className="font-display text-[clamp(3.4rem,10.5vw,8.2rem)] uppercase">
                Ahmed
                <span className="text-outline block">Mostafa</span>
              </h1>
              <p className="mt-[26px] max-w-[560px] text-[clamp(1.15rem,2.4vw,1.5rem)] font-medium">
                Junior full-stack developer. <mark className="bg-case-yellow px-1.5 text-ink">Exhibit A: everything on this page actually runs.</mark>{" "}
                React · Next.js · TypeScript · Node.js — from database schema to deployed UI.
              </p>
              <span className="mt-[18px] inline-block rotate-[-2deg] font-hand text-[1.55rem] text-case-red">
                no filler adjectives — every claim below has a live link ↘
              </span>
              <div className="mt-[30px] flex flex-wrap gap-4">
                <a
                  href="#exhibits"
                  className="inline-flex min-h-[52px] rotate-[-0.6deg] items-center gap-2 border-[3px] border-ink bg-case-red px-7 py-3 text-base font-bold text-case-cream no-underline shadow-hard transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-case-red-bright hover:shadow-hard-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  Inspect the evidence ↓
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-[52px] rotate-[0.6deg] items-center gap-2 border-[3px] border-ink bg-ink px-7 py-3 text-base font-bold text-paper no-underline shadow-hard transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-md active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  Open for interviews ↗
                </a>
              </div>
            </div>

            <figure className="polaroid relative rotate-[2.5deg] border-[3px] border-ink bg-card p-5 pb-3.5 shadow-hard-lg transition-transform duration-300 hover:rotate-0">
              <span aria-hidden="true" className="absolute -top-4 left-1/2 z-[2] h-[30px] w-[30px] -translate-x-1/2 rounded-full border-[3px] border-ink bg-case-red-bright shadow-[2px_3px_0_rgba(22,19,14,0.35)]" />
              <div className="relative h-[300px] overflow-hidden bg-ink">
                <span className="absolute top-3 left-4 z-[2] font-mono text-[0.68rem] font-bold tracking-[0.1em] whitespace-nowrap text-case-yellow uppercase">
                  Fig. 1 — The stack, deployed 3×
                </span>
                {/* Live 3D stack (client-only, code-split). Labels are drawn in-scene;
                    the visually-hidden list below carries the same facts as text. */}
                <div className="absolute inset-0">
                  <StackSceneLoader />
                </div>
                <ul className="sr-only">
                  {heroStackRows.map((row) => (
                    <li key={row.term}>
                      {row.term}: {row.value}
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption className="pt-3 text-center font-hand text-[1.45rem] text-ink">
                the whole stack, held together by one developer
              </figcaption>
            </figure>
          </div>

          <div className="mt-14 grid grid-cols-2 border-[3px] border-ink bg-card shadow-hard-md min-[941px]:grid-cols-4" aria-label="Verified facts from the CV">
            {evidenceStats.map((stat, i) => (
              <div
                key={stat.label}
                className={
                  "relative border-ink p-[22px] " +
                  (i % 2 === 0 ? "border-r-[2.5px] " : "") +
                  (i < 2 ? "border-b-[2.5px] min-[941px]:border-b-0 " : "") +
                  (i === 1 ? "min-[941px]:border-r-[2.5px]" : "") +
                  (i === 2 ? "min-[941px]:border-r-[2.5px]" : "")
                }
              >
                <span className="absolute top-3 right-3 rotate-[6deg] rounded-[5px] border-2 border-case-blue px-1.5 py-0.5 font-mono text-[0.6rem] font-bold text-case-blue uppercase">
                  Verified
                </span>
                <b className="block font-display text-[clamp(1.7rem,3.4vw,2.5rem)] leading-none">{stat.value}</b>
                <span className="font-mono text-[0.76rem] tracking-[0.05em] uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= SUBJECT SUMMARY ================= */}
      <section id="summary" className="pt-[92px]" aria-labelledby="summary-heading">
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <Reveal>
            <div id="summary-heading">
              <SectionHead no="SUBJECT" title="Who is he?" />
            </div>
            <p className="mb-10 max-w-[640px] text-[1.08rem]">
              Recent CS graduate, Cairo-based. Comfortable owning a feature end-to-end — and every line below can be checked
              against the exhibits.
            </p>
            <div className="grid gap-[26px] min-[941px]:grid-cols-[1.15fr_0.85fr]">
              <div className="border-[3px] border-ink bg-card p-8 shadow-hard-md">
                <h3 className="mb-[18px] border-b-[2.5px] border-ink pb-3 font-mono text-[0.82rem] tracking-[0.12em] uppercase">Summary of record</h3>
                {summaryParagraphs.map((paragraph, i) => (
                  <p key={i} className="mb-4 text-[1.04rem] last:mb-0">
                    <Highlight text={paragraph} />
                  </p>
                ))}
              </div>
              <div className="border-[3px] border-ink bg-card p-8 shadow-hard-md">
                <h3 className="mb-[18px] border-b-[2.5px] border-ink pb-3 font-mono text-[0.82rem] tracking-[0.12em] uppercase">Subject particulars</h3>
                <ul className="list-none">
                  {particulars.map((item) => (
                    <li key={item.term} className="flex justify-between gap-[18px] border-b-[1.5px] border-dashed border-ink/30 py-[11px] text-[0.97rem] last:border-b-0">
                      <span className="pt-[3px] font-mono text-[0.8rem] font-bold tracking-wide text-case-red uppercase">{item.term}</span>
                      <b className="text-right">{item.value}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= STACK EXPLORER + INVENTORY ================= */}
      <section id="stack" className="pt-[92px]" aria-labelledby="stack-heading">
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <Reveal>
            <div id="stack-heading">
              <SectionHead no="FORENSICS" title="Interrogate the stack" />
            </div>
            <p className="mb-10 max-w-[640px] text-[1.08rem]">
              Don&apos;t take the skills list&apos;s word for it. <mark className="bg-case-yellow px-1 text-ink">Pick a layer — I&apos;ll show you which exhibits prove it.</mark>
            </p>

            <StackExplorer />

            <div className="mt-[26px] grid gap-[26px] min-[721px]:grid-cols-2 min-[941px]:grid-cols-3">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className={
                    "relative border-[3px] border-ink bg-card p-[26px] " +
                    (group.core ? "shadow-[7px_7px_0_0_var(--color-case-red)]" : "shadow-hard")
                  }
                >
                  <span
                    className={
                      "absolute -top-3.5 right-[18px] border-[2.5px] border-ink px-2.5 py-1 font-mono text-[0.68rem] font-bold tracking-[0.06em] uppercase " +
                      (group.core ? "bg-case-yellow" : "bg-paper")
                    }
                  >
                    {group.stamp}
                  </span>
                  <h3 className="mb-1 text-[1.25rem] font-bold">{group.title}</h3>
                  <p className="mb-4 text-[0.92rem] text-ink-faint">{group.note}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={
                          "border-2 border-ink px-2.5 py-1 font-mono text-[0.8rem] " +
                          (skill.proven ? "bg-case-yellow font-bold" : "bg-paper")
                        }
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= EXHIBITS ================= */}
      <section id="exhibits" className="pt-[92px]" aria-labelledby="exhibits-heading">
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <Reveal>
            <div id="exhibits-heading">
              <SectionHead no="EXHIBITS A–C" title="The evidence" />
            </div>
            <p className="mb-10 max-w-[640px] text-[1.08rem]">
              Three deployed applications. Each one: live demo, public source, working payments or real-time plumbing.{" "}
              <mark className="bg-case-yellow px-1 text-ink">Click through and check my work.</mark>
            </p>

            <div className="flex flex-col gap-11">
              {projects.map((project, i) => (
                <ProjectCard key={project.exhibit} project={project} tilt={i % 2 === 0 ? -0.7 : 0.7} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= JOURNEY ================= */}
      <section id="journey" className="pt-[92px]" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <Reveal>
            <div id="journey-heading">
              <SectionHead no="TIMELINE" title="Chain of custody" />
            </div>
            <p className="mb-10 max-w-[640px] text-[1.08rem]">
              Where the subject has been — internship, degree, training. In order, no gaps padded.
            </p>

            <ol className="ml-3.5 list-none border-l-4 border-ink">
              {journey.map((entry) => (
                <li
                  key={entry.title}
                  className="relative mb-[30px] ml-[34px] max-w-[760px] border-[3px] border-ink bg-card p-[26px] shadow-hard last:mb-0 min-[721px]:px-[30px]"
                >
                  <span aria-hidden="true" className="absolute top-[26px] -left-[44px] h-6 w-6 rounded-full border-[3.5px] border-ink bg-case-yellow max-[720px]:-left-[36px]" />
                  <span className="mb-2.5 inline-block bg-ink px-2.5 py-1 font-mono text-[0.78rem] font-bold tracking-[0.05em] text-case-yellow uppercase">
                    {entry.date}
                  </span>
                  <h3 className="mb-2 text-[1.35rem] font-bold">{entry.title}</h3>
                  {entry.bullets ? (
                    <ul className="mt-2 ml-5 list-disc text-ink-soft">
                      {entry.bullets.map((bullet, i) => (
                        <li key={i} className="mb-1.5">
                          <Highlight text={bullet} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-ink-soft">{entry.body}</p>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <div id="contact" className="mt-[110px] bg-ink pb-[70px] text-paper">
        <Marquee
          highlighted
          items={["Case status: open for interviews", "Junior full-stack roles", "React · Next.js · Node.js", "Cairo → remote-ready", "Reply by email"]}
        />
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <Reveal className="pt-[66px] text-center">
            <span className="inline-block rotate-[-2deg] rounded-lg border-[3px] border-case-yellow bg-case-yellow/[0.08] px-4 py-[7px] font-mono text-[0.8rem] font-bold tracking-[0.06em] text-case-yellow uppercase">
              Verdict requested
            </span>
            <h2 className="mt-[26px] font-display text-[clamp(2.4rem,7vw,5rem)] uppercase">
              Close the case:
              <span className="text-outline-paper block">hire the subject.</span>
            </h2>
            <p className="mx-auto mt-6 mb-[34px] max-w-[560px] text-[1.08rem] text-[#cfc6ae]">
              Seeking a junior full-stack role owning real tickets under senior mentorship. Fastest channel: email. Evidence
              is above — the interviews, hopefully, are next.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[52px] items-center gap-2 border-[3px] border-case-yellow bg-case-yellow px-7 py-3 text-base font-bold text-ink no-underline shadow-hard-yellow transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
              >
                Email the subject ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 border-[3px] border-paper bg-transparent px-7 py-3 text-base font-bold text-paper no-underline transition-colors hover:bg-white/10"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 border-[3px] border-paper bg-transparent px-7 py-3 text-base font-bold text-paper no-underline transition-colors hover:bg-white/10"
              >
                GitHub ↗
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <p className="mt-8 font-mono text-[0.82rem] text-[#9b917b]">
              {profile.email} · {profile.location}
            </p>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
