import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANONICAL_THEME_IDS,
  MEDIUM_TUNING_LIMITS,
  READING_MODES,
  SPACING_STEPS,
  SYNTAX_COLORS,
  THEME_SOURCES,
  resolveSyntaxColor,
  resolveTheme,
  themeCssRule,
  themeCssVars,
  withAlpha,
  type InterfaceMedium,
  type SyntaxToken,
} from '../src/theme/index.js';

const MEDIA = ['video', 'slide', 'book'] as const satisfies readonly InterfaceMedium[];

test('Ba studio nhận cùng màu, phông và góc; chỉ phần tinh chỉnh khác nhau', () => {
  for (const id of CANONICAL_THEME_IDS) {
    for (const edition of ['screen', 'paper'] as const) {
      for (const medium of MEDIA) {
        const theme = resolveTheme(id, edition, medium);
        assert.equal(theme.colors, THEME_SOURCES[id].editions[edition].colors);
        assert.equal(theme.fonts, THEME_SOURCES[id].fonts);
        assert.equal(theme.radius, THEME_SOURCES[id].radius);
        assert.equal(theme.motion.driver, MEDIUM_TUNING_LIMITS[medium].motionDriver);
      }
    }
  }
});

test('Tinh chỉnh được áp: nét nhân hệ số, theme ghi đè mức chung, khoảng cách nằm trên thang', () => {
  assert.equal(resolveTheme('modern', 'screen', 'slide').stroke.primary, 3);
  assert.equal(resolveTheme('modern', 'screen', 'video').stroke.primary, 3.54);
  assert.equal(resolveTheme('modern', 'screen', 'book').stroke.primary, 2.7);
  assert.equal(resolveTheme('modern', 'screen', 'video').glow, 'subtle');
  assert.equal(resolveTheme('editorial', 'screen', 'video').glow, 'none');
  assert.ok(
    resolveTheme('editorial', 'screen', 'book').textSizes.body > resolveTheme('modern', 'screen', 'book').textSizes.body,
  );
  for (const medium of MEDIA) {
    const steps = Object.values(resolveTheme('modern', 'screen', medium).spacing);
    assert.ok(steps.every((px) => (SPACING_STEPS as readonly number[]).includes(px)), medium);
  }
  assert.equal(resolveTheme('modern', 'screen', 'video').spacing[16], 24);
});

test('Sepia và đêm chỉ có ở sách, đổi nền nhưng giữ phông; đêm luôn tối', () => {
  for (const id of CANONICAL_THEME_IDS) {
    assert.equal(resolveTheme(id, 'sepia', 'book').mode, 'light');
    assert.equal(resolveTheme(id, 'night', 'book').mode, 'dark');
    assert.equal(resolveTheme(id, 'night', 'book').fonts, THEME_SOURCES[id].fonts);
    assert.equal(new Set(READING_MODES.map((mode) => resolveTheme(id, mode, 'book').colors.background)).size, 4);
  }
  assert.throws(() => resolveTheme('modern', 'sepia', 'slide'), /không dùng được ở slide/);
});

test('Mã lạ là lỗi, không tự đổi sang theme khác', () => {
  assert.throws(() => resolveTheme('book-classic' as never, 'screen', 'book'), /Không có theme/);
  assert.throws(() => resolveTheme('toString' as never, 'screen', 'book'), /Không có theme/);
  assert.throws(() => resolveTheme('modern', 'screen', 'web' as never), /Không có phương tiện/);
});

test('Cùng tham số trả về cùng một đối tượng', () => {
  assert.equal(resolveTheme('blueprint', 'paper', 'book'), resolveTheme('blueprint', 'paper', 'book'));
});

test('Biến CSS: mọi theme cùng bộ tên, có đơn vị, không dùng currentColor', () => {
  const names = Object.keys(themeCssVars(resolveTheme('editorial', 'screen', 'slide'))).sort();
  for (const id of CANONICAL_THEME_IDS) {
    for (const medium of MEDIA) {
      const vars = themeCssVars(resolveTheme(id, 'paper', medium));
      assert.deepEqual(Object.keys(vars).sort(), names);
      for (const [name, value] of Object.entries(vars)) {
        assert.match(name, /^--theme-[a-z0-9]+(-[a-z0-9]+)*$/);
        assert.doesNotMatch(value, /undefined|NaN|currentColor/i, name);
      }
    }
  }
  const book = themeCssVars(resolveTheme('blueprint', 'paper', 'book'));
  assert.equal(book['--theme-size-figure-label'], '12px');
  assert.equal(book['--theme-space-16'], '16px');
  assert.equal(book['--theme-measure'], '68ch');
  assert.equal(book['--theme-line-height-body'], '1.65');
});

test('Khối CSS có color-scheme đúng bản', () => {
  assert.match(themeCssRule('.reader', resolveTheme('modern', 'screen', 'book')), /^\.reader \{\n {2}color-scheme: dark;/);
  assert.match(themeCssRule(':root', resolveTheme('modern', 'paper', 'book')), /color-scheme: light;/);
});

test('Màu cú pháp mã: từ khóa, chuỗi, số, kiểu và hàm khác nhau ở mọi bản', () => {
  for (const id of CANONICAL_THEME_IDS) {
    for (const edition of READING_MODES) {
      const { colors } = resolveTheme(id, edition, 'book');
      const tokens = (Object.keys(SYNTAX_COLORS) as SyntaxToken[]).filter(
        (token) => !['comment', 'operator', 'punctuation'].includes(token),
      );
      assert.equal(new Set(tokens.map((token) => resolveSyntaxColor(colors, token))).size, tokens.length, `${id}.${edition}`);
    }
  }
});

test('withAlpha giữ nguyên màu, chỉ thêm độ trong suốt', () => {
  assert.equal(withAlpha('#1a140d', 0.3), 'rgba(26, 20, 13, 0.3)');
});
