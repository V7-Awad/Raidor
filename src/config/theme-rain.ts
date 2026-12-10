import type { ThemeId } from "./theme-types";

export type RainVariant = "primary" | "secondary" | "accent";

export type RainColumn = {
  left: string;
  animationDuration: string;
  animationDelay: string;
  digits: string;
  variant: RainVariant;
  restTop: string;
};

type RainGeneratorConfig = {
  count: number;
  offset: number;
  baseDuration: number;
  durationSpread: number;
  durationStep: number;
  delayStep: number;
  delayMod: number;
  patterns: readonly string[];
  variants: readonly RainVariant[];
  restOffset?: number;
};

function createColumns(config: RainGeneratorConfig): readonly RainColumn[] {
  const {
    count,
    offset,
    baseDuration,
    durationSpread,
    durationStep,
    delayStep,
    delayMod,
    patterns,
    variants,
    restOffset = 8,
  } = config;

  return Array.from({ length: count }, (_, index) => {
    const left = `${((index + offset) * 100) / count}%`;
    const duration =
      baseDuration + (((index * durationStep) % durationSpread) / 2);
    const delay = ((index * delayStep) % delayMod) / 10;
    const rest = restOffset + ((index * 17 + 5) % 74);

    return {
      left,
      animationDuration: `${duration}s`,
      animationDelay: `-${delay}s`,
      digits: patterns[index % patterns.length],
      variant: variants[index % variants.length],
      restTop: `${rest}%`,
    };
  });
}

const FOREST_COLUMNS: readonly RainColumn[] = Array.from(
  { length: 22 },
  (_, index) => ({
    left: `${((index + 0.4) * 100) / 22}%`,
    animationDuration: `${6 + ((index * 7) % 9) / 2}s`,
    animationDelay: `-${((index * 13) % 80) / 10}s`,
    digits: index % 2 ? "1\n0\n1\n1\n0" : "0\n1\n0\n0\n1",
    variant: index % 2 ? "secondary" : "primary",
    restTop: `${8 + ((index * 13) % 78)}%`,
  })
);

export const THEME_RAIN_COLUMNS: Record<ThemeId, readonly RainColumn[]> = {
  forest: FOREST_COLUMNS,

  snow: createColumns({
    count: 20,
    offset: 0.45,
    baseDuration: 10.5,
    durationSpread: 11,
    durationStep: 5,
    delayStep: 19,
    delayMod: 120,
    patterns: [
      "0\n0\n1\n0\n0",
      "1\n0\n0\n1\n0",
      "0\n1\n0\n0\n0",
      "0\n0\n1\n0\n1",
      "1\n0\n0\n0\n1",
    ],
    variants: ["primary", "secondary", "primary", "accent", "secondary"],
    restOffset: 10,
  }),

  halloween: createColumns({
    count: 22,
    offset: 0.4,
    baseDuration: 7,
    durationSpread: 10,
    durationStep: 7,
    delayStep: 15,
    delayMod: 95,
    patterns: [
      "1\n0\n0\n1\n0\n1",
      "0\n1\n1\n0\n1",
      "1\n1\n0\n0\n1\n0",
      "0\n1\n0\n1\n1",
    ],
    variants: ["primary", "secondary"],
    restOffset: 9,
  }),

  ocean: createColumns({
    count: 20,
    offset: 0.5,
    baseDuration: 8.5,
    durationSpread: 11,
    durationStep: 7,
    delayStep: 17,
    delayMod: 110,
    patterns: [
      "0\n1\n1\n0\n0\n1",
      "0\n0\n1\n1\n0",
      "1\n0\n1\n0\n1\n0",
      "0\n1\n0\n1\n1\n0",
    ],
    variants: ["primary", "secondary", "accent", "primary"],
    restOffset: 10,
  }),

  desert: createColumns({
    count: 18,
    offset: 0.45,
    baseDuration: 9.5,
    durationSpread: 11,
    durationStep: 5,
    delayStep: 19,
    delayMod: 105,
    patterns: [
      "1\n0\n0\n0\n1",
      "0\n1\n0\n0\n1\n0",
      "1\n1\n0\n1\n0",
      "0\n0\n1\n0\n1",
    ],
    variants: ["primary", "secondary", "primary", "accent"],
    restOffset: 12,
  }),

  neon: createColumns({
    count: 26,
    offset: 0.35,
    baseDuration: 4.5,
    durationSpread: 8,
    durationStep: 5,
    delayStep: 11,
    delayMod: 70,
    patterns: [
      "1\n0\n1\n1\n0\n1\n0",
      "0\n1\n0\n1\n1\n0\n1",
      "1\n1\n1\n0\n0\n1",
      "0\n1\n1\n0\n1\n1\n0",
      "1\n0\n0\n1\n1\n0\n1",
    ],
    variants: ["primary", "secondary", "primary", "secondary", "accent"],
    restOffset: 6,
  }),

  terminal: createColumns({
    count: 26,
    offset: 0.35,
    baseDuration: 5,
    durationSpread: 9,
    durationStep: 7,
    delayStep: 13,
    delayMod: 85,
    patterns: [
      "1\n0\n1\n1\n0\n0\n1\n0",
      "0\n1\n1\n0\n1\n0\n1",
      "1\n1\n0\n1\n0\n1\n1\n0",
      "0\n1\n0\n0\n1\n1\n0\n1",
      "1\n0\n1\n0\n1\n1\n0",
    ],
    variants: ["primary", "secondary", "primary", "accent"],
    restOffset: 6,
  }),

  ember: createColumns({
    count: 22,
    offset: 0.45,
    baseDuration: 6.5,
    durationSpread: 9,
    durationStep: 5,
    delayStep: 13,
    delayMod: 85,
    patterns: [
      "1\n0\n1\n0\n1",
      "1\n1\n0\n1",
      "0\n1\n1\n0\n1\n0",
      "1\n0\n0\n1\n1",
    ],
    variants: ["primary", "secondary", "accent", "primary", "secondary"],
    restOffset: 10,
  }),

  midnight: createColumns({
    count: 20,
    offset: 0.45,
    baseDuration: 9,
    durationSpread: 11,
    durationStep: 7,
    delayStep: 19,
    delayMod: 115,
    patterns: [
      "1\n0\n0\n1\n0",
      "0\n0\n1\n0\n1",
      "1\n0\n1\n0\n0\n1",
      "0\n1\n0\n0\n1\n0",
    ],
    variants: ["primary", "secondary", "primary", "accent", "secondary"],
    restOffset: 10,
  }),
};

export function getRainColumns(
  theme: ThemeId | string | null | undefined
): readonly RainColumn[] {
  if (typeof theme === "string" && theme in THEME_RAIN_COLUMNS) {
    return THEME_RAIN_COLUMNS[theme as ThemeId];
  }
  return THEME_RAIN_COLUMNS.forest;
}
