import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { validateTemplateProfile } from '@webdocs/domain-visuals/contracts';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const stem: Record<string, any> = await import('../../../../src/lib/slide/templates/stem');

const SLUGS = [
  'function-analysis',
  'physics-force-diagram',
  'physics-experiment-lab',
  'chemistry-reaction',
  'chemistry-molecular',
  'algorithm-trace',
];

for (const slug of SLUGS) {
  const camel = slug.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
  const Template = stem[`Slide${camel[0].toUpperCase()}${camel.slice(1)}Template`];
  const samples = stem[`${camel}Samples`];

  test(`${slug}: hồ sơ đủ 9 phần, ba mẫu vẽ được ở bốn theme`, async () => {
    const module = await import(`../../../../src/lib/slide/templates/stem/${slug}/profile`);
    assert.deepEqual(validateTemplateProfile(module[`${camel}Profile`]), []);
    for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard']) {
      for (const sample of [samples.typical, samples.shortest, samples.longest]) {
        const html = renderToStaticMarkup(<Template {...sample} theme={theme} />);
        assert.doesNotMatch(html, /data-template-error|katex-error|data-math-error="true"|Dữ liệu (chưa|không) /);
      }
    }
  });

  test(`${slug}: thiếu dữ liệu thì báo lỗi, không vẽ mẫu cố định`, () => {
    assert.match(renderToStaticMarkup(<Template title="Chỉ có tiêu đề" />), /data-template-error/);
  });
}
