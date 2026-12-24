import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildScientificLatex,
  formatScientificNumber,
  parseRichMathTokens,
} from '../src/typography/index.js';

test('parseRichMathTokens splits mixed inline/display math, bold, and highlight cleanly', () => {
  const tokens = parseRichMathTokens(
    'Cho $a > 0$, ta có **đẳng thức** ==quan trọng==: $$E = mc^2$$.',
  );
  assert.deepEqual(tokens, [
    { kind: 'text', content: 'Cho ' },
    { kind: 'inline-math', content: 'a > 0' },
    { kind: 'text', content: ', ta có ' },
    { kind: 'bold', content: 'đẳng thức' },
    { kind: 'text', content: ' ' },
    { kind: 'highlight', content: 'quan trọng' },
    { kind: 'text', content: ': ' },
    { kind: 'display-math', content: 'E = mc^2' },
    { kind: 'text', content: '.' },
  ]);
});

test('buildScientificLatex & formatScientificNumber support scientific, uncertainty, and range modes', () => {
  assert.equal(
    buildScientificLatex({
      value: 299792458,
      mode: 'scientific',
      decimals: 2,
      unit: 'm/s',
    }),
    '3.00 \\times 10^{8}\\;\\mathrm{m/s}',
  );
  assert.equal(
    buildScientificLatex({
      value: 9.81,
      mode: 'uncertainty',
      decimals: 2,
      uncertainty: 0.02,
      unit: 'm/s^2',
    }),
    '(9.81 \\pm 0.02)\\;\\mathrm{m/s^2}',
  );
  const formatted = formatScientificNumber({
    value: 6.022e23,
    decimals: 3,
    unit: 'mol^-1',
  });
  assert.equal(formatted.mantissaText, '6.022');
  assert.equal(formatted.exponent, 23);
  assert.equal(formatted.unitText, 'mol^-1');
});
