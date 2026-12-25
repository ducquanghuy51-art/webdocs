// Mẫu vàng của sách (design-005): 5 nhóm layout đúng tên vùng, hồ sơ 9 phần của "Định nghĩa khái niệm",
// báo lỗi khi dữ liệu sai, và Callout đủ 5 sắc thái phân biệt được không cần màu.
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { checkTemplateProps, validateTemplateProfile } from "@webdocs/domain-visuals/contracts";
import { TONES } from "@webdocs/scene-renderer/theme";

import {
  BookSectionShell,
  ComparisonBlockLayout,
  FocusBlockLayout,
  GridBlockLayout,
  SplitBlockLayout,
} from "../src/lib/layouts/index.ts";
import { BookCallout } from "../src/lib/primitives/overlays/index.ts";
import { BookConceptDefinitionSection, bookConceptDefinitionProfile } from "../src/lib/book/templates/theory/index.ts";

const html = renderToStaticMarkup;
const h = createElement;

describe("layout sách theo hợp đồng", () => {
  it("shell: header, children, footer", () => {
    const out = html(h(BookSectionShell, { header: "ĐẦU", footer: "CHÂN", gap: 24, children: "THÂN" }));
    expect(out.indexOf("ĐẦU")).toBeGreaterThan(-1);
    expect(out.indexOf("ĐẦU")).toBeLessThan(out.indexOf("THÂN"));
    expect(out.indexOf("THÂN")).toBeLessThan(out.indexOf("CHÂN"));
    expect(out).toContain("var(--theme-space-24)");
  });

  it("split: primary đứng trước secondary, ratio là cặp số", () => {
    const out = html(h(SplitBlockLayout, { primary: "MỘT", secondary: "HAI", ratio: [3, 2] }));
    expect(out.indexOf("MỘT")).toBeLessThan(out.indexOf("HAI"));
    expect(out).toContain("minmax(0, 3fr) minmax(0, 2fr)");
  });

  it("grid: items và columns", () => {
    const out = html(h(GridBlockLayout, { columns: 3, items: [{ id: "a", title: "Ô A", content: "NỘI DUNG A" }] }));
    expect(out).toContain("Ô A");
    expect(out).toContain("NỘI DUNG A");
    expect(out).toContain("--bk-columns:3");
  });

  it("comparison: left, right, others, verdict", () => {
    const out = html(
      h(ComparisonBlockLayout, {
        left: { title: "TRÁI", content: "a" },
        right: { title: "PHẢI", content: "b" },
        others: [{ title: "KHÁC", content: "c" }],
        verdict: "KẾT LUẬN",
      }),
    );
    const at = ["TRÁI", "PHẢI", "KHÁC", "KẾT LUẬN"].map((text) => out.indexOf(text));
    expect(at.every((index) => index > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it("focus: focus và aside; thiếu aside thì không chừa cột trống", () => {
    expect(html(h(FocusBlockLayout, { focus: "TÂM", aside: "LỀ" }))).toContain('data-part="aside"');
    expect(html(h(FocusBlockLayout, { focus: "TÂM" }))).not.toContain('<div data-part="aside"');
  });
});

describe("Định nghĩa khái niệm (mẫu vàng)", () => {
  const { samples } = bookConceptDefinitionProfile;

  it("hồ sơ đủ 9 phần và khớp với chính nó", () => {
    expect(validateTemplateProfile(bookConceptDefinitionProfile)).toEqual([]);
  });

  it.each(["typical", "shortest", "longest"] as const)("mẫu %s vẽ được, đủ chữ, công thức không hỏng", (name) => {
    const sample = samples[name];
    expect(checkTemplateProps("book", "concept-definition", { ...sample }, bookConceptDefinitionProfile.capacity)).toEqual([]);
    const out = html(h(BookConceptDefinitionSection, sample));
    expect(out).not.toContain('data-part="template-issues"');
    expect(out).not.toContain("katex-error");
    expect(out).toContain(`id="${sample.anchorId}"`);
    expect(out).toContain(sample.title);
  });

  it("thiếu trường bắt buộc thì nêu tên trường, không tự thay dữ liệu mẫu", () => {
    const out = html(h(BookConceptDefinitionSection, { title: "Đạo hàm" } as never));
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain('role="alert"');
    expect(out).toContain("statement");
    expect(out).toContain("anchorId");
    expect(out).not.toContain(samples.typical.statement.slice(0, 20));
  });

  it("tên thuộc tính cũ bị từ chối", () => {
    const out = html(h(BookConceptDefinitionSection, { ...samples.typical, term: "Cũ" } as never));
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain("term");
  });
});

describe("BookCallout", () => {
  it.each(TONES)("sắc thái %s có biểu tượng và tên đọc được, màu lấy từ theme", (tone) => {
    const out = html(h(BookCallout, { tone, children: "Nội dung" }));
    expect(out).toContain(`data-tone="${tone}"`);
    expect(out).toContain("<svg");
    expect(out).toContain('data-part="callout-label"');
    expect(out).toContain(`var(--theme-tone-${tone}-ink)`);
  });

  it("mỗi sắc thái một biểu tượng và một nhãn riêng; mặc định là neutral", () => {
    const icons = TONES.map((tone) => /<svg[\s\S]*?<\/svg>/.exec(html(h(BookCallout, { tone, children: "x" })))![0]);
    const labels = TONES.map((tone) => /data-part="callout-label"[^>]*>([^<]+)</.exec(html(h(BookCallout, { tone, children: "x" })))![1]);
    expect(new Set(icons).size).toBe(TONES.length);
    expect(new Set(labels).size).toBe(TONES.length);
    expect(html(h(BookCallout, { children: "x" }))).toContain('data-tone="neutral"');
  });

  it("không còn mã màu viết cứng", () => {
    const source = readFileSync(path.resolve(import.meta.dirname, "../src/lib/primitives/overlays/BookCallout.tsx"), "utf8");
    expect(source).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });
});
