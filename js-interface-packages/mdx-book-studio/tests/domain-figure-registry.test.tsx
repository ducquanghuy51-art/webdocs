import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";

import { parseLesson } from "../src/lib/book/compiler/parser/parse-lesson.ts";
import { DomainFigureView } from "../src/lib/domains/index.ts";
import { DOMAIN_VISUAL_COMPONENTS, type DomainFigureBlock } from "../src/schema/blocks.ts";

const meta = { bookId: "b", chapterId: "ch-01", chapterNumber: 1, chapterTitle: "Chương 1", lessonIndex: 1, id: "l", title: "Bài" };

describe("bài MDX gọi được mọi hình của @webdocs/domain-visuals", () => {
  it("sổ đăng ký khớp hợp đồng theo từng miền", () => {
    for (const [domain, names] of Object.entries(DOMAIN_VISUAL_COMPONENTS)) {
      const contract = DOMAIN_CATALOG_METADATA.filter((item) => item.domain === domain).map((item) => item.id);
      expect([...names].sort(), domain).toEqual(contract.sort());
    }
  });

  it.each(DOMAIN_CATALOG_METADATA.map((item) => [item.id, item] as const))("biên dịch và dựng %s", (id, item) => {
    // Thuộc tính JSX dạng chuỗi giải mã thực thể HTML, nên mã hóa `&` và dấu nháy đơn trong JSON.
    const data = JSON.stringify(item.defaultProps).replaceAll("&", "&amp;").replaceAll("'", "&#39;");
    const mdx = `---\nid: l\ntitle: "Bài"\n---\n\n<DomainFigure id="fig" domain="${item.domain}" component="${id}" data='${data}' alt="Hình" />\n`;
    const block = parseLesson(mdx, "l.mdx", meta).blocks[0] as { domainFigure: DomainFigureBlock };
    const html = renderToStaticMarkup(createElement(DomainFigureView, { domainFigure: block.domainFigure }));
    expect(html).not.toContain("domain-figure-missing");
  });
});
