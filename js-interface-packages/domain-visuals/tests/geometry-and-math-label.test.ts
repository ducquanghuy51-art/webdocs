import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  BarChartView,
  BohrAtomView,
  BoxPlotView,
  CANONICAL_DESIGN_PALETTES,
  CodeDiffView,
  CodeWindowView,
  CollisionTrackView,
  ConfidenceIntervalPlotView,
  ContingencyTableView,
  CoordinatePlaneView,
  DiscretePMFChartView,
  ElectricCircuitView,
  ElectrochemicalCellView,
  EnergyLevelView,
  EnergyProfileView,
  ForceVectorView,
  GeometryCanvasView,
  GraphCanvasView,
  HeatmapMatrixView,
  HessCycleDiagramView,
  HistogramView,
  HypothesisTestStageView,
  LineChartView,
  MoleculeDiagramView,
  NuclearDecayCurveView,
  NumberLineView,
  OrbitalBoxView,
  PeriodicTableHighlightView,
  PhaseDiagramPTView,
  PhasorDiagramView,
  PieDonutChartView,
  ProbabilityTreeView,
  RadarChartView,
  RayOpticsBenchView,
  ReactionKineticsPlotView,
  RiemannSumView,
  ScatterRegressionView,
  SignTableView,
  SpringOscillatorView,
  StepDerivationBoardView,
  SummaryStatsPanelView,
  SvgMathLabel,
  ThermoCycleDiagramView,
  TitrationBenchView,
  TraceTableView,
  UnitCircleView,
  VariationTableView,
  VectorField2DView,
  VennProbabilityView,
  WaveInterferenceView,
  computeLabelPillWidth,
  estimateMathBox,
  fitBoundsToViewport,
  formatScientificText,
  resolveVisualTokens,
  tokenizeCodeLine,
  trimEndpoint,
} from '../src/index.js';

test('estimateMathBox scales dynamically for inline, subscripts, roots, integrals, and fractions', () => {
  const shortInline = estimateMathBox('x', 13);
  const longInline = estimateMathBox('f(x) = ax^3 + bx^2 + cx + d', 13);
  const frac = estimateMathBox('\\frac{-b + \\sqrt{\\Delta}}{2a}', 14);
  const integral = estimateMathBox('\\int_{0}^{1} x^2 dx', 14);
  const root = estimateMathBox('\\sqrt{x+1}', 13);

  assert.ok(longInline.width > shortInline.width, 'Long expression must be wider than short');
  assert.ok(frac.height >= 32, `Fraction height must be >= 32, got ${frac.height}`);
  assert.ok(integral.height >= 30, `Integral height must be >= 30, got ${integral.height}`);
  assert.ok(root.height >= 26, `Root height must be >= 26, got ${root.height}`);
  assert.ok(frac.width > shortInline.width);
});

test('SvgMathLabel renders KaTeX with overflow:visible and haloColor in both modes', () => {
  const katexHtml = renderToStaticMarkup(
    React.createElement(SvgMathLabel, {
      x: 100,
      y: 80,
      text: '\\frac{dy}{dx} = 2x',
      fill: '#1a1612',
      fontSize: 14,
      latexMode: 'svg-foreign-object',
      haloColor: '#f7f2e6',
    }),
  );
  assert.ok(katexHtml.includes('<foreignObject'), 'Expected <foreignObject>');
  assert.ok(katexHtml.includes('overflow:visible'), 'Expected overflow:visible');
  assert.ok(katexHtml.includes('dv-katex'), 'Expected dv-katex class');
  assert.ok(katexHtml.includes('katex'), 'Expected KaTeX markup');
  assert.ok(katexHtml.includes('text-shadow'), 'Expected text-shadow haloColor in KaTeX mode');

  const textHtml = renderToStaticMarkup(
    React.createElement(SvgMathLabel, {
      x: 50,
      y: 50,
      text: 'F_1',
      fill: '#1a1612',
      latexMode: 'none',
      haloColor: '#f7f2e6',
    }),
  );
  assert.ok(textHtml.includes('paint-order="stroke fill"'), 'Expected paint-order halo in SVG text mode');
  assert.ok(textHtml.includes('stroke="#f7f2e6"'), 'Expected stroke halo color');
});

