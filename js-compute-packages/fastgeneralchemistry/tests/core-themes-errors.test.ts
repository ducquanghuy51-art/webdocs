import test from 'node:test';
import assert from 'node:assert/strict';

import {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
  createContext,
  defaultContext,
} from '../src/index.js';
import {
  THEMES,
  THEME_IDS,
  getTheme,
  resolveTheme,
  defineTheme,
  withTheme,
  toThemeCssVars,
  relativeLuminance,
  contrastRatio,
  resolveContrastSafeColor,
} from '../src/themes/index.js';
import {
  FASTGENERALCHEMISTRY_ERROR_CODES,
  FastGeneralChemistryError,
  isFastGeneralChemistryError,
  isFastGeneralChemistryErrorCode,
} from '../src/errors/index.js';
import { encodeJson, decodeJson } from '../src/serialization/index.js';

test('fastgeneralchemistry core config, context & requireVersion', () => {
  assert.equal(VERSION, '2.0.0');
  assert.ok(typeof VERSION_DATE === 'string' && VERSION_DATE.length > 0);
  assert.doesNotThrow(() => requireVersion('2.0.0'));
  assert.throws(() => requireVersion('99.0.0'));

  const prev = getGlobalSetup();
  configureGlobal({ locale: 'vi', precision: 4 });
  assert.equal(getGlobalSetup().locale, 'vi');
  configureGlobal(prev);

  assert.ok(createContext());
  assert.ok(defaultContext);
});

test('fastgeneralchemistry 12 themes, 10 ./themes APIs & WCAG AA', () => {
  assert.equal(THEME_IDS.length, 12);
  for (const id of THEME_IDS) {
    const t = getTheme(id);
    assert.ok(contrastRatio(t.slots.ink, t.slots.canvas) >= 4.5, `WCAG AA failed for ${id}`);
  }
  const base = getTheme('sgk-vietnam');
  const custom = defineTheme('custom-gc-test', {
    ...base,
    meta: { ...base.meta, name: 'Custom GC' },
  });
  assert.equal(custom.id, 'custom-gc-test');
  assert.equal(resolveTheme('custom-gc-test').meta.name, 'Custom GC');
  assert.equal(withTheme('blueprint-cad', (active) => active.id), 'blueprint-cad');

  const vars = toThemeCssVars('sgk-vietnam');
  assert.equal(vars['--fc-canvas'], base.slots.canvas);
  assert.ok(relativeLuminance('#FFFFFF') > relativeLuminance('#000000'));
  assert.equal(resolveContrastSafeColor('#F8FAFC', '#0F172A', '#FFFFFF'), '#0F172A');
});

test('fastgeneralchemistry 12 ErrorCodes & serialization round-trip', () => {
  assert.equal(FASTGENERALCHEMISTRY_ERROR_CODES.length, 18);
  for (const code of FASTGENERALCHEMISTRY_ERROR_CODES) {
    assert.equal(isFastGeneralChemistryErrorCode(code), true);
  }
  const err = new FastGeneralChemistryError('INVALID_INPUT', 'testOp', 'bad input');
  assert.equal(isFastGeneralChemistryError(err), true);
  assert.equal(err.code, 'INVALID_INPUT');

  const payload = { big: 556677889900112233n, inf: Infinity, ninf: -Infinity, nan: NaN };
  const decoded = decodeJson<typeof payload>(encodeJson(payload));
  assert.equal(decoded.big, 556677889900112233n);
  assert.equal(decoded.inf, Infinity);
  assert.equal(decoded.ninf, -Infinity);
  assert.ok(Number.isNaN(decoded.nan));
});
