import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CANONICAL_THEME_IDS, READING_MODES, resolveTheme } from '@webdocs/scene-renderer/theme';
import { DOMAIN_CATALOG_METADATA, getCoreRenderer } from '../src/index.js';

const SRC = fileURLToPath(new URL('../src', import.meta.url));
const sources = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.(tsx?|css)$/.test(file))
  .map((file) => ({ file, text: readFileSync(path.join(SRC, file), 'utf8') }));

function filesMatching(pattern: RegExp): string[] {
  return sources.filter(({ text }) => pattern.test(text)).map(({ file }) => file);
}

test('Gói không giữ bảng màu, phông hay tên theme riêng (THM-1, THM-2)', () => {
  assert.deepEqual(filesMatching(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\(|hsla?\(/i), [], 'mã màu viết cứng');
  assert.deepEqual(filesMatching(/Plus Jakarta|JetBrains Mono|EB Garamond|system-ui|ui-monospace/), [], 'tên phông viết cứng');
  assert.deepEqual(
    filesMatching(/CANONICAL_DESIGN_PALETTES|UNIFIED_(STROKE|SPACING|SCALE)|InterfaceThemeName|slidekit-|remotion-(dark|light|chalkboard)|book-(classic|modern|notebook|chalkboard)/),
    [],
    'tên cũ',
  );
});

const h = React.createElement;

function render(id: string, frame: Record<string, unknown>): string {
  const item = DOMAIN_CATALOG_METADATA.find((entry) => entry.id === id)!;
  return renderToStaticMarkup(h(getCoreRenderer(id)!, { ...item.defaultProps, ...frame }));
}

test('Cả 48 hình chỉ dùng màu của đúng theme và đúng bản', () => {
  for (const theme of CANONICAL_THEME_IDS) {
    for (const edition of READING_MODES) {
      const { colors } = resolveTheme(theme, edition, 'book');
      const allowed = new Set(JSON.stringify(colors).toLowerCase().match(/#[0-9a-f]{6}/g));
      for (const { id } of DOMAIN_CATALOG_METADATA) {
        const html = render(id, { theme, edition, medium: 'book' });
        const used = new Set((html.toLowerCase().match(/#[0-9a-f]{6}/g) ?? []));
        assert.deepEqual([...used].filter((hex) => !allowed.has(hex)), [], `${id} (${theme}/${edition})`);
      }
    }
  }
});

test('Tiêu đề hình đổi cỡ chữ theo phương tiện và phông theo theme', () => {
  for (const medium of ['video', 'slide', 'book'] as const) {
    const theme = resolveTheme('editorial', 'screen', medium);
    const html = render('BarChartView', { theme: 'editorial', medium, title: 'Sản lượng' });
    assert.match(html, new RegExp(`<text[^>]*font-size="${theme.textSizes.label}"[^>]*>Sản lượng`));
    assert.ok(html.includes('EB Garamond'));
    assert.ok(html.includes(`stroke-width="${theme.stroke.axis}"`), `nét trục ở ${medium}`);
  }
});

test('Mã theme lạ và bản không hợp phương tiện là lỗi, không tự đổi sang theme khác', () => {
  assert.throws(() => render('BarChartView', { theme: 'slidekit-editorial' }), /Không có theme/);
  assert.throws(() => render('BarChartView', { theme: 'editorial', edition: 'sepia', medium: 'slide' }), /không dùng được/);
});
