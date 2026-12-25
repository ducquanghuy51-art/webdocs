import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StepDerivationBoardView } from '../../src/index.js';

const h = React.createElement;

test('Phase 2 Top-6 rescue: StepDerivationBoardView renders KaTeX steps using editorial primary accent', () => {
  const html = renderToStaticMarkup(
    React.createElement(StepDerivationBoardView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      steps: [
        { expression: '2x + 3 = 7', reason: 'Phương trình ban đầu' },
        { expression: '2x = 4', reason: 'Trừ 3 hai vế' },
        { expression: 'x = 2', reason: 'Chia 2 hai vế' },
      ],
    }),
  );
  assert.ok(html.includes('<foreignObject'), 'Expected KaTeX <foreignObject> for steps');
  assert.ok(html.includes('#8a2a1f'), 'Expected editorial primary accent #8a2a1f');
  assert.ok(!html.includes('#2563eb'), 'Must not hardcode blue #2563eb on editorial');
});

test('StepDerivationBoardView render SSR an toàn ở progress 0, 0.5, 1 (Wave 3)', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(StepDerivationBoardView, { progress, steps: [{ expression: '2x + 3 = 7', reason: 'Đề bài' }, { expression: '2x = 4' }, { expression: 'x = 2', reason: 'Chia 2' }] }),
    );
    assert.match(html, /<svg/, `StepDerivationBoardView @${progress} phải render <svg>`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `StepDerivationBoardView @${progress} không được chứa NaN/Infinity/undefined`);
  }
});
