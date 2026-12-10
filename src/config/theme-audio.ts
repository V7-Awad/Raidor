import type { ThemeId } from "./theme-types";

export type ThemeAudioTrack = {
  src: string;
  label: string;
};

export const THEME_AUDIO: Record<ThemeId, ThemeAudioTrack> = {
  forest: {
    src: "/audio/reading-rain-loop.mp3",
    label: "Winter ambience",
  },
  snow: {
    src: "/audio/themes/snow.wav",
    label: "Snowy winter wind ambience",
  },
  halloween: {
    src: "/audio/themes/halloween.wav",
    label: "Halloween twilight ambience",
  },
  ocean: {
    src: "/audio/themes/ocean.wav",
    label: "Abyssal ocean waves ambience",
  },
  desert: {
    src: "/audio/soft-wind.mp3",
    label: "Desert night wind ambience",
  },
  neon: {
    src: "/audio/themes/neon.wav",
    label: "Neon synth night ambience",
  },
  terminal: {
    src: "/audio/themes/terminal.wav",
    label: "Cybersecurity terminal reading ambience",
  },
  ember: {
    src: "/audio/themes/ember.wav",
    label: "Smoldering ember hearth ambience",
  },
  midnight: {
    src: "/audio/reading-rain.mp3",
    label: "Midnight rain ambience",
  },
};

export function getThemeAudio(theme: ThemeId): { src: string; label: string } {
  return THEME_AUDIO[theme] ?? THEME_AUDIO.forest;
}
