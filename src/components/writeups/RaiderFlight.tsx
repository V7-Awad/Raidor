"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";
import type { ThemeId } from "@/config/theme-types";

const IMAGE_SIZES =
  "(max-width: 700px) 34px, (max-width: 900px) 76px, (max-width: 1480px) 124px, 190px";
const MOBILE_QUERY = "(max-width: 700px), (max-width: 1100px) and (hover: none) and (pointer: coarse)";

type AccessoryLayers = {
  back?: ReactNode;
  front?: ReactNode;
};

function renderThemeAccessories(theme: Exclude<ThemeId, "forest">): AccessoryLayers {
  switch (theme) {
    case "snow":
      return {
        back: (
          <g className="raider-acc-sway">
            {/* Fluttering polar knit scarf tail behind left shoulder */}
            <path
              d="M248 276 C216 286, 178 302, 144 334 C138 340, 145 352, 156 346 C188 326, 218 308, 250 294 Z"
              fill="#5eb6de"
              fillOpacity="0.9"
              stroke="#bfeaff"
              strokeWidth="1.6"
            />
            <path
              d="M150 338 L138 350 M154 343 L144 356 M160 344 L152 357"
              stroke="#d9f5ff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        ),
        front: (
          <g>
            {/* Snug arctic neck scarf collar */}
            <path
              d="M236 270 C260 284, 294 284, 320 268 C323 277, 320 288, 314 294 C288 304, 258 303, 236 288 Z"
              fill="#3d8cb3"
              fillOpacity="0.92"
              stroke="#b8ebff"
              strokeWidth="1.5"
            />
            <path
              d="M244 280 C268 291, 292 291, 314 279"
              fill="none"
              stroke="#dff7ff"
              strokeOpacity="0.7"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Crisp geometric snow crystals */}
            <g className="raider-acc-float-a" stroke="#c8f0ff" strokeWidth="1.4" strokeLinecap="round">
              <path d="M126 176 L126 190 M119 183 L133 183 M121 178 L131 188 M131 178 L121 188" />
              <path d="M366 202 L366 212 M361 207 L371 207 M363 204 L369 210 M369 204 L363 210" opacity="0.85" />
            </g>
            <circle className="raider-acc-float-b" cx="148" cy="242" r="2.2" fill="#d9f6ff" opacity="0.85" />
          </g>
        ),
      };

    case "halloween":
      return {
        back: (
          <g className="raider-acc-sway">
            {/* Flowing nocturne cape with harvest-amber inner lining */}
            <path
              d="M234 268 C196 300, 148 370, 118 468 C154 456, 178 464, 206 492 C236 456, 268 446, 304 468 C316 404, 328 338, 320 270 Z"
              fill="#190e29"
              fillOpacity="0.92"
              stroke="#ff9f43"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <path
              d="M126 458 C158 438, 184 446, 206 474"
              fill="none"
              stroke="#ff9f43"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
          </g>
        ),
        front: (
          <g>
            {/* Bat-wing collar clasps */}
            <path
              d="M238 272 L252 282 L242 289 Z M318 270 L304 281 L314 288 Z"
              fill="#ff9f43"
              fillOpacity="0.9"
              stroke="#ffd099"
              strokeWidth="0.9"
            />
            {/* Faint spectral ember mote */}
            <circle className="raider-acc-float-a" cx="136" cy="402" r="2.6" fill="#ff9f43" opacity="0.75" />
            <circle className="raider-acc-float-b" cx="352" cy="252" r="2" fill="#c78dff" opacity="0.75" />
          </g>
        ),
      };

    case "ocean":
      return {
        back: (
          <g className="raider-acc-sway">
            {/* Trailing hydro-current ribbon */}
            <path
              d="M232 282 C194 316, 162 356, 140 412 C154 388, 178 358, 224 318 Z"
              fill="#22a6b3"
              fillOpacity="0.35"
              stroke="#5ce1e6"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
          </g>
        ),
        front: (
          <g>
            {/* Sleek abyssal rebreather collar arc */}
            <path
              d="M244 274 C264 287, 292 287, 312 272"
              fill="none"
              stroke="#5ce1e6"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="278" cy="285" r="3.4" fill="#0b2230" stroke="#9ef7fa" strokeWidth="1.4" />
            <circle cx="278" cy="285" r="1.4" fill="#5ce1e6" />
            {/* Rising bioluminescent bubbles */}
            <g className="raider-acc-rise" fill="none" stroke="#8ff5f8" strokeWidth="1.3">
              <circle cx="228" cy="242" r="3.2" opacity="0.8" />
              <circle cx="216" cy="216" r="2.1" opacity="0.65" />
              <circle cx="332" cy="236" r="2.6" opacity="0.7" />
            </g>
          </g>
        ),
      };

    case "desert":
      return {
        back: (
          <g className="raider-acc-sway">
            {/* Wind-swept dune nomad scarf tail */}
            <path
              d="M242 274 C202 286, 158 310, 122 362 C136 370, 152 362, 172 346 C198 324, 224 306, 250 294 Z"
              fill="#b57a38"
              fillOpacity="0.92"
              stroke="#f2c47c"
              strokeOpacity="0.8"
              strokeWidth="1.4"
            />
            <path
              d="M132 356 C164 328, 198 306, 240 288"
              fill="none"
              stroke="#fae0b0"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
          </g>
        ),
        front: (
          <g>
            {/* Layered shemagh / desert neck wrap */}
            <path
              d="M235 268 C258 286, 296 286, 321 266 C324 278, 320 290, 310 297 C286 307, 256 305, 236 289 Z"
              fill="#8f5c24"
              fillOpacity="0.92"
              stroke="#e8b068"
              strokeWidth="1.5"
            />
            <path
              d="M242 278 C266 294, 292 293, 315 278"
              fill="none"
              stroke="#f7d399"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
          </g>
        ),
      };

    case "neon":
      return {
        back: (
          <g>
            {/* Subtle dual cyber motion trails */}
            <path
              d="M174 78 C156 134, 148 186, 154 236"
              fill="none"
              stroke="#38f2ff"
              strokeOpacity="0.32"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M168 84 C150 140, 142 192, 148 242"
              fill="none"
              stroke="#ff3bd4"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        ),
        front: (
          <g>
            {/* Sleek translucent AR cyber visor across eye line */}
            <path
              d="M247 216 L312 212 L309 235 L250 239 Z"
              fill="#38f2ff"
              fillOpacity="0.16"
              stroke="#38f2ff"
              strokeOpacity="0.88"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Diagonal animated visor glint */}
            <path
              className="raider-acc-glint"
              d="M258 216 L270 215 L261 238 L252 238 Z"
              fill="#ffffff"
              fillOpacity="0.45"
            />
            {/* Tiny magenta telemetry pips on temple & shoulder */}
            <circle cx="313" cy="219" r="2.1" fill="#ff47da" />
            <circle cx="326" cy="285" r="2.2" fill="#38f2ff" />
          </g>
        ),
      };

    case "terminal":
      return {
        front: (
          <g>
            {/* Crisp phosphor HUD reticle bracketing Raider's eyes */}
            <g stroke="#4dff88" strokeWidth="1.6" fill="none" strokeLinecap="square">
              <path d="M244 220 L244 212 L254 212" />
              <path d="M244 231 L244 239 L254 239" />
              <path d="M314 218 L314 210 L304 210" />
              <path d="M314 229 L314 237 L304 237" />
            </g>
            {/* Subtle blinking cursor glyph near outstretched glove */}
            <rect
              className="raider-acc-blink"
              x="442"
              y="436"
              width="6"
              height="11"
              rx="1"
              fill="#4dff88"
              opacity="0.9"
            />
            <path
              d="M248 290 L264 290"
              stroke="#4dff88"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          </g>
        ),
      };

    case "ember":
      return {
        back: (
          <g className="raider-acc-sway">
            {/* Charred volcanic shoulder mantle with glowing magma hem */}
            <path
              d="M236 270 C198 296, 166 344, 146 408 C172 396, 196 398, 224 416 C234 370, 244 322, 248 280 Z"
              fill="#1b0a07"
              fillOpacity="0.9"
              stroke="#ff7347"
              strokeOpacity="0.75"
              strokeWidth="1.4"
            />
          </g>
        ),
        front: (
          <g className="raider-acc-rise">
            {/* Rising glowing ember sparks */}
            <circle cx="156" cy="368" r="2.3" fill="#ff7347" opacity="0.9" />
            <circle cx="174" cy="306" r="1.7" fill="#ffc069" opacity="0.85" />
            <circle cx="344" cy="322" r="2.1" fill="#ff5e3a" opacity="0.85" />
            <circle cx="332" cy="252" r="1.6" fill="#ffd280" opacity="0.8" />
            <circle cx="212" cy="186" r="1.8" fill="#ff844b" opacity="0.8" />
          </g>
        ),
      };

    case "midnight":
      return {
        back: (
          <g className="raider-acc-sway">
            {/* Starlight-navy scarf ribbon dotted with silver pinprick stars */}
            <path
              d="M244 274 C208 286, 170 310, 140 352 C152 362, 174 348, 202 326 C224 308, 240 298, 252 290 Z"
              fill="#16214d"
              fillOpacity="0.92"
              stroke="#8fa8ff"
              strokeOpacity="0.75"
              strokeWidth="1.4"
            />
            <circle cx="164" cy="336" r="1.4" fill="#e6ecff" />
            <circle cx="190" cy="316" r="1.2" fill="#a3b8ff" />
            <circle cx="218" cy="298" r="1.4" fill="#e6ecff" />
          </g>
        ),
        front: (
          <g>
            {/* Crescent-silver harness pin & twinkling starlight motes */}
            <path
              d="M279 278 A5.5 5.5 0 1 0 284 287 A4.2 4.2 0 1 1 279 278 Z"
              fill="#cedbff"
            />
            <g className="raider-acc-twinkle" fill="#dbe4ff">
              <path d="M138 202 L140 207 L145 209 L140 211 L138 216 L136 211 L131 209 L136 207 Z" />
              <path d="M352 224 L353.5 228 L357.5 229.5 L353.5 231 L352 235 L350.5 231 L346.5 229.5 L350.5 228 Z" opacity="0.85" />
            </g>
          </g>
        ),
      };
  }
}

