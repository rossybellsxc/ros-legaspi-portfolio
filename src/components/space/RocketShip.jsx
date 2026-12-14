import React from "react";

const RocketShip = ({ direction = "down", isThrusting = false, className = "w-10 h-14" }) => {
  // Default SVG points UP; rotate 180deg when descending down the journey
  const rotationClass = direction === "down" ? "rotate-180" : "rotate-0";

  return (
    <div
      className={`relative flex items-center justify-center transition-transform duration-300 ease-out ${rotationClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_12px_rgba(56,189,248,0.55)]"
      >
        {/* Outer thruster plume */}
        <path
          d="M24 62 L32 88 L40 62 Z"
          fill="url(#flameOuter)"
          className={`origin-[32px_62px] transition-all duration-150 ${
            isThrusting ? "scale-y-125 opacity-100 animate-thruster" : "scale-y-75 opacity-70"
          }`}
        />
        {/* Inner hot thruster core */}
        <path
          d="M28 62 L32 78 L36 62 Z"
          fill="#fef3c7"
          className={`origin-[32px_62px] transition-all duration-150 ${
            isThrusting ? "scale-y-115 opacity-100" : "scale-y-75 opacity-75"
          }`}
        />

        {/* Left & Right Stabilizer Fins */}
        <path
          d="M20 44 L9 60 L21 57 Z"
          fill="#6366f1"
          stroke="#38bdf8"
          strokeWidth="1.2"
        />
        <path
          d="M44 44 L55 60 L43 57 Z"
          fill="#6366f1"
          stroke="#38bdf8"
          strokeWidth="1.2"
        />

        {/* Rocket Fuselage */}
        <path
          d="M32 4 C42 16 45 31 44 56 L39 62 H25 L20 56 C19 31 22 16 32 4 Z"
          fill="url(#hullGrad)"
          stroke="#7dd3fc"
          strokeWidth="1.5"
        />

        {/* Nose Cone Accent */}
        <path
          d="M32 4 C36.5 9.5 39.5 15.5 41.2 21 H22.8 C24.5 15.5 27.5 9.5 32 4 Z"
          fill="#38bdf8"
        />

        {/* Cockpit Viewport */}
        <circle
          cx="32"
          cy="34"
          r="6.5"
          fill="#050816"
          stroke="#38bdf8"
          strokeWidth="2"
        />
        <circle cx="30" cy="32" r="2" fill="#bae6fd" opacity="0.85" />

        {/* Engine Nozzle */}
        <rect x="26" y="59" width="12" height="5" rx="2" fill="#334155" />

        <defs>
          <linearGradient id="hullGrad" x1="32" y1="4" x2="32" y2="62" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f8fafc" />
            <stop offset="0.55" stopColor="#cbd5e1" />
            <stop offset="1" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="flameOuter" x1="32" y1="62" x2="32" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="0.45" stopColor="#f59e0b" />
            <stop offset="1" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default RocketShip;
