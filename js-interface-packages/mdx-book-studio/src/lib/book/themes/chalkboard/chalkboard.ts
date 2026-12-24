import type { BookCanonicalThemeSpec } from "../editorial/editorial.ts";

export const BOOK_CHALKBOARD_THEME: BookCanonicalThemeSpec = {
  id: "chalkboard",
  label: "Chalkboard",
  dataStyle: "chalkboard",
  colorScheme: "dark",
  background: "#14261c",
  surface: "#1b3326",
  surfaceElevated: "#234231",
  border: "rgba(134, 239, 172, 0.28)",
  textPrimary: "#f7f4e9",
  textSecondary: "#d9e6dc",
  textMuted: "#a6bfb0",
  accent: "#facc15",
  accentSoft: "rgba(250, 204, 21, 0.16)",
  fontBody: '"Inter", system-ui, -apple-system, sans-serif',
  fontMono: '"Source Code Pro", ui-monospace, monospace',
};
