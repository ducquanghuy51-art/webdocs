import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ComponentType } from 'react';
import { validateTemplateProfile } from '@webdocs/domain-visuals/contracts';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const theory = await import('../../../../src/lib/slide/templates/theory');
const { compileMdxDeck } = await import('../../../../src/lib/slide/compiler/parser/compileMdxDeck');
const { slideMdxComponents } = await import('../../../../src/lib/slide/compiler/assets/mdx-components');

const cases = [
  ['concept-definition', theory.conceptDefinitionProfile, theory.SlideConceptDefinitionTemplate],
  ['intuition-analogy', theory.intuitionAnalogyProfile, theory.SlideIntuitionAnalogyTemplate],
  ['key-takeaway-quote', theory.keyTakeawayQuoteProfile, theory.SlideKeyTakeawayQuoteTemplate],
  ['theorem-proof', theory.theoremProofProfile, theory.SlideTheoremProofTemplate],
  ['theorem-corollary-edge', theory.theoremCorollaryProfile, theory.SlideTheoremCorollaryTemplate],
  ['property-axioms', theory.propertyAxiomsProfile, theory.SlidePropertyAxiomsTemplate],
] as const;

for (const [id, profile, component] of cases) {
  const Template = component as ComponentType<any>;

  test(`${id}: hồ sơ đủ 9 phần, ba mẫu vẽ được ở bốn theme`, () => {
    assert.deepEqual(validateTemplateProfile(profile as never), []);
    for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
      for (const sample of Object.values(profile.samples)) {
        const html = renderToStaticMarkup(<Template {...(sample as object)} theme={theme} />);
        assert.match(html, new RegExp(`data-slide-theme="${theme}"`));
        assert.doesNotMatch(html, /data-template-error|katex-error|data-math-error="true"/);
      }
    }
  });

  test(`${id}: thiếu dữ liệu hay thuộc tính lạ thì báo lỗi, không tự thay bằng mẫu`, () => {
    assert.match(renderToStaticMarkup(<Template title="Chỉ có tiêu đề" kicker="cũ" />), /data-template-error/);
  });

  test(`${id}: ví dụ MDX biên dịch và vẽ được`, async () => {
    const deck = await compileMdxDeck(profile.docs.mdx);
    const { Component } = deck.slides[0];
    const html = renderToStaticMarkup(<Component components={slideMdxComponents as never} />);
    assert.doesNotMatch(html, /data-template-error/);
    assert.ok(html.includes(`data-template-purpose="${id}"`));
  });
}
