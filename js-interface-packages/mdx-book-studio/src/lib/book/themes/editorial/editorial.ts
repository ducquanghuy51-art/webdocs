export interface BookCanonicalThemeSpec {
  readonly id: "editorial" | "modern" | "blueprint" | "chalkboard";
  readonly label: string;
  readonly dataStyle: string;
  readonly colorScheme: "light" | "dark";
  readonly background: string;
  readonly surface: string;
  readonly surfaceElevated: string;
  readonly border: string;
  readonly textPrimary: string;
  readonly textSecondary: string;
  readonly textMuted: string;
  readonly accent: string;
  readonly accentSoft: string;
  readonly fontBody: string;
  readonly fontMono: string;
}

export const BOOK_EDITORIAL_THEME: BookCanonicalThemeSpec = {
  id: "editorial",
  label: "Editorial",
  dataStyle: "editorial",
  colorScheme: "light",
  background: "#f7f2e6",
  surface: "#ffffff",
  surfaceElevated: "#efe7d4",
  border: "#d8ccb0",
  textPrimary: "#2a231a",
  textSecondary: "#4b3e2e",
  textMuted: "#6a5d49",
  accent: "#8a2a1f",
  accentSoft: "rgba(138, 42, 31, 0.12)",
  fontBody: '"EB Garamond", "Palatino Linotype", Georgia, serif',
  fontMono: '"Source Code Pro", ui-monospace, monospace',
};
