import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { TONE_ICON_PATHS, TONES } from '@webdocs/scene-renderer/theme';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const { SlideCallout } = await import('../../../../src/lib/primitives/overlays');

test('SlideCallout vẽ đúng bộ biểu tượng chung ở cả năm sắc thái', () => {
  for (const tone of TONES) {
    const html = renderToStaticMarkup(<SlideCallout tone={tone}>Nội dung</SlideCallout>);
    assert.deepEqual([...html.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]), TONE_ICON_PATHS[tone]);
  }
});
