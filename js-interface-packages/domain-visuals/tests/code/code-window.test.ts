import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CodeWindowView } from '../../src/index.js';

import { assertCodeProfile, markupOf, textsOf } from './code-figure.js';
import { rejectedPaths as rejected } from '../chemistry/drawn-figure.js';
import { codeWindowProfile } from '../../src/code/code-window/index.js';
test('CodeWindowView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeWindowView, {
      code: 'const x = 1;\nconst y = x + 2;',
      highlightLines: [2],
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'CodeWindowView rendered empty markup');
});

test('Phase 7 Code 3/3: CodeWindowView', () => {
  const html = renderToStaticMarkup(
    React.createElement(CodeWindowView, {
      theme: 'editorial',
      code: 'function f(x: number) {\n  return x * 2;\n}',
      highlightLines: [2],
    }),
  );
  assert.ok(html.includes('data-token="keyword"'));
  assert.ok(html.includes('data-highlighted="true"'));
  assert.ok(html.includes('tabular-nums'));
});

test('CodeWindowView: hồ sơ đủ 9 phần, dữ liệu sai hiện thông báo', () => {
  assertCodeProfile(CodeWindowView, codeWindowProfile);
});

test('CodeWindowView giữ nguyên từng ký tự của mã nguồn, kể cả tab, dòng trống và ký tự ngoài BMP', () => {
  const code = 'if (a < b && c > "d") {\n\t\tconst tổng = `🌍 ${x}`;  // 𝑓(x)\n\n  /* mở\n     đóng */\n}';
  for (const medium of ['video', 'slide', 'book'] as const) {
    const html = markupOf(CodeWindowView, { code: `${code}\n`, medium });
    assert.deepEqual(textsOf(html, 'data-source'), code.split('\n'));
    assert.doesNotMatch(html, /\uFFFD/);
  }
});

test('CodeWindowView: chú thích nhiều dòng và cú pháp chú thích theo ngôn ngữ', () => {
  const html = markupOf(CodeWindowView, { code: '/* mở\n   Gộp đoạn\n*/ const a = 1;', language: 'ts' });
  assert.doesNotMatch(html, /data-token="type"/, '"Gộp" nằm trong chú thích, không phải tên kiểu');
  assert.match(html, /data-token="keyword"[^>]*>const</);
  assert.match(markupOf(CodeWindowView, { code: 'q = a // b', language: 'python' }), /data-token="operator"[^>]*>\/\/</);
  assert.match(markupOf(CodeWindowView, { code: 'this.#count = 1;', language: 'ts' }), /data-token="number"[^>]*>1</);
});

test('CodeWindowView: dòng đánh dấu không tồn tại thì báo, không lặng lẽ bỏ qua', () => {
  assert.deepEqual(rejected(codeWindowProfile, { code: 'a\nb', highlightLines: [2, 3] }), ['highlightLines[1]']);
  assert.deepEqual(rejected(codeWindowProfile, { code: 'a\nb', highlightLines: [1, 1] }), ['highlightLines[1]']);
  assert.deepEqual(rejected(codeWindowProfile, { code: '  \n ' }), ['code']);
  assert.deepEqual(rejected(codeWindowProfile, { code: 'a', lang: 'ts' }), ['lang']);
});

test('CodeWindowView: cỡ chữ theo phương tiện, dòng dài co tới sàn rồi xuống dòng có thụt', () => {
  const size = (html: string) => Number(html.match(/data-code-body[^>]*font-size:([\d.]+)px/)?.[1]);
  assert.equal(size(markupOf(CodeWindowView, { code: 'a', medium: 'video' })), 26);
  const long = markupOf(CodeWindowView, { code: `  const s = "${'x'.repeat(200)}";`, medium: 'slide' });
  assert.equal(size(long), 14);
  assert.match(long, /text-indent:-\d+ch/);
});

test('K2-24: không khai language thì không gắn nhãn ngôn ngữ nào', () => {
  const html = renderToStaticMarkup(React.createElement(CodeWindowView, { code: 'x = 1' }));
  assert.doesNotMatch(html, />ts</i);
  assert.match(html, /aria-label="Đoạn mã gồm 1 dòng\."/);
});
