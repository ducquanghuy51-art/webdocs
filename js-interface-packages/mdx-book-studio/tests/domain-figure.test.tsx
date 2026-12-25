import React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { parseLesson } from "../src/lib/book/compiler/parser/parse-lesson.ts";
import { compileBook } from "../src/lib/book/compiler/parser/read-book.ts";
import { runFastDomainFigure } from "../src/lib/book/compiler/index.ts";
import { BOOK_THEMES, type DomainFigureBlock } from "../src/schema/index.ts";
import {
  DomainFigureView,
  BookVariationTable,
  BookSignTable,
  BookNumberLine,
  BookCoordinatePlane,
  BookGeometryCanvas,
  BookGraphCanvas,
  BookForceVector,
  BookElectricCircuit,
  BookEnergyLevel,
  BookRayOpticsBench,
  BookThermoCycleDiagram,
  BookBohrAtom,
  BookOrbitalBox,
  BookEnergyProfile,
  BookPeriodicTableHighlight,
  BookMoleculeDiagram,
  BookTitrationBench,
  BookElectrochemicalCell,
  BookBoxPlot,
  BookHistogram,
  BookScatterRegression,
  BookBarChart,
  BookLineChart,
  BookCodeWindow,
  BookCodeDiff,
  BookTraceTable,
} from "../src/lib/domains/index.ts";

describe("<DomainFigure> & @webdocs/domain-visuals trong mdx-book-studio", () => {
  const sampleMeta = {
    bookId: "test-book",
    chapterId: "ch-01",
    chapterNumber: 1,
    chapterTitle: "Chương 1",
    lessonIndex: 1,
    id: "domain-test",
    title: "Kiểm tra DomainFigure",
  };

  it("biên dịch hợp lệ thẻ <DomainFigure> với JSON tĩnh", () => {
    const mdx = [
      "---",
      "id: domain-test",
      'title: "Kiểm tra DomainFigure"',
      "---",
      "",
      '<DomainFigure id="fig-vt" domain="math" component="VariationTableView" data=\'{"xValues":["-∞","0","+∞"],"derivativeSigns":["-","+"],"yValues":["+∞","0","+∞"]}\' alt="Bảng biến thiên" caption="Ví dụ" />',
      "",
    ].join("\n");

    const parsed = parseLesson(mdx, "domain-test.mdx", sampleMeta);
    expect(parsed.blocks).toHaveLength(1);
    const block = parsed.blocks[0] as { tag: string; domainFigure?: DomainFigureBlock };
    expect(block.tag).toBe("DomainFigure");
    expect(block.domainFigure?.domain).toBe("math");
    expect(block.domainFigure?.component).toBe("VariationTableView");
  });

  it("từ chối domain, component hoặc JSON data không hợp lệ ở build-time", () => {
    const badDomain = [
      "---",
      "id: bad-1",
      'title: "Bad 1"',
      "---",
      "",
      '<DomainFigure id="f1" domain="unknown" component="VariationTableView" data="{}" alt="x" />',
    ].join("\n");
    expect(() => parseLesson(badDomain, "bad1.mdx", sampleMeta)).toThrow(/domain/);

    const badComp = [
      "---",
      "id: bad-2",
      'title: "Bad 2"',
      "---",
      "",
      '<DomainFigure id="f2" domain="math" component="BohrAtomView" data="{}" alt="x" />',
    ].join("\n");
    expect(() => parseLesson(badComp, "bad2.mdx", sampleMeta)).toThrow(/không thuộc domain/);

    const badJson = [
      "---",
      "id: bad-3",
      'title: "Bad 3"',
      "---",
      "",
      '<DomainFigure id="f3" domain="math" component="VariationTableView" data="{not-json}" alt="x" />',
    ].join("\n");
    expect(() => parseLesson(badJson, "bad3.mdx", sampleMeta)).toThrow(/JSON hợp lệ/);
  });

  it("render SSR sạch qua cả 3 theme sách (classic, modern, notebook)", () => {
    const fig: DomainFigureBlock = {
      kind: "domain-figure",
      domain: "chemistry",
      component: "BohrAtomView",
      data: { symbol: "Mg", atomicNumber: 12, shells: [2, 8, 2] },
      alt: "Bohr Mg",
    };

    for (const theme of BOOK_THEMES) {
      const html = renderToStaticMarkup(<DomainFigureView domainFigure={fig} bookTheme={theme} />);
      expect(html).toContain('data-part="domain-figure"');
      expect(html).toContain("Mg");
    }
  });

  it("biên dịch thành công sách mẫu fast-compute-showcase có <DomainFigure>", () => {
    const compiled = compileBook("examples/fast-compute-showcase");
    const lesson = compiled.lessons.find((l) => l.id === "fast-figures-demo");
    expect(lesson).toBeDefined();
    const domainBlocks = (lesson?.blocks ?? []).filter(
      (b) => b.type === "block" && b.tag === "DomainFigure",
    );
    expect(domainBlocks.length).toBe(4);
    const liveBlock = domainBlocks.find(
      (b) => (b as { id?: string }).id === "fig-domain-bohr-live",
    ) as { domainFigure?: DomainFigureBlock } | undefined;
    expect(liveBlock?.domainFigure?.engine).toBe("fastgeneralchemistry");
    expect(liveBlock?.domainFigure?.data.shells).toEqual([2, 8, 2]);
  });
});