test('fitBoundsToViewport fits tiny world coords isotropically with >= 12% margin and handles degenerate input', () => {
  const viewport = { x: 0, y: 0, width: 600, height: 400 };
  const pts = [
    { x: 0, y: 0 },
    { x: 4, y: 0 },
    { x: 0, y: 3 },
  ];
  const fit = fitBoundsToViewport(pts, viewport, 0.05, true); // clamped to 0.12
  const svgA = fit.toSvg(pts[0]);
  const svgB = fit.toSvg(pts[1]);
  const svgC = fit.toSvg(pts[2]);

  const dx = Math.abs(svgB.x - svgA.x);
  const dy = Math.abs(svgC.y - svgA.y);
  assert.ok(Math.abs(dx / dy - 4 / 3) < 1e-6, 'Must preserve 1:1 isotropic aspect ratio');
  assert.ok(svgA.x >= viewport.width * 0.12 - 0.1, 'Left margin must be >= 12%');
  assert.ok(svgC.y >= viewport.height * 0.12 - 0.1, 'Top margin must be >= 12%');

  const single = fitBoundsToViewport([{ x: 5, y: 5 }], viewport);
  assert.ok(Number.isFinite(single.scale) && Number.isFinite(single.toSvg({ x: 5, y: 5 }).x));

  const empty = fitBoundsToViewport([], viewport);
  assert.ok(Number.isFinite(empty.toSvg({ x: 0, y: 0 }).x));
});

test('trimEndpoint trims along unit vector and never inverts on short segments', () => {
  const trimmed = trimEndpoint({ x: 0, y: 0 }, { x: 100, y: 0 }, 10, 20);
  assert.equal(trimmed.start.x, 10);
  assert.equal(trimmed.end.x, 80);
  assert.equal(trimmed.length, 70);

  const collapsed = trimEndpoint({ x: 0, y: 0 }, { x: 10, y: 0 }, 8, 8);
  assert.equal(collapsed.length, 0);
  assert.equal(collapsed.start.x, 5);
  assert.equal(collapsed.end.x, 5);
});

test('computeLabelPillWidth and formatScientificText behave deterministically', () => {
  assert.ok(computeLabelPillWidth('A') >= 28);
  assert.ok(computeLabelPillWidth('ΔH = −890 kJ/mol') > computeLabelPillWidth('A'));

  assert.equal(formatScientificText('x >= -5 && y <= 10 -> inf'), 'x ≥ −5 && y ≤ 10 → ∞');
  assert.equal(formatScientificText('a != b +- c <-> d'), 'a ≠ b ± c ↔ d');
  assert.equal(formatScientificText('10 - 3'), '10 − 3');
});

test('resolveVisualTokens matches the 4 locked canonical palettes from design-003 with WCAG AA', () => {
  const expected: Record<string, { mode: 'light' | 'dark'; canvas: string; primary: string }> = {
    editorial: { mode: 'light', canvas: '#f7f2e6', primary: '#8a2a1f' },
    modern: { mode: 'dark', canvas: '#09090b', primary: '#38bdf8' },
    blueprint: { mode: 'dark', canvas: '#0a1628', primary: '#38bdf8' },
    chalkboard: { mode: 'dark', canvas: '#14261c', primary: '#facc15' },
  };
  for (const [id, spec] of Object.entries(expected)) {
    const tokens = resolveVisualTokens(id as keyof typeof CANONICAL_DESIGN_PALETTES);
    assert.equal(tokens.mode, spec.mode, `${id} mode mismatch`);
    assert.equal(tokens.canvas, spec.canvas, `${id} canvas mismatch`);
    assert.equal(tokens.primary, spec.primary, `${id} primary mismatch`);
    assert.equal(tokens.passesWcagAa, true, `${id} must pass WCAG AA`);
    assert.ok(tokens.contrastRatio >= 4.5, `${id} contrast=${tokens.contrastRatio}`);
  }
});

