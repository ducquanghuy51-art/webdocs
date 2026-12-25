import { it, expect } from "vitest";
import { resolveUnifiedVisualTheme, type CanonicalThemeId } from "@webdocs/domain-visuals/theme";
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
    const resolved = resolveUnifiedVisualTheme(theme as CanonicalThemeId, { medium: "book" });
    expect(resolved.passesWcagAa).toBe(true);
    expect(resolved.contrastRatio).toBeGreaterThanOrEqual(4.5);
    expect(resolved.scaleFloors.minSvgLabelPx).toBe(BOOK_MIN_FONT_PX);
  }
});
