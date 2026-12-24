import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { computeElectronConfiguration } from '../../../js-compute-packages/fastgeneralchemistry/dist/index.js';
import { buildVariationModel } from '../../../js-compute-packages/fastcalc/dist/index.js';
import {
  resolveVisualTokens,
  clampProgress,
  VariationTableView,
  SignTableView,
  NumberLineView,
  ForceVectorView,
  ElectricCircuitView,
  EnergyLevelView,
  BohrAtomView,
  OrbitalBoxView,
  EnergyProfileView,
  BoxPlotView,
  HistogramView,
  ScatterRegressionView,
  CodeWindowView,
  CodeDiffView,
  TraceTableView,
  CoordinatePlaneView,
  GeometryCanvasView,
  GraphCanvasView,
  PeriodicTableHighlightView,
  MoleculeDiagramView,
  TitrationBenchView,
  ElectrochemicalCellView,
  RayOpticsBenchView,
  ThermoCycleDiagramView,
  BarChartView,
  LineChartView,
  DOMAIN_VISUAL_SCHEMAS,
  validateDomainVisualData,
  adaptVariationModelToProps,
  adaptGeoSceneToGeometryProps,
  adaptMechanicsForcesToProps,
  adaptThermoCycleToProps,
  adaptEmCircuitToProps,
  adaptInorganicComplexToMoleculeProps,
  adaptOrganicMoleculeToProps,
  adaptAppliedTitrationToProps,
  adaptAppliedCellToProps,
  adaptDomainToNumberLineProps,
  adaptStatsSummaryToBoxGroup,
  adaptStatsRegressionToScatterProps,
  adaptBohrConfigToProps,
  adaptBohrLevelsToEnergyProps,
  adaptGraphTraceToTableProps,
  type VisualThemeInput,
} from '../src/index.js';

const ALL_THEMES: readonly VisualThemeInput[] = [
  'paper',
  'ink',
  'slate',
  'parchment',
  'editorial',
  'modern',
  'dark',
  'chalkboard',
];

test('resolveVisualTokens satisfies WCAG AA (>= 4.5) across all 8 interface themes', () => {
  for (const theme of ALL_THEMES) {
    const resolved = resolveVisualTokens(theme);
    assert.ok(
      resolved.passesWcagAa && resolved.contrastRatio >= 4.5,
      `Theme ${theme} failed WCAG AA: contrastRatio=${resolved.contrastRatio}`,
    );
  }
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(1.5), 1);
  assert.equal(clampProgress(undefined), 1);
});

