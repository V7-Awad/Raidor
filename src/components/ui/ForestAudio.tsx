"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";
import { getThemeAudio } from "@/config/theme-audio";
import { getRainColumns } from "@/config/theme-rain";

export function ForestAudio() {
  const { theme } = useTheme();
  const { src, label } = getThemeAudio(theme);
  const rainColumns = getRainColumns(theme);
  const audio = useRef<HTMLAudioElement>(null);
  const shouldPlay = useRef(false);
  const previousSrc = useRef(src);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (previousSrc.current === src) return;
    previousSrc.current = src;
    const player = audio.current;
    if (!player) return;

    player.pause();
    player.load();
    if (!shouldPlay.current) return;

    let cancelled = false;
    player.play().catch((error: unknown) => {
      if (cancelled) return;
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        shouldPlay.current = false;
        setPlaying(false);
        setFailed(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      shouldPlay.current = false;
      player.pause();
      return;
    }
    shouldPlay.current = true;
    setFailed(false);
    try {
      if (player.error) player.load();
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        shouldPlay.current = false;
        setFailed(true);
      }
    }
  }

  return <>
    {playing && <div className="binary-rain" aria-hidden="true">
      {rainColumns.map(({ digits, left, animationDuration, animationDelay, variant, restTop }) => (
        <span
          key={`${theme}-${left}`}
          data-variant={variant}
          className={`rain-${variant}`}
          style={{
            left,
            animationDuration,
            animationDelay,
            "--rain-rest": restTop,
          } as CSSProperties}
        >
          {digits}
        </span>
      ))}
    </div>}
    <div className="forest-audio">
      <audio
        ref={audio}
        src={src}
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          shouldPlay.current = false;
          setPlaying(false);
          setFailed(true);
        }}
      />
      <button type="button" aria-label={label} aria-pressed={playing} onClick={toggle}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9v6h4l5 4V5L7 9H3Z"/>
          <path d={playing ? "M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" : "m16 9 5 6m0-6-5 6"}/>
        </svg>
      </button>
      {failed && <small role="status">Ambience unavailable. Tap to retry.</small>}
    </div>
  </>;
}
