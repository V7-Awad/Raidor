"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const crossingInterval = 40_000;

export function DeerCrossing() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const lastCrossing = useRef(0);
  const [crossing, setCrossing] = useState(false);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (Date.now() - lastCrossing.current < crossingInterval) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      if (document.hidden || document.documentElement.classList.contains("reader-mode")) return;
      lastCrossing.current = Date.now();
      setCrossing(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!crossing) return null;

  return <div className="deer-track" aria-hidden="true">
    <div className="deer-crossing" onAnimationEnd={event => {
      if (event.target === event.currentTarget) setCrossing(false);
    }}>
      <div className="deer-stride">
        <i className="deer-body"/>
        <i className="deer-leg deer-leg-back"/>
        <i className="deer-leg deer-leg-front"/>
        <i className="deer-leg deer-leg-back deer-leg-far"/>
        <i className="deer-leg deer-leg-front deer-leg-far"/>
      </div>
    </div>
  </div>;
}
