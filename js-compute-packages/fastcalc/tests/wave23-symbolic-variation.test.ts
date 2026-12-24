import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVariationModel,
  computeAsymptotes,
  createFunction,
} from '../src/index.js';

test('Wave 23: symbolic asymptote deduplication and rational polynomial division', () => {
  const f = createFunction('(x^2 + 1) / (x - 1)', { id: 'rat-oblique' });
  const asym = computeAsymptotes(f, { range: [-3, 5] });
  assert.deepEqual(asym.vertical, [1]);
  assert.deepEqual(asym.horizontal, []);
  assert.equal(asym.oblique.length, 1);
  assert.equal(asym.oblique[0]?.slope, 1);
  assert.equal(asym.oblique[0]?.intercept, 1);
});

test('Wave 23: symbolic surd and exact fraction values in buildVariationModel', () => {
  const f = createFunction('(x^2 + 1) / (x - 1)', { id: 'rat-surd' });
  const model = buildVariationModel(f, [-3, 5]);
  assert.deepEqual(model.xValues, ['-3', '1 - \\sqrt{2}', '1', '1 + \\sqrt{2}', '5']);
  assert.deepEqual(model.yValues, ['-\\frac{5}{2}', '2 - 2\\sqrt{2}', '-∞ || +∞', '2 + 2\\sqrt{2}', '\\frac{13}{2}']);

  const q = createFunction('x^4 - 2*x^2', { id: 'quartic-frac' });
  const qModel = buildVariationModel(q, [-2.5, 2.5]);
  assert.deepEqual(qModel.xValues, ['-\\frac{5}{2}', '-1', '0', '1', '\\frac{5}{2}']);
  assert.deepEqual(qModel.yValues, ['\\frac{425}{16}', '-1', '0', '-1', '\\frac{425}{16}']);

  const h = createFunction('(2*x + 1) / (3*x - 1)', { id: 'rat-inf-frac' });
  const hModel = buildVariationModel(h, [-Infinity, Infinity]);
  assert.equal(hModel.yValues[0], '\\frac{2}{3}');
  assert.equal(hModel.yValues[hModel.yValues.length - 1], '\\frac{2}{3}');
});
