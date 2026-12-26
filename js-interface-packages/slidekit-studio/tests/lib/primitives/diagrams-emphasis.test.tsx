import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CANONICAL_THEME_IDS } from '@webdocs/scene-renderer/theme';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});
Object.assign(globalThis, {
  window: { matchMedia: () => ({ matches: true, addEventListener() {} }), addEventListener() {}, removeEventListener() {} },
});

const lib = (await import('../../../src/lib')) as unknown as Record<string, unknown> & typeof import('../../../src/lib');
const render = (name: string, props: Record<string, unknown>, theme = 'editorial') => {
  const Component = lib[name] as ComponentType<Record<string, unknown>> | undefined;
  assert.ok(Component, `src/lib chưa export ${name}`);
  const Provider = lib.SlideThemeProvider;
  return renderToStaticMarkup(
    <Provider theme={theme as 'editorial'}>
      <Component {...props} />
    </Provider>,
  );
};

const items = [
  { id: 'a', badge: 'B1', title: 'Mục thứ nhất', detail: 'Chi tiết một' },
  { id: 'b', title: 'Mục thứ hai', detail: 'Chi tiết hai', emphasis: true },
  { id: 'c', title: 'Mục thứ ba' },
  { id: 'd', title: 'Mục thứ tư' },
];
const HEAD = { title: 'Tên hình', caption: 'Chú thích hình' };
const DIAGRAMS: Record<string, { props: Record<string, unknown>; texts: string[] }> = {
  SlideTimelineRail: { props: { ...HEAD, items: items.map((item, i) => ({ ...item, time: `200${i}` })) }, texts: ['2000', '2003', 'B1', 'Chi tiết hai'] },
  SlideProcessChevronFlow: { props: { ...HEAD, steps: items }, texts: ['B1', 'Chi tiết hai', 'Mục thứ tư'] },
  SlideCycleRadialDiagram: { props: { ...HEAD, nodes: items, centerLabel: 'Tâm hình', centerDetail: 'Dòng phụ' }, texts: ['Tâm hình', 'Dòng phụ', 'B1', 'Mục thứ tư'] },
  SlideHierarchyTreeGraph: {
    props: { ...HEAD, root: { ...items[0], children: [items[1], { ...items[2], children: [items[3]] }] } },
    texts: ['Chi tiết một', 'Mục thứ tư'],
  },
  SlideMatrixQuadrant2x2: {
    props: { ...HEAD, quadrants: items, xAxisLabel: 'Trục ngang', yAxisLabel: 'Trục dọc', points: [{ title: 'Điểm P', x: 80, y: 20 }, { title: 'Điểm Q', x: 20, y: 80 }] },
    texts: ['Trục ngang', 'Trục dọc', 'Mục thứ tư', 'Điểm P'],
  },
  SlideVennOverlapDiagram: {
    props: { ...HEAD, sets: [{ title: 'Tập A', items: ['một', 'hai', 'ba'] }, { title: 'Tập B' }], intersectionLabel: 'Phần chung', intersectionDetail: 'Cả hai' },
    texts: ['Tập A', 'ba', 'Tập B', 'Phần chung', 'Cả hai'],
  },
  SlideConnectorAnnotation: { props: { from: { x: 40, y: 120 }, to: { x: 260, y: 60 }, title: 'Nhãn đường nối' }, texts: ['Nhãn đường nối'] },
};
const EMPHASIS: Record<string, { props: Record<string, unknown>; texts: string[] }> = {
  SlideQuoteBlock: { props: { quote: 'Câu trích', author: 'Tác giả', source: 'Nguồn sách' }, texts: ['Câu trích', 'Tác giả', 'Nguồn sách'] },
  SlideSectionHeader: { props: { eyebrow: 'Chương 2', title: 'Giới hạn', subtitle: 'Định nghĩa', badge: '2.1', align: 'center' }, texts: ['Chương 2', 'Giới hạn', 'Định nghĩa', '2.1'] },
};

test('bảy sơ đồ và khối nhấn mạnh nhận đúng dữ liệu theo hợp đồng ở bốn theme', () => {
  const missing: string[] = [];
  for (const [name, { props, texts }] of Object.entries({ ...DIAGRAMS, ...EMPHASIS })) {
    for (const theme of CANONICAL_THEME_IDS) {
      const html = render(name, { ...props, className: 'lop-rieng', style: { maxWidth: 777 } }, theme);
      for (const text of [...texts, ...('caption' in props ? ['Tên hình', 'Chú thích hình'] : []), 'lop-rieng', 'max-width:777px']) {
        if (!html.includes(text)) missing.push(`${name} ${theme}: ${text}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('chữ trong sơ đồ và khối nhấn mạnh từ 14px ở cả bốn theme', () => {
  const low: string[] = [];
  for (const [name, { props }] of Object.entries({ ...DIAGRAMS, ...EMPHASIS })) {
    for (const theme of CANONICAL_THEME_IDS) {
      const html = render(name, props, theme);
      for (const [, size] of html.matchAll(/(?:text-\[|font-size[:=]"?)([\d.]+)(?:px|")/g)) if (Number(size) < 14) low.push(`${name} ${theme}: ${size}px`);
    }
  }
  assert.deepEqual([...new Set(low)], []);
});

test('sơ đồ làm mờ phần chưa tới bước, hiện đủ khi in', () => {
  for (const [name, { props }] of Object.entries(DIAGRAMS)) {
    if (name === 'SlideConnectorAnnotation') continue;
    const count = (extra: Record<string, unknown>) => render(name, { ...props, ...extra }).match(/data-state="upcoming"/g)?.length ?? 0;
    assert.ok(count({ activeStep: 1 }) > 0, `${name}: bước 1 phải còn phần chưa tới`);
    assert.equal(count({ activeStep: 1, printMode: true }), 0, `${name}: khi in phải hiện đủ`);
    assert.equal(count({}), 0, `${name}: không bật bước thì hiện đủ`);
  }
  const connector = DIAGRAMS.SlideConnectorAnnotation.props;
  assert.ok(render('SlideConnectorAnnotation', { ...connector, step: 2, activeStep: 1 }).includes('data-state="upcoming"'));
  assert.ok(!render('SlideConnectorAnnotation', { ...connector, step: 2, activeStep: 2 }).includes('data-state="upcoming"'));
});

const NATIVE = ['StepItem', 'MotionBlock', 'KineticText', 'SvgPathDraw', 'MotionPathTrack', 'FocusSpotlightLens', 'SumiInkAnnotation', 'LiveFormulaInspector', 'MarginaliaLayout', 'BentoShowcaseGrid', 'ArchitectureNodeCanvas', 'FootnoteReferenceBar'];

test('khối đặc thù mang tiền tố Slide, có trong danh mục, không còn tên cũ', () => {
  const listed = new Set(lib.PRIMITIVE_REGISTRY.map((entry) => entry.componentName));
  const wanted = [...NATIVE.map((name) => `Slide${name}`), ...Object.keys(DIAGRAMS), ...Object.keys(EMPHASIS)];
  assert.deepEqual(wanted.filter((name) => !lib[name] || !listed.has(name)), []);
  const old = [...NATIVE, ...Object.keys(DIAGRAMS).map((name) => name.slice(5)), 'QuotePullBlock'];
  assert.deepEqual(old.filter((name) => name in lib || listed.has(name)), []);
});

test('mọi mẫu trong danh mục đều vẽ được', () => {
  for (const entry of lib.PRIMITIVE_REGISTRY) assert.ok(render(entry.componentName, entry.defaultProps as Record<string, unknown>).length > 0, entry.componentName);
});
