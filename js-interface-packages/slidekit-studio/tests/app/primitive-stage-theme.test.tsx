import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';
import { CANONICAL_THEME_IDS, resolveTheme } from '@webdocs/scene-renderer/theme';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const { PrimitiveStage } = await import('../../src/app/screens/components/PrimitiveStage');

test('khung xem thử thành phần tô đúng nền và màu chữ của theme đang chọn', () => {
  for (const id of CANONICAL_THEME_IDS) {
    const { colors } = resolveTheme(id, 'screen', 'slide');
    const html = renderToStaticMarkup(<PrimitiveStage itemId="callout-box" activeThemeId={id} />);
    assert.ok(html.startsWith(`<div class="p-4" style="background-color:${colors.background};color:${colors.textPrimary}">`), id);
  }
});
