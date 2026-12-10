"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";
import type { ThemeId } from "@/config/themes";

const crossingInterval = 40_000;

function DesertCamel() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-camel-stride">
        <path
          className="crossing-camel-leg crossing-camel-leg-back crossing-camel-leg-far"
          transform="translate(4 0)"
          d="M34 54 L42 54 L40 72 L36 77 L38 88 L43 91 L34 91 L35 87 L32 76 L35 70 Z"
        />
        <path
          className="crossing-camel-leg crossing-camel-leg-front crossing-camel-leg-far"
          transform="translate(4 0)"
          d="M84 54 L92 54 L90 73 L90 88 L95 91 L86 91 L87 87 L86 73 Z"
        />
        <path d="M26 48 C29 33, 36 22, 44 22 C51 22, 53 36, 57 36 C61 36, 65 21, 73 21 C81 21, 85 35, 91 42 C97 48, 102 54, 109 50 C115 46, 118 33, 121 25 L118 20 L123 20 L125 23 L132 23 C137 23, 142 26, 142 29 C142 32, 138 33, 133 33 L127 33 C124 41, 119 56, 108 61 C97 66, 86 62, 72 61 C56 60, 40 60, 29 56 L24 64 L20 69 L17 67 L21 60 L24 50 Z" />
        <path
          className="crossing-camel-leg crossing-camel-leg-back"
          d="M34 54 L42 54 L40 72 L36 77 L38 88 L43 91 L34 91 L35 87 L32 76 L35 70 Z"
        />
        <path
          className="crossing-camel-leg crossing-camel-leg-front"
          d="M84 54 L92 54 L90 73 L90 88 L95 91 L86 91 L87 87 L86 73 Z"
        />
      </g>
    </svg>
  );
}

function SnowArcticWolf() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-wolf-stride">
        <path
          className="crossing-wolf-leg crossing-wolf-leg-back crossing-wolf-leg-far"
          transform="translate(4 0)"
          d="M32 50 L42 50 L37 68 L31 74 L38 86 L43 87 L36 88 L27 74 L33 65 Z"
        />
        <path
          className="crossing-wolf-leg crossing-wolf-leg-front crossing-wolf-leg-far"
          transform="translate(4 0)"
          d="M84 50 L93 50 L94 70 L99 86 L104 87 L95 88 L89 70 Z"
        />
        <path d="M29 45 C19 39, 10 38, 6 43 C11 49, 20 51, 29 50 L37 54 L66 54 L88 57 C98 55, 106 46, 110 39 L121 36 L133 33 L133 29 L115 24 L107 23 L103 13 L99 21 L95 12 L91 23 C81 29, 73 36, 56 38 C43 40, 35 41, 29 45 Z" />
        <path
          className="crossing-wolf-leg crossing-wolf-leg-back"
          d="M32 50 L42 50 L37 68 L31 74 L38 86 L43 87 L36 88 L27 74 L33 65 Z"
        />
        <path
          className="crossing-wolf-leg crossing-wolf-leg-front"
          d="M84 50 L93 50 L94 70 L99 86 L104 87 L95 88 L89 70 Z"
        />
      </g>
    </svg>
  );
}

function HalloweenBat() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-bat-flight">
        <path
          className="crossing-bat-wing-far"
          d="M82 46 L94 21 L99 16 L126 20 C118 28, 114 34, 111 36 C106 38, 104 42, 103 45 C98 43, 93 43, 88 47 Z"
        />
        <path d="M56 54 L65 49 C71 45, 79 44, 86 44 L86 35 L90 41 L94 34 L95 43 L100 45 L95 49 C88 54, 76 55, 65 54 Z" />
        <path
          className="crossing-bat-wing-near"
          d="M74 48 L59 21 L55 16 L24 20 C34 29, 39 36, 42 45 C49 42, 55 44, 59 53 C64 47, 69 47, 74 48 Z"
        />
      </g>
    </svg>
  );
}

function OceanMantaRay() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-manta-glide">
        <path
          className="crossing-manta-wing-far"
          d="M78 46 C72 31, 66 20, 61 15 C59 24, 56 36, 51 45 Z"
        />
        <path d="M6 56 C18 59, 32 57, 46 53 C58 57, 74 58, 92 55 C106 53, 117 53, 126 57 C124 53, 120 51, 115 50 C120 49, 123 47, 125 44 C117 46, 106 47, 92 45 C74 42, 58 43, 46 48 C32 53, 18 56, 6 56 Z" />
        <path
          className="crossing-manta-wing-near"
          d="M76 54 C70 70, 63 82, 57 88 C55 78, 52 65, 47 55 Z"
        />
      </g>
    </svg>
  );
}

function NeonHoverbike() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-neon-trail">
        <rect x="6" y="43" width="38" height="2.2" rx="1.1" />
        <rect x="14" y="49" width="32" height="2.8" rx="1.4" />
        <rect x="2" y="55" width="42" height="2" rx="1" />
      </g>
      <g className="crossing-neon-craft">
        <path d="M48 53 L54 45 L77 42 L84 34 L106 34 L115 41 L136 47 L122 57 L96 60 L88 63 L76 63 L72 59 L52 57 Z" />
        <polygon className="crossing-neon-visor" points="86,36 104,36 111,41 81,41" />
        <path d="M56 59 L68 59 L64 64 L53 64 Z" opacity="0.72" />
      </g>
    </svg>
  );
}

