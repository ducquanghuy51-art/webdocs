// Bảy sơ đồ và nhóm nhấn mạnh của sách (plan-087, gói P6): thuộc tính theo hợp đồng, không mất dữ liệu, màu theo theme.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { createElement as h, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import * as lib from "../src/lib/index.ts";

type Any = ComponentType<any>;
const make = (name: string, props: object) => renderToStaticMarkup(h((lib as unknown as Record<string, Any>)[name], props));

/** Đủ năm trường của `PrimitiveItem`. */
const item = (n: number, emphasis = false) => ({ id: `m${n}`, badge: `B${n}`, title: `Mục ${n}`, detail: `Diễn giải ${n}`, emphasis });
const node = (id: string, children?: object[]) => ({ id, badge: `b-${id}`, title: `Nút ${id}`, detail: `d-${id}`, children });

const LISTS: [string, object][] = [
  ["BookTimelineRail", { items: [{ ...item(1), time: "1687" }, { ...item(2, true), time: "1905" }] }],
  ["BookProcessChevronFlow", { steps: [item(1), item(2, true)] }],
  ["BookCycleRadialDiagram", { nodes: [item(1), item(2, true)] }],
  ["BookMatrixQuadrant2x2", { quadrants: [item(1), item(2, true), item(3), item(4)] }],
];

describe("sơ đồ theo hợp đồng", () => {
  it.each(LISTS)("%s in đủ nhãn, tên, diễn giải; đánh dấu mục nhấn; có tiêu đề và chú thích", (name, props) => {
    const out = make(name, { ...props, title: "Tên sơ đồ", caption: "Chú thích sơ đồ" });
    for (const text of ["B1", "Mục 1", "Diễn giải 1", "B2", "Mục 2", "Diễn giải 2", "Tên sơ đồ", "Chú thích sơ đồ"]) expect(out).toContain(text);
    expect(out.match(/data-emphasis="true"/g)).toHaveLength(1);
    expect(out).toContain("<figcaption");
  });

  it.each(["BookTimelineRail", "BookProcessChevronFlow"])("%s xếp ngang hoặc dọc", (name) => {
    const props = Object.fromEntries(LISTS)[name];
    expect(make(name, props)).toContain('data-orientation="horizontal"');
    expect(make(name, { ...props, orientation: "vertical" })).toContain('data-orientation="vertical"');
  });

  it("cây phân cấp vẽ mọi tầng, không chỉ hai tầng", () => {
    const out = make("BookHierarchyTreeGraph", { root: node("goc", [node("a", [node("a1", [node("a11")])])]), title: "Cây", caption: "Ba tầng" });
    for (const text of ["Nút goc", "Nút a11", "d-a11", "b-a11", "Cây", "Ba tầng"]) expect(out).toContain(text);
  });

  it("Venn in phần tử, diễn giải của từng tập; mỗi tập một màu chuỗi", () => {
    const out = make("BookVennOverlapDiagram", {
      sets: [{ ...item(1), items: ["hai", "ba"] }, item(2, true), item(3)],
      intersectionLabel: "Phần chung của cả ba tập hợp",
      title: "Venn",
      caption: "Ba tập",
    });
    for (const text of ["B1", "Mục 1", "Diễn giải 1", "hai", "ba", "Mục 3", "Phần chung của cả ba tập hợp", "Venn", "Ba tập"]) expect(out).toContain(text);
    for (const series of [1, 2, 3]) expect(out).toContain(`var(--theme-series-${series})`);
    expect(out).not.toContain("<text");
  });

  it("mũi tên chú thích: tên là chữ thật (không co theo hình), màu theo sắc thái", () => {
    const props = { from: { x: 40, y: 40 }, to: { x: 320, y: 150 }, title: "Điểm cực trị" };
    const out = make("BookConnectorAnnotation", { ...props, tone: "warning" });
    expect(out).toContain("Điểm cực trị");
    expect(out).toContain("var(--theme-tone-warning-ink)");
    expect(out).not.toContain("<text");
    expect(make("BookConnectorAnnotation", props)).toContain("var(--theme-accent)");
    expect(() => make("BookConnectorAnnotation", { from: props.from, to: props.to })).not.toThrow();
  });
});

describe("tiêu đề mục và dải chủ đề", () => {
  it("eyebrow, badge, subtitle, align", () => {
    const out = make("BookSectionHeader", { eyebrow: "Chương 1", badge: "1.2", title: "Đạo hàm", subtitle: "Tóm tắt", align: "center" });
    for (const text of ["Chương 1", "1.2", "Đạo hàm", "Tóm tắt", 'data-part="eyebrow"', 'data-part="badge"', "text-align:center"]) expect(out).toContain(text);
    expect(make("BookSectionHeader", { title: "x" })).toContain("text-align:left");
  });

  it("dải chủ đề nhấn bằng emphasis", () => {
    expect(make("BookTopicPillBar", { items: [{ label: "Đạo hàm", emphasis: true }] })).toContain('data-emphasis="true"');
  });
});

it("sơ đồ và khối nhấn mạnh không viết mã màu", () => {
  const root = path.resolve(import.meta.dirname, "../src/lib/primitives");
  for (const folder of ["diagrams", "overlays"]) {
    for (const file of readdirSync(path.join(root, folder))) {
      expect(readFileSync(path.join(root, folder, file), "utf8"), file).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    }
  }
});
