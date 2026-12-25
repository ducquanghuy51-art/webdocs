import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { BookGeometryAuditView } from "../src/app/audit/BookGeometryAuditView.tsx";

it("BookGeometryAuditView renders 28 templates + 48 domains + 20 primitives/diagrams cleanly in read and print modes", () => {
  for (const mode of ["read", "print"] as const) {
    const html = renderToStaticMarkup(
      <BookGeometryAuditView scope="all" theme="editorial" mode={mode} />,
    );
    expect(html).toContain('data-audit-root="true"');
    expect(html).toContain('data-audit-studio="mdx-book"');
    expect(html).toContain(`data-audit-mode="${mode}"`);

    const items = html.match(/data-audit-item="/g) ?? [];
    expect(items.length).toBe(96);
    expect(html).not.toContain("NaN");
    expect(html).not.toContain("undefined");
  }
});

it("trang đo vẽ mẫu theo đúng theme được chọn, không lấy theme mặc định", () => {
  for (const theme of ["editorial", "modern", "blueprint", "chalkboard"] as const) {
    const html = renderToStaticMarkup(<BookGeometryAuditView scope="templates" theme={theme} mode="read" />);
    expect(html).toContain(`data-style="${theme}"`);
    const themes = new Set([...html.matchAll(/data-book-theme="([a-z]+)"/g)].map((m) => m[1]));
    expect([...themes]).toEqual([theme]);
  }
});
