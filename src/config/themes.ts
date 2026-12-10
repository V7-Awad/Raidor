import {
  THEME_IDS,
  type ThemeDefinition,
  type ThemeId,
  type ThemePreview,
} from "./theme-types";
import { forestTheme } from "./theme-definitions/forest";
import { snowTheme } from "./theme-definitions/snow";
import { halloweenTheme } from "./theme-definitions/halloween";
import { oceanTheme } from "./theme-definitions/ocean";
import { desertTheme } from "./theme-definitions/desert";
import { neonTheme } from "./theme-definitions/neon";
import { terminalTheme } from "./theme-definitions/terminal";
import { emberTheme } from "./theme-definitions/ember";
import { midnightTheme } from "./theme-definitions/midnight";

export { THEME_IDS, type ThemeDefinition, type ThemeId, type ThemePreview };

export const DEFAULT_THEME_ID: ThemeId = "forest";
export const THEME_STORAGE_KEY = "raidor-theme";

export const THEMES: readonly ThemeDefinition[] = [
  forestTheme,
  snowTheme,
  halloweenTheme,
  oceanTheme,
  desertTheme,
  neonTheme,
  terminalTheme,
  emberTheme,
  midnightTheme,
];

const THEME_ID_SET = new Set<string>(THEME_IDS);
const THEME_MAP = new Map<ThemeId, ThemeDefinition>(
  THEMES.map((theme) => [theme.id, theme])
);

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && THEME_ID_SET.has(value);
}

export function resolveThemeId(value: unknown): ThemeId {
  return isThemeId(value) ? value : DEFAULT_THEME_ID;
}

export function getThemeById(value: unknown): ThemeDefinition {
  return THEME_MAP.get(resolveThemeId(value)) ?? forestTheme;
}

export const THEME_RESTORE_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var ok=${JSON.stringify(THEME_IDS)};var v=window.localStorage.getItem(k);var next=v&&ok.indexOf(v)!==-1?v:${JSON.stringify(DEFAULT_THEME_ID)};document.documentElement.setAttribute("data-theme",next);}catch(e){document.documentElement.setAttribute("data-theme",${JSON.stringify(DEFAULT_THEME_ID)});}})();`;
