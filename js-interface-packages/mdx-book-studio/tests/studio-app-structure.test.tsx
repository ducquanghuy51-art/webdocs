// Ứng dụng xem trước tách danh mục (tải ngay) khỏi mã dựng mẫu (tải khi mở màn hình). Test giữ hai phần khớp nhau
// và giữ cho phần tải ngay không kéo theo mã dựng.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { PRIMITIVE_CATALOG } from "../src/app/catalog/primitives/index.ts";
import { TEMPLATE_CATALOG } from "../src/app/catalog/templates.ts";
import { PRIMITIVE_DEMOS } from "../src/app/screens/components/primitives/index.ts";
import { TEMPLATE_DEMOS } from "../src/app/screens/templates/demos/index.ts";
import { createBookAssetUrls } from "../src/app/state/book-asset-urls.ts";
import { BOOK_TEMPLATE_REGISTRY } from "../src/lib/book/templates/registry.ts";

it("mỗi template trong danh mục có đúng một mẫu dựng, đúng thành phần của registry", () => {
  expect(TEMPLATE_CATALOG).toEqual(BOOK_TEMPLATE_REGISTRY.map(({ purpose, group, label }) => ({ purpose, group, label })));
  expect(Object.keys(TEMPLATE_DEMOS).sort()).toEqual(BOOK_TEMPLATE_REGISTRY.map((entry) => entry.purpose).sort());
  for (const entry of BOOK_TEMPLATE_REGISTRY) {
    expect(TEMPLATE_DEMOS[entry.purpose]().type, entry.purpose).toBe(entry.component);
  }
});

it("mỗi primitive trong danh mục có đúng một mẫu dựng", () => {
  const ids = PRIMITIVE_CATALOG.map((item) => item.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(Object.keys(PRIMITIVE_DEMOS).sort()).toEqual([...ids].sort());
});

it("địa chỉ ảnh, âm thanh, mô phỏng mã hóa bài và tên tệp", () => {
  const urls = createBookAssetUrls("sach%20a");
  expect(urls.assetUrl({ lessonId: null, file: "images/bìa 1.png" })).toBe(
    "/api/asset?book=sach%20a&lesson=&file=images%2Fb%C3%ACa%201.png",
  );
  expect(urls.mediaUrl({ lessonId: "l1", file: "a.mp3" })).toBe("/api/media?book=sach%20a&lesson=l1&file=a.mp3");
  expect(urls.simulationUrl({ lessonId: "l1", file: "s.html" })).toBe(
    "/api/simulation?book=sach%20a&lesson=l1&file=s.html",
  );
});

it("phần tải ngay của ứng dụng không import tĩnh màn hình, template, primitive hay katex", () => {
  const seen = new Set<string>();
  const packages = new Set<string>();
  const visit = (file: string) => {
    if (seen.has(file)) return;
    seen.add(file);
    if (file.endsWith(".css")) return;
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/^(?:import|export)(?!\s+type\b)[^;]*?["']([^"']+)["'];/gm)) {
      const target = match[1];
      if (!target.startsWith(".")) {
        packages.add(target);
        continue;
      }
      const base = path.resolve(path.dirname(file), target);
      const found = [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find((item) => existsSync(item) && path.extname(item));
      if (!found) throw new Error(`Không tìm thấy ${target} trong ${file}`);
      visit(found);
    }
  };
  visit(path.resolve("src/App.tsx"));

  const files = [...seen].map((file) => path.relative(process.cwd(), file).replaceAll("\\", "/"));
  expect(files).toContain("src/app/screens/StudioScreen.tsx");
  expect(files.filter((file) => file.startsWith("src/app/screens/") && !file.endsWith("/StudioScreen.tsx"))).toEqual([]);
  expect(files.filter((file) => /^src\/lib\/(primitives|layouts|domains|compute|book\/(templates|stage|navigation))\//.test(file))).toEqual([]);
  expect([...packages].filter((name) => name === "katex" || /^@webdocs\/domain-visuals(\/renderers)?$/.test(name))).toEqual([]);
});
