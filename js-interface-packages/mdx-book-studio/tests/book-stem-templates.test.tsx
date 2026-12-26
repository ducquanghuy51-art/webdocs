// Sáu template chuyên ngành của sách: hồ sơ 9 phần, hình dựng từ dữ liệu người soạn (quyết định 5 của plan-087),
// và số trong dữ liệu mẫu được tính lại bằng công thức độc lập.
import { createElement, type FC } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { validateTemplateProfile } from "@webdocs/domain-visuals/contracts";

import * as stem from "../src/lib/book/templates/stem/index.ts";
import { BOOK_TEMPLATE_REGISTRY } from "../src/lib/book/templates/registry.ts";

type Props = Record<string, unknown>;
const IDS = [
  "function-analysis",
  "physics-force-diagram",
  "physics-experiment-lab",
  "chemistry-reaction",
  "chemistry-molecular",
  "algorithm-trace",
] as const;
const SAMPLES = ["typical", "shortest", "longest"] as const;

const entryOf = (id: (typeof IDS)[number]) => BOOK_TEMPLATE_REGISTRY.find((item) => item.purpose === id)!;
const sample = (id: (typeof IDS)[number], name: (typeof SAMPLES)[number]) =>
  entryOf(id).profile!.samples[name] as unknown as Props;
const render = (id: (typeof IDS)[number], props: Props) =>
  renderToStaticMarkup(createElement(entryOf(id).component as unknown as FC<Props>, props));
const textOf = (html: string) => html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");

describe.each(IDS)("template sách %s", (id) => {
  it("có hồ sơ 9 phần khớp với chính nó", () => {
    expect(entryOf(id).profile).toBeDefined();
    expect(validateTemplateProfile(entryOf(id).profile!)).toEqual([]);
  });

  it.each(SAMPLES)("mẫu %s vẽ được: đủ chữ, hình không báo lỗi, công thức không hỏng", (name) => {
    const props = sample(id, name);
    const html = render(id, props);
    expect(html).not.toContain('data-part="template-issues"');
    expect(html).not.toContain('data-part="figure-notice"');
    expect(html).not.toContain("katex-error");
    expect(html).toContain(`id="${props.anchorId}"`);
    expect(textOf(html)).toContain(String(props.title).split(" $")[0]);
  });

  it("không ghi gì thì nêu trường thiếu, không tự dựng từ dữ liệu cố định", () => {
    const html = render(id, {});
    expect(html).toContain('data-part="template-issues"');
    expect(html).not.toContain("<svg viewBox");
  });
});

describe("hình đi theo dữ liệu người soạn", () => {
  it.each([
    ["physics-force-diagram", "forceDiagram"],
    ["chemistry-reaction", "energyProfile"],
    ["chemistry-molecular", "atoms"],
    ["algorithm-trace", "traceTable"],
  ] as const)("%s: thiếu %s thì báo đúng trường", (id, field) => {
    const { [field]: _removed, ...rest } = sample(id, "typical");
    const html = render(id, rest);
    expect(html).toContain('data-part="template-issues"');
    expect(textOf(html)).toContain(field);
  });

  it("function-analysis: không ghi variationTable thì không vẽ bảng nào", () => {
    const { variationTable: _removed, ...rest } = sample("function-analysis", "typical");
    const html = render("function-analysis", rest);
    expect(html).not.toContain('data-part="template-issues"');
    expect(html).not.toContain("<svg viewBox");
  });

  it("đổi dữ liệu thì hình đổi theo", () => {
    const trace = render("algorithm-trace", {
      ...sample("algorithm-trace", "typical"),
      traceTable: { columns: ["tổng"], steps: [{ step: 1, values: { tổng: 987654 } }] },
    });
    expect(trace).toContain("987654");
    const force = render("physics-force-diagram", {
      ...sample("physics-force-diagram", "typical"),
      forceDiagram: { bodyLabel: "Hòm", vectors: [{ label: "Lực kéo", symbolLatex: "F", angleDeg: 0, magnitude: 7, unit: "N" }] },
    });
    expect(force).not.toContain('data-part="incline"');
    expect(textOf(force)).toContain("Hòm");
  });

  it.each([
    ["function-analysis", "expression"],
    ["physics-force-diagram", "forces"],
    ["physics-experiment-lab", "measurement"],
    ["chemistry-reaction", "equation"],
    ["chemistry-molecular", "formula"],
    ["algorithm-trace", "algorithm"],
  ] as const)("%s: thuộc tính cũ %s bị từ chối", (id, name) => {
    const html = render(id, { ...sample(id, "typical"), [name]: "cũ" });
    expect(html).toContain('data-part="template-issues"');
    expect(textOf(html)).toContain(name);
  });

  it("sáu hồ sơ được xuất công khai", () => {
    expect(Object.keys(stem).filter((name) => /^book\w+Profile$/.test(name))).toHaveLength(6);
  });
});

