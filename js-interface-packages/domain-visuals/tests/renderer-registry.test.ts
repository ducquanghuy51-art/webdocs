import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CORE_RENDERER_REGISTRY,
  getCoreRenderer,
} from '../src/index.js';

test('CORE_RENDERER_REGISTRY registers all 48 domain renderers across 5 subjects', () => {
  assert.equal(CORE_RENDERER_REGISTRY.length, 48);
  const counts = CORE_RENDERER_REGISTRY.reduce<Record<string, number>>((acc, item) => {
    acc[item.domain] = (acc[item.domain] ?? 0) + 1;
    return acc;
  }, {});
  assert.deepEqual(counts, {
    math: 12,
    charts: 13,
    physics: 10,
    chemistry: 10,
    code: 3,
  });
  for (const entry of CORE_RENDERER_REGISTRY) {
    assert.equal(typeof getCoreRenderer(entry.id), 'function', `Missing renderer for ${entry.id}`);
    assert.equal(typeof getCoreRenderer(entry.componentName), 'function', `Missing renderer for ${entry.componentName}`);
  }
});
