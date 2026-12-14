import React from "react";
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import { MISSIONS } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const MissionsSection = () => {
  return (
    <section id="missions" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeader
          code="SEC-04"
          planet="R&D OUTPOST"
          title="Featured Missions & R&D"
          subtitle="Selected explorations in AI/RAG integrations, browser extensions, and interactive full-stack engineering."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {MISSIONS.map((mission) => (
            <article
              key={mission.id}
              className="hud-card group flex flex-col justify-between p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-amber-300">
                    {mission.code}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                      mission.status === "Live Mission"
                        ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                        : "border-amber-400/30 bg-amber-400/10 text-amber-200"
                    }`}
                  >
                    {mission.status}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white transition group-hover:text-cyan-300">
                  {mission.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {mission.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {mission.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-700/90 bg-space-800/80 px-2 py-0.5 font-mono text-[11px] text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-cyan-400/15 pt-4">
                {mission.repoUrl && (
                  <a
                    href={mission.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <FaGithub className="text-sm" />
                    Source
                  </a>
                )}
                {mission.liveUrl && (() => {
                  const isExternal = mission.liveUrl.startsWith("http");
                  return (
                    <a
                      href={mission.liveUrl}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <HiOutlineExternalLink className="text-sm" />
                      {isExternal ? "Live App" : "Preview"}
                    </a>
                  );
                })()}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionsSection;
