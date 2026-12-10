import type { ThemeDefinition } from "@/config/theme-types";

export const terminalTheme: ThemeDefinition = {
  id: "terminal",
  name: "Terminal",
  description: "Pitch-dark phosphor CRT console with sage prose and crisp green accents.",
  badge: "Phosphor",
  themeColor: "#030804",
  preview: {
    background: "#030804",
    surface: "#071209",
    text: "#d7f2db",
    muted: "#9dc8a5",
    accent: "#4dff88",
    border: "#183921",
  },
};
