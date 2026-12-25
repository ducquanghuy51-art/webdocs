import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildReactionEnergyPath,
  computeForceVectorGeometry,
  computeMoleculeBondLines,
  evaluateFunctionPreset,
  resolveAlgorithmTraceFrame,
  sampleFunctionCurve,
} from '../../../../src/lib/slide/templates/shared/stem-geometry';

test('evaluateFunctionPreset computes analytical extrema accurately', () => {
  // f(x) = x^3/3 - x^2/2 - 2x + 1 -> f(0) = 1, f(3) = 9 - 4.5 - 6 + 1 = -0.5
  assert.equal(evaluateFunctionPreset('cubic-extrema', 0), 1);
  assert.equal(evaluateFunctionPreset('cubic-extrema', 3), -0.5);
  assert.ok(Number.isNaN(evaluateFunctionPreset('rational-asymptote', 1)));
});

test('sampleFunctionCurve builds SVG curve path, axes, ticks, and integral shading', () => {
  const geom = sampleFunctionCurve(
    {
      preset: 'cubic-extrema',
      xMin: -3,
      xMax: 4,
      yMin: -4,
      yMax: 4,
      integralRange: [-1, 2],
      keyPoints: [
        { id: 'max', x: -1, y: 2.167, label: 'Cực đại', kind: 'extremum' },
        { id: 'min', x: 2, y: -2.333, label: 'Cực tiểu', kind: 'extremum' },
      ],
    },
    { width: 520, height: 320, padLeft: 44, padRight: 20, padTop: 20, padBottom: 34 },
  );

  assert.ok(geom.curvePath.startsWith('M '), 'Curve path must start with M command');
  assert.ok(geom.integralAreaPath?.endsWith(' Z'), 'Integral area path must be closed');
  assert.equal(geom.keyPoints.length, 2);
  assert.ok(geom.xTicks.length >= 5);
  assert.ok(geom.yTicks.length >= 5);
});

test('computeForceVectorGeometry maps 0/90/270 deg forces accurately in SVG coordinates', () => {
  const arrows = computeForceVectorGeometry(
    [
      { id: 'f', symbol: 'F', label: 'Lực kéo', angleDeg: 0, magnitude: 1, valueLabel: '24', unit: 'N' },
      { id: 'n', symbol: 'N', label: 'Phản lực', angleDeg: 90, magnitude: 1, valueLabel: '49', unit: 'N' },
      { id: 'p', symbol: 'P', label: 'Trọng lực', angleDeg: 270, magnitude: 1, valueLabel: '49', unit: 'N' },
    ],
    200,
    150,
    100,
  );

  assert.equal(arrows[0].x2, 300);
  assert.equal(arrows[0].y2, 150);
  assert.equal(arrows[1].x2, 200);
  assert.equal(arrows[1].y2, 50); // Upward in SVG decreases Y
  assert.equal(arrows[2].x2, 200);
  assert.equal(arrows[2].y2, 250); // Downward in SVG increases Y
});

test('buildReactionEnergyPath distinguishes exothermic reactions and catalyzed curve', () => {
  const geom = buildReactionEnergyPath({
    reactantsLabel: 'R-Br + OH⁻',
    reactantsEnergy: 65,
    transitionLabel: '[HO···R···Br]‡',
    activationEnergy: 145,
    catalyzedActivationEnergy: 112,
    productsLabel: 'R-OH + Br⁻',
    productsEnergy: 25,
    deltaHLabel: 'ΔH = -40 kJ/mol',
    eaLabel: 'Ea = 80 kJ/mol',
    unit: 'kJ/mol',
  });

  assert.equal(geom.isExothermic, true);
  assert.ok(geom.peakY < geom.reactantsY, 'Peak energy must sit higher (lower SVG Y) than reactants');
  assert.ok(geom.productsY > geom.reactantsY, 'Exothermic products must sit lower (higher SVG Y) than reactants');
  assert.ok(geom.catalyzedPath !== null && geom.catalyzedPeakY! > geom.peakY);
});

test('computeMoleculeBondLines produces exact parallel segment counts for 1, 2, 3 bonds', () => {
  const lines = computeMoleculeBondLines(
    [
      { id: 'c1', element: 'C', x: 100, y: 140 },
      { id: 'o1', element: 'O', x: 220, y: 140 },
      { id: 'n1', element: 'N', x: 100, y: 240 },
    ],
    [
      { id: 'b1', from: 'c1', to: 'o1', order: 2 },
      { id: 'b2', from: 'c1', to: 'n1', order: 3 },
    ],
    20,
  );

  assert.equal(lines.length, 2);
  assert.equal(lines[0].segments.length, 2);
  assert.equal(lines[1].segments.length, 3);
  // Trimmed endpoints must not touch atom centers
  assert.ok(lines[0].segments[0].x1 > 100 && lines[0].segments[0].x2 < 220);
});

test('resolveAlgorithmTraceFrame clamps steps and aggregates co-located pointers', () => {
  const resolved = resolveAlgorithmTraceFrame(
    [
      {
        id: 'f1',
        stepLabel: 'Bước 1',
        codeLines: '3-5',
        explanation: 'Kiểm tra mid',
        values: [2, 5, 9, 14, 21],
        pointers: [
          { index: 2, label: 'mid', tone: 'accent' },
          { index: 2, label: 'lo', tone: 'positive' },
          { index: 99, label: 'oob', tone: 'warning' },
        ],
        cellStates: ['eliminated', 'eliminated', 'active', 'default', 'default'],
        invariantNote: 'target ∈ A[lo..hi]',
      },
    ],
    5,
  );

  assert.equal(resolved.frameIndex, 0);
  assert.equal(resolved.eliminatedCount, 2);
  assert.equal(resolved.activeWindowSize, 3);
  assert.equal(resolved.activePointersByCell.get(2)?.length, 2);
  assert.equal(resolved.activePointersByCell.has(99), false);
});
