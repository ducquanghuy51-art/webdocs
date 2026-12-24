import React from "react";
import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CANONICAL_UNIFIED_LESSONS, compileLessonForMedium } from "@webdocs/domain-visuals/lessons";
import { BookCoreRendererShell } from "../src/lib/domains/index.ts";

it("renders all 5 subject unified lessons through BookCoreRendererShell cleanly", () => {
  for (const lesson of CANONICAL_UNIFIED_LESSONS) {
    const compiled = compileLessonForMedium(lesson, "book");
    for (const block of compiled.blocks) {
      const html = renderToStaticMarkup(
        <BookCoreRendererShell
          component={block.component}
          data={block.data}
          bookTheme={lesson.canonicalTheme}
          alt={block.caption}
          domain={lesson.subject}
        />,
      );
      expect(html).toContain('data-medium="book"');
      expect(html).not.toContain("NaN");
    }
  }
});
