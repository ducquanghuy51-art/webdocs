import React from 'react';
import fs from 'fs';
import path from 'path';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {THEME_SOURCES, resolveTheme} from '@webdocs/scene-renderer/theme';
import {
  StaticFrameProvider,
  VIDEO_THEMES,
  VideoThemeProvider,
  getThemeFontSpecs,
  useVideoTheme,
  waitForCoreFonts,
  type VideoTheme,
} from '../src/lib/core';
import {VideoFrame} from '../src/lib/layouts';
import {VideoSectionHeader, VideoTitleCard, VideoHeading} from '../src/lib/primitives';
import {VideoSceneScaffold} from '../src/lib/video/templates/shared/VideoSceneScaffold';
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
    const {motion, effects, ...shared} = VIDEO_THEMES[id];
    const {motion: tempo, ...source} = resolveTheme(id, 'screen', 'video');
    expect(shared).toEqual(source);
    expect(motion).toMatchObject(tempo);
    // Phần riêng của video không được đặt tên khác cho một màu đã có vai trò.
    const roles = Object.values(source.colors).filter((color) => typeof color === 'string');
    for (const value of Object.values(effects)) expect(roles).not.toContain(value);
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
      (theme) => theme.colors.series.join(),
      (theme) => theme.stroke.primary,
      (theme) => theme.radius.lg,
      (theme) => theme.fonts.display,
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

describe('Component đọc đúng tên của nguồn chung', () => {
  const sources = [...listFiles('src'), ...listFiles('examples')].filter((file) => /\.tsx?$/.test(file));
  const findAll = (pattern: RegExp) =>
    sources.flatMap((file) => [...read(file).matchAll(pattern)].map(([hit]) => `${file}: ${hit}`));

  it('không còn tên trường theme cũ', () => {
    const removed = [
      /\b(?:textMuted|surfaceCode(?:Header)?|seriesPalette|auroraPalette|glassFallbackBg|scaleFloors|measureMaxCh)\b/g,
      /\bcolors\??\.(?:success|warning|danger)\b/g,
      /\b(?:theme|Theme|VIDEO_THEMES\.\w+)\??\.(?:typography|layout)\b/g,
    ];
    expect(removed.flatMap(findAll)).toEqual([]);
  });

  it('độ đậm viết trong mã đều có trong faces', () => {
    const real = new Set(Object.values(THEME_SOURCES).flatMap(({fonts}) => fonts.faces.map(({weight}) => weight)));
    const written = findAll(/\bfont-?[wW]eight["']?(?:=|:)[^,;}>\n]*/g).filter((hit) =>
      [...hit.slice(hit.indexOf(': ')).matchAll(/\b[1-9]00\b/g)].some(([weight]) => !real.has(Number(weight))),
    );
    expect(written).toEqual([]);
    expect(findAll(/\bfont-(?:thin|light|medium|bold|extrabold|black)\b/g)).toEqual([]);
  });

  it.each(CANONICAL_THEME_IDS)('tiêu đề của %s dùng phông và độ đậm tiêu đề', (id) => {
    const {display, displayWeight} = VIDEO_THEMES[id].fonts;
    const family = display.replaceAll('"', '&quot;');
    const titles = {
      VideoTitleCard: <VideoTitleCard title="Đạo hàm" />,
      VideoSectionHeader: <VideoSectionHeader title="Đạo hàm" />,
      VideoHeading: <VideoHeading>Đạo hàm</VideoHeading>,
      VideoFrame: <VideoFrame header="Đạo hàm">nội dung</VideoFrame>,
      VideoSceneScaffold: (
        <VideoSceneScaffold purpose="concept-definition" title="Đạo hàm" defaultTitle="" defaultEyebrow="" groupTag="">
          nội dung
        </VideoSceneScaffold>
      ),
    };
    for (const [name, title] of Object.entries(titles)) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={120}>
          <VideoThemeProvider theme={id}>{title}</VideoThemeProvider>
        </StaticFrameProvider>,
      );
      const style = [...html.matchAll(/style="([^"]*)"/g)].map((match) => match[1]);
      const found = style.some((css) => css.includes(`font-family:${family}`) && css.includes(`font-weight:${displayWeight}`));
      expect(found, name).toBe(true);
    }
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