test('Phase 2 Top-6 rescue: GeometryCanvasView auto-fits tiny world coords to full SVG viewport', () => {
  const html = renderToStaticMarkup(
    React.createElement(GeometryCanvasView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [
        { id: 'A', x: 0, y: 0, label: 'A' },
        { id: 'B', x: 4, y: 0, label: 'B' },
        { id: 'C', x: 2, y: 3, label: 'C' },
      ],
      segments: [
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' },
        { from: 'C', to: 'A' },
      ],
    }),
  );
  const cxValues = Array.from(html.matchAll(/cx="([0-9.]+)"/g)).map((m) => Number(m[1]));
  assert.ok(cxValues.length === 3);
  const spanX = Math.max(...cxValues) - Math.min(...cxValues);
  assert.ok(spanX > 150, `Expected auto-fitted triangle span > 150px, got ${spanX}`);
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX vertex labels');
});

test('Phase 2 Top-6 rescue: ElectricCircuitView renders wire knockout mask, IEC symbols, and KaTeX', () => {
  const html = renderToStaticMarkup(
    React.createElement(ElectricCircuitView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      elements: [
        { id: 'u', kind: 'source', label: 'U', value: '12V' },
        { id: 'r1', kind: 'resistor', label: 'R₁', value: '4Ω' },
        { id: 'c1', kind: 'capacitor', label: 'C' },
        { id: 'l1', kind: 'inductor', label: 'L' },
        { id: 's1', kind: 'switch', label: 'K' },
      ],
    }),
  );
  assert.ok(html.includes('marker-end="url(#ec-arrow-'), 'Expected current direction marker');
  assert.ok(html.includes('fill="#f7f2e6" stroke="none"'), 'Expected wire knockout mask');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX circuit labels');
});

test('Phase 2 Top-6 rescue: RayOpticsBenchView renders F, F\', O, A, B, A\', B\' and readout', () => {
  const html = renderToStaticMarkup(
    React.createElement(RayOpticsBenchView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      focalLength: 100,
      objectDistance: 160,
      objectHeight: 45,
      lensKind: 'converging',
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX optical labels');
  assert.ok(html.includes('f = 100'), 'Expected focal length readout');
  assert.ok(html.includes('d = 160'), 'Expected object distance readout');
});

test('Phase 2 Top-6 rescue: ForceVectorView renders KaTeX labels, parallelogram dashed lines, and resultant', () => {
  const html = renderToStaticMarkup(
    React.createElement(ForceVectorView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      vectors: [
        { label: 'F₁', angleDeg: 0, magnitude: 30 },
        { label: 'F₂', angleDeg: 90, magnitude: 40 },
      ],
      showResultant: true,
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX force labels');
  assert.ok(html.includes('stroke-dasharray="4 4"'), 'Expected parallelogram construction lines');
  assert.ok(html.includes('stroke-dasharray="6 4"'), 'Expected resultant vector line');
});

test('Phase 2 Top-6 rescue: StepDerivationBoardView renders KaTeX steps using editorial primary accent', () => {
  const html = renderToStaticMarkup(
    React.createElement(StepDerivationBoardView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      steps: [
        { expression: '2x + 3 = 7', reason: 'Phương trình ban đầu' },
        { expression: '2x = 4', reason: 'Trừ 3 hai vế' },
        { expression: 'x = 2', reason: 'Chia 2 hai vế' },
      ],
    }),
  );
  assert.ok(html.includes('<foreignObject'), 'Expected KaTeX <foreignObject> for steps');
  assert.ok(html.includes('#8a2a1f'), 'Expected editorial primary accent #8a2a1f');
  assert.ok(!html.includes('#2563eb'), 'Must not hardcode blue #2563eb on editorial');
});

test('Phase 2 Top-6 rescue: EnergyProfileView renders Ea and Delta H measurement arrows with KaTeX', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      reactantsEnergy: 40,
      activationEnergy: 85,
      productsEnergy: 20,
    }),
  );
  assert.ok(html.includes('marker-start="url(#ep-arrow-'), 'Expected double-headed Ea measurement arrow');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX labels for Ea and ΔH');
  assert.ok(html.includes('Tiến trình phản ứng'), 'Expected Vietnamese axis label');
});