describe("Wave 2 @webdocs/domain-visuals trong mdx-book-studio", () => {
  it("render SSR sạch các component Wave 2 qua DomainFigureView", () => {
    const samples: readonly DomainFigureBlock[] = [
      {
        kind: "domain-figure",
        domain: "math",
        component: "CoordinatePlaneView",
        data: { xMin: -2, xMax: 2, yMin: -1, yMax: 4, curves: [{ kind: "data", points: [{ x: -1, y: 1 }, { x: 1, y: 1 }] }] },
        alt: "CoordinatePlane",
      },
      {
        kind: "domain-figure",
        domain: "physics",
        component: "RayOpticsBenchView",
        data: { focalLength: 30, objectDistance: 60, objectHeight: 20 },
        alt: "RayOptics",
      },
      {
        kind: "domain-figure",
        domain: "chemistry",
        component: "ElectrochemicalCellView",
        data: { anodeLabel: "Zn", cathodeLabel: "Cu", cellPotentialV: 1.1 },
        alt: "ElectrochemicalCell",
      },
      {
        kind: "domain-figure",
        domain: "charts",
        component: "BarChartView",
        data: { bars: [{ label: "A", value: 12 }] },
        alt: "BarChart",
      },
    ];

    for (const fig of samples) {
      const html = renderToStaticMarkup(<DomainFigureView domainFigure={fig} bookTheme="modern" />);
      expect(html).toContain('data-part="domain-figure"');
      expect(html).toContain("<svg");
    }
  });
});

