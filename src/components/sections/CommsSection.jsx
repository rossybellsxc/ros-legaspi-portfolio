import React, { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  HiOutlineCheck,
  HiOutlineClipboardCopy,
  HiOutlineMail,
  HiOutlineStatusOnline,
} from "react-icons/hi";
import { PROFILE } from "../../data/portfolioData";
import SectionHeader from "../ui/SectionHeader";

const CommsSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="comms" className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeader
          code="SEC-05"
          planet="DEEP SPACE RELAY"
          title="Open Comms & Connect"
          subtitle="Looking for a full-stack or AI integrations engineer for your next mission? Open a channel below—I'm open to remote and hybrid opportunities."
        />

        <div className="hud-card overflow-hidden p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Direct Transmission */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <HiOutlineStatusOnline className="text-sm animate-pulse" />
                SIGNAL ACTIVE · {PROFILE.workMode}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Let&apos;s build something stellar together.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Whether it&apos;s a full-stack web application, an AI/RAG integration, a
                browser extension prototype, or an engineering team role—feel free to reach
                out directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-5 py-3 font-display text-sm font-semibold text-space-950 shadow-glow-cyan transition hover:scale-[1.02] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <HiOutlineMail className="text-lg" />
                  Send Transmission
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-space-800/80 px-4 py-3 font-mono text-xs text-cyan-200 transition hover:border-cyan-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copied ? (
                    <>
                      <HiOutlineCheck className="text-base text-emerald-400" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <HiOutlineClipboardCopy className="text-base" />
                      {PROFILE.email}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Relay Channels */}
            <div className="space-y-3 lg:col-span-5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-cyan-400/20 bg-space-800/70 p-4 transition hover:border-cyan-400/50 hover:bg-space-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-400/15 text-lg text-cyan-300">
                    <FaLinkedinIn />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      LinkedIn
                    </p>
                    <p className="font-mono text-xs text-slate-400">
                      /in/rosuello-vincent-legaspi
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-cyan-300">CONNECT →</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-cyan-400/20 bg-space-800/70 p-4 transition hover:border-cyan-400/50 hover:bg-space-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-400/15 text-lg text-indigo-300">
                    <FaGithub />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      GitHub
                    </p>
                    <p className="font-mono text-xs text-slate-400">
                      @rossybellsxc
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-indigo-300">EXPLORE →</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommsSection;
