import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { resolveVisualTokens } from '@webdocs/domain-visuals/theme';
import {
  resolveSlideDomainTheme,
  SlideVariationTable,
  SlideSignTable,
  SlideNumberLine,
  SlideForceVector,
  SlideElectricCircuit,
  SlideEnergyLevel,
  SlideBohrAtom,
  SlideOrbitalBox,
  SlideEnergyProfile,
  SlideBoxPlot,
  SlideHistogram,
  SlideScatterRegression,
  SlideCodeWindow,
  SlideCodeDiff,
  SlideTraceTable,
  SlideCoordinatePlane,
  SlideGeometryCanvas,
  SlideGraphCanvas,
  SlideRayOpticsBench,
  SlideThermoCycleDiagram,
  SlidePeriodicTableHighlight,
  SlideMoleculeDiagram,
  SlideTitrationBench,
  SlideElectrochemicalCell,
  SlideBarChart,
  SlideLineChart,
} from '../../../src/lib/domains/index';
import type { SlideComputeStyleId } from '../../../src/lib/compute/theme/theme-mapper';

const STYLES: readonly SlideComputeStyleId[] = [
  'academic-editorial',
  'obsidian-kinetic',
  'blueprint-studio',
];

test('resolveSlideDomainTheme maps all 3 slide styles to WCAG AA compliant visual tokens', () => {
  for (const style of STYLES) {
    const themeInput = resolveSlideDomainTheme(style);
    const tokens = resolveVisualTokens(themeInput);
    assert.ok(
      tokens.passesWcagAa && tokens.contrastRatio >= 4.5,
      `Slide style ${style} (${themeInput}) failed WCAG AA: ${tokens.contrastRatio}`,
    );
  }
});

test('all 26 Slide* domain components render cleanly via SSR renderToStaticMarkup', () => {
  const renders: readonly [string, React.ReactElement][] = [
    [
      'SlideVariationTable',
      React.createElement(SlideVariationTable, {
        xValues: ['-∞', '0', '+∞'],
        derivativeSigns: ['-', '+'],
        yValues: ['+∞', '0', '+∞'],
      }),
    ],
    [
      'SlideSignTable',
      React.createElement(SlideSignTable, {
        xValues: ['-∞', '1', '+∞'],
        rows: [{ label: 'x - 1', signs: ['-', '+'], boundaries: ['0'] }],
      }),
    ],
    [
      'SlideNumberLine',
      React.createElement(SlideNumberLine, {
        min: -4,
        max: 4,
        intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false }],
      }),
    ],
    [
      'SlideForceVector',
      React.createElement(SlideForceVector, {
        vectors: [{ label: 'F', angleDeg: 0, magnitude: 10 }],
      }),
    ],
    [
      'SlideElectricCircuit',
      React.createElement(SlideElectricCircuit, {
        elements: [
          { id: 'v', kind: 'source', label: 'E', value: '12V' },
          { id: 'r', kind: 'resistor', label: 'R', value: '6Ω' },
        ],
      }),
    ],
    [
      'SlideEnergyLevel',
      React.createElement(SlideEnergyLevel, {
        levels: [{ label: 'n=1', energyEv: -13.6 }],
      }),
    ],
    [
      'SlideBohrAtom',
      React.createElement(SlideBohrAtom, {
        symbol: 'Mg',
        atomicNumber: 12,
        shells: [2, 8, 2],
      }),
    ],
    [
      'SlideOrbitalBox',
      React.createElement(SlideOrbitalBox, {
        orbitals: [{ subshell: '1s', boxes: ['both'] }],
      }),
    ],
    [
      'SlideEnergyProfile',
      React.createElement(SlideEnergyProfile, {
        reactantsEnergy: 40,
        activationEnergy: 55,
        productsEnergy: 15,
      }),
    ],
    [
      'SlideBoxPlot',
      React.createElement(SlideBoxPlot, {
        groups: [{ label: 'A', min: 1, q1: 2, median: 3, q3: 4, max: 5 }],
      }),
    ],
    [
      'SlideHistogram',
      React.createElement(SlideHistogram, {
        bins: [{ label: '0-5', count: 3 }],
      }),
    ],
    [
      'SlideScatterRegression',
      React.createElement(SlideScatterRegression, {
        points: [{ x: 1, y: 2 }],
      }),
    ],
    [
      'SlideCodeWindow',
      React.createElement(SlideCodeWindow, {
        code: 'const x = 1;',
      }),
    ],
    [
      'SlideCodeDiff',
      React.createElement(SlideCodeDiff, {
        lines: [{ type: 'add', text: 'const y = 2;' }],
      }),
    ],
    [
      'SlideTraceTable',
      React.createElement(SlideTraceTable, {
        columns: ['i'],
        steps: [{ step: 1, values: { i: 0 } }],
      }),
    ],
    [
      'SlideCoordinatePlane',
      React.createElement(SlideCoordinatePlane, {
        xMin: -2,
        xMax: 2,
        yMin: -1,
        yMax: 4,
        curves: [{ points: [{ x: -1, y: 1 }, { x: 1, y: 1 }] }],
      }),
    ],
    [
      'SlideGeometryCanvas',
      React.createElement(SlideGeometryCanvas, {
        points: [{ id: 'A', x: 50, y: 50 }],
      }),
    ],
    [
      'SlideGraphCanvas',
      React.createElement(SlideGraphCanvas, {
        nodes: [{ id: 'A', x: 50, y: 50 }],
        edges: [],
      }),
    ],
    [
      'SlideRayOpticsBench',
      React.createElement(SlideRayOpticsBench, {
        focalLength: 30,
        objectDistance: 60,
        objectHeight: 20,
      }),
    ],
    [
      'SlideThermoCycleDiagram',
      React.createElement(SlideThermoCycleDiagram, {
        states: [
          { label: '1', volume: 2, pressure: 4 },
          { label: '2', volume: 6, pressure: 4 },
          { label: '3', volume: 6, pressure: 1 },
        ],
      }),
    ],
    [
      'SlidePeriodicTableHighlight',
      React.createElement(SlidePeriodicTableHighlight, {
        highlighted: [{ symbol: 'Mg', atomicNumber: 12, group: 2, period: 3 }],
      }),
    ],
    [
      'SlideMoleculeDiagram',
      React.createElement(SlideMoleculeDiagram, {
        atoms: [{ id: 'c', element: 'C', x: 100, y: 100 }],
        bonds: [],
      }),
    ],
    [
      'SlideTitrationBench',
      React.createElement(SlideTitrationBench, {
        points: [
          { volumeMl: 0, ph: 1 },
          { volumeMl: 25, ph: 7 },
        ],
      }),
    ],
    [
      'SlideElectrochemicalCell',
      React.createElement(SlideElectrochemicalCell, {
        anodeLabel: 'Zn',
        cathodeLabel: 'Cu',
      }),
    ],
    [
      'SlideBarChart',
      React.createElement(SlideBarChart, {
        bars: [{ label: 'A', value: 10 }],
      }),
    ],
    [
      'SlideLineChart',
      React.createElement(SlideLineChart, {
        series: [{ label: 'S1', points: [{ x: 0, y: 1 }] }],
      }),
    ],
  ];

  for (const [name, el] of renders) {
    const html = renderToStaticMarkup(el);
    assert.ok(html.length > 40, `${name} rendered empty markup`);
  }
});

