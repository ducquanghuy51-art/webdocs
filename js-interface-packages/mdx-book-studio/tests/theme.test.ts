// Đáp án mong đợi là CSS mẫu cũ, chép nguyên văn vào src/app/reference/. Theme mới
// phải dùng đúng màu và cỡ chữ của bản mẫu đã được chủ dự án chọn.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const original = readFileSync("src/app/reference/original-co-dien.css", "utf8");
const theme = readFileSync("src/lib/book/themes/editorial/theme.css", "utf8");
const fonts = readFileSync("src/lib/book/themes/editorial/fonts.css", "utf8");

function variables(css: string, selector: string): Map<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`Không thấy ${selector}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return new Map(
    [...body.matchAll(/(--[a-z0-9-]+):\s*([^;]+?)\s*(?:;|$)/g)].map((m) => [m[1]!, m[2]!]),
  );
}

describe("màu của ba chủ đề", () => {
  it.each([
    ["paper", "giay"],
    ["sepia", "sepia"],
    ["night", "dem"],
  ])("%s giống chủ đề %s của bản mẫu", (id, oldName) => {
    const expected = variables(original, `.design-a.theme-${oldName}`);
    const actual = variables(theme, `[data-style="editorial"][data-theme="${id}"]`);
    expect(expected.size).toBeGreaterThanOrEqual(9);
    for (const [name, value] of expected) expect(`${name}: ${actual.get(name)}`).toBe(`${name}: ${value}`);
  });
});

describe("chữ", () => {
  it("cỡ chữ và giãn dòng như bản mẫu", () => {
    const match = /\.design-a \{ font: (\d+px)\/([\d.]+) /.exec(original)!;
    expect(theme).toContain(`font-size: ${match[1]};`);
    expect(theme).toContain(`line-height: ${match[2]};`);
  });

  it("không nạp độ đậm 700 và không cho trình duyệt giả lập kiểu chữ", () => {
    expect(fonts).not.toMatch(/700/);
    expect(theme).toContain("font-synthesis: none;");
  });

  it("không tải phông từ dịch vụ ngoài", () => {
    expect(`${theme}${fonts}`).not.toMatch(/https?:\/\//);
  });
});
