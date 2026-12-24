import type { BookCanonicalThemeSpec } from "../editorial/editorial.ts";

export const BOOK_BLUEPRINT_THEME: BookCanonicalThemeSpec = {
  id: "blueprint",
  label: "Blueprint",
  dataStyle: "blueprint",
  colorScheme: "dark",
  background: "#0a1628",
  surface: "#11223d",
  surfaceElevated: "#172e52",
  border: "rgba(56, 189, 248, 0.34)",
  textPrimary: "#f8fafc",
  textSecondary: "#cbd5e1",
  textMuted: "#94a3b8",
  accent: "#38bdf8",
  accentSoft: "rgba(56, 189, 248, 0.16)",
  fontBody: '"Nunito", system-ui, sans-serif',
  fontMono: '"Source Code Pro", ui-monospace, monospace',
};
