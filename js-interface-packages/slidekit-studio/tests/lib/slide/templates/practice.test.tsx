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

const practice = await import('../../../../src/lib/slide/templates/practice');
const { compileMdxDeck } = await import('../../../../src/lib/slide/compiler/parser/compileMdxDeck');
const { slideMdxComponents } = await import('../../../../src/lib/slide/compiler/assets/mdx-components');

const cases = [
  ['step-derivation', practice.stepDerivationProfile, practice.SlideStepDerivationTemplate],
  ['code-walkthrough', practice.codeWalkthroughProfile, practice.SlideCodeWalkthroughTemplate],
  ['worked-example', practice.workedExampleProfile, practice.SlideWorkedExampleTemplate],
  ['summary-checklist', practice.summaryChecklistProfile, practice.SlideSummaryChecklistTemplate],
  ['closing-qa', practice.closingQaProfile, practice.SlideClosingQaTemplate],
  ['system-architecture', practice.systemArchitectureProfile, practice.SlideSystemArchitectureTemplate],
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

test('worked-example: biểu thức fastcalc hiện miền xác định', () => {
  const html = renderToStaticMarkup(
    <practice.SlideWorkedExampleTemplate {...practice.workedExampleProfile.samples.shortest} fastCalcExpression="x^2" />,
  );
  assert.match(html, /fastcalc/);
});
