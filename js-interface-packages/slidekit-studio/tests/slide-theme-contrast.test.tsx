import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CANONICAL_THEME_IDS, MIN_TEXT_CONTRAST, resolveTheme } from '@webdocs/scene-renderer/theme';
import type { CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { measureTextContrast } from './helpers/measure-contrast';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

// Bật giảm chuyển động để motion xuất trạng thái cuối, không phải trạng thái ẩn lúc bắt đầu.
Object.assign(globalThis, {
  window: { matchMedia: () => ({ matches: true, addEventListener() {} }), addEventListener() {}, removeEventListener() {} },
});

const lib = await import('../src/lib');
const { SlideAnnotatedEquation } = await import('../src/lib/primitives/typography/SlideAnnotatedEquation');
const { SlideRichMathText } = await import('../src/lib/primitives/typography/SlideRichMathText');
const { SlideScientificNumber } = await import('../src/lib/primitives/typography/SlideScientificNumber');
const COMPONENTS = { ...lib, SlideAnnotatedEquation, SlideRichMathText, SlideScientificNumber } as unknown as Record<
  string,
  ComponentType<Record<string, unknown>>
>;
const { PRIMITIVE_REGISTRY, SLIDE_REGISTRY, SLIDE_TEMPLATE_REGISTRY, SlideThemeProvider } = lib;

const DIAGRAM_NAMES = [
  'TimelineRail',
  'ProcessChevronFlow',
  'CycleRadialDiagram',
  'HierarchyTreeGraph',
  'MatrixQuadrant2x2',
  'VennOverlapDiagram',
  'ConnectorAnnotation',
];

/** Ba khối chữ và công thức chưa có trong danh mục. */
const TYPOGRAPHY_SAMPLES: Record<string, Record<string, unknown>> = {
  SlideAnnotatedEquation: {
    title: 'Định luật II Newton',
    latex: 'F = m a',
    annotations: [
      { id: 'f', label: 'Hợp lực', sublabel: 'đơn vị N', offsetPercent: 10, position: 'top' },
      { id: 'a', label: 'Gia tốc', sublabel: 'm/s²', offsetPercent: 90, position: 'bottom' },
    ],
  },
  SlideRichMathText: { content: 'Với **mọi** $x$ thì ==đúng== khi $$x^2 \\ge 0$$' },
  SlideScientificNumber: { value: 6.02e23, unit: 'mol^{-1}', label: 'Số Avogadro' },
};

const SAMPLES = [
  ...PRIMITIVE_REGISTRY.map((entry) => [entry.componentName, entry.defaultProps as Record<string, unknown>] as const),
  ...Object.entries(TYPOGRAPHY_SAMPLES),
];

function renderPrimitive(name: string, props: Record<string, unknown>, theme: CanonicalThemeId): string {
  const Component = COMPONENTS[name];
  assert.ok(Component, `Không thấy ${name} trong src/lib`);
  return renderToStaticMarkup(
    <SlideThemeProvider theme={theme}>
      <Component {...props} />
    </SlideThemeProvider>,
  );
}

const describeLow = (label: string, low: ReturnType<typeof measureTextContrast>) =>
  low.map((t) => `${label}: "${t.text.slice(0, 32)}" ${t.ink} trên ${t.back} = ${t.ratio.toFixed(2)}`);

for (const theme of CANONICAL_THEME_IDS) {
  const { colors } = resolveTheme(theme, 'screen', 'slide');

  test(`chữ và công thức của mọi primitive đọc được ở ${theme}`, () => {
    const low: string[] = [];
    let measured = 0;
    let math = 0;
    for (const [name, props] of SAMPLES) {
      const html = renderPrimitive(name, props, theme);
      const texts = measureTextContrast(html, colors.background, colors.textPrimary);
      measured += texts.length;
      math += texts.filter((t) => t.isMath).length;
      low.push(...describeLow(name, texts.filter((t) => t.ratio < MIN_TEXT_CONTRAST)));
    }
    assert.ok(measured > 300 && math > 30, `Đo quá ít: ${measured} chữ, ${math} ký hiệu`);
    assert.deepEqual(low, []);
  });

  test(`công thức trong 28 template đọc được ở ${theme}`, () => {
    const samples = new Map(SLIDE_REGISTRY.map((entry) => [entry.purpose as string, entry.defaultProps]));
    const low: string[] = [];
    let math = 0;
    for (const entry of SLIDE_TEMPLATE_REGISTRY) {
      const Template = entry.component as ComponentType<Record<string, unknown>>;
      // Truyền theme qua thuộc tính, không bọc provider: primitives bên trong vẫn phải theo.
      const html = renderToStaticMarkup(<Template {...(samples.get(entry.id) as object)} theme={theme} />);
      const texts = measureTextContrast(html, colors.background, colors.textPrimary).filter((t) => t.isMath);
      math += texts.length;
      low.push(...describeLow(entry.id, texts.filter((t) => t.ratio < MIN_TEXT_CONTRAST)));
    }
    assert.ok(math > 50, `Đo quá ít: ${math} ký hiệu`);
    assert.deepEqual(low, []);
  });
}

test('mỗi primitive có màu khác nhau giữa bốn theme', () => {
  const same: string[] = [];
  for (const [name, props] of SAMPLES) {
    if (['MathBlock', 'StepItem'].includes(name)) continue; // chỉ thừa hưởng màu của nơi chứa
    const colorsOf = (theme: CanonicalThemeId) =>
      (renderPrimitive(name, props, theme).match(/#[0-9a-f]{6}\b|rgba?\([^)]*\)/gi) ?? []).join('|');
    // Nét mực chỉ dùng màu nhấn, mà Modern và Blueprint có chung màu nhấn.
    const expected =
      name === 'SumiInkAnnotation'
        ? new Set(CANONICAL_THEME_IDS.map((id) => resolveTheme(id, 'screen', 'slide').colors.accent)).size
        : CANONICAL_THEME_IDS.length;
    if (new Set(CANONICAL_THEME_IDS.map(colorsOf)).size !== expected) same.push(name);
  }
  assert.deepEqual(same, []);
});

test('bảy sơ đồ chỉ dùng màu của theme đang chọn', () => {
  for (const name of DIAGRAM_NAMES) {
    const props = SAMPLES.find(([id]) => id === name)?.[1];
    assert.ok(props, `Thiếu mẫu ${name}`);
    for (const theme of CANONICAL_THEME_IDS) {
      const allowed = JSON.stringify(resolveTheme(theme, 'screen', 'slide').colors).toLowerCase();
      const used: string[] = renderPrimitive(name, props, theme).toLowerCase().match(/#[0-9a-f]{6}\b/g) ?? [];
      assert.deepEqual([...new Set(used)].filter((color: string) => !allowed.includes(color)), [], `${name} ở ${theme}`);
    }
  }
});
