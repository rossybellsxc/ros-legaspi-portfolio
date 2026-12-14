import React, { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineArrowDown, HiOutlineLocationMarker, HiOutlineMail } from "react-icons/hi";
import { PROFILE } from "../../data/portfolioData";

const LaunchpadHero = () => {
  const [avatarFailed, setAvatarFailed] = useState(false);
  return (
    <section
      id="launchpad"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Mission Briefing Column */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              LAUNCHPAD READY // {PROFILE.workMode.toUpperCase()}
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">
                {PROFILE.nickname}
              </span>
              <span className="mt-2 block text-2xl font-semibold text-slate-200 sm:text-3xl">
                {PROFILE.headline}
              </span>
            </h1>

            <p className="mt-3 font-mono text-sm text-cyan-300/90">
              @ {PROFILE.currentOrg} · {PROFILE.focusTagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.summary}
            </p>

            {/* Primary Mission CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#origin"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3.5 font-display text-sm font-semibold text-space-950 shadow-glow-cyan transition duration-200 hover:scale-[1.02] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Initiate Launch
                <HiOutlineArrowDown className="text-base" />
              </a>

              <a
                href="#comms"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-space-900/75 px-6 py-3.5 font-mono text-sm text-cyan-200 backdrop-blur-md transition duration-200 hover:border-cyan-300 hover:bg-cyan-400/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Open Comms
              </a>

              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-space-900/80 text-lg text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-space-900/80 text-lg text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <FaGithub />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email to Rosuello"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-space-900/80 text-xl text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <HiOutlineMail />
                </a>
              </div>
            </div>

            {/* Compact Telemetry Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-cyan-400/15 bg-space-900/60 p-3.5 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Flight Time
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  {PROFILE.yearsExperience}
                </p>
              </div>
              <div className="rounded-xl border border-cyan-400/15 bg-space-900/60 p-3.5 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Current Orbit
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-cyan-300">
                  {PROFILE.currentOrg}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-cyan-400/15 bg-space-900/60 p-3.5 backdrop-blur-sm sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Home Sector
                </p>
                <p className="mt-1 flex items-center gap-1 font-display text-sm font-semibold text-slate-100">
                  <HiOutlineLocationMarker className="shrink-0 text-cyan-400" />
                  Cavite, PH
                </p>
              </div>
            </div>
          </div>

          {/* Right Orbital Portrait Frame */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              {/* Outer spinning orbit ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-cyan-400/35 animate-orbit-slow"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-glow-cyan" />
              </div>

              {/* Inner reverse orbit ring */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-indigo-400/30 animate-orbit-reverse"
              >
                <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-amber-400 shadow-glow-amber" />
              </div>

              {/* Portrait image */}
              <div className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-full border-2 border-cyan-400/60 bg-space-900 shadow-glow-cyan sm:h-64 sm:w-64">
                {!avatarFailed && PROFILE.avatarUrl ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt="Rosuello Vincent Legaspi portrait"
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-space-800 via-space-900 to-indigo-950 text-center">
                    <span className="font-display text-5xl font-bold tracking-wider text-cyan-300">
                      RV
                    </span>
                    <span className="mt-1 font-mono text-[11px] uppercase tracking-widest text-slate-400">
                      {PROFILE.nickname}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15"
                />
              </div>

              {/* Floating Telemetry Tag */}
              <div className="absolute -bottom-2 rounded-full border border-cyan-400/35 bg-space-900/95 px-4 py-1.5 font-mono text-xs text-cyan-200 shadow-hud backdrop-blur-md">
                {PROFILE.fullName}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LaunchpadHero;
