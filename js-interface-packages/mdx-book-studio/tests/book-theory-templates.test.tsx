// Sáu template lý thuyết của sách: mỗi mục có hồ sơ 9 phần, chỉ dựng từ dữ liệu người viết và không in LaTeX thô.
import { createElement, type FC } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { checkTemplateProps, validateTemplateProfile } from "@webdocs/domain-visuals/contracts";

import { getBookTemplatesByGroup } from "../src/lib/book/templates/registry.ts";

const theory = getBookTemplatesByGroup("theory");
const SAMPLES = ["typical", "shortest", "longest"] as const;

/** Chữ người đọc thấy: bỏ phần KaTeX (MathML còn giữ mã LaTeX trong annotation). */
const visibleText = (out: string) => out.replace(/<annotation[\s\S]*?<\/annotation>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");

const render = (component: unknown, props: object) => renderToStaticMarkup(createElement(component as FC<object>, props));

describe("template lý thuyết của sách", () => {
  it("đủ sáu mục, mục nào cũng có hồ sơ", () => {
    expect(theory).toHaveLength(6);
    expect(theory.filter((entry) => !entry.profile).map((entry) => entry.purpose)).toEqual([]);
  });

  describe.each(theory.map((entry) => [entry.purpose, entry] as const))("%s", (_, entry) => {
    it("hồ sơ khớp với chính nó", () => {
      expect(validateTemplateProfile(entry.profile!)).toEqual([]);
    });

    it.each(SAMPLES)("mẫu %s vẽ được, không in LaTeX thô", (name) => {
      const sample = entry.profile!.samples[name];
      expect(checkTemplateProps("book", entry.profile!.id, { ...sample }, entry.profile!.capacity)).toEqual([]);
      const out = render(entry.component, sample);
      expect(out).not.toContain('data-part="template-issues"');
      expect(out).not.toContain("katex-error");
      expect(out).toContain(`id="${sample.anchorId}"`);
      expect(visibleText(out)).not.toMatch(/\$|\\[a-zA-Z]+|==/);
    });

    it("không có dữ liệu thì báo lỗi, không lấy dữ liệu mẫu lấp vào", () => {
      const out = render(entry.component, {});
      expect(out).toContain('data-part="template-issues"');
      expect(out).toContain("anchorId");
      expect(out).not.toContain('data-block="book-section"');
    });
  });

  it.each([
    ["intuition-analogy", "formalModel"],
    ["theorem-proof", "proofSummary"],
    ["theorem-corollary-edge", "theoremStatement"],
    ["property-axioms", "items"],
    ["property-axioms", "systemName"],
  ])("%s từ chối tên cũ %s", (purpose, name) => {
    const entry = theory.find((item) => item.purpose === purpose)!;
    const out = render(entry.component, { ...entry.profile?.samples.typical, [name]: "cũ" });
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain(name);
  });
});
