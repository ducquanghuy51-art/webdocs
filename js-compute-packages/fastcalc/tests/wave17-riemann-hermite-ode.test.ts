import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRiemann,
  createSpline,
  solveOde,
  solveOdeRk4,
} from '../src/index.js';

function assertClose(actual: number, expected: number, eps = 1e-6): void {
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${actual} ≈ ${expected}`);
}

test('Wave 17: createSpline supports Hermite cubic interpolation with explicit slopes', () => {
  // f(x) = x^3 on [0, 1] has f(0)=0, f'(0)=0, f(1)=1, f'(1)=3
  const hermite = createSpline([[0, 0], [1, 1]], { mode: 'hermite', slopes: [0, 3] });
  assert.equal(hermite.mode, 'hermite');
  assertClose(hermite.evaluate(0.5)[0], 0.5, 1e-12);
  assertClose(hermite.evaluate(0.5)[1], 0.125, 1e-12);
  assertClose(hermite.evaluate(0.25)[1], 0.015625, 1e-12);
  assert.ok(Object.isFrozen(hermite));
});

test('Wave 17: computeRiemann computes left/right/midpoint/trapezoid sums and error', () => {
  const res = computeRiemann('x^2', { range: [0, 2], steps: 4, method: 'midpoint' });
  // exact = 8/3; dx = 0.5; midpoints 0.25, 0.75, 1.25, 1.75 => sum = 0.5*(1/16+9/16+25/16+49/16) = 84/32 = 2.625
  assertClose(res.midpoint, 2.625, 1e-10);
  assertClose(res.sum, 2.625, 1e-10);
  assertClose(res.left, 0.5 * (0 + 0.25 + 1 + 2.25), 1e-10);
  assertClose(res.right, 0.5 * (0.25 + 1 + 2.25 + 4), 1e-10);
  assertClose(res.trapezoid, 0.5 * (res.left + res.right), 1e-10);
  assertClose(res.exactIntegral, 8 / 3, 1e-6);
  assertClose(res.error, Math.abs(2.625 - 8 / 3), 1e-6);
  assert.equal(res.intervals.length, 4);
  assert.ok(Object.isFrozen(res));
});

test('Wave 17: solveOde & solveOdeRk4 optionally generate slopeField', () => {
  const rk4 = solveOdeRk4('y', {
    x0: 0,
    y0: 1,
    xEnd: 1,
    steps: 20,
    slopeField: { xSteps: 5, ySteps: 4, yRange: [0, 3] },
  });
  assertClose(rk4.finalPoint[1], Math.E, 1e-4);
  assert.equal(rk4.slopeField?.length, 20);
  const sample = rk4.slopeField!.find((p) => Math.abs(p.x) < 1e-9 && Math.abs(p.y - 2) < 1e-9)!;
  assertClose(sample.slope, 2, 1e-12);
  assertClose(sample.angle, Math.atan(2), 1e-12);

  const euler = solveOde('y', { x0: 0, y0: 1, xEnd: 1, method: 'euler', slopeField: true });
  assert.ok((euler.slopeField?.length ?? 0) > 0);
});
