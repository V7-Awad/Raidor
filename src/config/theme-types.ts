export const THEME_IDS = [
  "forest",
  "snow",
  "halloween",
  "ocean",
  "desert",
  "neon",
  "terminal",
  "ember",
  "midnight",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export type ThemePreview = {
  background: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
};

export type ThemeDefinition = {
  id: ThemeId;
  name: string;
  description: string;
  badge: string;
  preview: ThemePreview;
  themeColor: string;
};