export function RaiderFlight() {
  const { theme } = useTheme();
  const flightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const flight = flightRef.current;
    const article = document.getElementById("writeup-content");
    if (!flight || !article) return;

    let frame = 0;
    let previousProgress = -1;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (document.documentElement.classList.contains("reader-mode")) return;
        const articleTop = article.getBoundingClientRect().top + window.scrollY;
        const travel = Math.max(1, article.offsetHeight - window.innerHeight * 0.55);
        const position = window.scrollY - articleTop + window.innerHeight * 0.12;
        const progress = Math.min(100, Math.max(0, Math.round((position / travel) * 100)));
        if (progress === previousProgress) return;
        previousProgress = progress;
        const cycle = (1 - Math.cos((progress / 100) * Math.PI * 4)) / 2;
        flight.style.setProperty("--raider-flight-y", `${8 + cycle * 46}vh`);
      });
    };

    function stopTracking() {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    }

    function syncTracking() {
      stopTracking();
      if (mobile.matches) return;
      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
    }

    syncTracking();
    mobile.addEventListener("change", syncTracking);
    return () => {
      stopTracking();
      mobile.removeEventListener("change", syncTracking);
    };
  }, []);

  const isForest = theme === "forest";
  const accessories = isForest ? null : renderThemeAccessories(theme);

  return (
    <div className="raider-flight-track" aria-hidden="true">
      <div className="raider-flight" ref={flightRef}>
        {isForest ? (
          <Image
            className="raider-flight-image"
            src="/brand/raider-swing.png"
            width={512}
            height={768}
            alt=""
            sizes={IMAGE_SIZES}
          />
        ) : (
          <div className="raider-outfit-rig" data-raider-theme={theme}>
            {accessories?.back ? (
              <svg
                className="raider-outfit-svg raider-outfit-svg--back"
                viewBox="0 0 512 768"
                focusable="false"
              >
                {accessories.back}
              </svg>
            ) : null}
            <Image
              className="raider-flight-image"
              src={`/brand/raider-swing-${theme}.png`}
              width={512}
              height={768}
              alt=""
              sizes={IMAGE_SIZES}
            />
            {accessories?.front ? (
              <svg
                className="raider-outfit-svg raider-outfit-svg--front"
                viewBox="0 0 512 768"
                focusable="false"
              >
                {accessories.front}
              </svg>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
