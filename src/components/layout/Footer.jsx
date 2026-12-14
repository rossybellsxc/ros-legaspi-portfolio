import React from "react";
import { HiOutlineArrowUp } from "react-icons/hi";
import { PROFILE } from "../../data/portfolioData";

const Footer = () => {
  return (
    <footer className="relative border-t border-cyan-400/15 bg-space-950/70 py-10 backdrop-blur-sm">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            {PROFILE.callsign} // END OF TELEMETRY
          </p>
          <p className="mt-1 text-sm text-slate-400">
            © {new Date().getFullYear()} {PROFILE.fullName}. Crafted with React, Vite & Tailwind CSS.
          </p>
        </div>

        <a
          href="#launchpad"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <HiOutlineArrowUp className="text-sm" />
          Return to Launchpad
        </a>
      </div>
    </footer>
  );
};

export default Footer;
