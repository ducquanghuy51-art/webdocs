// M8 nhóm 1: độ tương phản của ba phương án nhìn cho theme `notebook`, ba chế độ màu.
// Công thức lấy từ chuẩn WCAG 2.1 (định nghĩa "relative luminance" và "contrast ratio"), viết lại ở đây.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("demo/app/theme-drafts/drafts.css", "utf8");

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first: string, second: string): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

// Chữ có thể nằm trên: nền trang, khung, nền tô, nền mã, **đường kẻ** của vở, vệt bút dạ, giấy dán.
const TEXT = ["--text", "--muted", "--accent", "--accent-2", "--accent-3", "--warn"];
const BACKGROUNDS = ["--bg", "--surface", "--tint", "--code-bg", "--rule", "--marker", "--sticky"];

function palette(draft: string, mode: string): Map<string, string> {
  const selector = `[data-draft="${draft}"][data-theme="${mode}"] {`;
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`Không thấy bảng màu ${draft}, ${mode}`);
  const body = css.slice(start + selector.length, css.indexOf("}", start));
  return new Map([...body.matchAll(/(--[a-z0-9-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1]!, m[2]!]));
}

describe("công thức tương phản", () => {
  it("khớp các giá trị đã biết", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrast("#ffffff", "#ffffff")).toBeCloseTo(1, 5);
    // #777777 trên trắng là ví dụ quen thuộc "suýt đạt" 4,5:1.
    expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });
});

const COMBINATIONS = ["a", "b", "c"].flatMap((draft) => ["paper", "sepia", "night"].map((mode) => [draft, mode]));

describe("ba phương án theme notebook (nháp)", () => {
  it.each(COMBINATIONS)("phương án %s, chế độ %s: mọi màu chữ đạt từ 4,5:1 trên mọi nền", (draft, mode) => {
    const colors = palette(draft!, mode!);
    const failures: string[] = [];
    for (const text of TEXT) {
      for (const background of BACKGROUNDS) {
        const front = colors.get(text);
        const back = colors.get(background);
        if (!front || !back) failures.push(`thiếu ${front ? background : text}`);
        else if (contrast(front, back) < 4.5) failures.push(`${text} trên ${background}: ${contrast(front, back).toFixed(2)}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it("không đụng tới theme classic, modern", () => {
    expect(css).not.toContain('data-style="classic"');
    expect(css).not.toContain('data-style="modern"');
  });

  it("phông đi kèm dự án, không tải từ dịch vụ ngoài", () => {
    expect(css).not.toMatch(/https?:\/\//);
    for (const font of ["patrick-hand", "itim", "nunito"]) expect(css).toContain(`@import "@fontsource/${font}/`);
  });
});
