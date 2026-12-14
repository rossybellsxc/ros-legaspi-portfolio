import React from "react";
import { HiOutlineAcademicCap, HiOutlineSparkles } from "react-icons/hi";
import { ORIGIN } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const OriginSection = () => {
  const { education, story } = ORIGIN;

  return (
    <section id="origin" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeader
          code="SEC-01"
          planet="LUNAR BASE"
          title="Origin & Mission Briefing"
          subtitle="Where the engineering trajectory began—from first lines of HTML/CSS to Computer Engineering and enterprise AI & full-stack systems."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bio / Story Card */}
          <article className="hud-card p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
              <HiOutlineSparkles className="text-base" />
              Commander Log
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Education Orbital Module */}
          <article className="hud-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-300">
                  <HiOutlineAcademicCap className="text-base" />
                  Academy Credentials
                </span>
                <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-200">
                  {education.period}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                {education.school}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {education.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-400">
                {education.location}
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
                {education.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-cyan-400/15 pt-4 font-mono text-xs text-slate-400">
              STATUS: <span className="text-emerald-300">FOUNDATIONS VERIFIED</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default OriginSection;
