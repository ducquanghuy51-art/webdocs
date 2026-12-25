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
  ForceVectorView,
  ElectricCircuitView,
  BohrAtomView,
  GeometryCanvasView,
  MoleculeDiagramView,
  TitrationBenchView,
  ElectrochemicalCellView,
  ThermoCycleDiagramView,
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

