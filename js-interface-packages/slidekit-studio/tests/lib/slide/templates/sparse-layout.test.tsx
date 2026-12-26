import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ComponentType } from 'react';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const { SLIDE_TEMPLATE_REGISTRY } = await import('../../../../src/lib/slide/templates/registry');
const { isSparse } = await import('../../../../src/lib/slide/templates/shared/SparseStage');

/** Mỗi mục đích có bố cục riêng khi chỉ có một hai dòng. */
const sparse = [
  ['theory', 'theorem-proof'],
  ['analysis', 'timeline-evolution'],
  ['analysis', 'process-framework'],
  ['practice', 'step-derivation'],
  ['practice', 'code-walkthrough'],
  ['practice', 'summary-checklist'],
  ['practice', 'closing-qa'],
  ['practice', 'system-architecture'],
  ['stem', 'algorithm-trace'],
] as const;

test('isSparse: chỉ một hai mục ngắn mới tính là ít nội dung', () => {
  assert.ok(isSparse(1, ['Một dòng']));
  assert.ok(isSparse(2, ['Cân', 'Đọc số']));
  assert.ok(!isSparse(0, []));
  assert.ok(!isSparse(3, ['a', 'b', 'c']));
  assert.ok(!isSparse(1, ['x'.repeat(200)]));
});

for (const [group, id] of sparse) {
  test(`${id}: mẫu ngắn nhất dùng bố cục riêng, mẫu điển hình và dài thì không`, async () => {
    const entry = SLIDE_TEMPLATE_REGISTRY.find((item) => item.id === id)!;
    const Template = entry.component as ComponentType<any>;
    const module = await import(`../../../../src/lib/slide/templates/${group}/${id}/samples.ts`);
    const samples = Object.values(module)[0] as Record<'typical' | 'shortest' | 'longest', object>;
    for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
      const short = renderToStaticMarkup(<Template {...samples.shortest} theme={theme} />);
      assert.match(short, /data-fit="designed"/);
      assert.doesNotMatch(short, /data-template-error|katex-error/);
    }
    for (const sample of [samples.typical, samples.longest]) {
      assert.doesNotMatch(renderToStaticMarkup(<Template {...sample} />), /data-fit="designed"/);
    }
  });
}
