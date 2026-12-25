import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CANONICAL_TEMPLATE_GROUP_TAGS,
  CANONICAL_TEMPLATE_SAMPLES,
  getCanonicalTemplateSample,
} from '../src/templates/index.js';
import { CANONICAL_TEMPLATE_PURPOSES } from '../src/schemas/index.js';

test('CANONICAL_TEMPLATE_GROUP_TAGS covers all 28 canonical template purposes', () => {
  assert.equal(Object.keys(CANONICAL_TEMPLATE_GROUP_TAGS).length, 28);
  for (const p of CANONICAL_TEMPLATE_PURPOSES) {
    assert.ok(
      CANONICAL_TEMPLATE_GROUP_TAGS[p.id],
      `Missing groupTag for purpose ${p.id}`,
    );
  }
});

test('CANONICAL_TEMPLATE_SAMPLES provides rich KaTeX and domain payloads for opening, theory, and 6 stem templates', () => {
  const stemIds = [
    'function-analysis',
    'physics-force-diagram',
    'physics-experiment-lab',
    'chemistry-reaction',
    'chemistry-molecular',
    'algorithm-trace',
  ];
  for (const id of stemIds) {
    const sample = getCanonicalTemplateSample(id);
    assert.ok(sample, `Missing sample for ${id}`);
    assert.ok(sample.formulaLatex, `Missing formulaLatex for ${id}`);
    assert.ok(sample.domainComponentId, `Missing domainComponentId for ${id}`);
    assert.ok(sample.domainPayload, `Missing domainPayload for ${id}`);
  }
  assert.ok(CANONICAL_TEMPLATE_SAMPLES['lesson-intro']?.objectives?.length);
  assert.ok(CANONICAL_TEMPLATE_SAMPLES['concept-definition']?.notations?.length);
  assert.ok(CANONICAL_TEMPLATE_SAMPLES['theorem-proof']?.steps?.length);
});
