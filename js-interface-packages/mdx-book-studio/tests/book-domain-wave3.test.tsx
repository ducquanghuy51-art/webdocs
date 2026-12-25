import { it } from "vitest";
import React from "react";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import * as Lib from "../src/lib/index.ts";
import { BookCoreRendererShell, DomainFigureView } from "../src/lib/domains/index.ts";
import { runFastDomainFigure } from "../src/lib/compute/runtime/run-figure.ts";
import { DOMAIN_VISUAL_COMPONENTS } from "../src/schema/blocks.ts";

it("14 Book* Wave 3 + dispatcher + 5 adapter engine", async () => {

  const NAMES = [
    "ConfidenceIntervalPlot", "HypothesisTestStage", "DiscretePMFChart", "SummaryStatsPanel", "ContingencyTable",
    "UnitCircle", "RiemannSum", "StepDerivationBoard", "VectorField2D",
    "WaveInterference", "SpringOscillator", "CollisionTrack",
    "PhaseDiagramPT", "ReactionKineticsPlot",
  ] as const;

  for (const n of NAMES) {
    assert.equal(typeof (Lib as Record<string, unknown>)[`Book${n}`], "function", `thiếu Book${n}`);
  }

  const total = Object.values(DOMAIN_VISUAL_COMPONENTS).reduce((a, b) => a + b.length, 0);
  assert.equal(total, 40, "DOMAIN_VISUAL_COMPONENTS phải đủ 40");

  const html = renderToStaticMarkup(
    <div>
      <Lib.BookUnitCircle angleDeg={60} />
      <Lib.BookSpringOscillator amplitude={0.1} period={2} />
      <Lib.BookPhaseDiagramPT triplePoint={{ t: 0.35, p: 0.2 }} criticalPoint={{ t: 0.85, p: 0.75 }} />
      <DomainFigureView
        domainFigure={{
          kind: "domain-figure",
          domain: "charts",
          component: "SummaryStatsPanelView",
          data: { stats: [{ label: "n", value: 10 }] },
          alt: "Thống kê",
        }}
      />
      <BookCoreRendererShell
        component="UnitCircleView"
        data={{ angleDeg: 90 }}
        bookTheme="blueprint"
        alt="Đường tròn đơn vị"
      />
    </div>,
  );
  assert.equal((html.match(/<svg/g) ?? []).length, 5);
  assert.match(html, /data-medium="book"/);
  assert.doesNotMatch(html, /NaN|undefined/);

  const figs = [
    runFastDomainFigure({ adapter: "stats-confidence-interval", payload: [{ lower: 1, upper: 3 }], alt: "ci" }),
    runFastDomainFigure({ adapter: "stats-pmf", payload: { pmf: [{ k: 0, p: 0.4 }, { k: 1, p: 0.6 }] }, alt: "pmf" }),
    runFastDomainFigure({ adapter: "stats-summary", payload: { n: 5, mean: 2 }, alt: "sum" }),
    runFastDomainFigure({ adapter: "stats-contingency", payload: { observed: [[1, 2], [3, 4]] }, alt: "ct" }),
    runFastDomainFigure({ adapter: "applied-kinetics", payload: { times: [0, 1], concentrations: [1, 0.5] }, alt: "k" }),
  ];
  assert.deepEqual(
    figs.map((f) => f.component),
    ["ConfidenceIntervalPlotView", "DiscretePMFChartView", "SummaryStatsPanelView", "ContingencyTableView", "ReactionKineticsPlotView"],
  );
  assert.equal(figs[0].engine, "faststats");
  assert.equal(figs[4].engine, "fastappliedchemistry");

  console.log("book-domain-wave3: 14 wrapper + dispatcher + 5 adapter engine PASS");
});

