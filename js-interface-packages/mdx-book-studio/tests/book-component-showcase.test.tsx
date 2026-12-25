import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { BookCoreRendererShell } from "../src/lib/index.ts";
import { BookStyleProvider } from "../src/lib/core/runtime/book-style-context.tsx";
import { BookComponentShowcase } from "../src/app/components/book-component-showcase.tsx";
import { buildDomainFigureMdxSnippet } from "../src/app/lib/domain-snippet.ts";
import { BookStudioApp } from "../src/app/BookStudioApp.tsx";

it("BookComponentShowcase renders SSR cleanly and generates valid <DomainFigure> MDX snippets", () => {
  const html = renderToStaticMarkup(<BookComponentShowcase />);
  expect(html).toContain('data-book-showcase="mdx-book"');
  expect(html).toContain("Domain Visuals (48 Book*)");
  expect(html).toContain("Primitives &amp; Diagrams (18)");
  expect(html).toContain("Book*Section Templates (28)");
  expect(html).not.toContain("NaN");
  expect(html).not.toContain("undefined");

  const snippet = buildDomainFigureMdxSnippet(DOMAIN_CATALOG_METADATA[0]);
  expect(snippet).toContain("<DomainFigure");
  expect(snippet).toContain(`component="${DOMAIN_CATALOG_METADATA[0].id}"`);
});

it("BookCoreRendererShell renders all 48 DOMAIN_CATALOG_METADATA entries cleanly", () => {
  expect(DOMAIN_CATALOG_METADATA.length).toBe(48);
  for (const item of DOMAIN_CATALOG_METADATA) {
    const html = renderToStaticMarkup(
      <BookStyleProvider style="editorial">
        <BookCoreRendererShell
          component={item.id}
          data={item.defaultProps}
          bookTheme="editorial"
          alt={item.titleVi}
          domain={item.domain}
        />
      </BookStyleProvider>,
    );
    expect(html).toContain('data-medium="book"');
    expect(html).not.toContain("NaN");
    expect(html).not.toContain("undefined");
  }
});

it("BookStudioApp renders unified StudioShellLayout cleanly with 4 pillars", () => {
  const html = renderToStaticMarkup(<BookStudioApp />);
  expect(html).toContain('data-studio-shell="mdxbook"');
  for (const label of ["Tổng quan", "Ví dụ", "Mẫu dựng sẵn", "Hình chuyên ngành", "Khối cơ bản", "Bố cục", "Tính toán", "Phòng thử nghiệm", "Chế độ phát triển"]) {
    expect(html).toContain(label);
  }
  expect(html).toContain("Examples");
  expect(html).toContain("Templates");
  expect(html).not.toContain("Components (5 ngăn)");
  expect(html).not.toContain("Theo sách");
  expect(html).toContain("Editorial");
  expect(html).toContain("Chalkboard");
  expect(html).not.toContain("NaN");
});