test('all 15 Wave 1 components render safely via SSR renderToStaticMarkup at progress 0.5 and 1', () => {
  const renders: readonly [string, React.ReactElement][] = [
    [
      'VariationTableView',
      React.createElement(VariationTableView, {
        xValues: ['-∞', '0', '+∞'],
        derivativeSigns: ['-', '+'],
        yValues: ['+∞', '0', '+∞'],
        progress: 0.5,
      }),
    ],
    [
      'SignTableView',
      React.createElement(SignTableView, {
        xValues: ['-∞', '1', '+∞'],
        rows: [{ label: 'x - 1', signs: ['-', '+'], boundaries: ['0'] }],
        progress: 1,
      }),
    ],
    [
      'NumberLineView',
      React.createElement(NumberLineView, {
        min: -4,
        max: 4,
        intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false }],
        progress: 0.5,
      }),
    ],
    [
      'ForceVectorView',
      React.createElement(ForceVectorView, {
        vectors: [
          { label: 'F1', angleDeg: 0, magnitude: 10 },
          { label: 'F2', angleDeg: 90, magnitude: 8 },
        ],
        progress: 0.5,
      }),
    ],
    [
      'ElectricCircuitView',
      React.createElement(ElectricCircuitView, {
        elements: [
          { id: 'v', kind: 'source', label: 'E', value: '12V' },
          { id: 'r', kind: 'resistor', label: 'R', value: '6Ω' },
        ],
        progress: 1,
      }),
    ],
    [
      'EnergyLevelView',
      React.createElement(EnergyLevelView, {
        levels: [
          { label: 'n=1', energyEv: -13.6 },
          { label: 'n=2', energyEv: -3.4 },
        ],
        transitions: [{ fromIndex: 1, toIndex: 0, label: '10.2 eV' }],
        progress: 0.5,
      }),
    ],
    [
      'BohrAtomView',
      React.createElement(BohrAtomView, {
        symbol: 'Mg',
        atomicNumber: 12,
        shells: [2, 8, 2],
        condensedNotation: '[Ne] 3s2',
        progress: 0.5,
      }),
    ],
    [
      'OrbitalBoxView',
      React.createElement(OrbitalBoxView, {
        orbitals: [
          { subshell: '1s', boxes: ['both'] },
          { subshell: '2p', boxes: ['up', 'up', 'empty'] },
        ],
        progress: 1,
      }),
    ],
    [
      'EnergyProfileView',
      React.createElement(EnergyProfileView, {
        reactantsEnergy: 40,
        activationEnergy: 55,
        productsEnergy: 15,
        deltaHLabel: 'ΔH = -25 kJ',
        progress: 0.5,
      }),
    ],
    [
      'BoxPlotView',
      React.createElement(BoxPlotView, {
        groups: [{ label: 'Class A', min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 }],
        progress: 1,
      }),
    ],
    [
      'HistogramView',
      React.createElement(HistogramView, {
        bins: [
          { label: '0-5', count: 4 },
          { label: '5-10', count: 9 },
        ],
        progress: 0.5,
      }),
    ],
    [
      'ScatterRegressionView',
      React.createElement(ScatterRegressionView, {
        points: [
          { x: 1, y: 2 },
          { x: 3, y: 6 },
        ],
        slope: 2,
        intercept: 0,
        rSquared: 1,
        progress: 0.5,
      }),
    ],
    [
      'CodeWindowView',
      React.createElement(CodeWindowView, {
        code: 'const x = 1;\nconst y = x + 2;',
        highlightLines: [2],
        progress: 0.5,
      }),
    ],
    [
      'CodeDiffView',
      React.createElement(CodeDiffView, {
        lines: [
          { type: 'remove', text: 'const a = 1;' },
          { type: 'add', text: 'const a = 2;' },
        ],
        progress: 1,
      }),
    ],
    [
      'TraceTableView',
      React.createElement(TraceTableView, {
        columns: ['i', 'sum'],
        steps: [{ step: 1, values: { i: 1, sum: 1 } }],
        progress: 1,
      }),
    ],
  ];

  for (const [name, element] of renders) {
    const html = renderToStaticMarkup(element);
    assert.ok(html.length > 40, `${name} rendered empty markup`);
  }
});

test('compute adapters work with real fastgeneralchemistry and fastcalc outputs', () => {
  const mgConfig = computeElectronConfiguration(12);
  const bohrProps = adaptBohrConfigToProps(mgConfig, { theme: 'dark' });
  assert.equal(bohrProps.symbol, 'Mg');
  assert.deepEqual(bohrProps.shells, [2, 8, 2]);
  const bohrSvg = renderToStaticMarkup(React.createElement(BohrAtomView, bohrProps));
  assert.ok(bohrSvg.includes('Mg'));

  const variation = buildVariationModel((x: number) => x * x - 4, [-3, 3]);
  const variationProps = adaptVariationModelToProps(variation, { theme: 'paper' });
  assert.ok(variationProps.xValues.length >= 2);
  const variationSvg = renderToStaticMarkup(
    React.createElement(VariationTableView, variationProps),
  );
  assert.ok(variationSvg.includes('<svg'));

  const nlProps = adaptDomainToNumberLineProps({ intervals: [{ start: -2, end: 2 }] });
  assert.equal(nlProps.intervals?.length, 1);

  const boxGroup = adaptStatsSummaryToBoxGroup('S', {
    min: 1,
    q1: 2,
    median: 3,
    q3: 4,
    max: 5,
  });
  assert.equal(boxGroup.median, 3);

  const scatterProps = adaptStatsRegressionToScatterProps(
    [{ x: 1, y: 3 }],
    { slope: 2, intercept: 1, rSquared: 0.99 },
  );
  assert.equal(scatterProps.slope, 2);

  const energyProps = adaptBohrLevelsToEnergyProps([{ n: 1, energyEv: -13.6 }]);
  assert.equal(energyProps.levels[0]?.label, 'n = 1');

  const traceProps = adaptGraphTraceToTableProps({ visited: ['A', 'B'] });
  assert.equal(traceProps.steps.length, 2);
});

