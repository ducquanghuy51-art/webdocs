import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// @ts-expect-error script .mjs không có khai báo kiểu
import { OUT_DIR, buildGeneratedSources } from '../scripts/sync-sources.mjs';

const css = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/styles/studio-shell.css'), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
);

test('src/generated khớp với danh mục và theme nguồn (lệch thì chạy npm run sync)', () => {
  const expected: Record<string, string> = buildGeneratedSources();
  assert.deepEqual(readdirSync(OUT_DIR).sort(), Object.keys(expected).sort());
  for (const [name, content] of Object.entries(expected)) {
    assert.equal(readFileSync(path.join(OUT_DIR, name), 'utf8'), content, name);
  }
});

test('CSS của khung không viết mã màu và chỉ dùng biến có khai báo', () => {
  assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i);
  const theme = readFileSync(path.join(OUT_DIR, 'shell-theme.css'), 'utf8');
  const declared = new Set([...`${theme}${css}`.matchAll(/(--ws-[a-z0-9-]+)\s*:/g)].map((match) => match[1]));
  declared.add('--ws-lab-inspector'); // đặt tại chỗ trong StudioLabWorkbench
  const missing = [...css.matchAll(/var\((--ws-[a-z0-9-]+)/g)].map((match) => match[1]).filter((name) => !declared.has(name));
  assert.deepEqual(missing, []);
});

test('Chữ của khung không nhỏ hơn 12px và chỉ dùng độ đậm 400, 600', () => {
  const sizes = [...css.matchAll(/(?:font-size:\s*|font:\s*\d+\s+)(\d+)px/g)].map((match) => Number(match[1]));
  assert.ok(sizes.length > 20);
  assert.ok(Math.min(...sizes) >= 12);
  const weights = [...css.matchAll(/font-weight:\s*([^;]+);|font:\s*(\d+)\s/g)].map((match) => match[1] ?? match[2]);
  assert.deepEqual([...new Set(weights)].sort(), ['400', 'var(--ws-weight-strong)']);
});
