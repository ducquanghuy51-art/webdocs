// Nhóm Phân tích của sách: hồ sơ 9 phần, ba mẫu dữ liệu, dữ liệu sai, công thức trong mục sơ đồ.
import { createElement, type FC } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { validateTemplateProfile } from "@webdocs/domain-visuals/contracts";

import { getBookTemplatesByGroup } from "../src/lib/book/templates/registry.ts";

const entries = getBookTemplatesByGroup("analysis");
const render = (component: unknown, props: object) =>
  renderToStaticMarkup(createElement(component as FC<object>, props));

describe.each(entries.map((entry) => [entry.purpose, entry] as const))("%s", (_, entry) => {
  it("hồ sơ đủ 9 phần và khớp với chính nó", () => {
    expect(entry.profile).toBeDefined();
    expect(validateTemplateProfile(entry.profile!)).toEqual([]);
  });

  it.each(["typical", "shortest", "longest"] as const)("mẫu %s vẽ được, công thức không hỏng, không sót dấu $", (name) => {
    const sample = entry.profile!.samples[name];
    const out = render(entry.component, sample);
    expect(out).not.toContain('data-part="template-issues"');
    expect(out).not.toContain("katex-error");
    expect(out).toContain(`id="${sample.anchorId}"`);
    // Chữ hiện ra (bỏ thẻ và phần MathML chú giải) không còn công thức thô.
    expect(out.replace(/<style[\s\S]*?<\/style>|<annotation[\s\S]*?<\/annotation>|<[^>]+>/g, " ")).not.toContain("$");
  });

  it("không có dữ liệu thì nêu trường thiếu, không tự thay dữ liệu mẫu", () => {
    const out = render(entry.component, { title: "Tiêu đề thử" });
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain("anchorId");
  });
});

it("tên thuộc tính cũ bị từ chối", () => {
  const old = { "split-comparison": "leftLabel", "visual-spotlight": "focusNote", "data-story-chart": "metricSummary" };
  for (const [purpose, name] of Object.entries(old)) {
    const entry = entries.find((item) => item.purpose === purpose)!;
    const out = render(entry.component, { ...entry.profile!.samples.typical, [name]: "Cũ" });
    expect(out, purpose).toContain('data-part="template-issues"');
    expect(out).toContain(name);
  }
});

it("template vẽ hình nhận hình từ người viết, không tự vẽ sẵn", () => {
  for (const purpose of ["visual-spotlight", "data-story-chart"]) {
    const entry = entries.find((item) => item.purpose === purpose)!;
    const sample = entry.profile!.samples.typical;
    const bare = render(entry.component, { ...sample, children: undefined });
    expect(bare).not.toContain('<div data-part="figure-art"');
    expect(bare).not.toContain('data-part="template-issues"');
  }
});