test('Phase 3 Math 12/12: CoordinatePlaneView renders curve.label, axes arrows, and ticks', () => {
  const html = renderToStaticMarkup(
    React.createElement(CoordinatePlaneView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      xMin: -2,
      xMax: 2,
      yMin: -1,
      yMax: 4,
      curves: [
        {
          label: 'y = x^2',
          points: [
            { x: -2, y: 4 },
            { x: 0, y: 0 },
            { x: 2, y: 4 },
          ],
        },
      ],
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX axis/curve labels');
  assert.ok(html.includes('marker-end="url(#cp-arrow-'), 'Expected axis arrowheads');
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'Expected SvgFrame');
});

test('Phase 3 Math 12/12: GraphCanvasView trims edges and renders dynamic weight pills', () => {
  const html = renderToStaticMarkup(
    React.createElement(GraphCanvasView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      nodes: [
        { id: 'S', x: 100, y: 120, label: 'S' },
        { id: 'T', x: 300, y: 120, label: 'T' },
      ],
      edges: [{ from: 'S', to: 'T', weight: '12', directed: true }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'Expected SvgFrame');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX labels');
  assert.ok(!html.includes('x1="100"'), 'Directed edge must be trimmed off node center');
});

test('Phase 3 Math 12/12: UnitCircleView keeps readout cleanly above bottom edge with KaTeX markers', () => {
  const html = renderToStaticMarkup(
    React.createElement(UnitCircleView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      angleDeg: 120,
      showSin: true,
      showCos: true,
      showTan: true,
      showCotAxis: true,
    }),
  );
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX π markers');
  assert.ok(!html.includes('y="396"'), 'Must not clip tan/cot readout at height - 4');
});

test('Phase 3 Math 12/12: Remaining math components render cleanly with KaTeX and zero NaN/vecF bugs', () => {
  const checks = [
    ['VariationTableView', React.createElement(VariationTableView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      xValues: ['-∞', '0', '+∞'],
      derivativeSigns: ['-', '0', '+'],
      yValues: ['+∞', '-1', '+∞'],
    })],
    ['SignTableView', React.createElement(SignTableView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      xValues: ['-∞', '1', '+∞'],
      rows: [{ label: 'x - 1', signs: ['-', '+'], boundaries: ['0'] }],
    })],
    ['NumberLineView', React.createElement(NumberLineView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      min: -5,
      max: 5,
      intervals: [{ start: -2, end: 3, startInclusive: true, label: '[-2; 3)' }],
    })],
    ['RiemannSumView', React.createElement(RiemannSumView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      fn: (x: number) => x * x,
      a: 0,
      b: 2,
      n: 6,
      exactValue: 8 / 3,
    })],
    ['VectorField2DView', React.createElement(VectorField2DView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      field: (x: number, y: number) => [-y, x] as const,
    })],
    ['ProbabilityTreeView', React.createElement(ProbabilityTreeView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      root: {
        id: 'r',
        label: 'Ω',
        children: [
          { id: 'a', label: 'A', probability: '0.6' },
          { id: 'b', label: 'B', probability: '0.4' },
        ],
      },
    })],
    ['VennProbabilityView', React.createElement(VennProbabilityView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      sets: [{ label: 'A', value: '0.5' }, { label: 'B', value: '0.4' }],
      intersectionLabel: 'A \\cap B',
    })],
  ] as const;

  for (const [name, el] of checks) {
    const html = renderToStaticMarkup(el);
    assert.ok(html.includes('data-design-spec="design-001-v2"'), `${name} must use SvgFrame`);
    assert.ok(html.includes('dv-katex'), `${name} must render KaTeX`);
    assert.ok(!html.includes('NaN'), `${name} must not contain NaN`);
    assert.ok(!html.includes('undefined'), `${name} must not contain undefined`);
    assert.ok(!html.includes('vecF'), `${name} must not contain double-escaped vecF`);
  }
});

