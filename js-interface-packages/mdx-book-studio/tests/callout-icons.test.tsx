import React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { TONE_ICON_PATHS, TONES } from "@webdocs/scene-renderer/theme";

import { BookCallout } from "../src/lib/primitives/overlays/BookCallout.tsx";

describe("biểu tượng hộp ghi chú", () => {
  it("BookCallout vẽ đúng bộ biểu tượng chung ở cả năm sắc thái", () => {
    for (const tone of TONES) {
      const html = renderToStaticMarkup(<BookCallout tone={tone}>Nội dung</BookCallout>);
      expect([...html.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1])).toEqual(TONE_ICON_PATHS[tone]);
    }
  });

  it("hộp có tiêu đề riêng: tên sắc thái nằm ở biểu tượng, không chồng một lớp chữ ẩn lên tiêu đề", () => {
    const html = renderToStaticMarkup(<BookCallout tone="info" title="Định lý">Nội dung</BookCallout>);
    expect(html).toMatch(/<svg role="img" aria-label="Thông tin"/);
    expect(html).not.toContain(">Thông tin<");
  });
});
