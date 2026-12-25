import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { CANONICAL_THEME_IDS, resolveSlideTheme } from '../src/lib/core/tokens';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONT_CSS = path.join(ROOT, 'src/lib/core/tokens/fonts.css');

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(tsx?|css|html)$/.test(entry.name) ? [full] : [];
  });
}

test('nền, mặt khối và mặt nổi của mỗi theme khác nhau và vào đúng biến CSS', () => {
  for (const id of CANONICAL_THEME_IDS) {
    const theme = resolveSlideTheme(id);
    const { background, surface, surfaceElevated } = theme.colors;
    assert.equal(new Set([background, surface, surfaceElevated]).size, 3, id);
    const vars = themeCssVars(theme);
    assert.equal(vars['--theme-background'], background);
    assert.equal(vars['--theme-surface-elevated'], surfaceElevated);
    assert.equal(vars['--theme-space-24'], `${theme.spacing[24]}px`);
  }
});

test('fonts.css nạp đúng các mặt chữ mà bốn theme khai báo', () => {
  const wanted = new Set(
    CANONICAL_THEME_IDS.flatMap((id) => resolveSlideTheme(id).fonts.faces.map((face) => face.css)),
  );
  const loaded = [...fs.readFileSync(FONT_CSS, 'utf8').matchAll(/@import '([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual([...loaded].sort(), [...wanted].sort());
  for (const css of loaded) {
    assert.ok(fs.existsSync(path.join(ROOT, 'node_modules', css)), `Chưa cài ${css}`);
  }
});

test('không component nào tự nạp phông, không tệp nào gọi Google Fonts hoặc phông đã bỏ', () => {
  const files = [...sourceFiles(path.join(ROOT, 'src')), path.join(ROOT, 'index.html')];
  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    const name = path.relative(ROOT, file);
    assert.doesNotMatch(code, /fonts\.(googleapis|gstatic)\.com/, name);
    assert.doesNotMatch(code, /JetBrains Mono|Playfair Display|Plus Jakarta/, name);
    if (file !== FONT_CSS) assert.doesNotMatch(code, /@fontsource\//, name);
    if (name.startsWith('src/lib') && file !== FONT_CSS) assert.doesNotMatch(code, /fonts\.css/, name);
  }
});
