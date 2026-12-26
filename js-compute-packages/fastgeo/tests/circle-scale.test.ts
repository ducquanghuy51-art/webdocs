import test from 'node:test';
import assert from 'node:assert/strict';
import { createCircleFromPoints, createPoint } from '../src/index.js';
import { createSceneBuilder, fitViewport, shapeLayer, toViewportPoint } from '../src/ir/index.js';
import { renderSvg } from '../src/drivers/svg/index.js';
import type { SceneIR } from '../src/types/index.js';

const A = createPoint('A', 0, 4);
const B = createPoint('B', -2, -1);
const C = createPoint('C', 5, 0);
const circle = createCircleFromPoints('w', A, B, C);

/** Khoảng cách (px) từ ba đỉnh tới đường tròn đã vẽ trong SVG. */
function gaps(svg: string, scene: SceneIR): number[] {
  const tag = [...svg.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g)].find((m) => Number(m[3]) > 8);
  assert.ok(tag, 'không thấy đường tròn trong SVG');
  const [cx, cy, r] = [Number(tag[1]), Number(tag[2]), Number(tag[3])];
  const viewport = fitViewport({ x: scene.viewport.x, y: scene.viewport.y }, { width: scene.width, height: scene.height, padding: scene.viewport.padding[0] });
  return [A, B, C].map((p) => {
    const [x, y] = toViewportPoint(viewport, [p.x, p.y]);
    return Math.abs(Math.hypot(x - cx, y - cy) - r);
  });
}

test('đường tròn ngoại tiếp đi qua ba đỉnh trên khung không cùng tỉ lệ', () => {
  const scene = createSceneBuilder({ width: 640, height: 360, grid: false, showAxes: false })
    .setViewport({ x: [-4.5, 8.2], y: [-5.6, 5.2] }, { padding: 20 })
    .addLayer(shapeLayer([circle]))
    .build();
  for (const gap of gaps(renderSvg(scene, { background: null }), scene)) assert.ok(gap < 0.5, `lệch ${gap}px`);
});

test('fitViewport giữ một đơn vị x bằng một đơn vị y', () => {
  const vp = fitViewport({ x: [-4.5, 8.2], y: [-5.6, 5.2] }, { width: 640, height: 360, padding: 20 });
  const [x0, y0] = toViewportPoint(vp, [0, 0]);
  const [x1, y1] = toViewportPoint(vp, [1, 1]);
  assert.ok(Math.abs((x1 - x0) - (y0 - y1)) < 0.01);
});

