import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildScene,
  createArc,
  createCircle,
  createConic,
  createLine,
  createPoint,
  createSector,
  createTriangle,
  createVector,
} from '../src/index.js';
import { renderSvg } from '../src/drivers/svg/index.js';

test('renderSvg renders real geometry for entities instead of 1D entityPreviewLayer dots', () => {
  const A = createPoint('A', 0, 0);
  const B = createPoint('B', 4, 0);
  const C = createPoint('C', 1, 3);
  const tri = createTriangle('triABC', A, B, C);
  const c1 = createCircle('Omega', createPoint('M', 2, 1.5), 2.5);
  const line = createLine('d', A, C);
  const vec = createVector('v', 2, 1, { origin: A });
  const arc = createArc('arc1', A, 1.5, 0, Math.PI / 2);
  const sec = createSector('sec1', B, 1.2, Math.PI / 2, Math.PI);
  const conic = createConic({
    id: 'E',
    conicType: 'ellipse',
    center: createPoint('O_E', 2, 1),
    semiMajor: 3,
    semiMinor: 1.5,
  });

  const svg = renderSvg(buildScene([tri, c1, line, vec, arc, sec, conic, A, B, C]));

  assert.equal(svg.includes('data-layer="entities"'), false);
  assert.equal(svg.includes('(point)'), false);
  assert.equal(svg.includes('(line)'), false);
  assert.equal(svg.includes('(circle)'), false);
  assert.equal(svg.includes('data-layer="geometry"'), true);
  assert.equal(svg.includes('<polygon'), true);
  assert.equal(svg.includes('<polyline'), true);
  assert.equal(svg.includes('<line'), true);
  assert.equal(svg.includes('fill-opacity="0.08"'), true);
});

test('buildScene auto-fits entity bounds and preserves 1:1 aspect ratio', () => {
  const c = createCircle('C', createPoint('O', 10, 20), 5);
  const scene = buildScene([c]);
  const vp = scene.viewport;

  const innerW = scene.width - vp.padding[1] - vp.padding[3];
  const innerH = scene.height - vp.padding[0] - vp.padding[2];
  const scaleX = innerW / (vp.x[1] - vp.x[0]);
  const scaleY = innerH / (vp.y[1] - vp.y[0]);

  assert.ok(Math.abs(scaleX - scaleY) < 1e-6, `Expected 1:1 scale, got ${scaleX} vs ${scaleY}`);
  assert.ok(vp.x[0] < 5 && vp.x[1] > 15);
  assert.ok(vp.y[0] < 15 && vp.y[1] > 25);
});
