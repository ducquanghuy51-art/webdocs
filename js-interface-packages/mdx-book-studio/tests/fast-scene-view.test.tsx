import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { createSceneBuilder } from "fastcalc/ir";
import { hitTestUnifiedScene } from "@webdocs/scene-renderer";
import { solveProjectileMotion } from "fastmechanicdynamics";
import { buildProjectileScene } from "fastmechanicdynamics/ir";
import { createCarnotCycle } from "fastthermodynamics";
import { buildPVDiagramScene } from "fastthermodynamics/ir";
import { analyzeEmWave, createEmWave } from "fastelectromagnetics";
import { buildEmWaveScene } from "fastelectromagnetics/ir";
import { buildBohrEnergyScene } from "fastnuclearquantum/ir";

import type { FastSceneBlock } from "../src/schema/blocks.ts";
import type { ContentBlock } from "../src/schema/document.ts";
import { BookTheme } from "../src/lib/book/themes/book-theme.tsx";
import { FastSceneView } from "../src/lib/compute/views/fast-scene-view.tsx";
import { renderBookBlocks } from "../src/lib/book/stage/flow/render-book-blocks.tsx";

function sampleFastScene(twoLayers = true): FastSceneBlock {
  const builder = createSceneBuilder({
    width: 480,
    height: 300,
    theme: "sgk-vietnam",
    showAxes: twoLayers,
    grid: twoLayers,
  })
    .setViewport({ x: [-2, 2], y: [-2, 2] })
    .addLine({ id: "l1", from: [-1, 0], to: [1, 0] });
  const scene = builder.build();
  return {
    kind: "fast-scene",
    engine: "fastgeo",
    scene: scene as unknown as FastSceneBlock["scene"],
    fallbackSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300"><line x1="0" y1="0" x2="10" y2="10"/></svg>',
    caption: "Hình minh họa FastSceneView",
    alt: "Đồ thị và đường tròn",
    width: 480,
    steps: twoLayers ? ["Trục tọa độ", "Đường tròn"] : ["Trục tọa độ"],
    interactive: true,
  };
}

describe("Giai đoạn 3: FastSceneView & tích hợp renderBookBlocks", () => {
  it("render UnifiedSceneView theo 3 theme sách và kèm fallbackSvg cho chế độ in", () => {
    const fastScene = sampleFastScene(true);
    for (const style of ["editorial", "modern", "blueprint"] as const) {
      const html = renderToStaticMarkup(
        <BookTheme book={style === "editorial" ? {} : { theme: style }} theme="paper">
          <FastSceneView fastScene={fastScene} />
        </BookTheme>,
      );
      expect(html).toContain(`data-style="${style}"`);
      expect(html).toContain('data-part="fast-scene"');
      expect(html).toContain('data-part="fast-scene-interactive"');
      expect(html).toContain('data-part="fast-scene-print-fallback"');
      expect(html).toContain("Trước");
      expect(html).toContain("Sau");
      expect(html).toContain("Xem từng bước");
    }
  });

  it("ẩn thanh điều khiển bước dựng hình khi chỉ có 1 layer", () => {
    const html = renderToStaticMarkup(<FastSceneView fastScene={sampleFastScene(false)} bookTheme="modern" />);
    expect(html).not.toContain('data-part="fast-scene-controls"');
  });

  it("renderBookBlocks hiển thị khối FastFigure với data-block=figure và figcaption", () => {
    const block: ContentBlock = {
      type: "block",
      tag: "FastFigure",
      label: "Hình",
      number: "1.1",
      id: "fig-fast-1",
      fastScene: sampleFastScene(true),
      children: [],
    };
    const html = renderToStaticMarkup(
      <BookTheme book={{ theme: "blueprint" }} theme="paper">
        {renderBookBlocks([block], {
          lessonId: "lesson-01",
          Link: "a",
          anchors: new Map(),
        })}
      </BookTheme>,
    );
    expect(html).toContain('data-block="figure"');
    expect(html).toContain('data-fast-figure="fastgeo"');
    expect(html).toContain("Hình 1.1");
    expect(html).toContain("Hình minh họa FastSceneView");
  });

  it("render FastSceneView cho 4 gói Vật lý mới & layer trùng key 'axes' không phát sinh lỗi React key hay hitTest", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const projScene = buildProjectileScene(solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 }), {
        theme: "sgk-vietnam",
      });
      const thermoScene = buildPVDiagramScene(
        createCarnotCycle("carnot_test", { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 }),
        { theme: "sgk-vietnam" },
      );
      const emScene = buildEmWaveScene(
        analyzeEmWave(createEmWave("em_test", { frequency: 1e8, electricAmplitude: 50 })),
        { theme: "sgk-vietnam" },
      );
      const bohrScene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: "sgk-vietnam" });

      const engines = [
        ["fastmechanicdynamics", projScene],
        ["fastthermodynamics", thermoScene],
        ["fastelectromagnetics", emScene],
        ["fastnuclearquantum", bohrScene],
      ] as const;

      for (const [engine, scene] of engines) {
        const block: FastSceneBlock = {
          kind: "fast-scene",
          engine,
          scene: scene as unknown as FastSceneBlock["scene"],
          fallbackSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 320"></svg>',
          alt: `Minh họa ${engine}`,
          width: 520,
          interactive: true,
        };
        const html = renderToStaticMarkup(
          <BookTheme book={{ theme: "editorial" }} theme="paper">
            <FastSceneView fastScene={block} />
          </BookTheme>,
        );
        expect(html).toContain(`data-engine="${engine}"`);
        expect(html).toContain("<svg");

        const hit = hitTestUnifiedScene(scene as unknown as Parameters<typeof hitTestUnifiedScene>[0], [260, 160], 24);
        expect(typeof hit.hit).toBe("boolean");
      }

      const dupAxesScene = {
        kind: "scene-ir",
        schemaVersion: 1,
        packageId: "fastcalc",
        width: 400,
        height: 240,
        themeId: "sgk-vietnam",
        viewport: { x: [-2, 2], y: [-2, 2], padding: [20, 20, 20, 20] },
        layers: [
          { kind: "layer", id: "axes", visible: true, primitives: [{ kind: "line", id: "x", from: [-2, 0], to: [2, 0] }] },
          { kind: "layer", id: "axes", visible: true, primitives: [{ kind: "line", id: "y", from: [0, -2], to: [0, 2] }] },
        ],
        title: null,
        metadata: {},
      };
      const dupHtml = renderToStaticMarkup(
        <BookTheme book={{ theme: "editorial" }} theme="paper">
          <FastSceneView
            fastScene={{
              kind: "fast-scene",
              engine: "fastcalc",
              scene: dupAxesScene as unknown as FastSceneBlock["scene"],
              fallbackSvg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"></svg>',
              alt: "Trùng key axes",
              width: 400,
              interactive: true,
            }}
          />
        </BookTheme>,
      );
      expect(dupHtml).toContain('data-layer="axes"');
      const sameKeyErrors = errorSpy.mock.calls.filter((call) =>
        call.some((arg) => String(arg).includes("same key")),
      );
      expect(sameKeyErrors).toEqual([]);
      expect(dupHtml).toContain('data-part="fast-scene-print-fallback"');
      expect(dupHtml.match(/data-layer="axes"/g)?.length ?? 0).toBeGreaterThanOrEqual(4);
    } finally {
      errorSpy.mockRestore();
    }
  });
});
