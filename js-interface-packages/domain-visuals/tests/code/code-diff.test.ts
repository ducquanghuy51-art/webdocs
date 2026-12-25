import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CodeDiffView } from '../../src/index.js';
import { CodeDiffRenderer } from '../../src/renderers/index.js';

import { resolveTheme } from '@webdocs/scene-renderer/theme';
import { assertCodeProfile, markupOf, textsOf } from './code-figure.js';
import { rejectedPaths as rejected } from '../chemistry/drawn-figure.js';
import { codeDiffProfile } from '../../src/code/code-diff/index.js';
const h = React.createElement;

test('CodeDiffView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeDiffView, {
      lines: [
        { type: 'remove', text: 'const a = 1;' },
        { type: 'add', text: 'const a = 2;' },
      ],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'CodeDiffView rendered empty markup');
});

test('CodeDiffRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(CodeDiffRenderer, {
        progress,
        lines: [
          { type: 'remove', text: 'const x = 1;' },
          { type: 'add', text: 'const x = 2;' },
        ],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `CodeDiffRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `CodeDiffRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 7 Code 3/3: CodeDiffView', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeDiffView, {
      theme: 'editorial',
      lines: [
        { type: 'remove', text: 'const a = 1;' },
        { type: 'add', text: 'const a = 2;' },
      ],
    }),
  );
  assert.ok(html.includes('>+</span>') || html.includes('+1'));
  assert.ok(html.includes('−'));
  assert.ok(html.includes('data-token="keyword"'));
});

test('CodeDiffView: hồ sơ đủ 9 phần, dữ liệu sai hiện thông báo', () => {
  assertCodeProfile(CodeDiffView, codeDiffProfile);
});

test('CodeDiffView: thêm dùng sắc thái đạt, xóa dùng sắc thái nguy hiểm ở cả bốn theme', () => {
  const lines = [{ type: 'remove', text: 'x' }, { type: 'add', text: 'y' }] as const;
  for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
    const { tones } = resolveTheme(theme, 'screen', 'slide').colors;
    const html = markupOf(CodeDiffView, { lines, theme });
    const row = (type: string) => html.match(new RegExp(`data-diff-type="${type}"[^>]*style="([^"]*)"`))?.[1] ?? '';
    assert.ok(row('add').includes(tones.success.soft) && row('add').includes(tones.success.ink), theme);
    assert.ok(row('remove').includes(tones.danger.soft) && row('remove').includes(tones.danger.ink), theme);
    // In xám: dấu + / − và kiểu vạch khác nhau.
    assert.match(row('add'), /border-left:[\d.]+px solid/);
    assert.match(row('remove'), /border-left:[\d.]+px dashed/);
    assert.deepEqual(textsOf(html, 'data-diff-sign'), ['−', '+']);
  }
});

test('CodeDiffView giữ nguyên từng ký tự của mỗi dòng', () => {
  const texts = ['\tif (a < b) {', '', '  "🌍"  '];
  const html = markupOf(CodeDiffView, { lines: texts.map((text) => ({ type: 'context', text })) });
  assert.deepEqual(textsOf(html, 'data-source'), texts);
});

test('CodeDiffView: dữ liệu sai cụ thể bị nêu đúng trường', () => {
  assert.deepEqual(rejected(codeDiffProfile, { lines: [{ type: 'added', text: 'a' }] }), ['lines[0].type']);
  assert.deepEqual(rejected(codeDiffProfile, { lines: [{ type: 'add', text: 'a\nb' }] }), ['lines[0].text']);
  assert.deepEqual(rejected(codeDiffProfile, { lines: [] }), ['lines']);
  // Khối "xóa rồi thêm y hệt" không phải thay đổi.
  assert.deepEqual(rejected(codeDiffProfile, { lines: [{ type: 'remove', text: 'a' }, { type: 'add', text: 'a' }] }), ['lines[1]']);
});