test('all 11 Wave 2 components render safely via SSR renderToStaticMarkup', () => {
  const wave2: readonly [string, React.ReactElement][] = [
    [
      'CoordinatePlaneView',
      React.createElement(CoordinatePlaneView, {
        xMin: -2,
        xMax: 2,
        yMin: -1,
        yMax: 4,
        curves: [{ points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
        points: [{ x: 0, y: 0, label: 'O' }],
        progress: 0.5,
      }),
    ],
    [
      'GeometryCanvasView',
      React.createElement(GeometryCanvasView, {
        points: [
          { id: 'A', x: 80, y: 220 },
          { id: 'B', x: 240, y: 80 },
          { id: 'C', x: 360, y: 220 },
        ],
        segments: [
          { from: 'A', to: 'B' },
          { from: 'B', to: 'C' },
          { from: 'C', to: 'A' },
        ],
      }),
    ],
    [
      'GraphCanvasView',
      React.createElement(GraphCanvasView, {
        nodes: [
          { id: 'A', x: 100, y: 120, highlight: true },
          { id: 'B', x: 280, y: 120 },
        ],
        edges: [{ from: 'A', to: 'B', weight: 5, directed: true, highlight: true }],
      }),
    ],
    [
      'PeriodicTableHighlightView',
      React.createElement(PeriodicTableHighlightView, {
        highlighted: [{ symbol: 'Mg', atomicNumber: 12, group: 2, period: 3 }],
      }),
    ],
    [
      'MoleculeDiagramView',
      React.createElement(MoleculeDiagramView, {
        atoms: [
          { id: 'c', element: 'C', x: 160, y: 140 },
          { id: 'o', element: 'O', x: 280, y: 140, highlight: true },
        ],
        bonds: [{ from: 'c', to: 'o', order: 2 }],
      }),
    ],
    [
      'TitrationBenchView',
      React.createElement(TitrationBenchView, {
        points: [
          { volumeMl: 0, ph: 1 },
          { volumeMl: 25, ph: 7 },
          { volumeMl: 50, ph: 13 },
        ],
        equivalencePoint: { volumeMl: 25, ph: 7 },
      }),
    ],
    [
      'ElectrochemicalCellView',
      React.createElement(ElectrochemicalCellView, {
        anodeLabel: 'Zn',
        cathodeLabel: 'Cu',
        cellPotentialV: 1.1,
      }),
    ],
    [
      'RayOpticsBenchView',
      React.createElement(RayOpticsBenchView, {
        focalLength: 30,
        objectDistance: 60,
        objectHeight: 20,
      }),
    ],
    [
      'ThermoCycleDiagramView',
      React.createElement(ThermoCycleDiagramView, {
        states: [
          { label: '1', volume: 2, pressure: 4 },
          { label: '2', volume: 6, pressure: 4 },
          { label: '3', volume: 6, pressure: 1 },
        ],
        cycleLabel: 'Carnot',
      }),
    ],
    [
      'BarChartView',
      React.createElement(BarChartView, {
        bars: [
          { label: 'A', value: 12 },
          { label: 'B', value: 18 },
        ],
      }),
    ],
    [
      'LineChartView',
      React.createElement(LineChartView, {
        series: [{ label: 'S1', points: [{ x: 0, y: 1 }, { x: 10, y: 8 }] }],
      }),
    ],
  ];

  for (const [name, el] of wave2) {
    const html = renderToStaticMarkup(el);
    assert.ok(html.length > 40, `${name} rendered empty markup`);
  }
});

test('multiple instances of marker-bearing components emit unique colon-free marker IDs', () => {
  const html = renderToStaticMarkup(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(VariationTableView, {
        xValues: ['-∞', '0', '+∞'],
        derivativeSigns: ['-', '+'],
        yValues: ['+∞', '0', '+∞'],
      }),
      React.createElement(VariationTableView, {
        xValues: ['-∞', '1', '+∞'],
        derivativeSigns: ['+', '-'],
        yValues: ['-∞', '2', '-∞'],
      }),
      React.createElement(ForceVectorView, {
        vectors: [{ label: 'F1', angleDeg: 0, magnitude: 10 }],
      }),
      React.createElement(ForceVectorView, {
        vectors: [{ label: 'F2', angleDeg: 90, magnitude: 10 }],
      }),
    ),
  );

  const markerIds = Array.from(html.matchAll(/<marker[^>]*\sid="([^"]+)"/g), (m) => m[1]);
  assert.equal(markerIds.length, 4);
  assert.equal(new Set(markerIds).size, 4);
  for (const id of markerIds) {
    assert.ok(!id.includes(':'), `Marker ID should not contain colon: ${id}`);
    assert.ok(html.includes(`url(#${id})`), `Missing url(#${id}) reference`);
  }
});

test('validateDomainVisualData covers all 48 components and catches missing or invalid fields', () => {
  assert.equal(Object.keys(DOMAIN_VISUAL_SCHEMAS).length, 48);

  const valid = validateDomainVisualData('BohrAtomView', {
    symbol: 'Mg',
    atomicNumber: 12,
    shells: [2, 8, 2],
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.errors.length, 0);

  const invalid = validateDomainVisualData('BohrAtomView', {
    symbol: 'Mg',
    atomicNumber: '12',
  });
  assert.equal(invalid.ok, false);
  assert.ok(invalid.errors.some((e) => e.includes('atomicNumber')));
  assert.ok(invalid.errors.some((e) => e.includes('shells')));
});

test('latexMode="svg-foreign-object" renders KaTeX markup in VariationTableView and EnergyProfileView', () => {
  const vtHtml = renderToStaticMarkup(
    React.createElement(VariationTableView, {
      xValues: ['-\\infty', '\\frac{1}{2}', '+\\infty'],
      derivativeSigns: ['-', '+'],
      yValues: ['+\\infty', '-\\frac{1}{4}', '+\\infty'],
      latexMode: 'svg-foreign-object',
    }),
  );
  assert.ok(vtHtml.includes('class="katex"'));
  assert.ok(vtHtml.includes('foreignObject'));

  const epHtml = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      reactantsEnergy: 50,
      activationEnergy: 60,
      productsEnergy: 20,
      deltaHLabel: '\\Delta H = -30\\text{ kJ}',
      latexMode: 'svg-foreign-object',
    }),
  );
  assert.ok(epHtml.includes('class="katex"'));
});

