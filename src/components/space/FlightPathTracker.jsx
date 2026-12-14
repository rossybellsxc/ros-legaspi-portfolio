import React from "react";
import { NAV_STATIONS } from "../../data/portfolioData";
import RocketShip from "./RocketShip";

const FlightPathTracker = ({ progress, direction, isThrusting, activeStation }) => {
  const clampedPercent = Math.min(Math.max(progress * 100, 0), 100);

  return (
    <aside
      aria-label="Space journey flight path"
      className="fixed left-5 top-24 bottom-10 z-30 hidden w-14 flex-col items-center lg:flex"
    >
      {/* Vertical Orbital Track Container */}
      <div className="relative flex h-full w-full flex-col items-center justify-between py-2">
        {/* Base dashed orbit line */}
        <div
          aria-hidden="true"
          className="absolute inset-y-4 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-slate-700/60"
        />

        {/* Active glowing telemetry trail */}
        <div
          aria-hidden="true"
          className="absolute top-4 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-400 via-indigo-400 to-amber-400 shadow-glow-cyan transition-all duration-100"
          style={{ height: `calc((100% - 2rem) * ${progress})` }}
        />

        {/* Waypoint Planet Nodes */}
        {NAV_STATIONS.map((station, idx) => {
          const isActive = activeStation === station.id;
          const stationProgress = idx / (NAV_STATIONS.length - 1);
          const isReached = progress >= stationProgress - 0.04;

          return (
            <a
              key={station.id}
              href={`#${station.id}`}
              aria-label={`Jump to ${station.label} (${station.planet})`}
              className="group relative z-10 flex items-center justify-center p-2 focus:outline-none"
            >
              <span
                className={`block rounded-full border transition-all duration-300 ${
                  isActive
                    ? "h-4 w-4 scale-110 border-white bg-cyan-300 shadow-glow-cyan"
                    : isReached
                    ? "h-3 w-3 border-cyan-300 bg-cyan-400/80"
                    : "h-2.5 w-2.5 border-slate-500 bg-space-900 group-hover:border-cyan-300"
                }`}
              />
              {/* Hover Telemetry Tooltip */}
              <span className="pointer-events-none absolute left-11 whitespace-nowrap rounded-lg border border-cyan-400/30 bg-space-900/95 px-3 py-1.5 font-mono text-xs text-slate-100 opacity-0 shadow-hud backdrop-blur-md transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-cyan-400">{station.code}</span> · {station.label}
              </span>
            </a>
          );
        })}

        {/* Scroll-Driven Rocket Ship */}
        <div
          className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-100 ease-out"
          style={{
            top: `calc(1rem + (100% - 2rem) * ${clampedPercent / 100})`,
          }}
        >
          <RocketShip
            direction={direction}
            isThrusting={isThrusting}
            className="h-12 w-9"
          />
        </div>
      </div>
    </aside>
  );
};

export default FlightPathTracker;
