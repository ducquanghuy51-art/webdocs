import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BookPhysicsForceDiagramSection, bookPhysicsForceDiagramProfile } from "../src/lib/book/templates/stem/index.ts";

describe("K2-03: sơ đồ lực của mục sách khớp tiêu đề mặt phẳng nghiêng", () => {
  it("vẽ mặt nghiêng, không vẽ hợp lực chếch xuống sàn", () => {
    const html = renderToStaticMarkup(createElement(BookPhysicsForceDiagramSection, bookPhysicsForceDiagramProfile.samples.typical));
    expect(html).toContain('data-part="incline"');
    expect(html).not.toContain('data-part="resultant"');
    expect(html.replace(/<[^>]+>/g, "")).toContain("42,4");
  });
});
