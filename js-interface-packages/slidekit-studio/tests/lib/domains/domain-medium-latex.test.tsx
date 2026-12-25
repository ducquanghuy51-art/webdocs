import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import { getCoreRenderer } from '@webdocs/domain-visuals/renderers';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const wrappers = (await import('../../../src/lib/domains')) as unknown as Record<string, ComponentType<object>>;

test('mọi vỏ hình của slide truyền medium slide và vẽ công thức bằng KaTeX', () => {
  const wrong = DOMAIN_CATALOG_METADATA.filter(({ id, defaultProps }) => {
    const Wrapper = wrappers[`Slide${id.replace(/View$/, '')}`];
    const Renderer = getCoreRenderer(id)!;
    const expected = renderToStaticMarkup(
      <Renderer {...defaultProps} theme="blueprint" medium="slide" latexMode="svg-foreign-object" progress={1} />,
    );
    return renderToStaticMarkup(<Wrapper {...defaultProps} {...{ theme: 'blueprint' }} />) !== expected;
  }).map((item) => item.id);
  assert.deepEqual(wrong, []);
});

test('bảng biến thiên trên slide in x, f(x) bằng chữ công thức', () => {
  const { SlideVariationTable } = wrappers;
  const { defaultProps } = DOMAIN_CATALOG_METADATA.find((item) => item.id === 'VariationTableView')!;
  assert.match(renderToStaticMarkup(<SlideVariationTable {...defaultProps} />), /class="mord mathnormal"[^>]*>x</);
});
