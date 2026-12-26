// Bốn template mở đầu của sách: hồ sơ 9 phần, ba dữ liệu mẫu, từ chối tên cũ và không tự lấp dữ liệu thiếu.
import { createElement, type FC } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { checkTemplateProps, validateTemplateProfile, type TemplateProfile } from "@webdocs/domain-visuals/contracts";

import {
  BookAgendaRoadmapSection,
  BookLessonIntroSection,
  BookNarrativeHookSection,
  BookSectionDividerSection,
  bookAgendaRoadmapProfile,
  bookLessonIntroProfile,
  bookNarrativeHookProfile,
  bookSectionDividerProfile,
} from "../src/lib/book/templates/opening/index.ts";
import { getBookTemplateByPurpose } from "../src/lib/book/templates/index.ts";

const html = (component: FC<never>, props: object) => renderToStaticMarkup(createElement(component as FC<object>, props));

const CASES = [
  { id: "lesson-intro", component: BookLessonIntroSection, profile: bookLessonIntroProfile, required: "objectives", old: "summary" },
  { id: "agenda-roadmap", component: BookAgendaRoadmapSection, profile: bookAgendaRoadmapProfile, required: "agenda", old: "steps" },
  { id: "section-divider", component: BookSectionDividerSection, profile: bookSectionDividerProfile, required: "sectionNumber", old: "number" },
  { id: "narrative-hook", component: BookNarrativeHookSection, profile: bookNarrativeHookProfile, required: "question", old: "hookQuestion" },
] as const;

describe.each(CASES)("template sách $id", ({ id, component, profile, required, old }) => {
  const { samples } = profile as unknown as TemplateProfile<"book", typeof id>;

  it("hồ sơ đủ 9 phần, khớp với chính nó và đã đăng ký", () => {
    expect(validateTemplateProfile(profile as never)).toEqual([]);
    expect(getBookTemplateByPurpose(id)?.profile).toBe(profile);
  });

  it.each(["typical", "shortest", "longest"] as const)("mẫu %s vẽ được", (name) => {
    const sample = samples[name];
    expect(checkTemplateProps("book", id, { ...sample }, profile.capacity)).toEqual([]);
    const out = html(component, sample);
    expect(out).not.toContain('data-part="template-issues"');
    expect(out).not.toContain("katex-error");
    expect(out).toContain(`id="${sample.anchorId}"`);
    expect(out).toContain(sample.title);
  });

  it("thiếu trường bắt buộc thì nêu tên, không lấy dữ liệu mẫu", () => {
    const out = html(component, { anchorId: "a", title: "Tiêu đề thử" });
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain(required);
  });

  it("tên lạ hoặc tên cũ bị từ chối", () => {
    const out = html(component, { ...samples.typical, [old]: "Cũ" });
    expect(out).toContain('data-part="template-issues"');
    expect(out).toContain(old);
  });
});

describe("nội dung theo dữ liệu", () => {
  it("lộ trình: mỗi mục một dòng, có thời lượng và điểm nhấn", () => {
    const out = html(BookAgendaRoadmapSection, {
      anchorId: "a",
      title: "Lộ trình",
      agenda: ["Mục một", { title: "Mục hai", durationLabel: "20 phút", emphasis: true }],
    });
    expect(out.match(/<li/g)).toHaveLength(2);
    expect(out).toContain("20 phút");
    expect(out).toContain('data-emphasis="true"');
  });

  it("dẫn nhập: số liệu có đơn vị; bỏ số liệu thì không chừa chỗ", () => {
    const base = { anchorId: "a", title: "Đường tắt", question: "Vì sao thêm đường lại tắc hơn?" };
    expect(html(BookNarrativeHookSection, { ...base, statistic: { value: "80", unit: "phút" } })).toContain("phút");
    expect(html(BookNarrativeHookSection, base)).not.toContain('<div data-part="hook-statistic"');
  });
});