test('all 8 additional compute adapters produce schema-valid props and render cleanly', () => {
  const geo = adaptGeoSceneToGeometryProps([
    { kind: 'point', id: 'A', x: 80, y: 200 },
    { kind: 'point', id: 'B', x: 240, y: 80 },
    { from: 'A', to: 'B' },
  ]);
  assert.equal(validateDomainVisualData('GeometryCanvasView', geo as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(GeometryCanvasView, geo)).includes('<svg'));

  const mech = adaptMechanicsForcesToProps([{ label: 'F', fx: 30, fy: 40 }]);
  assert.equal(validateDomainVisualData('ForceVectorView', mech as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(ForceVectorView, mech)).includes('<svg'));

  const thermo = adaptThermoCycleToProps({
    states: [
      { label: '1', V: 2, p: 4 },
      { label: '2', V: 6, p: 4 },
      { label: '3', V: 6, p: 1 },
    ],
    label: 'Carnot',
  });
  assert.equal(validateDomainVisualData('ThermoCycleDiagramView', thermo as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(ThermoCycleDiagramView, thermo)).includes('<svg'));

  const em = adaptEmCircuitToProps({ voltageV: 12, resistanceOhm: 4 });
  assert.equal(validateDomainVisualData('ElectricCircuitView', em as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(ElectricCircuitView, em)).includes('<svg'));

  const inorg = adaptInorganicComplexToMoleculeProps({
    centralMetal: 'Cu',
    ligands: [{ formula: 'NH3', count: 4 }],
  });
  assert.equal(validateDomainVisualData('MoleculeDiagramView', inorg as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(MoleculeDiagramView, inorg)).includes('<svg'));

  const org = adaptOrganicMoleculeToProps({
    atoms: [
      { id: 'c', element: 'C', x: 100, y: 120 },
      { id: 'o', element: 'O', x: 200, y: 120 },
    ],
    bonds: [{ from: 'c', to: 'o', order: 2 }],
  });
  assert.equal(validateDomainVisualData('MoleculeDiagramView', org as unknown as Record<string, unknown>).ok, true);

  const titr = adaptAppliedTitrationToProps({
    curve: [
      { volumeMl: 0, ph: 1 },
      { volumeMl: 25, ph: 7 },
    ],
    equivalenceVolumeMl: 25,
    equivalencePh: 7,
  });
  assert.equal(validateDomainVisualData('TitrationBenchView', titr as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(TitrationBenchView, titr)).includes('<svg'));

  const cell = adaptAppliedCellToProps({ anode: 'Zn', cathode: 'Cu', eCellV: 1.1 });
  assert.equal(validateDomainVisualData('ElectrochemicalCellView', cell as unknown as Record<string, unknown>).ok, true);
  assert.ok(renderToStaticMarkup(React.createElement(ElectrochemicalCellView, cell)).includes('<svg'));
});

