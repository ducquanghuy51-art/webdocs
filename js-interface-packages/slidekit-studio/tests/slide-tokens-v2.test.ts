import assert from 'node:assert/strict';
import {
  SLIDE_CORE_TOKENS,
  SLIDE_SPACING_SCALE,
  SLIDE_TYPOGRAPHY_STANDARDS,
  buildSlideThemeCssVars,
} from '../src/lib/core/tokens';

for (const id of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
  const t = SLIDE_CORE_TOKENS[id];
  assert.notEqual(t.bg, t.surface, `${id}: bg must differ from surface`);
  assert.notEqual(t.surface, t.surfaceElevated, `${id}: surface must differ from surfaceElevated`);
  const vars = buildSlideThemeCssVars(id);
  assert.equal(vars['--slide-surface-elevated'], t.surfaceElevated);
  assert.equal(vars['--slide-measure-max'], `${SLIDE_TYPOGRAPHY_STANDARDS.measureMaxCh}ch`);
  assert.equal(vars['--slide-space-5'], `${SLIDE_SPACING_SCALE.s5}px`);
}
console.log('slide-tokens-v2.test.ts PASS');
