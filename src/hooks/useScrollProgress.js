import { useEffect, useRef, useState } from "react";

export function useScrollProgress(stationIds) {
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState("down");
  const [isThrusting, setIsThrusting] = useState(false);
  const [activeStation, setActiveStation] = useState(stationIds[0] || "launchpad");

  const lastScrollY = useRef(0);
  const thrustTimeout = useRef(null);
  const rafId = useRef(null);

  useEffect(() => {
    const updateScroll = () => {
      const currentY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(Math.max(currentY / docHeight, 0), 1) : 0;

      if (Math.abs(currentY - lastScrollY.current) > 2) {
        setDirection(currentY >= lastScrollY.current ? "down" : "up");
        setIsThrusting(true);
        if (thrustTimeout.current) clearTimeout(thrustTimeout.current);
        thrustTimeout.current = setTimeout(() => setIsThrusting(false), 180);
      }

      lastScrollY.current = currentY;
      setProgress(nextProgress);

      // Determine active section by viewport midpoint
      const viewportMid = window.innerHeight * 0.42;
      let currentActive = stationIds[0] || "launchpad";
      for (const id of stationIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          currentActive = id;
        }
      }
      setActiveStation(currentActive);
      rafId.current = null;
    };

    const onScroll = () => {
      if (rafId.current === null) {
        rafId.current = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId.current !== null) window.cancelAnimationFrame(rafId.current);
      if (thrustTimeout.current) clearTimeout(thrustTimeout.current);
    };
  }, [stationIds]);

  return { progress, direction, isThrusting, activeStation };
}