test('COMPUTE_VISUAL_CONTRACT v3 defines 12 computePackages, 48 domainComponents, 4 compute dirs, 6 compute files, 2 exports, and forbids legacy aliases/re-exports/@deprecated', async () => {
  const { COMPUTE_VISUAL_CONTRACT, validateFastTableData } = await import('../src/schemas/index.js');
  const { adaptStatsTableToProps } = await import('../src/adapters/index.js');

  assert.equal(COMPUTE_VISUAL_CONTRACT.version, '3.0.0');
  assert.equal(COMPUTE_VISUAL_CONTRACT.computePackages.length, 12);
  assert.equal(COMPUTE_VISUAL_CONTRACT.domainComponents.length, 48);
  assert.deepEqual(COMPUTE_VISUAL_CONTRACT.requiredComputeDirs, [
    'views',
    'engines',
    'theme',
    'runtime',
  ]);
  assert.deepEqual(COMPUTE_VISUAL_CONTRACT.requiredComputeFiles, [
    'index.ts',
    'views/fast-scene-view.tsx',
    'views/fast-table-view.tsx',
    'engines/math.ts',
    'engines/physics.ts',
    'engines/chemistry.ts',
  ]);
  assert.deepEqual(COMPUTE_VISUAL_CONTRACT.requiredComputeExports, [
    'FastSceneView',
    'FastTableView',
  ]);
  assert.deepEqual(COMPUTE_VISUAL_CONTRACT.forbiddenComputeExports, [
    'FastSceneInteractive',
    'FastSceneSvg',
    'FastSceneCanvas',
    'SceneIRCanvas',
  ]);
  assert.equal(COMPUTE_VISUAL_CONTRACT.forbidAdapterReexports, true);
  assert.equal(COMPUTE_VISUAL_CONTRACT.forbidReexports, true);
  assert.equal(COMPUTE_VISUAL_CONTRACT.forbidDeprecated, true);

  const tableProps = adaptStatsTableToProps(
    {
      headers: ['Mẫu', 'Điểm'],
      rows: [
        ['A', 8.5],
        ['B', 9.0],
      ],
    },
    'Bảng điểm',
  );
  assert.deepEqual(tableProps.alignments, ['left', 'right']);
  assert.equal(validateFastTableData(tableProps as unknown as Record<string, unknown>).ok, true);
});

test('CANONICAL_TEMPLATE_PURPOSES defines all 28 pedagogical purposes and resolveVisualTokens supports all 4 CanonicalThemeId', async () => {
  const { CANONICAL_TEMPLATE_PURPOSES } = await import('../src/schemas/index.js');
  const { resolveVisualTokens } = await import('../src/theme.js');

  assert.equal(CANONICAL_TEMPLATE_PURPOSES.length, 28);
  const counts = CANONICAL_TEMPLATE_PURPOSES.reduce<Record<string, number>>((acc, p) => {
    acc[p.group] = (acc[p.group] ?? 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, { opening: 4, theory: 6, analysis: 6, practice: 6, stem: 6 });

  for (const id of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
    const tokens = resolveVisualTokens(id);
    assert.ok(tokens.passesWcagAa && tokens.contrastRatio >= 4.5, `${id} failed WCAG AA: ${tokens.contrastRatio}`);
  }
});

