import { it } from "vitest";
import React from "react";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import {
  BookConnectorAnnotation,
  BookCycleRadialDiagram,
  BookHierarchyTreeGraph,
  BookMatrixQuadrant2x2,
  BookProcessChevronFlow,
  BookTimelineRail,
  BookVennOverlapDiagram,
} from "../src/lib/index.ts";

it("7 sơ đồ book diagrams render SSR", async () => {

  const html = renderToStaticMarkup(
    <div>
      <BookTimelineRail items={[{ time: "2024", title: "Mốc 1", highlighted: true }]} />
      <BookProcessChevronFlow steps={[{ label: "Bước 1", active: true }, { label: "Bước 2" }]} />
      <BookCycleRadialDiagram centerLabel="Chu trình" nodes={[{ label: "A" }, { label: "B" }]} />
      <BookHierarchyTreeGraph root={{ id: "r", label: "Gốc", children: [{ id: "c1", label: "Nhánh 1" }] }} />
      <BookMatrixQuadrant2x2
        quadrants={[
          { title: "Q1", highlighted: true },
          { title: "Q2" },
          { title: "Q3" },
          { title: "Q4" },
        ]}
      />
      <BookVennOverlapDiagram sets={[{ label: "Tập A" }, { label: "Tập B" }]} intersectionLabel="A ∩ B" />
      <BookConnectorAnnotation from={{ x: 40, y: 40 }} to={{ x: 200, y: 120 }} label="Điểm cực trị" />
    </div>,
  );

  assert.match(html, /data-block="book-timeline-rail"/);
  assert.match(html, /data-block="book-process-chevron-flow"/);
  assert.match(html, /data-block="book-cycle-radial-diagram"/);
  assert.match(html, /data-block="book-hierarchy-tree-graph"/);
  assert.match(html, /data-block="book-matrix-quadrant-2x2"/);
  assert.match(html, /data-block="book-venn-overlap-diagram"/);
  assert.match(html, /data-block="book-connector-annotation"/);
  console.log("book-diagrams-v2.test.tsx PASS (7/7 diagrams)");
});

