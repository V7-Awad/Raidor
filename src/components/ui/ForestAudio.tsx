"use client";

import { useRef, useState } from "react";

const rainColumns = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index + 0.4) * 100 / 22}%`,
  animationDuration: `${6 + (index * 7 % 9) / 2}s`,
  animationDelay: `-${index * 13 % 80 / 10}s`,
  digits: index % 2 ? "1\n0\n1\n1\n0" : "0\n1\n0\n0\n1",
}));

export function ForestAudio() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setFailed(false);
    try {
      if (player.error) player.load();
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  return <>
    {playing && <div className="binary-rain" aria-hidden="true">
      {rainColumns.map(({ digits, ...style }, index) => <span key={style.left} style={{ ...style, "--rain-rest": `${8 + index * 13 % 78}%` } as React.CSSProperties}>{digits}</span>)}
    </div>}
    <div className="forest-audio">
    <audio ref={audio} src="/audio/reading-rain-loop.mp3" loop preload="none"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => { setPlaying(false); setFailed(true); }}/>
    <button type="button" aria-label="Winter ambience" aria-pressed={playing} onClick={toggle}>
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9v6h4l5 4V5L7 9H3Z"/>
        <path d={playing ? "M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" : "m16 9 5 6m0-6-5 6"}/>
      </svg>
    </button>
    {failed && <small role="status">Ambience unavailable. Tap to retry.</small>}
    </div>
  </>;
}