test('Phase 4 Physics 10/10: All 7 remaining physics components render SvgFrame + KaTeX cleanly', () => {
  const checks = [
    ['EnergyLevelView', React.createElement(EnergyLevelView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      levels: [
        { label: 'n=1', energyEv: -13.6 },
        { label: 'n=2', energyEv: -3.4 },
      ],
      transitions: [{ fromIndex: 1, toIndex: 0, label: 'h\\nu' }],
    })],
    ['ThermoCycleDiagramView', React.createElement(ThermoCycleDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      states: [
        { label: '1', volume: 1, pressure: 4 },
        { label: '2', volume: 4, pressure: 4 },
        { label: '3', volume: 4, pressure: 1 },
      ],
    })],
    ['WaveInterferenceView', React.createElement(WaveInterferenceView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      phaseShift: Math.PI / 2,
    })],
    ['SpringOscillatorView', React.createElement(SpringOscillatorView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      amplitude: 1,
      period: 2,
    })],
    ['CollisionTrackView', React.createElement(CollisionTrackView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      bodies: [
        { label: 'm_1', mass: 2, velocityBefore: 3, velocityAfter: -1 },
        { label: 'm_2', mass: 1, velocityBefore: -2, velocityAfter: 6 },
      ],
      showMomentumBar: true,
    })],
    ['PhasorDiagramView', React.createElement(PhasorDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      phasors: [
        { label: 'U_R', magnitude: 60, angleDeg: 0 },
        { label: 'U', magnitude: 80, angleDeg: 45 },
      ],
      phaseAngleLabel: '\\varphi',
    })],
    ['NuclearDecayCurveView', React.createElement(NuclearDecayCurveView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      halfLife: 5,
      initialAmount: 100,
    })],
  ] as const;

  for (const [name, el] of checks) {
    const html = renderToStaticMarkup(el);
    assert.ok(html.includes('data-design-spec="design-001-v2"'), `${name} must use SvgFrame`);
    assert.ok(html.includes('dv-katex'), `${name} must render KaTeX`);
    assert.ok(!html.includes('NaN'), `${name} must not contain NaN`);
    assert.ok(!html.includes('undefined'), `${name} must not contain undefined`);
  }
});

test('Phase 5 Chemistry 10/10: All 9 remaining chemistry components render SvgFrame + IUPAC/KaTeX cleanly', () => {
  const checks = [
    ['BohrAtomView', React.createElement(BohrAtomView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      symbol: 'C',
      atomicNumber: 6,
      shells: [2, 4],
      condensedNotation: '1s2 2s2 2p2',
    })],
    ['OrbitalBoxView', React.createElement(OrbitalBoxView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      orbitals: [
        { subshell: '1s', boxes: ['both'] },
        { subshell: '2p', boxes: ['up', 'up', 'empty'] },
      ],
    })],
    ['PeriodicTableHighlightView', React.createElement(PeriodicTableHighlightView, {
      theme: 'editorial',
      highlighted: [{ symbol: 'Fe', atomicNumber: 26, period: 4, group: 8 }],
    })],
    ['MoleculeDiagramView', React.createElement(MoleculeDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      atoms: [
        { id: 'n', element: 'N', x: 180, y: 140, charge: '+' },
        { id: 'h', element: 'H', x: 280, y: 140 },
      ],
      bonds: [{ from: 'n', to: 'h', order: 1 }],
    })],
    ['TitrationBenchView', React.createElement(TitrationBenchView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [
        { volumeMl: 0, ph: 1 },
        { volumeMl: 25, ph: 7 },
        { volumeMl: 50, ph: 13 },
      ],
      equivalencePoint: { volumeMl: 25, ph: 7 },
    })],
    ['ElectrochemicalCellView', React.createElement(ElectrochemicalCellView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      anodeLabel: 'Zn',
      cathodeLabel: 'Cu',
      cellPotentialV: 1.1,
    })],
    ['PhaseDiagramPTView', React.createElement(PhaseDiagramPTView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      triplePoint: { t: 0.3, p: 0.2 },
      criticalPoint: { t: 0.8, p: 0.85 },
      substance: '\\mathrm{H_2O}',
    })],
    ['ReactionKineticsPlotView', React.createElement(ReactionKineticsPlotView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      series: [{ label: '[A]', points: [{ time: 0, concentration: 1 }, { time: 10, concentration: 0.5 }, { time: 20, concentration: 0.25 }] }],
      halfLife: 10,
      order: 1,
    })],
    ['HessCycleDiagramView', React.createElement(HessCycleDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      states: ['C + O₂', 'CO₂', 'CO + ½O₂'],
      steps: [
        { from: 0, to: 1, label: 'ΔH₁', enthalpy: '-393 kJ' },
        { from: 0, to: 2, label: 'ΔH₂' },
        { from: 2, to: 1, label: 'ΔH₃' },
      ],
    })],
  ] as const;

  for (const [name, el] of checks) {
    const html = renderToStaticMarkup(el);
    assert.ok(html.includes('data-design-spec="design-001-v2"'), `${name} must use SvgFrame`);
    assert.ok(!html.includes('NaN'), `${name} must not contain NaN`);
    assert.ok(!html.includes('undefined'), `${name} must not contain undefined`);
    if (name === 'PeriodicTableHighlightView') {
      assert.ok(html.includes('>H<') && html.includes('>He<') && html.includes('f-block'), 'Periodic table must show faint element symbols and f-block note');
    } else if (name === 'OrbitalBoxView') {
      assert.ok(html.includes('<path d="M '), 'OrbitalBoxView must render IUPAC SVG half-harpoon arrows');
    } else if (name === 'ElectrochemicalCellView') {
      assert.ok(html.includes('marker-end="url(#ecell-arrow-'), 'ElectrochemicalCellView must render electron flow arrows');
    } else if (name === 'PhaseDiagramPTView') {
      assert.ok(html.includes('fill-opacity="0.09"'), 'PhaseDiagramPTView must shade phase regions');
    } else {
      assert.ok(html.includes('dv-katex'), `${name} must render KaTeX`);
    }
  }
});

