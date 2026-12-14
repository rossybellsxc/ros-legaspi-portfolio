import React from "react";
import { HiOutlineBadgeCheck, HiOutlineChip } from "react-icons/hi";
import { SKILL_MODULES, VERIFIED_ASSESSMENTS } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const ACCENT_STYLES = {
  cyan: {
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    dot: "bg-cyan-400",
    chip: "border-cyan-400/20 hover:border-cyan-400/45 text-cyan-100",
  },
  violet: {
    badge: "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
    dot: "bg-indigo-400",
    chip: "border-indigo-400/20 hover:border-indigo-400/45 text-indigo-100",
  },
  emerald: {
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-400",
    chip: "border-emerald-400/20 hover:border-emerald-400/45 text-emerald-100",
  },
  amber: {
    badge: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-400",
    chip: "border-amber-400/20 hover:border-amber-400/45 text-amber-100",
  },
};

const SystemsSection = () => {
  return (
    <section id="systems" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeader
          code="SEC-03"
          planet="TECH ARRAY"
          title="Ship Systems & Tech Stack"
          subtitle="Core engineering modules powering full-stack applications, AI/RAG pipelines, and enterprise security workflows."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_MODULES.map((mod) => {
            const style = ACCENT_STYLES[mod.accent] || ACCENT_STYLES.cyan;
            return (
              <article key={mod.id} className="hud-card p-6 sm:p-7">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs ${style.badge}`}
                  >
                    <HiOutlineChip className="text-sm" />
                    {mod.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    ONLINE
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {mod.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {mod.items.map((skill) => (
                    <li
                      key={skill}
                      className={`inline-flex items-center gap-2 rounded-lg border bg-space-800/80 px-3 py-1.5 font-mono text-xs transition ${style.chip}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* LinkedIn Skill Assessments Strip */}
        <div className="hud-card mt-6 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-xl text-emerald-300">
              <HiOutlineBadgeCheck />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                LinkedIn Skill Assessments Passed
              </p>
              <p className="font-mono text-xs text-slate-400">
                Verified technical benchmarks
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {VERIFIED_ASSESSMENTS.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-200"
              >
                ✓ {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemsSection;
