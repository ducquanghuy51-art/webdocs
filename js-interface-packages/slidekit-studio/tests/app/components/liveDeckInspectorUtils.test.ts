import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import type { LiveDeckExample } from '../../../src/app/data/live-decks';
import {
  INSPECTOR_TABS,
  findMatchingCodeLines,
  formatRuntimeOutputJson,
  resolveInspectorContent,
} from '../../../src/app/components/liveDeckInspectorUtils';

const MOCK_DECK: LiveDeckExample = {
  id: 'tich-phan',
  shortLabel: 'Tích phân',
  title: 'Tích phân Xác định',
  subject: 'math',
  subjectLabel: 'Toán · Giải tích',
  packagesUsed: ['fastcalc', 'faststats', 'lib'],
  summary: 'Tính tích phân thực tế.',
  stepHint: 'Nhấn → để chuyển bước',
  slideCount: 1,
  slideMeta: [
    {
      id: 'int-01',
      label: 'Tích phân Gauss',
      purpose: 'function-analysis',
      styleTag: 'FunctionAnalysisEditorial',
    },
  ],
  createSlides: () => [createElement('div', { key: 'int-01' }, 'Slide 1')],
  sources: {
    computeTs: [
      "import { createFunction, computeIntegral } from 'fastcalc';",
      "const fn = createFunction('3.2 * exp(-0.5 * x^2)');",
      'export const area = computeIntegral(fn, { range: [-1, 1] });',
    ].join('\n'),
    interfaceTsx: [
      "import { FunctionAnalysisEditorial } from '@lib';",
      'export function IntegralSlide() { return <FunctionAnalysisEditorial />; }',
    ].join('\n'),
    mdxDocument: '---\ntitle: "Tích phân"\n---\n\n<FunctionAnalysisEditorial />',
    slideMdxBlocks: ['<FunctionAnalysisEditorial title="Tích phân Gauss" />'],
  },
  getRuntimeOutput: (slideIndex) => ({
    slideIndex,
    integral: 5.476,
    meanHeight: 2.64,
  }),
};

const MOCK_MDX_DATA = {
  slideBlocks: ['<FunctionAnalysisEditorial title="Tích phân Gauss" />'],
  fullDocument: '---\ntitle: "Tích phân"\n---\n\n<FunctionAnalysisEditorial title="Tích phân Gauss" />',
};

test('INSPECTOR_TABS exposes all 4 required tabs', () => {
  assert.deepEqual(
    INSPECTOR_TABS.map((t) => t.id),
    ['compute', 'interface', 'mdx', 'runtime'],
  );
});

test('resolveInspectorContent returns distinct source layers and runtime JSON', () => {
  const compute = resolveInspectorContent({
    deck: MOCK_DECK,
    mdxData: MOCK_MDX_DATA,
    tab: 'compute',
    scope: 'slide',
    slideIndex: 0,
  });
  assert.equal(compute.filename, 'tich-phan.compute.ts');
  assert.ok(compute.code.includes('computeIntegral'));

  const iface = resolveInspectorContent({
    deck: MOCK_DECK,
    mdxData: MOCK_MDX_DATA,
    tab: 'interface',
    scope: 'slide',
    slideIndex: 0,
  });
  assert.equal(iface.filename, 'tich-phan.interface.tsx');
  assert.ok(iface.code.includes('FunctionAnalysisEditorial'));

  const mdxSlide = resolveInspectorContent({
    deck: MOCK_DECK,
    mdxData: MOCK_MDX_DATA,
    tab: 'mdx',
    scope: 'slide',
    slideIndex: 0,
  });
  assert.equal(mdxSlide.filename, 'tich-phan-slide-01.mdx');
  assert.ok(mdxSlide.code.includes('Tích phân Gauss'));

  const runtime = resolveInspectorContent({
    deck: MOCK_DECK,
    mdxData: MOCK_MDX_DATA,
    tab: 'runtime',
    scope: 'slide',
    slideIndex: 0,
  });
  assert.equal(runtime.filename, 'tich-phan-slide-01.output.json');
  assert.ok(runtime.code.includes('"integral": 5.476'));
});

test('findMatchingCodeLines returns 1-based line numbers case-insensitively', () => {
  const lines = findMatchingCodeLines(MOCK_DECK.sources.computeTs, 'COMPUTEINTEGRAL');
  assert.deepEqual(lines, [1, 3]);
});

test('formatRuntimeOutputJson handles throwing getRuntimeOutput safely', () => {
  const brokenDeck: LiveDeckExample = {
    ...MOCK_DECK,
    getRuntimeOutput: () => {
      throw new Error('Compute failure');
    },
  };
  const formatted = formatRuntimeOutputJson(brokenDeck, 0);
  assert.ok(formatted.includes('"error": "Compute failure"'));
});
