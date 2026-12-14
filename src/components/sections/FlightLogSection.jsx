import React from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { EXPERIENCE } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const FlightLogSection = () => {
  return (
    <section id="flight-log" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeader
          code="SEC-02"
          planet="CAREER NEBULA"
          title="Flight Log & Planetary Stops"
          subtitle="Every role along my orbit—navigating from structured XML publishing and enterprise Java training to SAP Security and Full Stack AI Integrations."
        />

        <div className="relative">
          {/* Vertical Trajectory Connector */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-px bg-gradient-to-b from-cyan-400/60 via-indigo-400/40 to-amber-400/30 sm:left-6"
          />

          <ol className="space-y-8">
            {EXPERIENCE.map((item) => (
              <li key={item.id} className="relative pl-14 sm:pl-16">
                {/* Planet Waypoint Node */}
                <div
                  aria-hidden="true"
                  className={`absolute left-1.5 top-6 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${item.planetColor} shadow-glow-cyan sm:left-2.5 sm:h-8 sm:w-8`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-space-950/75" />
                </div>

                {/* Mission Card */}
                <article className="hud-card p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-cyan-300">
                          {item.stationCode} // {item.planetName}
                        </span>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            CURRENT ORBIT
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-cyan-200">
                        {item.company}{" "}
                        <span className="font-normal text-slate-400">
                          · {item.employmentType}
                        </span>
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs font-medium text-slate-200">
                        {item.period}
                      </p>
                      <p className="mt-1 flex items-center gap-1 font-mono text-xs text-slate-400 sm:justify-end">
                        <HiOutlineLocationMarker className="shrink-0 text-cyan-400" />
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-cyan-400/20 bg-space-800/80 px-2.5 py-1 font-mono text-xs text-cyan-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default FlightLogSection;
