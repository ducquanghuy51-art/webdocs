import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) {
      return { format: 'module', source: 'export default {};', shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const { SlideGeometryAuditHarness } = await import('../src/app/audit/SlideGeometryAuditHarness');

test('SlideGeometryAuditHarness renders 28 templates + 48 domains + 7 diagrams cleanly', () => {
  const html = renderToStaticMarkup(
    <SlideGeometryAuditHarness scope="all" theme="editorial" width={1280} height={720} />,
  );
  assert.match(html, /data-audit-root="true"/);
  assert.match(html, /data-audit-studio="slidekit"/);

  const items = html.match(/data-audit-item="/g) ?? [];
  assert.equal(items.length, 83, `Expected 83 audit items (28+48+7), got ${items.length}`);
  assert.doesNotMatch(html, /NaN|undefined/);
});
