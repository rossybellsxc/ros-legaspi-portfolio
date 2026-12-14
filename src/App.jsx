import React, { useMemo } from "react";
import Footer from "./components/layout/Footer";
import MissionHud from "./components/layout/MissionHud";
import CommsSection from "./components/sections/CommsSection";
import FlightLogSection from "./components/sections/FlightLogSection";
import LaunchpadHero from "./components/sections/LaunchpadHero";
import MissionsSection from "./components/sections/MissionsSection";
import OriginSection from "./components/sections/OriginSection";
import SystemsSection from "./components/sections/SystemsSection";
import FlightPathTracker from "./components/space/FlightPathTracker";
import StarfieldBackground from "./components/space/StarfieldBackground";
import { NAV_STATIONS } from "./data/portfolioData";
import { useScrollProgress } from "./hooks/useScrollProgress";

const App = () => {
  const stationIds = useMemo(() => NAV_STATIONS.map((s) => s.id), []);
  const { progress, direction, isThrusting, activeStation } =
    useScrollProgress(stationIds);

  return (
    <div className="relative min-h-screen text-slate-100">
      {/* Multi-layer deep-space starfield & nebula backdrop */}
      <StarfieldBackground progress={progress} />

      {/* Top glassmorphic Mission Control HUD */}
      <MissionHud progress={progress} activeStation={activeStation} />

      {/* Left-side vertical orbital trajectory with scroll-driven Rocket */}
      <FlightPathTracker
        progress={progress}
        direction={direction}
        isThrusting={isThrusting}
        activeStation={activeStation}
      />

      {/* Main planetary sections */}
      <main>
        <LaunchpadHero />
        <OriginSection />
        <FlightLogSection />
        <SystemsSection />
        <MissionsSection />
        <CommsSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
