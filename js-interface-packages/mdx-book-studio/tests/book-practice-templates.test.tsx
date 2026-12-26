// Sáu template nhóm Luyện tập của sách: hồ sơ 9 phần, ba mẫu dữ liệu, báo lỗi khi dữ liệu sai.
import { createElement, type FC } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { checkTemplateProps, validateTemplateProfile } from "@webdocs/domain-visuals/contracts";

import { getBookTemplatesByGroup } from "../src/lib/book/templates/registry.ts";

const entries = getBookTemplatesByGroup("practice").map((entry) => [entry.purpose, entry] as const);
const render = (component: unknown, props: object) =>
  renderToStaticMarkup(createElement(component as FC<object>, props));

describe.each(entries)("Luyện tập: %s", (purpose, entry) => {
  const profile = entry.profile!;

  it("hồ sơ đủ 9 phần và khớp với chính nó", () => {
    expect(entry.profile).toBeDefined();
    expect(validateTemplateProfile(profile as never)).toEqual([]);
  });

  it.each(["typical", "shortest", "longest"] as const)("mẫu %s vẽ được, không lỗi công thức", (name) => {
    const sample = profile.samples[name];
    expect(checkTemplateProps("book", profile.id, { ...sample }, profile.capacity)).toEqual([]);
    const out = render(entry.component, sample);
    expect(out).not.toContain('data-part="template-issues"');
    expect(out).not.toContain("katex-error");
    expect(out).toContain(`data-book-section-purpose="${purpose}"`);
    expect(out).toContain(`id="${sample.anchorId}"`);
  });

  it("thiếu trường bắt buộc thì báo, không tự lấp dữ liệu mẫu", () => {
    const out = render(entry.component, { title: "Chỉ có tiêu đề" });
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain("anchorId");
  });
});

describe("Luyện tập: giữ khả năng", () => {
  const byId = Object.fromEntries(entries);
  const typical = (id: string) => render(byId[id].component, byId[id].profile!.samples.typical);

  it("giải thích mã dùng khối mã chung, có số dòng", () => {
    const out = typical("code-walkthrough");
    expect(out).toContain('data-block="code"');
    expect(out).toContain('data-part="line-number"');
  });

  it("lời giải gập mở được và mở sẵn", () => {
    expect(typical("worked-example")).toMatch(/<details[^>]* open=""/);
  });

  it.each([
    ["summary-checklist", "items"],
    ["closing-qa", "promptText"],
    ["worked-example", "solution"],
  ])("%s từ chối tên cũ %s", (id, name) => {
    const out = render(byId[id].component, { ...byId[id].profile!.samples.typical, [name]: "Cũ" });
    expect(out).toContain('data-part="template-issues"');
  });
});
