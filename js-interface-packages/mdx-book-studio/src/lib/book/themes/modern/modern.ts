import type { BookCanonicalThemeSpec } from "../editorial/editorial.ts";

export const BOOK_MODERN_THEME: BookCanonicalThemeSpec = {
  id: "modern",
  label: "Modern",
  dataStyle: "modern",
  colorScheme: "dark",
  background: "#09090b",
  surface: "#141418",
  surfaceElevated: "#1e1e24",
  border: "rgba(161, 161, 170, 0.25)",
  textPrimary: "#f4f4f5",
  textSecondary: "#d4d4d8",
  textMuted: "#a1a1aa",
  accent: "#38bdf8",
  accentSoft: "rgba(56, 189, 248, 0.16)",
  fontBody: '"Inter", system-ui, -apple-system, sans-serif',
  fontMono: '"Source Code Pro", ui-monospace, monospace',
};