describe("số trong dữ liệu mẫu, tính lại độc lập", () => {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const vi = (value: number, digits: number) => value.toFixed(digits).replace(".", ",");
  const figure = <T,>(id: (typeof IDS)[number], name: (typeof SAMPLES)[number], field: string) =>
    sample(id, name)[field] as T;
  type Table = { xValues: string[]; yValues: string[] };
  type Forces = { inclineAngleDeg?: number; vectors: { symbolLatex: string; magnitude: number }[] };
  type Energy = { reactantsEnergy: number; productsEnergy: number };
  type Trace = { steps: { values: Record<string, number> }[] };

  it("giá trị của hàm số ở các mốc bảng biến thiên", () => {
    const cubic = (x: number) => x ** 3 - 3 * x + 2;
    const typical = figure<Table>("function-analysis", "typical", "variationTable");
    expect(typical.yValues.slice(1, 3).map(Number)).toEqual([cubic(-1), cubic(1)]);
    const rational = (x: number) => (x * x - x + 1) / (x - 1);
    const longest = figure<Table>("function-analysis", "longest", "variationTable");
    expect([Number(longest.yValues[1]), Number(longest.yValues[3])]).toEqual([rational(0), rational(2)]);
  });

  it("vật trên mặt nghiêng 30°: N, F ma sát, gia tốc", () => {
    const [m, mu, g] = [5, 0.2, 9.8];
    const weight = m * g;
    const normal = weight * Math.cos(rad(30));
    const friction = mu * normal;
    const a = (weight * Math.sin(rad(30)) - friction) / m;
    const { vectors } = figure<Forces>("physics-force-diagram", "typical", "forceDiagram");
    [normal, weight, friction, a].forEach((value, index) => expect(vectors[index].magnitude).toBeCloseTo(value, 1));
    expect(textOf(render("physics-force-diagram", sample("physics-force-diagram", "typical")))).toContain(vi(a, 2));
  });

  it("vật nằm yên trên mặt nghiêng 20°: ma sát nghỉ đủ giữ vật", () => {
    const weight = 12 * 9.8;
    expect(Math.tan(rad(20))).toBeLessThan(0.5);
    const { vectors } = figure<Forces>("physics-force-diagram", "longest", "forceDiagram");
    const expected = [weight * Math.cos(rad(20)), weight, weight * Math.sin(rad(20))];
    expected.forEach((value, index) => expect(vectors[index].magnitude).toBeCloseTo(value, 1));
  });

  it("chu kì con lắc lò xo trong bảng số liệu", () => {
    const { rows } = figure<{ rows: { cells: Record<string, string> }[] }>("physics-experiment-lab", "typical", "dataTable");
    for (const { cells } of rows) {
      const period = 2 * Math.PI * Math.sqrt(Number(cells.m.replace(",", ".")) / 5);
      expect([cells.t10, cells.T, cells.T2]).toEqual([vi(10 * period, 2), vi(period, 3), vi(period ** 2, 3)]);
    }
  });

  it("định luật Ohm trong bảng U, I của mạch 12 Ω", () => {
    const { rows } = figure<{ rows: { cells: Record<string, string> }[] }>("physics-experiment-lab", "longest", "dataTable");
    for (const { cells } of rows) {
      expect(Number(cells.u.replace(",", ".")) / Number(cells.i.replace(",", "."))).toBeCloseTo(12, 9);
    }
  });

  it("biến thiên enthalpy từ nhiệt tạo thành (kJ/mol)", () => {
    const delta = (id: (typeof SAMPLES)[number]) => {
      const energy = figure<Energy>("chemistry-reaction", id, "energyProfile");
      return energy.productsEnergy - energy.reactantsEnergy;
    };
    // ΔfH°: H2O(l) −285,8; H2O2(l) −187,8; NO2 33,2; CO −110,5; NO 90,3; CO2 −393,5; HI 26,5.
    expect(delta("typical")).toBeCloseTo(-285.8 - -187.8, 0);
    expect(delta("shortest")).toBeCloseTo(90.3 - 393.5 - (33.2 - 110.5), 0);
    // 2HI(k) → H2(k) + I2(k): I2 ở thể khí có ΔfH° = 62,4.
    expect(delta("longest")).toBeCloseTo(62.4 - 2 * 26.5, 1);
  });

  it("vết tìm kiếm nhị phân và thuật toán Euclid", () => {
    const array = [2, 5, 8, 12, 16, 24, 31, 40];
    const expected: Record<string, number>[] = [];
    for (let lo = 0, hi = array.length - 1; lo <= hi; ) {
      const mid = Math.floor((lo + hi) / 2);
      expected.push({ lo, mid, hi, "a[mid]": array[mid] });
      if (array[mid] === 31) break;
      if (array[mid] < 31) lo = mid + 1;
      else hi = mid - 1;
    }
    expect(figure<Trace>("algorithm-trace", "typical", "traceTable").steps.map((row) => row.values)).toEqual(expected);
    const euclid: Record<string, number>[] = [];
    for (let a = 1071, b = 462; b !== 0; [a, b] = [b, a % b]) euclid.push({ a, b, r: a % b });
    expect(figure<Trace>("algorithm-trace", "longest", "traceTable").steps.map((row) => row.values)).toEqual(euclid);
  });
});