function TerminalHexBug() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-bug-leg crossing-bug-leg-1 crossing-bug-leg-b crossing-bug-leg-far" transform="translate(5 -2)">
        <path d="M44 52 L32 39 L22 73 L26 74 L34 45 L46 54 Z" />
      </g>
      <g className="crossing-bug-leg crossing-bug-leg-2 crossing-bug-leg-a crossing-bug-leg-far" transform="translate(5 -2)">
        <path d="M66 53 L64 38 L58 75 L62 76 L67 44 L69 54 Z" />
      </g>
      <g className="crossing-bug-leg crossing-bug-leg-3 crossing-bug-leg-b crossing-bug-leg-far" transform="translate(5 -2)">
        <path d="M88 52 L100 39 L109 73 L105 74 L98 45 L86 54 Z" />
      </g>
      <g className="crossing-bug-body">
        <path
          fillRule="evenodd"
          d="M32 45 L45 35 L68 35 L76 42 L95 41 L104 45 L117 39 L118 42 L106 48 L106 51 L117 55 L115 58 L102 54 L94 56 L75 55 L67 58 L42 58 L32 51 Z M55 41 L61 44.5 L61 50.5 L55 54 L49 50.5 L49 44.5 Z"
        />
      </g>
      <g className="crossing-bug-leg crossing-bug-leg-1 crossing-bug-leg-a">
        <path d="M44 52 L30 41 L21 76 L25 77 L33 47 L46 54 Z" />
      </g>
      <g className="crossing-bug-leg crossing-bug-leg-2 crossing-bug-leg-b">
        <path d="M66 53 L63 40 L57 78 L61 78 L66 46 L69 54 Z" />
      </g>
      <g className="crossing-bug-leg crossing-bug-leg-3 crossing-bug-leg-a">
        <path d="M88 52 L102 41 L111 76 L107 77 L99 47 L86 54 Z" />
      </g>
    </svg>
  );
}

function EmberDragon() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <polygon className="crossing-ember-spark" points="16,42 20,44 16,46 12,44" />
      <polygon className="crossing-ember-spark" points="28,33 31,35 28,37 25,35" style={{ animationDelay: "-0.18s" }} />
      <polygon className="crossing-ember-spark" points="24,68 27,70 24,72 21,70" style={{ animationDelay: "-0.3s" }} />
      <g className="crossing-ember-flight">
        <path
          className="crossing-ember-wing-far"
          d="M84 47 C89 31, 93 18, 90 12 C79 14, 71 21, 68 33 L74 43 Z"
        />
        <path d="M8 55 L17 51 L15 56 C30 57, 48 54, 65 56 C78 58, 92 59, 101 51 C107 45, 110 40, 117 39 L129 36 L118 33 L115 30 L102 22 L106 29 L96 26 L102 32 C97 38, 92 43, 83 45 C68 48, 44 51, 18 57 L14 62 Z" />
        <path
          className="crossing-ember-wing-near"
          d="M78 49 C68 30, 48 14, 27 16 C34 25, 37 32, 39 36 C45 34, 49 38, 51 43 C57 41, 62 44, 64 48 Z"
        />
      </g>
    </svg>
  );
}

function MidnightLunaMoth() {
  return (
    <svg className="crossing-svg" viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" focusable="false">
      <g className="crossing-midnight-flight">
        <path
          className="crossing-midnight-wing-far"
          d="M86 46 C94 31, 98 18, 91 16 C81 17, 74 28, 76 44 Z"
        />
        <path d="M68 53 C78 51, 92 48, 102 44 L114 35 L112 34 L101 42 L115 41 L114 39 L101 41 C95 41, 80 44, 68 50 Z" />
        <g className="crossing-midnight-wing-near">
          <path
            fillRule="evenodd"
            d="M82 48 C74 26, 56 12, 37 21 C34 30, 42 42, 62 47 Z M56 26 a3 3 0 1 0 0 6 a3 3 0 1 0 0-6 Z"
          />
          <path d="M76 51 C58 51, 43 56, 37 68 C31 74, 21 78, 13 78 C22 72, 29 66, 35 61 C48 61, 64 58, 76 51 Z" />
        </g>
      </g>
    </svg>
  );
}

function renderCrossingCreature(theme: ThemeId): ReactNode {
  switch (theme) {
    case "desert":
      return <DesertCamel />;
    case "snow":
      return <SnowArcticWolf />;
    case "halloween":
      return <HalloweenBat />;
    case "ocean":
      return <OceanMantaRay />;
    case "neon":
      return <NeonHoverbike />;
    case "terminal":
      return <TerminalHexBug />;
    case "ember":
      return <EmberDragon />;
    case "midnight":
      return <MidnightLunaMoth />;
    case "forest":
    default:
      return (
        <div className="deer-stride">
          <i className="deer-body" />
          <i className="deer-leg deer-leg-back" />
          <i className="deer-leg deer-leg-front" />
          <i className="deer-leg deer-leg-back deer-leg-far" />
          <i className="deer-leg deer-leg-front deer-leg-far" />
        </div>
      );
  }
}

export function DeerCrossing() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const previousPath = useRef(pathname);
  const lastCrossing = useRef(0);
  const [crossing, setCrossing] = useState(false);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (Date.now() - lastCrossing.current < crossingInterval) return;
    const timer = window.setTimeout(() => {
      if (document.hidden || document.documentElement.classList.contains("reader-mode")) return;
      lastCrossing.current = Date.now();
      setCrossing(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!crossing) return;
    const timer = window.setTimeout(() => setCrossing(false), 2400);
    return () => window.clearTimeout(timer);
  }, [crossing]);

  if (!crossing) return null;

  const crossingClassName = theme === "forest" ? "deer-crossing" : `deer-crossing crossing-${theme}`;

  return (
    <div className="deer-track" aria-hidden="true">
      <div className={crossingClassName}>{renderCrossingCreature(theme)}</div>
    </div>
  );
}
