"use client";

import type { ReactElement } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";
import type { ThemeId } from "@/config/theme-types";

// Fixed tree positions keep the landscape identical on the server and client.
const ridges = [
  [54, 64, 36, 48, 42, 30, 24, 31, 45, 55, 44, 66, 72, 58, 39, 52, 61, 72],
  [80, 58, 68, 43, 35, 27, 33, 24, 21, 35, 51, 42, 67, 76],
];

function ForestTreeline() {
  return (
    <div className="treeline treeline-forest" aria-hidden="true">
      <i className="forest-moon" />
      {ridges.map((heights, layer) => (
        <div className="forest-ridge" key={layer}>
          {heights.map((height, index) => (
            <i key={index} style={{ height: height + "%" }} />
          ))}
        </div>
      ))}
      <div className="forest-lights">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function SnowScenery() {
  return (
    <>
      <i className="scenery-moon scenery-moon--snow" />
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Back alpine peaks */}
        <path
          d="M0 120 L0 86 L95 46 L185 80 L285 32 L380 74 L485 28 L575 70 L680 34 L770 72 L875 24 L975 68 L1085 36 L1155 62 L1200 44 L1200 120 Z"
          fill="#122336"
        />
        <path
          d="M0 86 L95 46 L185 80 L285 32 L380 74 L485 28 L575 70 L680 34 L770 72 L875 24 L975 68 L1085 36 L1155 62 L1200 44"
          fill="none"
          stroke="#9de2ff"
          strokeOpacity="0.24"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Front jagged alpine peaks */}
        <path
          d="M0 120 L0 96 L70 64 L145 92 L230 48 L320 88 L415 54 L515 92 L610 38 L710 86 L805 46 L900 90 L1005 42 L1100 84 L1200 58 L1200 120 Z"
          fill="#070f19"
        />
        {/* Crisp snow caps on front peaks */}
        <polygon points="230,48 206,63 222,60 232,67 245,59 258,64" fill="#d8f2ff" fillOpacity="0.82" />
        <polygon points="415,54 395,68 410,65 420,71 436,65" fill="#bfeaff" fillOpacity="0.72" />
        <polygon points="610,38 582,58 601,54 614,62 629,52 645,58" fill="#eaf7ff" fillOpacity="0.88" />
        <polygon points="805,46 783,62 800,59 811,66 827,59" fill="#d8f2ff" fillOpacity="0.8" />
        <polygon points="1005,42 981,59 998,55 1010,63 1028,56" fill="#eaf7ff" fillOpacity="0.85" />
        <polygon points="70,64 53,75 66,73 76,78 88,73" fill="#bfeaff" fillOpacity="0.65" />
      </svg>
      <div className="scenery-lights scenery-crystals">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function HalloweenScenery() {
  return (
    <>
      <i className="scenery-moon scenery-moon--harvest" />
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120 L0 88 Q160 66 320 84 T640 76 T960 82 T1200 72 L1200 120 Z"
          fill="#1a0f29"
        />
        <path
          d="M0 120 L0 98 Q180 86 360 96 T720 90 T1060 96 L1200 88 L1200 120 Z"
          fill="#08040e"
        />
      </svg>
      <svg
        className="scenery-svg scenery-svg--landmarks"
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Left gnarled dead tree */}
        <path
          d="M158 118 L164 82 L144 62 L130 56 L142 54 L156 64 L166 70 L164 46 L150 32 L162 38 L170 22 L173 42 L188 30 L177 48 L175 68 L194 52 L208 48 L195 58 L176 78 L180 118 Z"
          fill="#08040e"
          stroke="#b68cff"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
        {/* Mid-left twisted tree */}
        <path
          d="M412 118 L417 78 L398 58 L382 52 L396 50 L414 64 L420 42 L406 26 L418 33 L426 18 L428 38 L442 28 L431 46 L427 72 L446 58 L460 56 L445 64 L428 84 L430 118 Z"
          fill="#08040e"
          stroke="#b68cff"
          strokeOpacity="0.2"
          strokeWidth="0.9"
        />
        {/* Center crooked dead oak (always visible in mast) */}
        <path
          d="M578 118 L585 74 L562 52 L542 46 L558 42 L579 58 L587 34 L574 18 L587 26 L597 12 L599 30 L615 20 L604 38 L597 64 L619 46 L637 42 L620 53 L598 76 L601 118 Z"
          fill="#08040e"
          stroke="#ffb86c"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
        {/* Crooked fence & headstone silhouette */}
        <path
          d="M668 118 L668 94 Q674 86 680 94 L680 118 Z M698 118 L700 100 L703 100 L702 118 M716 118 L718 98 L721 98 L720 118 M693 106 L726 104"
          fill="#08040e"
          stroke="#b68cff"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        {/* Mid-right gnarled tree */}
        <path
          d="M782 118 L788 80 L768 62 L754 58 L769 54 L786 67 L791 45 L778 30 L792 37 L801 22 L803 40 L818 32 L806 49 L800 72 L820 56 L834 52 L818 62 L799 82 L802 118 Z"
          fill="#08040e"
          stroke="#b68cff"
          strokeOpacity="0.2"
          strokeWidth="0.9"
        />
        {/* Far-right dead pine */}
        <path
          d="M1035 118 L1041 72 L1022 52 L1008 48 L1024 46 L1039 58 L1044 34 L1033 20 L1046 28 L1054 15 L1056 34 L1071 24 L1059 42 L1055 68 L1075 54 L1088 52 L1072 62 L1054 80 L1058 118 Z"
          fill="#08040e"
          stroke="#ffb86c"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />
      </svg>
      <div className="scenery-lights scenery-wisps">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function OceanScenery() {
  return (
    <>
      <i className="scenery-moon scenery-moon--ocean" />
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Back abyssal trench */}
        <path
          d="M0 120 L0 64 Q140 82 280 58 T560 72 T840 52 T1120 76 L1200 66 L1200 120 Z"
          fill="#092331"
        />
        <path
          d="M0 64 Q140 82 280 58 T560 72 T840 52 T1120 76 L1200 66"
          fill="none"
          stroke="#5ce1e6"
          strokeOpacity="0.22"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Front trench floor */}
        <path
          d="M0 120 L0 90 Q180 78 360 94 T720 82 T1060 92 L1200 84 L1200 120 Z"
          fill="#030b12"
        />
      </svg>
      <svg
        className="scenery-svg scenery-svg--landmarks"
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
      >
        <g className="scenery-kelp-group scenery-kelp-group--a">
          <path
            d="M170 120 Q158 92 174 68 T168 24 Q178 44 176 68 T178 120 Z"
            fill="#0e3b4c"
          />
          <path
            d="M495 120 Q482 88 498 62 T490 18 Q502 40 500 64 T504 120 Z"
            fill="#144e63"
          />
          <path
            d="M735 120 Q722 90 738 64 T730 22 Q742 44 740 66 T744 120 Z"
            fill="#0e3b4c"
          />
          <path
            d="M990 120 Q978 92 994 66 T986 24 Q998 46 996 68 T1000 120 Z"
            fill="#144e63"
          />
        </g>
        <g className="scenery-kelp-group scenery-kelp-group--b">
          <path
            d="M210 120 Q222 96 208 72 T214 34 Q204 54 206 76 T202 120 Z"
            fill="#1b657d"
            fillOpacity="0.72"
          />
          <path
            d="M525 120 Q536 94 522 70 T528 30 Q518 52 520 74 T516 120 Z"
            fill="#1b657d"
            fillOpacity="0.78"
          />
          <path
            d="M645 120 Q636 96 650 74 T642 36 Q654 56 652 78 T654 120 Z"
            fill="#144e63"
            fillOpacity="0.86"
          />
          <path
            d="M765 120 Q776 96 762 72 T768 32 Q758 54 760 76 T756 120 Z"
            fill="#247c96"
            fillOpacity="0.68"
          />
          <path
            d="M1065 120 Q1076 94 1062 70 T1068 32 Q1058 52 1060 74 T1056 120 Z"
            fill="#1b657d"
            fillOpacity="0.72"
          />
        </g>
      </svg>
      <div className="scenery-lights scenery-bio">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function DesertScenery() {
  return (
    <>
      <i className="scenery-moon scenery-moon--crescent" />
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Distant dune */}
        <path
          d="M0 120 L0 76 Q210 46 430 74 T880 58 T1200 72 L1200 120 Z"
          fill="#2d1d11"
        />
        {/* Mid sweeping dune */}
        <path
          d="M0 120 L0 88 Q260 56 540 86 T1040 70 L1200 82 L1200 120 Z"
          fill="#1d120a"
        />
        <path
          d="M0 88 Q260 56 540 86 T1040 70 L1200 82"
          fill="none"
          stroke="#f0c385"
          strokeOpacity="0.22"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Near foreground dune */}
        <path
          d="M0 120 L0 98 Q320 82 640 96 T1200 90 L1200 120 Z"
          fill="#0b0603"
        />
      </svg>
      <svg
        className="scenery-svg scenery-svg--landmarks"
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Saguaro silhouettes */}
        <path
          d="M210 118 L210 56 A4 4 0 0 1 218 56 L218 118 Z M210 80 L198 80 A5 5 0 0 1 193 75 L193 64 A3.5 3.5 0 0 1 200 64 L200 73 L210 73 Z M218 72 L229 72 A5 5 0 0 0 234 67 L234 55 A3.5 3.5 0 0 0 227 55 L227 65 L218 65 Z"
          fill="#0b0603"
          stroke="#e8b068"
          strokeOpacity="0.2"
          strokeWidth="0.7"
        />
        <path
          d="M492 118 L492 48 A4.5 4.5 0 0 1 501 48 L501 118 Z M492 76 L478 76 A6 6 0 0 1 472 70 L472 56 A3.5 3.5 0 0 1 479 56 L479 69 L492 69 Z M501 66 L513 66 A5 5 0 0 0 518 61 L518 47 A3.5 3.5 0 0 0 511 47 L511 59 L501 59 Z"
          fill="#0b0603"
          stroke="#f0c385"
          strokeOpacity="0.22"
          strokeWidth="0.7"
        />
        <path
          d="M652 118 L652 62 A3.5 3.5 0 0 1 659 62 L659 118 Z M652 84 L641 84 A4.5 4.5 0 0 1 636.5 79.5 L636.5 69 A3 3 0 0 1 642.5 69 L642.5 78 L652 78 Z"
          fill="#0b0603"
          stroke="#e8b068"
          strokeOpacity="0.18"
          strokeWidth="0.7"
        />
        <path
          d="M845 118 L845 46 A4.5 4.5 0 0 1 854 46 L854 118 Z M845 72 L832 72 A5.5 5.5 0 0 1 826.5 66.5 L826.5 53 A3.5 3.5 0 0 1 833.5 53 L833.5 65 L845 65 Z M854 64 L866 64 A5 5 0 0 0 871 59 L871 45 A3.5 3.5 0 0 0 864 45 L864 57 L854 57 Z"
          fill="#0b0603"
          stroke="#f0c385"
          strokeOpacity="0.22"
          strokeWidth="0.7"
        />
        <path
          d="M1070 118 L1070 58 A4 4 0 0 1 1078 58 L1078 118 Z M1078 78 L1088 78 A4.5 4.5 0 0 0 1092.5 73.5 L1092.5 62 A3 3 0 0 0 1086.5 62 L1086.5 72 L1078 72 Z"
          fill="#0b0603"
          stroke="#e8b068"
          strokeOpacity="0.18"
          strokeWidth="0.7"
        />
      </svg>
      <div className="scenery-lights scenery-desert-stars">
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function NeonScenery() {
  return (
    <>
      <div className="scenery-neon-grid" />
      <i className="scenery-sun--neon" />
      <svg
        className="scenery-svg scenery-svg--landmarks"
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Back cyberpunk skyline */}
        <path
          d="M0 120 L0 84 L48 84 L48 56 L92 56 L92 78 L138 78 L138 42 L182 42 L182 72 L246 72 L246 36 L296 36 L296 76 L354 76 L354 48 L410 48 L410 82 L462 82 L462 32 L512 32 L512 68 L576 68 L576 26 L628 26 L628 62 L690 62 L690 40 L748 40 L748 76 L806 76 L806 34 L860 34 L860 70 L922 70 L922 46 L978 46 L978 80 L1034 80 L1034 38 L1090 38 L1090 74 L1148 74 L1148 52 L1200 52 L1200 120 Z"
          fill="#110d26"
        />
        {/* Front sharp towers & spires */}
        <path
          d="M0 120 L0 94 L64 94 L64 68 L112 68 L112 90 L170 90 L170 54 L214 54 L214 88 L272 88 L272 48 L322 48 L322 92 L386 92 L386 60 L438 60 L438 90 L488 90 L488 42 L538 42 L538 82 L598 82 L598 38 L644 38 L644 76 L708 76 L708 50 L758 50 L758 86 L824 86 L824 44 L874 44 L874 84 L942 84 L942 58 L996 58 L996 92 L1060 92 L1060 50 L1110 50 L1110 88 L1164 88 L1164 66 L1200 66 L1200 120 Z"
          fill="#070512"
        />
        {/* Neon rooftop trims & spires */}
        <path
          d="M272 48 L322 48 M488 42 L538 42 M598 38 L644 38 M824 44 L874 44 M1060 50 L1110 50"
          stroke="#38f2ff"
          strokeOpacity="0.75"
          strokeWidth="1.2"
        />
        <path
          d="M170 54 L214 54 M386 60 L438 60 M708 50 L758 50 M942 58 L996 58"
          stroke="#ff4fd8"
          strokeOpacity="0.72"
          strokeWidth="1.2"
        />
        {/* Spires */}
        <path
          d="M297 48 L297 30 M513 42 L513 22 M621 38 L621 16 M849 44 L849 24 M1085 50 L1085 30"
          stroke="#38f2ff"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
        {/* Glowing window slits */}
        <path
          d="M498 54 H528 M498 62 H516 M608 48 H634 M608 56 H622 M608 64 H634 M718 60 H748 M834 54 H864 M834 64 H852"
          stroke="#ff4fd8"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M180 64 H204 M282 58 H312 M282 68 H300 M396 70 H426 M548 88 H586 M952 68 H986 M1070 62 H1100"
          stroke="#38f2ff"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
      </svg>
      <div className="scenery-lights scenery-beacons">
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function TerminalScenery() {
  return (
    <>
      <div className="scenery-crt-scan" />
      <i className="scenery-cursor-sun" />
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Back stepped digital ridge */}
        <path
          d="M0 120 L0 84 H70 V68 H135 V54 H210 V76 H295 V46 H375 V66 H465 V38 H545 V72 H635 V48 H725 V68 H815 V34 H905 V62 H990 V48 H1085 V74 H1150 V58 H1200 V120 Z"
          fill="#0a2010"
        />
        <path
          d="M0 84 H70 V68 H135 V54 H210 V76 H295 V46 H375 V66 H465 V38 H545 V72 H635 V48 H725 V68 H815 V34 H905 V62 H990 V48 H1085 V74 H1150 V58 H1200"
          fill="none"
          stroke="#4dff88"
          strokeOpacity="0.34"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {/* Front stepped ASCII/waveform ridge */}
        <path
          d="M0 120 L0 96 H90 V80 H165 V94 H255 V64 H335 V86 H430 V56 H505 V88 H595 V42 H675 V78 H765 V58 H855 V90 H945 V52 H1030 V82 H1125 V70 H1200 V120 Z"
          fill="#030a05"
        />
        <path
          d="M0 96 H90 V80 H165 V94 H255 V64 H335 V86 H430 V56 H505 V88 H595 V42 H675 V78 H765 V58 H855 V90 H945 V52 H1030 V82 H1125 V70 H1200"
          fill="none"
          stroke="#7bffa6"
          strokeOpacity="0.72"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="scenery-lights scenery-packets">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function EmberScenery() {
  return (
    <>
      <i className="scenery-moon scenery-moon--ember" />
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Back volcanic ridge */}
        <path
          d="M0 120 L0 90 L135 56 L260 88 L410 46 L540 84 L685 40 L820 82 L955 48 L1080 84 L1200 60 L1200 120 Z"
          fill="#1b0c09"
        />
        {/* Front volcanic caldera with crater notch */}
        <path
          d="M0 120 L0 98 L105 70 L215 96 L355 58 L465 92 L600 44 L640 54 L675 42 L795 92 L910 56 L1025 94 L1120 66 L1200 88 L1200 120 Z"
          fill="#0a0403"
        />
        {/* Glowing caldera rim & magma fissures */}
        <path
          d="M600 44 L640 54 L675 42"
          fill="none"
          stroke="#ff7347"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M640 54 L632 72 L646 86 L638 106 M632 72 L616 88 M355 58 L348 78 L360 94 M910 56 L918 76 L906 96"
          fill="none"
          stroke="#ff7347"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M640 54 L634 70 L644 84"
          fill="none"
          stroke="#ffb08f"
          strokeOpacity="0.8"
          strokeWidth="0.9"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="scenery-lights scenery-sparks">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

function MidnightScenery() {
  return (
    <>
      <i className="scenery-moon scenery-moon--midnight" />
      <svg
        className="scenery-svg scenery-svg--landmarks"
        viewBox="0 0 1200 120"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Faint constellation lines */}
        <path
          d="M460 32 L515 22 L565 38 L615 20 M725 28 L770 42 L820 26 L868 38"
          fill="none"
          stroke="#b3c4ff"
          strokeOpacity="0.24"
          strokeWidth="0.8"
          strokeDasharray="2 3"
        />
        {/* Constellation star points */}
        <circle cx="460" cy="32" r="1.4" fill="#d4e0ff" fillOpacity="0.82" />
        <circle cx="515" cy="22" r="1.8" fill="#d4e0ff" fillOpacity="0.92" />
        <circle cx="565" cy="38" r="1.3" fill="#b3c4ff" fillOpacity="0.78" />
        <circle cx="615" cy="20" r="1.6" fill="#d4e0ff" fillOpacity="0.88" />
        <circle cx="725" cy="28" r="1.5" fill="#d4e0ff" fillOpacity="0.85" />
        <circle cx="770" cy="42" r="1.2" fill="#b3c4ff" fillOpacity="0.75" />
        <circle cx="820" cy="26" r="1.8" fill="#d4e0ff" fillOpacity="0.9" />
        <circle cx="868" cy="38" r="1.3" fill="#b3c4ff" fillOpacity="0.75" />
      </svg>
      <svg
        className="scenery-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        {/* Back tranquil range */}
        <path
          d="M0 120 L0 86 Q150 56 310 82 T650 54 T960 76 L1200 62 L1200 120 Z"
          fill="#0f1734"
        />
        {/* Front midnight ridge */}
        <path
          d="M0 120 L0 98 Q200 74 410 94 T810 72 T1200 88 L1200 120 Z"
          fill="#040711"
        />
        <path
          d="M0 98 Q200 74 410 94 T810 72 T1200 88"
          fill="none"
          stroke="#8fa8ff"
          strokeOpacity="0.24"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="scenery-lights scenery-midnight-stars">
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
}

const SCENERY_BY_THEME: Record<Exclude<ThemeId, "forest">, () => ReactElement> = {
  snow: SnowScenery,
  halloween: HalloweenScenery,
  ocean: OceanScenery,
  desert: DesertScenery,
  neon: NeonScenery,
  terminal: TerminalScenery,
  ember: EmberScenery,
  midnight: MidnightScenery,
};

export function Treeline() {
  const { theme } = useTheme();

  if (theme === "forest") {
    return <ForestTreeline />;
  }

  const Scenery = SCENERY_BY_THEME[theme];

  return (
    <div className={`treeline treeline-${theme}`} aria-hidden="true">
      <Scenery />
    </div>
  );
}