test('Phase 6 Charts 13/13: All 13 charts & stats visuals render SvgFrame + ticks/KaTeX/colorbar cleanly', () => {
  const checks = [
    ['BoxPlotView', React.createElement(BoxPlotView, {
      theme: 'editorial',
      groups: [{ label: 'A', min: 1, q1: 3, median: 5, q3: 7, max: 9 }],
    })],
    ['HistogramView', React.createElement(HistogramView, {
      theme: 'editorial',
      bins: [{ label: '0–2', count: 4 }, { label: '2–4', count: 9 }, { label: '4–6', count: 5 }],
    })],
    ['ScatterRegressionView', React.createElement(ScatterRegressionView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [{ x: 1, y: 2 }, { x: 2, y: 4.1 }, { x: 3, y: 5.9 }],
      slope: 1.95,
      intercept: 0.1,
      rSquared: 0.99,
      showEquation: true,
    })],
    ['BarChartView', React.createElement(BarChartView, {
      theme: 'editorial',
      bars: [{ label: 'Q1', value: 12 }, { label: 'Q2', value: 19 }],
      unit: '%',
    })],
    ['LineChartView', React.createElement(LineChartView, {
      theme: 'editorial',
      series: [{ label: 'Alpha', points: [{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 2 }] }],
    })],
    ['ConfidenceIntervalPlotView', React.createElement(ConfidenceIntervalPlotView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      intervals: [{ label: 'Nhóm A', estimate: 2.1, lower: 1.4, upper: 2.8 }],
      referenceValue: 0,
    })],
    ['HypothesisTestStageView', React.createElement(HypothesisTestStageView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      h0: '\\mu = 0',
      h1: '\\mu \\neq 0',
      statisticValue: 2.4,
      criticalValue: 1.96,
      pValue: 0.016,
    })],
    ['DiscretePMFChartView', React.createElement(DiscretePMFChartView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      points: [{ k: 0, probability: 0.25 }, { k: 1, probability: 0.5 }, { k: 2, probability: 0.25 }],
      expectedValue: 1,
    })],
    ['SummaryStatsPanelView', React.createElement(SummaryStatsPanelView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      stats: [{ label: '\\bar{x}', value: 7.45 }, { label: 's', value: 1.12 }],
    })],
    ['ContingencyTableView', React.createElement(ContingencyTableView, {
      theme: 'editorial',
      rowLabels: ['Nam', 'Nữ'],
      columnLabels: ['Đạt', 'Chưa'],
      counts: [[12, 3], [14, 1]],
    })],
    ['HeatmapMatrixView', React.createElement(HeatmapMatrixView, {
      theme: 'editorial',
      rowLabels: ['A', 'B'],
      columnLabels: ['X', 'Y'],
      values: [[0.2, 0.9], [0.6, 0.1]],
    })],
    ['RadarChartView', React.createElement(RadarChartView, {
      theme: 'editorial',
      axes: ['Tốc độ', 'Độ bền', 'Chi phí', 'An toàn'],
      series: [
        { label: 'M1', values: [80, 70, 60, 90] },
        { label: 'M2', values: [60, 85, 80, 75] },
      ],
    })],
    ['PieDonutChartView', React.createElement(PieDonutChartView, {
      theme: 'editorial',
      slices: [{ label: 'Toán', value: 40 }, { label: 'Lý', value: 35 }, { label: 'Hóa', value: 25 }],
      centerLabel: '100%',
    })],
  ] as const;

  for (const [name, el] of checks) {
    const html = renderToStaticMarkup(el);
    assert.ok(html.includes('data-design-spec="design-001-v2"'), `${name} must use SvgFrame`);
    assert.ok(!html.includes('NaN'), `${name} must not contain NaN`);
    assert.ok(!html.includes('undefined'), `${name} must not contain undefined`);
    if (name === 'LineChartView') assert.ok(html.includes('Alpha'), 'LineChartView must render series.label');
    if (name === 'HeatmapMatrixView') assert.ok(html.includes('<linearGradient'), 'HeatmapMatrixView must render colorbar gradient');
    if (name === 'RadarChartView') assert.ok(html.includes('text-anchor="start"') && html.includes('text-anchor="end"'), 'RadarChartView must align textAnchor by quadrant');
    if (name === 'ScatterRegressionView' || name === 'HypothesisTestStageView' || name === 'DiscretePMFChartView') {
      assert.ok(html.includes('dv-katex'), `${name} must render KaTeX`);
    }
  }
});

