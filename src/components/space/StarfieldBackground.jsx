import React, { useMemo } from "react";

// Deterministic pseudo-random generator so star positions are stable across renders
function generateStars(count, seed) {
  const stars = [];
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let i = 0; i < count; i += 1) {
    stars.push({
      id: `${seed}-${i}`,
      left: `${(next() * 100).toFixed(2)}%`,
      top: `${(next() * 100).toFixed(2)}%`,
      size: +(next() * 2 + 1).toFixed(1),
      opacity: +(next() * 0.65 + 0.25).toFixed(2),
      delay: `${(next() * 5).toFixed(2)}s`,
      duration: `${(next() * 3 + 3).toFixed(2)}s`,
    });
  }
  return stars;
}

const StarfieldBackground = ({ progress = 0 }) => {
  const farStars = useMemo(() => generateStars(65, 42), []);
  const nearStars = useMemo(() => generateStars(35, 1337), []);

  const farOffset = -(progress * 60);
  const nearOffset = -(progress * 140);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-space-950"
    >
      {/* Cosmic nebula ambient glows */}
      <div
        className="absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full opacity-25 blur-3xl transition-transform duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(15,23,42,0) 70%)",
          transform: `translate3d(0, ${farOffset * 0.6}px, 0)`,
        }}
      />
      <div
        className="absolute -right-24 top-1/3 h-[30rem] w-[30rem] rounded-full opacity-20 blur-3xl transition-transform duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(129,140,248,0.5) 0%, rgba(15,23,42,0) 70%)",
          transform: `translate3d(0, ${farOffset * 1.1}px, 0)`,
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.35) 0%, rgba(15,23,42,0) 70%)",
        }}
      />

      {/* Subtle tactical HUD grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Far parallax star layer */}
      <div
        className="absolute inset-x-0 -top-24 h-[130vh]"
        style={{ transform: `translate3d(0, ${farOffset}px, 0)` }}
      >
        {farStars.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-slate-200 animate-twinkle"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Near parallax star layer */}
      <div
        className="absolute inset-x-0 -top-24 h-[145vh]"
        style={{ transform: `translate3d(0, ${nearOffset}px, 0)` }}
      >
        {nearStars.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-cyan-200 shadow-[0_0_6px_rgba(56,189,248,0.8)] animate-twinkle"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size + 0.5}px`,
              height: `${star.size + 0.5}px`,
              opacity: star.opacity,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default StarfieldBackground;
