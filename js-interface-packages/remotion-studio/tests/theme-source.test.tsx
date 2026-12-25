import React from 'react';
import fs from 'fs';
import path from 'path';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {THEME_SOURCES, resolveTheme} from '@webdocs/scene-renderer/theme';
import {
  VIDEO_THEMES,
  VideoThemeProvider,
  getThemeFontSpecs,
  useVideoTheme,
  waitForCoreFonts,
  type VideoTheme,
} from '../src/lib/core';
import {CANONICAL_THEME_IDS} from '../src/lib/video/themes';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file: string) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const listFiles = (dir: string): string[] =>
  fs
    .readdirSync(path.join(ROOT, dir), {recursive: true, encoding: 'utf8'})
    .map((name) => path.posix.join(dir, name.replaceAll(path.sep, '/')))
    .filter((file) => /\.(tsx?|css)$/.test(file));

const OWNED = [
  ...listFiles('src/lib/core/tokens'),
  ...listFiles('src/lib/video/themes'),
  'src/lib/core/timeline/themeMotion.ts',
  'src/lib/core/runtime/ThemeContext.tsx',
  'src/lib/core/runtime/fonts.ts',
];
const COLOR_LITERAL = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgb|hsl)a?\(\s*\d/gi;

describe('Theme video đọc từ nguồn chung', () => {
  it.each(OWNED)('THM-1: %s không có mã màu và tên phông', (file) => {
    const source = read(file);
    expect(source.match(COLOR_LITERAL) ?? []).toEqual([]);
    for (const {fonts} of Object.values(THEME_SOURCES)) {
      for (const {family} of fonts.faces) expect(source).not.toContain(family);
    }
  });

  it.each(CANONICAL_THEME_IDS)('%s khớp nguồn đã áp tinh chỉnh video', (id) => {
    const theme = VIDEO_THEMES[id];
    const source = resolveTheme(id, 'screen', 'video');
    expect(theme.mode).toBe(source.mode);
    for (const role of ['background', 'surface', 'textPrimary', 'textSecondary', 'accent', 'secondary', 'highlight', 'grid', 'axis'] as const) {
      expect(theme.colors[role], role).toBe(source.colors[role]);
    }
    expect(theme.colors.seriesPalette).toEqual(source.colors.series);
    expect(theme.colors.danger).toBe(source.colors.tones.danger.ink);
    expect(theme.typography.fontFamily).toBe(source.fonts.body);
    expect(theme.typography.displayFamily).toBe(source.fonts.display);
    expect(theme.typography.monoFamily).toBe(source.fonts.mono);
    expect(theme.typography.bodySize).toBe(source.textSizes.body);
    expect(theme.typography.lineHeights).toEqual(source.lineHeights);
    expect(theme.typography.measureMaxCh).toBe(source.measureCh);
    expect(theme.layout.strokeScale).toEqual({
      grid: source.stroke.grid,
      axis: source.stroke.axis,
      primary: source.stroke.primary,
      emphasis: source.stroke.emphasis,
    });
    expect(theme.layout.radiusLg).toBe(source.radius.lg);
  });

  it('đổi theme thì token mà component nhận được đổi theo', () => {
    const seen: VideoTheme[] = [];
    const Probe: React.FC = () => {
      seen.push(useVideoTheme());
      return null;
    };
    for (const id of CANONICAL_THEME_IDS) {
      renderToStaticMarkup(
        <VideoThemeProvider theme={id}>
          <Probe />
        </VideoThemeProvider>,
      );
    }
    expect(seen.map((theme) => theme.id)).toEqual([...CANONICAL_THEME_IDS]);
    const pick: Array<(theme: VideoTheme) => unknown> = [
      (theme) => theme.colors.background,
      (theme) => theme.colors.textPrimary,
      (theme) => theme.colors.seriesPalette.join(),
      (theme) => theme.layout.strokeBase,
      (theme) => theme.layout.radiusLg,
      (theme) => theme.typography.displayFamily,
    ];
    for (const read of pick) expect(new Set(seen.map(read)).size).toBe(4);
  });

  it('mã theme lạ là lỗi, không tự đổi sang theme khác', () => {
    expect(() =>
      renderToStaticMarkup(
        <VideoThemeProvider theme={'cinema' as never}>
          <span />
        </VideoThemeProvider>,
      ),
    ).toThrow('Không có theme "cinema"');
  });
});

describe('Phông của theme', () => {
  const faces = Object.values(THEME_SOURCES).flatMap((source) => source.fonts.faces);

  it('fonts.css nạp đúng các kiểu chữ mà nguồn khai báo', () => {
    const imports = [...read('src/lib/core/tokens/fonts.css').matchAll(/@import '([^']+)'/g)].map((m) => m[1]);
    expect(imports.sort()).toEqual([...new Set(faces.map((face) => face.css))].sort());
  });

  it('app và đường xuất video nạp cùng tệp phông, không gọi Google Fonts', () => {
    for (const entry of ['src/main.tsx', 'src/index.ts']) {
      expect(read(entry)).toContain("import '@lib/core/tokens/fonts.css';");
    }
    for (const file of ['index.html', ...listFiles('src')]) {
      expect(read(file), file).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
    }
  });

  it.each(CANONICAL_THEME_IDS)('getThemeFontSpecs của %s chỉ gồm độ đậm có thật', (id) => {
    const specs = getThemeFontSpecs(VIDEO_THEMES[id], false);
    expect(specs.map(({family, weight, style}) => ({family, weight, style}))).toEqual(
      THEME_SOURCES[id].fonts.faces.map(({family, weight, style}) => ({family, weight, style})),
    );
  });

  it('thiếu một độ đậm cũng báo thiếu phông', async () => {
    const result = await waitForCoreFonts({
      theme: Object.values(VIDEO_THEMES),
      fontSet: {
        ready: Promise.resolve(),
        // Trình duyệt trả về độ đậm gần nhất khi thiếu đúng độ đậm được hỏi.
        load: async (font) => {
          const [style, weight] = font.split(' ');
          return [{style, weight: font.includes('Nunito') ? '400' : weight}];
        },
      },
    });
    expect(result.ready).toBe(false);
    expect(result.missing).toEqual(['Nunito']);
    expect(result.loaded).toContain('EB Garamond');
  });
});
