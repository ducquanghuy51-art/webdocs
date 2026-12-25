import type { CSSProperties } from "react";
import type { CanonicalThemeId } from "@webdocs/scene-renderer";

export interface BookCoreThemeTokens {
  readonly id: CanonicalThemeId;
  readonly bg: string;
  readonly surface: string;
  readonly surfaceElevated: string;
  readonly surfaceOverlay: string;
  readonly text: string;
  readonly muted: string;
  readonly accent: string;
  readonly accentSoft: string;
  readonly border: string;
}

export const BOOK_SPACING_SCALE = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s5: 24,
  s6: 32,
  s7: 48,
  s8: 64,
} as const;

export const BOOK_TYPOGRAPHY_STANDARDS = {
  measureMaxCh: 65,
  lineHeights: {
    display: 1.18,
    heading: 1.28,
    body: 1.65,
    code: 1.5,
  },
  letterSpacings: {
    display: "-0.02em",
    heading: "-0.01em",
    body: "0em",
    code: "0em",
  },
} as const;

export const BOOK_CORE_TOKENS: Readonly<Record<CanonicalThemeId, BookCoreThemeTokens>> = {
  editorial: {
    id: "editorial",
    bg: "#f7f2e6",
    surface: "#fffdf8",
    surfaceElevated: "#f2ead8",
    surfaceOverlay: "rgba(255, 253, 248, 0.96)",
    text: "#2a231a",
    muted: "#635648",
    accent: "#8a2a1f",
    accentSoft: "rgba(138, 42, 31, 0.12)",
    border: "rgba(42, 35, 26, 0.18)",
  },
  modern: {
    id: "modern",
    bg: "#09090b",
    surface: "#141418",
    surfaceElevated: "#1e1e24",
    surfaceOverlay: "rgba(9, 9, 11, 0.94)",
    text: "#f4f4f5",
    muted: "#a1a1aa",
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    border: "rgba(161, 161, 170, 0.25)",
  },
  blueprint: {
    id: "blueprint",
    bg: "#0a1628",
    surface: "#11223d",
    surfaceElevated: "#172e52",
    surfaceOverlay: "rgba(10, 22, 40, 0.94)",
    text: "#f8fafc",
    muted: "#94a3b8",
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    border: "rgba(56, 189, 248, 0.34)",
  },
  chalkboard: {
    id: "chalkboard",
    bg: "#14261c",
    surface: "#1b3326",
    surfaceElevated: "#234231",
    surfaceOverlay: "rgba(20, 38, 28, 0.92)",
    text: "#f7f4e9",
    muted: "#a6bfb0",
    accent: "#facc15",
    accentSoft: "rgba(250, 204, 21, 0.16)",
    border: "rgba(134, 239, 172, 0.28)",
  },
};

export function buildBookThemeCssVars(
  themeId: CanonicalThemeId = "editorial",
): CSSProperties {
  const t = BOOK_CORE_TOKENS[themeId] ?? BOOK_CORE_TOKENS.editorial;
  return {
    "--book-bg": t.bg,
    "--book-surface": t.surface,
    "--book-surface-elevated": t.surfaceElevated,
    "--book-surface-overlay": t.surfaceOverlay,
    "--book-text": t.text,
    "--book-muted": t.muted,
    "--book-accent": t.accent,
    "--book-accent-soft": t.accentSoft,
    "--book-border": t.border,
    "--book-measure-max": `${BOOK_TYPOGRAPHY_STANDARDS.measureMaxCh}ch`,
    "--book-space-1": `${BOOK_SPACING_SCALE.s1}px`,
    "--book-space-2": `${BOOK_SPACING_SCALE.s2}px`,
    "--book-space-3": `${BOOK_SPACING_SCALE.s3}px`,
    "--book-space-4": `${BOOK_SPACING_SCALE.s4}px`,
    "--book-space-5": `${BOOK_SPACING_SCALE.s5}px`,
    "--book-space-6": `${BOOK_SPACING_SCALE.s6}px`,
    "--book-space-7": `${BOOK_SPACING_SCALE.s7}px`,
    "--book-space-8": `${BOOK_SPACING_SCALE.s8}px`,
  } as CSSProperties;
}
