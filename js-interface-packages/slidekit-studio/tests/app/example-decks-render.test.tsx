import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { createElement, Fragment, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
// Thư viện slide import tệp CSS (Node không nạp được) và các gói liên kết mang bản React riêng
// (bản dựng Vite đã gộp một bản); hai móc dưới làm Node cư xử như Vite.
registerHooks({
  resolve: (specifier, context, nextResolve) =>
    nextResolve(specifier, /^react(-dom)?(\/|$)/.test(specifier) ? { ...context, parentURL: import.meta.url } : context),
  load: (url, context, nextLoad) =>
    url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : nextLoad(url, context),
});

const { createCauTaoNguyenTuBohrSlides } = await import('../../examples/decks/cau-tao-nguyen-tu-bohr/cau-tao-nguyen-tu-bohr.interface');
const { createChuTrinhCarnotSlides } = await import('../../examples/decks/chu-trinh-carnot/chu-trinh-carnot.interface');
const { createChuanDoVaPinDienHoaSlides } = await import('../../examples/decks/chuan-do-va-pin-dien-hoa/chuan-do-va-pin-dien-hoa.interface');
const { createDijkstraSlides } = await import('../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.interface');
const { createEsteEtylAxetatSlides } = await import('../../examples/decks/este-etyl-axetat/este-etyl-axetat.interface');
const { createImo2025P2Slides } = await import('../../examples/decks/imo-2025-p2/imo-2025-p2.interface');
const { createNemXienCoHocSlides } = await import('../../examples/decks/nem-xien-co-hoc/nem-xien-co-hoc.interface');
const { createPhucChatBatDienSlides } = await import('../../examples/decks/phuc-chat-bat-dien/phuc-chat-bat-dien.interface');
const { createQuangDienBohrSlides } = await import('../../examples/decks/quang-dien-bohr/quang-dien-bohr.interface');
const { createSongDienTuSlides } = await import('../../examples/decks/song-dien-tu/song-dien-tu.interface');
const { createIntegralGaussSlides } = await import('../../examples/decks/tich-phan-gauss/tich-phan-gauss.interface');
const { createFastComputeShowcaseSlides } = await import('../../examples/fast-compute-showcase/fast-compute-showcase.interface');

const DECKS: Record<string, () => ReactNode[]> = {
  'cau-tao-nguyen-tu-bohr': createCauTaoNguyenTuBohrSlides,
  'chu-trinh-carnot': createChuTrinhCarnotSlides,
  'chuan-do-va-pin-dien-hoa': createChuanDoVaPinDienHoaSlides,
  'dijkstra-fastgraph': createDijkstraSlides,
  'este-etyl-axetat': createEsteEtylAxetatSlides,
  'imo-2025-p2': createImo2025P2Slides,
  'nem-xien-co-hoc': createNemXienCoHocSlides,
  'phuc-chat-bat-dien': createPhucChatBatDienSlides,
  'quang-dien-bohr': createQuangDienBohrSlides,
  'song-dien-tu': createSongDienTuSlides,
  'tich-phan-gauss': createIntegralGaussSlides,
  'fast-compute-showcase': createFastComputeShowcaseSlides,
};

const pages = (create: () => ReactNode[]) =>
  create().map((slide) => renderToStaticMarkup(createElement(Fragment, null, slide)));

test('rev-122 C2: danh sách phép kiểm đủ mọi bộ slide ví dụ', () => {
  const folders = readdirSync(new URL('../../examples/decks', import.meta.url));
  assert.deepEqual(Object.keys(DECKS).sort(), [...folders, 'fast-compute-showcase'].sort());
});

for (const [id, create] of Object.entries(DECKS)) {
  test(`rev-122 C2: bộ ${id} dựng được mọi trang`, () => {
    pages(create).forEach((html, index) => {
      assert.ok(!html.includes('Không vẽ được'), `trang ${index + 1}: ${html.replace(/<[^>]+>/g, ' ')}`);
    });
  });
}

test('rev-122 H5: bộ showcase không lộ JSON thô hay tên component', () => {
  for (const html of pages(createFastComputeShowcaseSlides)) {
    assert.doesNotMatch(html.replace(/<[^>]+>/g, ' '), /Metrics:|FastSceneView|\{&quot;/);
  }
});

test('rev-122 H5: trang fastcalc có đồ thị, không chỉ hệ trục', () => {
  assert.match(pages(createFastComputeShowcaseSlides)[0]!, /<(path|polyline)[^>]*(d|points)="/);
});