test('slideMdxComponents registers all 26 Slide* domain components and layouts/ exports pure layouts', () => {
  const mdxSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/lib/slide/compiler/assets/mdx-components.tsx'),
    'utf8',
  );
  const layoutsSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/lib/layouts/index.ts'),
    'utf8',
  );

  const expectedDomainKeys = [
    'SlideVariationTable',
    'SlideSignTable',
    'SlideNumberLine',
    'SlideForceVector',
    'SlideElectricCircuit',
    'SlideEnergyLevel',
    'SlideBohrAtom',
    'SlideOrbitalBox',
    'SlideEnergyProfile',
    'SlideBoxPlot',
    'SlideHistogram',
    'SlideScatterRegression',
    'SlideCodeWindow',
    'SlideCodeDiff',
    'SlideTraceTable',
    'SlideCoordinatePlane',
    'SlideGeometryCanvas',
    'SlideGraphCanvas',
    'SlideRayOpticsBench',
    'SlideThermoCycleDiagram',
    'SlidePeriodicTableHighlight',
    'SlideMoleculeDiagram',
    'SlideTitrationBench',
    'SlideElectrochemicalCell',
    'SlideBarChart',
    'SlideLineChart',
  ];

  for (const key of expectedDomainKeys) {
    assert.ok(mdxSource.includes(key), `Missing ${key} in mdx-components.tsx`);
  }

  for (const slot of ['./shell', './split', './grid', './comparison', './focus']) {
    assert.ok(layoutsSource.includes(slot), `Missing ${slot} in layouts/index.ts`);
  }
  assert.ok(!layoutsSource.includes('../slide/'), 'layouts/index.ts must not reverse-export slide/');
  assert.ok(!layoutsSource.includes('../primitives'), 'layouts/index.ts must not reverse-export primitives/');
});
