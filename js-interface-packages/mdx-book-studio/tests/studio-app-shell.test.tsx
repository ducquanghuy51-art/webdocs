// Khung chung của ba studio (guide-008, mục 3): tên lấy từ danh mục chung, theme sách không tràn ra bàn làm việc.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { CORE_PRIMITIVES, LAYOUT_COMPONENTS, LAYOUT_GROUPS, LAYOUT_GROUP_IDS } from "@webdocs/domain-visuals/contracts";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { buildWorkbenchItems } from "../src/app/catalog/workbench-items.ts";
import { ComponentsScreen } from "../src/app/screens/components/ComponentsScreen.tsx";
import { TEMPLATE_CATALOG, templateComponentName } from "../src/app/catalog/templates.ts";
import { BOOK_TEMPLATE_REGISTRY } from "../src/lib/book/templates/registry.ts";
import { TemplatesScreen } from "../src/app/screens/templates/TemplatesScreen.tsx";
import type { StudioState } from "../src/app/state/use-studio-state.ts";

const APP = path.resolve("src/app");
const appFiles = () =>
  readdirSync(APP, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => path.join(APP, file));

it("mọi tệp trong src/app đều được app nạp tới, không còn thành phần chết", () => {
  const seen = new Set<string>();
  const pending = [path.resolve("src/main.tsx")];
  while (pending.length > 0) {
    const file = pending.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, specifier] of readFileSync(file, "utf8").matchAll(/(?:from\s*|import\s*\(\s*|^import\s+)["'](\.[^"'?]+)["']/gm)) {
      const base = path.resolve(path.dirname(file), specifier);
      const target = [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find((item) => existsSync(item) && /\.tsx?$/.test(item));
      if (target) pending.push(target);
    }
  }
  expect(appFiles().filter((file) => !seen.has(file)).map((file) => path.relative(APP, file))).toEqual([]);
});

it("app chỉ dùng biến --ws-* mà khung chung có khai", () => {
  const shell = path.resolve("../studio-shell/src");
  const defined = new Set(
    ["styles/studio-shell.css", "generated/shell-theme.css"].flatMap((file) =>
      [...readFileSync(path.join(shell, file), "utf8").matchAll(/(--ws-[a-z0-9-]+)\s*:/g)].map((match) => match[1]),
    ),
  );
  const unknown = appFiles().flatMap((file) =>
    [...readFileSync(file, "utf8").matchAll(/var\((--ws-[a-z0-9-]+)/g)].map((match) => match[1]).filter((name) => !defined.has(name)),
  );
  expect(unknown).toEqual([]);
});

const items = (componentSlot: "primitives" | "layouts") =>
  buildWorkbenchItems({ componentSlot, filteredDomains: DOMAIN_CATALOG_METADATA, primFilter: "all", primQuery: "" });

it("khối cơ bản: tên, nhóm và thứ tự khối lõi theo hợp đồng chung; khối còn lại là Đặc thù", () => {
  const list = items("primitives");
  const coreNames = Object.keys(CORE_PRIMITIVES);
  const core = list.filter((item) => item.group !== "native");
  for (const item of list) {
    const spec = CORE_PRIMITIVES[item.name.replace(/^Book/, "") as keyof typeof CORE_PRIMITIVES];
    expect(item.group, item.name).toBe(spec?.group ?? "native");
    if (spec) expect(item.title).toBe(spec.labelVi);
    expect(item.syncTier, item.name).toBeUndefined();
  }
  const order = core.map((item) => coreNames.indexOf(item.name.replace(/^Book/, "")));
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(list.slice(0, core.length)).toEqual(core);
});

it("bố cục đúng 5 nhóm, tên và thứ tự theo hợp đồng", () => {
  expect(items("layouts").map((item) => [item.group, item.name, item.title])).toEqual(
    LAYOUT_GROUP_IDS.map((id) => [id, LAYOUT_COMPONENTS.book[id], LAYOUT_GROUPS[id].labelVi]),
  );
});

/** React đưa thẻ <style> của khối sách lên đầu chuỗi; bỏ đi để chỉ xét đánh dấu. */
const markup = (node: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(node).replace(/<style[\s\S]*?<\/style>/g, "");

const studio = (state: Partial<StudioState>) =>
  ({
    selectedPurpose: "lesson-intro",
    templateLayout: "stage",
    templateFocus: 0,
    designChoice: "chalkboard",
    resolvedCanonicalTheme: "chalkboard",
    viewport: "mobile",
    componentSlot: "layouts",
    viewMode: "grid",
    wbItems: items("layouts"),
    activeWbId: "SplitBlockLayout",
    ...state,
  }) as StudioState;

it("theme sách và khổ xem chỉ bọc bản xem trước, không bọc bàn làm việc", () => {
  const stage = markup(<TemplatesScreen studio={studio({})} />);
  expect(stage.indexOf("data-template-workbench")).toBeGreaterThanOrEqual(0);
  expect(stage.indexOf('data-style="chalkboard"')).toBeGreaterThan(stage.indexOf("data-template-workbench"));
  expect(stage.startsWith('<div class="ws-workbench"')).toBe(true);

  const all = markup(<TemplatesScreen studio={studio({ templateLayout: "all" })} />);
  expect(all).toContain('data-template="closing-qa"');
  expect(all.indexOf('data-style="chalkboard"')).toBeGreaterThan(all.indexOf('data-template="lesson-intro"'));

  const grid = markup(<ComponentsScreen studio={studio({})} />);
  expect(grid).toContain('data-studio-workbench="grid"');
  expect(grid).not.toContain("data-style=");
});

it("tên thẻ template suy ra ở phần tải ngay khớp registry", () => {
  expect(TEMPLATE_CATALOG.map((entry) => templateComponentName(entry.purpose))).toEqual(BOOK_TEMPLATE_REGISTRY.map((entry) => entry.componentName));
});
