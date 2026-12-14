import React from "react";

const SectionHeader = ({ code, planet, title, subtitle }) => {
  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center gap-3">
        <span className="hud-pill">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          {code} // {planet}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-cyan-400/35 to-transparent" />
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
