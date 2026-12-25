import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { BookGeometryAuditHarness } from "../src/app/audit/BookGeometryAuditHarness.tsx";

it("BookGeometryAuditHarness renders 28 templates + 48 domains + 18 primitives/diagrams cleanly in read and print modes", () => {
  for (const mode of ["read", "print"] as const) {
    const html = renderToStaticMarkup(
      <BookGeometryAuditHarness scope="all" theme="editorial" mode={mode} />,
    );
    expect(html).toContain('data-audit-root="true"');
    expect(html).toContain('data-audit-studio="mdx-book"');
    expect(html).toContain(`data-audit-mode="${mode}"`);

    const items = html.match(/data-audit-item="/g) ?? [];
    expect(items.length).toBe(94);
    expect(html).not.toContain("NaN");
    expect(html).not.toContain("undefined");
  }
});