test('Phase 7 Code 3/3: tokenizeCodeLine, CodeWindowView, CodeDiffView, and TraceTableView', () => {
  const toks = tokenizeCodeLine('const x = sum(1, 2); // total');
  assert.ok(toks.some((t) => t.kind === 'keyword' && t.text === 'const'));
  assert.ok(toks.some((t) => t.kind === 'function' && t.text === 'sum'));
  assert.ok(toks.some((t) => t.kind === 'number' && t.text === '1'));
  assert.ok(toks.some((t) => t.kind === 'comment' && t.text.includes('total')));

  const winHtml = renderToStaticMarkup(
    React.createElement(CodeWindowView, {
      theme: 'editorial',
      code: 'function f(x: number) {\n  return x * 2;\n}',
      highlightLines: [2],
    }),
  );
  assert.ok(winHtml.includes('data-token="keyword"'));
  assert.ok(winHtml.includes('data-highlighted="true"'));
  assert.ok(winHtml.includes('tabular-nums'));

  const diffHtml = renderToStaticMarkup(
    React.createElement(CodeDiffView, {
      theme: 'editorial',
      lines: [
        { type: 'remove', text: 'const a = 1;' },
        { type: 'add', text: 'const a = 2;' },
      ],
    }),
  );
  assert.ok(diffHtml.includes('>+</span>') || diffHtml.includes('+1'));
  assert.ok(diffHtml.includes('−'));
  assert.ok(diffHtml.includes('data-token="keyword"'));

  const traceHtml = renderToStaticMarkup(
    React.createElement(TraceTableView, {
      theme: 'editorial',
      columns: ['i', 'sum'],
      steps: [
        { step: 1, values: { i: 0, sum: 0 } },
        { step: 2, values: { i: 1, sum: 1 } },
      ],
    }),
  );
  assert.ok(traceHtml.includes('data-active-step="true"'));
  assert.ok(traceHtml.includes('data-changed="true"'));
});
