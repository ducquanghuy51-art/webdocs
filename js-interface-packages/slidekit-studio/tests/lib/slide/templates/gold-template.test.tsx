import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { checkTemplateProps, validateTemplateProfile } from '@webdocs/domain-visuals/contracts';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const { SlideConceptDefinitionTemplate, buildSlideConceptDefinitionMdx, buildSlideConceptDefinitionJsx } = await import(
  '../../../../src/lib/slide/templates/theory/concept-definition'
);
const { conceptDefinitionProfile: profile } = await import(
  '../../../../src/lib/slide/templates/theory/concept-definition/profile'
);
const { SlideCallout } = await import('../../../../src/lib/primitives/overlays');

const { typical, shortest, longest } = profile.samples;
const render = (props: object) => renderToStaticMarkup(<SlideConceptDefinitionTemplate {...(props as typeof typical)} />);

test('hồ sơ template đủ 9 phần và ba mẫu đúng sức chứa', () => {
  assert.deepEqual(validateTemplateProfile(profile), []);
});

test('ba mẫu vẽ được ở bốn theme, công thức không lỗi KaTeX', () => {
  for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
    for (const sample of [typical, shortest, longest]) {
      const html = render({ ...sample, theme });
      assert.match(html, new RegExp(`data-slide-theme="${theme}"`));
      assert.doesNotMatch(html, /data-template-error|katex-error|data-math-error="true"/);
    }
  }
});

test('dữ liệu sai thì nêu đúng trường, không tự thay bằng dữ liệu mẫu', () => {
  const missing = render({ title: 'Đạo hàm' });
  assert.match(missing, /data-template-error/);
  assert.match(missing, /statement/);
  assert.ok(!missing.includes(typical.statement.slice(0, 30)));

  assert.match(render({ ...typical, formula: 'x^2' }), /data-template-error[\s\S]*formula/);
  assert.match(render({ ...typical, formulaLatex: '\\frac{1}{' }), /data-template-error[\s\S]*formulaLatex/);
  assert.match(render({ ...typical, statement: 'a'.repeat(400) }), /data-template-error[\s\S]*statement/);
});

test('số bước theo dữ liệu: khái niệm, công thức, điều kiện', () => {
  const steps = profile.rules.steps as (props: object) => number;
  assert.equal(steps(typical), 3);
  assert.equal(steps(shortest), 1);
});

test('ví dụ MDX biên dịch và vẽ được', async () => {
  const { compileMdxDeck } = await import('../../../../src/lib/slide/compiler/parser/compileMdxDeck');
  const { slideMdxComponents } = await import('../../../../src/lib/slide/compiler/assets/mdx-components');
  const deck = await compileMdxDeck(buildSlideConceptDefinitionMdx(typical));
  assert.equal(deck.slides.length, 1);
  const { Component } = deck.slides[0];
  const html = renderToStaticMarkup(<Component components={slideMdxComponents as never} />);
  assert.doesNotMatch(html, /data-template-error/);
  assert.ok(html.includes('katex'));
});

test('ví dụ JSX giữ đúng công thức sau khi dịch', async () => {
  const { transformSync } = await import('esbuild');
  const source = buildSlideConceptDefinitionJsx(typical).replace(/^import .*$/m, '').replace('export function', 'function');
  const { code } = transformSync(source, { loader: 'jsx', jsx: 'transform' });
  let received: Record<string, unknown> = {};
  const React = { createElement: (_: unknown, props: Record<string, unknown> | null) => (props?.statement ? (received = props) : null) };
  const element = new Function('React', 'SlideStage', 'SlideConceptDefinitionTemplate', `${code}; return LoopInvariantDefinition;`);
  element(React, 'stage', 'template')();
  assert.equal(received.formulaLatex, typical.formulaLatex);
  assert.deepEqual(received.notations, typical.notations);
  assert.deepEqual(checkTemplateProps('slide', 'concept-definition', received), []);
});

test('SlideCallout: năm sắc thái phân biệt được bằng nhãn và biểu tượng, không chỉ bằng màu', () => {
  const tones = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
  const markup = tones.map((tone) => renderToStaticMarkup(<SlideCallout tone={tone}>Nội dung</SlideCallout>));
  const icons = markup.map((html) => html.match(/lucide-[a-z0-9-]+/g)?.join(' '));
  const labels = markup.map((html) => html.match(/data-callout-title[^>]*>([^<]+)/)?.[1]);
  assert.equal(new Set(icons).size, 5);
  assert.equal(new Set(labels).size, 5);
  assert.match(renderToStaticMarkup(<SlideCallout>x</SlideCallout>), /data-tone="neutral"/);
  const hidden = renderToStaticMarkup(<SlideCallout stepSync activeStep={0}>x</SlideCallout>);
  assert.match(hidden, /data-step-visible="false"/);
});
