import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createSceneBuilder } from 'fastcalc/ir';
import { UnifiedSceneView } from '../src/index.js';
import { resolveTheme } from '../src/theme/index.js';

const scene = createSceneBuilder({ width: 400, height: 240, theme: 'sgk-vietnam' })
  .setViewport({ x: [0, 4], y: [0, 4] })
  .addText({ id: 't', at: [2, 2], text: 'y (m)', fill: '#1e293b' } as never)
  .build();

const render = (theme: 'modern' | 'editorial') =>
  renderToStaticMarkup(createElement(UnifiedSceneView, { scene, theme, medium: 'book' }));

test('nền tối: cảnh màu tối được đặt trên nền sáng để chữ đọc được (rev-122 H1)', () => {
  assert.equal(resolveTheme('modern', 'screen', 'book').mode, 'dark');
  const paper = resolveTheme('modern', 'paper', 'book').colors.background;
  assert.ok(render('modern').includes(`background:${paper}`));
});

test('nền sáng: không thêm nền cho cảnh', () => {
  assert.ok(!render('editorial').includes('background:'));
});
