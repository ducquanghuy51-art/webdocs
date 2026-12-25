import { it, expect } from "vitest";
import { READING_MODES, resolveTheme, validateThemeColors, type CanonicalThemeId } from "@webdocs/scene-renderer/theme";
import {
  BOOK_AUDIT_CONFIGS,
  BOOK_AUDIT_SCOPES,
  BOOK_AUDIT_THEMES,
  BOOK_MAX_MEASURE_CH,
  BOOK_MIN_FONT_PX,
  evaluateBookAuditGeometry,
} from "../scripts/verify-book-geometry.mjs";

it("verify-book-geometry exports 3 reading/print configs, 4 themes, scopes, and evaluator", () => {
  expect(BOOK_AUDIT_CONFIGS.map((c) => c.id)).toEqual(["desktop", "tablet", "print-a4"]);
  expect(BOOK_AUDIT_THEMES).toEqual(["editorial", "modern", "blueprint", "chalkboard"]);
  expect(BOOK_AUDIT_SCOPES).toEqual(["templates", "domains", "primitives"]);
  expect(BOOK_MIN_FONT_PX).toBe(11);
  expect(BOOK_MAX_MEASURE_CH).toBe(72);
  expect(typeof evaluateBookAuditGeometry).toBe("function");
});

it("all 4 Book themes pass WCAG AA contrast and book scaleFloor", () => {
  for (const theme of BOOK_AUDIT_THEMES) {
    for (const mode of READING_MODES) {
      const resolved = resolveTheme(theme as CanonicalThemeId, mode, "book");
      expect(validateThemeColors(resolved.colors)).toEqual([]);
      expect(resolved.textSizes.figureLabel).toBeGreaterThanOrEqual(BOOK_MIN_FONT_PX);
    }
  }
});
