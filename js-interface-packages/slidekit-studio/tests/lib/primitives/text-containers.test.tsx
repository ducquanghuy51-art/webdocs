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
const component = (name: string) => {
  const found = lib[name] as ComponentType<Record<string, unknown>> | undefined;
  assert.ok(found, `src/lib chưa export ${name}`);
  return found;
};
const render = (name: string, props: Record<string, unknown>, theme = 'editorial') => {
  const Component = component(name);
  const Provider = lib.SlideThemeProvider;
  return renderToStaticMarkup(
    <Provider theme={theme as 'editorial'}>
      <Component {...props} />
    </Provider>,
  );
};

const CORE = ['SlideRichMathText', 'SlideScientificNumber', 'SlideAnnotatedEquation', 'SlideEquationDerivation', 'SlideCodeBlock', 'SlideMediaFrame', 'SlideSurfaceCard', 'SlideBeforeAfterCompare'];
const NATIVE = ['SlideMathBlock', 'SlideTheoremCard', 'SlideSpecSheet', 'SlideDiagramFrame', 'SlideDeviceMockupFrame'];
const OLD = ['MathBlock', 'EquationDerivation', 'CodeBlock', 'MediaMaskFrame', 'LiquidGlassPanel', 'BeforeAfterCompare', 'EditorialTheoremCard', 'BlueprintSpecSheet', 'DiagramFrame', 'DeviceMockupFrame'];

test('khối chữ, mã, ảnh và vật chứa mang tên theo hợp đồng, không còn tên cũ', () => {
  for (const name of [...CORE, ...NATIVE]) {
    component(name);
    assert.ok(lib.PRIMITIVE_REGISTRY.some((entry) => entry.componentName === name), `danh mục thiếu ${name}`);
  }
  assert.deepEqual(OLD.filter((name) => name in lib || lib.PRIMITIVE_REGISTRY.some((entry) => entry.componentName === name)), []);
});

test('chữ trong mỗi khối từ 14px ở cả bốn theme, không còn cỡ viết cứng nhỏ', () => {
  const low: string[] = [];
  for (const entry of lib.PRIMITIVE_REGISTRY) {
    if (![...CORE, ...NATIVE].includes(entry.componentName)) continue;
    for (const theme of CANONICAL_THEME_IDS) {
      const html = render(entry.componentName, entry.defaultProps as Record<string, unknown>, theme);
      // Bỏ phần KaTeX: chỉ số trên, dưới nhỏ theo quy tắc sắp chữ toán.
      for (const [, size] of html.matchAll(/(?:text-\[|font-size:)([\d.]+)px/g)) if (Number(size) < 14) low.push(`${entry.componentName} ${theme}: ${size}px`);
      for (const [name] of html.matchAll(/\btext-xs\b/g)) low.push(`${entry.componentName}: ${name}`);
    }
  }
  assert.deepEqual([...new Set(low)], []);
});

test('công thức có chú thích tô đúng ký hiệu theo màu chuỗi và liệt kê ý nghĩa, đơn vị', () => {
  const html = render('SlideAnnotatedEquation', {
    latex: String.raw`F = m \cdot a`,
    caption: 'Định luật II',
    annotations: [
      { symbolLatex: 'F', meaning: 'Hợp lực', unit: 'N' },
      { symbolLatex: 'a', meaning: 'Gia tốc', seriesIndex: 3 },
    ],
  });
  const { colors } = lib.resolveSlideTheme('editorial');
  for (const text of ['Hợp lực', 'Gia tốc', '(N)', 'Định luật II']) assert.ok(html.includes(text), text);
  for (const color of [colors.series[0], colors.series[2]]) assert.ok(html.toLowerCase().includes(`color:${color.toLowerCase()}`), color);
  assert.ok(!html.includes('katex-error'));
});

test('chuỗi biến đổi tách tại &= để thẳng dấu bằng', () => {
  const html = render('SlideEquationDerivation', {
    steps: [{ latex: String.raw`S &= 1 + 2`, detail: 'Cộng' }, { latex: '&= 3', emphasis: true }],
    caption: 'Ví dụ',
  });
  assert.equal(html.match(/data-part="lhs"/g)?.length, 2);
  assert.equal(html.match(/data-part="rhs"/g)?.length, 2);
  assert.ok(!html.includes('katex-error') && html.includes('Cộng') && html.includes('Ví dụ'));
});

test('khung ảnh nhận src kèm alt và ghi nguồn; thẻ nội dung theo sắc thái', () => {
  const media = render('SlideMediaFrame', { src: 'a.png', alt: 'Sơ đồ', source: 'SGK', fit: 'contain', title: 'Hình 1' });
  for (const text of ['alt="Sơ đồ"', 'object-fit:contain', 'SGK', 'Hình 1']) assert.ok(media.includes(text), text);
  const card = render('SlideSurfaceCard', { title: 'Lưu ý', tone: 'warning', children: 'Nội dung' });
  const { tones } = lib.resolveSlideTheme('editorial').colors;
  assert.ok(card.includes(tones.warning.ink) && card.includes('Nội dung'));
});

test('khối lõi hiện theo bước khi stepSync, hiện đủ khi in', () => {
  const hidden = render('SlideSurfaceCard', { children: 'x', stepSync: true, activeStep: 0 });
  assert.ok(hidden.includes('data-step-visible="false"'));
  const printed = render('SlideSurfaceCard', { children: 'x', stepSync: true, activeStep: 0, printMode: true });
  assert.ok(printed.includes('data-step-visible="true"'));
});
