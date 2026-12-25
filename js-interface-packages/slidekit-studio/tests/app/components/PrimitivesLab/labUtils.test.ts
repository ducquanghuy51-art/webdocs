import test from 'node:test';
import assert from 'node:assert/strict';
import { PRIMITIVE_REGISTRY, getPrimitiveById } from '../../../../src/lib/primitives/shared/registry';
import {
  COMPOSITION_SANDBOX_PRESETS,
  STUDIO_DATASET_PRESETS,
  buildPrimitiveExportFormats,
  filterPrimitives,
  getPrimitiveCategoryMeta,
  resolvePrimitiveStepCount,
  resolveRecommendedSurface,
} from '../../../../src/app/components/PrimitivesLab/labUtils';

test('getPrimitiveCategoryMeta sums to all 36 registered primitives across 5 categories', () => {
  const meta = getPrimitiveCategoryMeta(PRIMITIVE_REGISTRY);
  assert.equal(meta.length, 5);
  assert.equal(meta.reduce((sum, item) => sum + item.count, 0), 36);
  assert.deepEqual(
    meta.map((m) => [m.id, m.count]),
    [
      ['core', 7],
      ['data', 7],
      ['diagrams', 7],
      ['media', 6],
      ['signature', 9],
    ],
  );
});

test('filterPrimitives filters accurately by category, origin, surface, and Vietnamese/English search', () => {
  assert.equal(
    filterPrimitives(PRIMITIVE_REGISTRY, { category: 'all', origin: 'all', surface: 'all', query: '' }).length,
    36,
  );
  assert.equal(
    filterPrimitives(PRIMITIVE_REGISTRY, { category: 'signature', origin: 'all', surface: 'all', query: '' }).length,
    9,
  );
  const pptDiagrams = filterPrimitives(PRIMITIVE_REGISTRY, {
    category: 'diagrams',
    origin: 'powerpoint',
    surface: 'all',
    query: '',
  });
  assert.ok(pptDiagrams.length >= 4 && pptDiagrams.every((p) => p.origin === 'powerpoint'));

  const vietSearch = filterPrimitives(PRIMITIVE_REGISTRY, {
    category: 'all',
    origin: 'all',
    surface: 'all',
    query: 'dinh ly',
  });
  assert.ok(vietSearch.some((p) => p.id === 'editorial-theorem-card'));
});

test('buildPrimitiveExportFormats produces valid JSX, MDX, JSON, and Next.js App Router snippets', () => {
  const entry = getPrimitiveById('live-formula-inspector')!;
  const plain = buildPrimitiveExportFormats(entry, { surface: 'blueprint' });
  assert.ok(plain.jsx.includes('<LiveFormulaInspector'));
  assert.ok(plain.mdx.startsWith('---\n'));
  assert.doesNotThrow(() => JSON.parse(plain.json));
  assert.ok(plain.nextjs.startsWith("'use client';"));

  const withMotion = buildPrimitiveExportFormats(entry, { surface: 'editorial' }, 'editorial-mask-rise');
  assert.ok(withMotion.jsx.includes('<MotionBlock animation="editorial-mask-rise">'));
  assert.ok(withMotion.nextjs.includes('MotionBlock'));
});

test('STUDIO_DATASET_PRESETS, COMPOSITION_SANDBOX_PRESETS, surface & step resolvers cover every primitive', () => {
  assert.equal(STUDIO_DATASET_PRESETS.length, 3);
  assert.equal(COMPOSITION_SANDBOX_PRESETS.length, 4);
  for (const entry of PRIMITIVE_REGISTRY) {
    assert.ok(['editorial', 'kinetic', 'blueprint'].includes(resolveRecommendedSurface(entry)));
    const steps = resolvePrimitiveStepCount(entry);
    assert.ok(steps >= 1 && steps <= 10);
  }
});
