import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CANONICAL_TEMPLATE_PURPOSES } from "@webdocs/domain-visuals/schemas";
import {
  BOOK_CANONICAL_THEMES,
  BOOK_TEMPLATE_REGISTRY,
  BookThemeProvider,
  CANONICAL_THEME_IDS,
  getBookTemplateByPurpose,
  getBookTemplatesByGroup,
  resolveBookTheme,
} from "../src/lib/book/index.ts";

const BOOK_LIB_ROOT = path.resolve(process.cwd(), "src", "lib", "book");

function walkIndexFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkIndexFiles(full));
    else if (entry.name === "index.ts") out.push(full);
  }
  return out;
}

describe("Ngăn book/ đối xứng: 4 theme, 26 Book*Section & cấu trúc 5 tiểu-ngăn", () => {
  it("cấp gốc src/lib/book/ chỉ có index.ts và 5 tiểu-ngăn phân nhóm sâu, không dùng export *", () => {
    const rootEntries = fs.readdirSync(BOOK_LIB_ROOT).sort();
    expect(rootEntries).toEqual([
      "compiler",
      "index.ts",
      "navigation",
      "stage",
      "templates",
      "themes",
    ]);

    for (const indexFile of walkIndexFiles(BOOK_LIB_ROOT)) {
      const content = fs.readFileSync(indexFile, "utf8");
      expect(content, `${indexFile} must not use export *`).not.toMatch(/\bexport\s+\*/);
    }
  });

  it("có đủ 4 CanonicalThemeId (editorial, modern, blueprint, chalkboard)", () => {
    expect(CANONICAL_THEME_IDS).toEqual([
      "editorial",
      "modern",
      "blueprint",
      "chalkboard",
    ]);
    for (const id of CANONICAL_THEME_IDS) {
      expect(BOOK_CANONICAL_THEMES[id]).toBeDefined();
      expect(resolveBookTheme(id).id).toBe(id);
    }
    expect(resolveBookTheme("editorial").id).toBe("editorial");
    expect(resolveBookTheme("blueprint").id).toBe("blueprint");
  });

  it("đăng ký và render SSR đủ 28/28 Book*Section theo 5 nhóm", () => {
    expect(BOOK_TEMPLATE_REGISTRY).toHaveLength(28);
    expect(getBookTemplatesByGroup("opening")).toHaveLength(4);
    expect(getBookTemplatesByGroup("theory")).toHaveLength(6);
    expect(getBookTemplatesByGroup("analysis")).toHaveLength(6);
    expect(getBookTemplatesByGroup("practice")).toHaveLength(6);
    expect(getBookTemplatesByGroup("stem")).toHaveLength(6);

    for (const spec of CANONICAL_TEMPLATE_PURPOSES) {
      const entry = getBookTemplateByPurpose(spec.id);
      expect(entry, `Missing BOOK_TEMPLATE_REGISTRY entry for ${spec.id}`).toBeDefined();
      const html = renderToStaticMarkup(
        createElement(
          BookThemeProvider,
          { theme: "chalkboard" },
          // Template đã có hồ sơ từ chối dữ liệu thiếu, nên nạp mẫu điển hình của nó.
          createElement(entry!.component, { ...entry!.profile?.samples.typical, title: spec.labelVi }),
        ),
      );
      expect(html).toContain(`data-book-section-purpose="${spec.id}"`);
      expect(html).toContain('data-block="book-section"');
      expect(html).toContain('data-part="section-body"');
      expect(html).toContain('break-inside:avoid');
      expect(html).toContain('background-color:var(--theme-surface)');
      expect(html).toContain(spec.labelVi.replace(/&/g, "&amp;"));
    }
  });
});