describe("Kiểm tra schema từng component của <DomainFigure>", () => {
  it("từ chối <DomainFigure> thiếu trường bắt buộc của component ngay ở build-time", () => {
    const missingFields = [
      "---",
      "id: bad-schema",
      'title: "Bad Schema"',
      "---",
      "",
      '<DomainFigure id="f-bohr-bad" domain="chemistry" component="BohrAtomView" data=\'{"symbol":"Mg"}\' alt="x" />',
    ].join("\n");

    expect(() =>
      parseLesson(missingFields, "bad-schema.mdx", {
        bookId: "test-book",
        chapterId: "ch-01",
        chapterNumber: 1,
        chapterTitle: "Chương 1",
        lessonIndex: 1,
        id: "bad-schema",
        title: "Bad Schema",
      }),
    ).toThrow(/atomicNumber.*shells|shells.*atomicNumber/);
  });

  it("runFastDomainFigure sinh DomainFigureBlock hợp lệ từ 15 adapt*ToProps và render SSR sạch", () => {
    const variation = runFastDomainFigure({
      adapter: "variation",
      payload: {
        xValues: ["-∞", "0", "+∞"],
        derivativeSigns: ["-", "0", "+"],
        yValues: ["+∞", "0", "+∞"],
      },
      alt: "Bảng biến thiên parabol",
    });
    expect(variation.component).toBe("VariationTableView");
    expect(variation.engine).toBe("fastcalc");

    const thermo = runFastDomainFigure({
      adapter: "thermo-cycle",
      payload: {
        states: [
          { label: "A", p: 2e5, V: 0.005 },
          { label: "B", p: 1e5, V: 0.01 },
          { label: "C", p: 1e5, V: 0.005 },
        ],
      },
      alt: "Chu trình nhiệt động",
    });
    expect(thermo.component).toBe("ThermoCycleDiagramView");

    const bohr = runFastDomainFigure({
      adapter: "bohr-atom",
      payload: { symbol: "Mg", atomicNumber: 12, shells: [2, 8, 2] },
      alt: "Bohr Mg",
    });
    expect(bohr.component).toBe("BohrAtomView");

    const organic = runFastDomainFigure({
      adapter: "organic-molecule",
      payload: {
        atoms: [
          { id: "c1", element: "C", x: 0, y: 0 },
          { id: "o1", element: "O", x: 40, y: 0 },
        ],
        bonds: [{ from: "c1", to: "o1", order: 2 }],
      },
      alt: "Phân tử hữu cơ",
    });
    expect(organic.component).toBe("MoleculeDiagramView");

    for (const fig of [variation, thermo, bohr, organic]) {
      const html = renderToStaticMarkup(<DomainFigureView domainFigure={fig} bookTheme="editorial" />);
      expect(html).toContain('data-part="domain-figure"');
      expect(html).toContain("<svg");
    }
  });

  it("xuất đủ 26 Book* component độc lập và render SSR sạch", () => {
    const renders: readonly [string, React.ReactElement][] = [
      ["BookVariationTable", <BookVariationTable key="1" xValues={["-∞", "0", "+∞"]} derivativeSigns={["-", "+"]} yValues={["+∞", "0", "+∞"]} />],
      ["BookSignTable", <BookSignTable key="2" xValues={["-∞", "1", "+∞"]} rows={[{ label: "x - 1", signs: ["-", "+"], boundaries: ["0"] }]} />],
      ["BookNumberLine", <BookNumberLine key="3" min={-4} max={4} intervals={[{ start: -2, end: 3, startInclusive: true, endInclusive: false }]} />],
      ["BookCoordinatePlane", <BookCoordinatePlane key="4" xMin={-2} xMax={2} yMin={-1} yMax={4} curves={[{ kind: "data", points: [{ x: -1, y: 1 }, { x: 1, y: 1 }] }]} />],
      ["BookGeometryCanvas", <BookGeometryCanvas key="5" points={[{ id: "A", x: 50, y: 50 }]} />],
      ["BookGraphCanvas", <BookGraphCanvas key="6" nodes={[{ id: "A", x: 50, y: 50 }]} edges={[]} />],
      ["BookForceVector", <BookForceVector key="7" vectors={[{ label: "F", angleDeg: 0, magnitude: 10 }]} />],
      ["BookElectricCircuit", <BookElectricCircuit key="8" elements={[{ id: "v", kind: "source", label: "E", value: "12V" }, { id: "r", kind: "resistor", label: "R", value: "6Ω" }]} />],
      ["BookEnergyLevel", <BookEnergyLevel key="9" levels={[{ label: "n=1", energyEv: -13.6 }]} />],
      ["BookRayOpticsBench", <BookRayOpticsBench key="10" focalLength={30} objectDistance={60} objectHeight={20} />],
      ["BookThermoCycleDiagram", <BookThermoCycleDiagram key="11" states={[{ label: "1", volume: 2, pressure: 4 }, { label: "2", volume: 6, pressure: 4 }, { label: "3", volume: 6, pressure: 1 }]} />],
      ["BookBohrAtom", <BookBohrAtom key="12" symbol="Mg" atomicNumber={12} shells={[2, 8, 2]} />],
      ["BookOrbitalBox", <BookOrbitalBox key="13" orbitals={[{ subshell: "1s", boxes: ["both"] }]} />],
      ["BookEnergyProfile", <BookEnergyProfile key="14" reactantsEnergy={40} activationEnergy={55} productsEnergy={15} />],
      ["BookPeriodicTableHighlight", <BookPeriodicTableHighlight key="15" highlighted={[{ symbol: "Mg", atomicNumber: 12, group: 2, period: 3 }]} />],
      ["BookMoleculeDiagram", <BookMoleculeDiagram key="16" atoms={[{ id: "c", element: "C", x: 100, y: 100 }]} bonds={[]} />],
      ["BookTitrationBench", <BookTitrationBench key="17" points={[{ volumeMl: 0, ph: 1 }, { volumeMl: 25, ph: 7 }]} />],
      ["BookElectrochemicalCell", <BookElectrochemicalCell key="18" anodeLabel="Zn" cathodeLabel="Cu" />],
      ["BookBoxPlot", <BookBoxPlot key="19" groups={[{ label: "A", min: 1, q1: 2, median: 3, q3: 4, max: 5 }]} />],
      ["BookHistogram", <BookHistogram key="20" bins={[{ from: 0, to: 5, count: 3 }]} />],
      ["BookScatterRegression", <BookScatterRegression key="21" points={[{ x: 1, y: 2 }]} />],
      ["BookBarChart", <BookBarChart key="22" bars={[{ label: "A", value: 10 }]} />],
      ["BookLineChart", <BookLineChart key="23" series={[{ label: "S1", points: [{ x: 0, y: 1 }] }]} />],
      ["BookCodeWindow", <BookCodeWindow key="24" code="const x = 1;" />],
      ["BookCodeDiff", <BookCodeDiff key="25" lines={[{ type: "add", text: "const y = 2;" }]} />],
      ["BookTraceTable", <BookTraceTable key="26" columns={["i"]} steps={[{ step: 1, values: { i: 0 } }]} />],
    ];
    for (const [name, el] of renders) {
      const html = renderToStaticMarkup(el);
      expect(html.length, `${name} rendered empty`).toBeGreaterThan(40);
    }
  });
});
