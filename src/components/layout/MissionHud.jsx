import React, { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { NAV_STATIONS, PROFILE } from "../../data/portfolioData";

const MissionHud = ({ progress, activeStation }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const currentStation =
    NAV_STATIONS.find((s) => s.id === activeStation) || NAV_STATIONS[0];
  const percent = Math.round(progress * 100);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-cyan-400/15 bg-space-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Callsign & Sector Indicator */}
        <a
          href="#launchpad"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 font-mono text-xs font-semibold text-cyan-300 shadow-glow-cyan">
            RV
          </span>
          <div className="leading-tight">
            <p className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
              {PROFILE.callsign}
            </p>
            <p className="font-mono text-[11px] text-slate-400">
              {currentStation.code} // {currentStation.planet}
            </p>
          </div>
        </a>

        {/* Desktop Waypoint Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_STATIONS.map((station) => {
            const isActive = activeStation === station.id;
            return (
              <a
                key={station.id}
                href={`#${station.id}`}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? "border border-cyan-400/35 bg-cyan-400/15 text-cyan-200"
                    : "border border-transparent text-slate-300 hover:bg-space-800/80 hover:text-white"
                }`}
              >
                {station.label}
              </a>
            );
          })}
        </nav>

        {/* Telemetry Readout + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <div
            className="hidden items-center gap-2 rounded-full border border-cyan-400/20 bg-space-900/90 px-3 py-1 font-mono text-xs text-slate-300 sm:flex"
            title="Mission Flight Progress"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>FLIGHT</span>
            <span className="font-semibold text-cyan-300">{percent}%</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/25 bg-space-900/80 text-xl text-cyan-200 transition hover:border-cyan-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden"
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Slim Horizontal Flight Progress Bar (great on mobile & desktop) */}
      <div aria-hidden="true" className="h-[2px] w-full bg-space-800/80">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 transition-all duration-100"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-cyan-400/20 bg-space-950/95 px-5 py-4 backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_STATIONS.map((station) => {
              const isActive = activeStation === station.id;
              return (
                <li key={station.id}>
                  <a
                    href={`#${station.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-sm transition ${
                      isActive
                        ? "border border-cyan-400/35 bg-cyan-400/15 text-cyan-200"
                        : "border border-transparent text-slate-300 hover:bg-space-800/80 hover:text-white"
                    }`}
                  >
                    <span>
                      <span className="mr-2 text-cyan-400">{station.code}</span>
                      {station.label}
                    </span>
                    <span className="text-xs text-slate-400">{station.planet}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default MissionHud;
