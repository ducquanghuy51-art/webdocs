import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import {
  CANONICAL_THEME_IDS,
  DEFAULT_THEME_ID,
  MEDIUM_TUNING_LIMITS,
  SPACING_STEPS,
  SYNTAX_COLORS,
  THEME_COLOR_ROLES,
  TONES,
  buildThemeCssVars,
  resolveSyntaxColor,
  validateMediumTuning,
  validateThemeColors,
  validateThemeSource,
  type MediumTuning,
  type SyntaxToken,
  type ThemeColors,
  type ThemeSource,
  type Tone,
} from '../src/theme/index.js';

const tone = (ink: `#${string}`) => ({ ink, soft: '#eeeeee', border: 'rgba(0, 0, 0, 0.2)' }) as const;

/** Bảng màu thử, cố ý không trùng theme nào. */
const COLORS: ThemeColors = {
  background: '#ffffff',
  surface: '#fafafa',
  surfaceElevated: '#f4f4f4',
  surfaceOverlay: 'rgba(255, 255, 255, 0.96)',
  scrim: '#000000',
  codeBackground: '#f6f6f6',
  textPrimary: '#111111',
  textSecondary: '#555555',
  textOnAccent: '#ffffff',
  accent: '#003a8c',
  accentSoft: 'rgba(0, 58, 140, 0.1)',
  secondary: '#7a1f5c',
  highlight: '#b45309',
  highlightSoft: 'rgba(255, 220, 80, 0.4)',
  border: 'rgba(0, 0, 0, 0.2)',
  borderSubtle: 'rgba(0, 0, 0, 0.1)',
  borderStrong: '#767676',
  grid: 'rgba(0, 0, 0, 0.12)',
  axis: '#555555',
  halo: '#ffffff',
  series: ['#003a8c', '#7a1f5c', '#0b6b3a', '#8a4b00', '#555555', '#8c1010'],
  tones: {
    neutral: tone('#444444'),
    info: tone('#003a8c'),
    success: tone('#0b5b33'),
    warning: tone('#7a4100'),
    danger: tone('#8c1010'),
  },
};

const SOURCE: ThemeSource = {
  id: 'editorial',
  labelVi: 'Thử',
  spiritVi: 'Bảng thử',
  fonts: { display: 'serif', displayWeight: 600, body: 'sans-serif', mono: 'monospace', faces: [] },
  letterSpacing: { display: '0em', heading: '0em', body: '0em', code: '0em' },
  radius: { sm: 2, md: 4, lg: 8 },
  stroke: { grid: 1, axis: 1.75, primary: 3, emphasis: 4, cap: 'round', borderStyle: 'solid' },
  texture: 'none',
  editions: { screen: { mode: 'light', colors: COLORS }, paper: { mode: 'light', colors: COLORS } },
  readingVariants: { sepia: { base: 'paper', mode: 'light', colors: {} }, night: { base: 'screen', mode: 'dark', colors: {} } },
};

const sizes = (body: number, caption: number, figureLabel: number) => ({
  display: body * 3,
  title: body * 2,
  subtitle: body * 1.25,
  body,
  label: caption,
  caption,
  figureLabel,
  code: caption,
});

const paths = (issues: readonly { path: string }[]) => issues.map((issue) => issue.path);

test('Hợp đồng theme: 4 theme, 5 sắc thái, thang khoảng cách, theme mở đầu', () => {
  assert.equal(new Set(CANONICAL_THEME_IDS).size, 4);
  assert.deepEqual([...TONES], ['neutral', 'info', 'success', 'warning', 'danger']);
  assert.deepEqual([...SPACING_STEPS], [4, 8, 12, 16, 24, 32, 48, 64]);
  assert.equal(DEFAULT_THEME_ID, 'editorial');
});

test('Từ điển vai trò màu khớp bảng màu, nhãn không trùng', () => {
  assert.deepEqual(Object.keys(THEME_COLOR_ROLES).sort(), Object.keys(COLORS).sort());
  const labels = Object.values(THEME_COLOR_ROLES).map((role) => role.labelVi);
  assert.equal(new Set(labels).size, labels.length);
});

test('Biến CSS phủ mọi vai trò, màu chuỗi và sắc thái', () => {
  const vars = buildThemeCssVars(COLORS);
  assert.equal(vars['--theme-text-primary'], COLORS.textPrimary);
  assert.equal(vars['--theme-series-6'], COLORS.series[5]);
  assert.equal(vars['--theme-tone-danger-ink'], COLORS.tones.danger.ink);
  assert.equal(Object.keys(vars).length, 20 + 6 + 5 * 3);
  for (const token of Object.keys(SYNTAX_COLORS) as SyntaxToken[]) {
    assert.match(resolveSyntaxColor(COLORS, token), /^#[0-9a-f]{6}$/);
  }
});

test('Bảng màu đúng thì không có lỗi; màu nhạt, sai dạng hoặc lặp thì bị bắt đúng vai trò', () => {
  assert.deepEqual(validateThemeColors(COLORS), []);
  assert.deepEqual(validateThemeSource(SOURCE), []);

  assert.ok(paths(validateThemeColors({ ...COLORS, textSecondary: '#aaaaaa' })).includes('colors.textSecondary'));
  assert.ok(paths(validateThemeColors({ ...COLORS, textOnAccent: '#111111' })).includes('colors.textOnAccent'));
  assert.ok(paths(validateThemeColors({ ...COLORS, accent: '#fff' })).includes('colors.accent'));
  assert.ok(paths(validateThemeColors({ ...COLORS, accentSoft: 'rgba(0, 58, 140, 0.8)' })).includes('colors.accentSoft'));
  assert.deepEqual(paths(validateThemeColors({ ...COLORS, series: [...COLORS.series.slice(0, 5), '#003a8c'] as never })), [
    'colors.series[5]',
  ]);
  const badTone: Record<Tone, (typeof COLORS.tones)[Tone]> = { ...COLORS.tones, info: tone('#8fb8ff') };
  assert.ok(paths(validateThemeColors({ ...COLORS, tones: badTone })).includes('colors.tones.info.ink'));

  const badNight = { ...SOURCE.readingVariants, night: { base: 'screen', mode: 'dark', colors: { background: '#101010' } } } as const;
  const nightIssues = validateThemeSource({ ...SOURCE, readingVariants: badNight });
  assert.ok(nightIssues.length > 0);
  assert.ok(nightIssues.every((issue) => issue.path.startsWith('editorial.night')));
});

test('Tinh chỉnh trong giới hạn thì đạt', () => {
  const video: MediumTuning<'video'> = {
    medium: 'video',
    all: {
      textSizes: { value: sizes(28, 18, 16), reasonVi: 'Video nén, xem trên điện thoại' },
      strokeMultiplier: { value: 1.18, reasonVi: 'Chống nhòe khi nén' },
      shadow: { value: 'restrained', reasonVi: 'Tách lớp trên nền tối' },
      motion: { value: { driver: 'frame', tempo: 1 }, reasonVi: 'Nhịp theo khung hình' },
    },
    byTheme: { editorial: { strokeMultiplier: { value: 1.15, reasonVi: 'Nét mảnh kiểu in' } } },
  };
  assert.deepEqual(validateMediumTuning(video), []);
  assert.deepEqual(validateMediumTuning({ medium: 'slide', all: {} }), []);
});

test('Tinh chỉnh vượt giới hạn, thiếu lý do hoặc đổi màu bị từ chối', () => {
  const issues = validateMediumTuning({
    medium: 'book',
    all: {
      textSizes: { value: sizes(14, 12, 10), reasonVi: 'x' },
      strokeMultiplier: { value: 1.3, reasonVi: 'x' },
      shadow: { value: 'subtle', reasonVi: '' },
      motion: { value: { driver: 'frame', tempo: 1 }, reasonVi: 'x' },
      colors: { value: {}, reasonVi: 'muốn đổi màu' },
    } as never,
  });
  assert.deepEqual(paths(issues).sort(), [
    'all.colors',
    'all.motion.driver',
    'all.shadow',
    'all.shadow.reasonVi',
    'all.strokeMultiplier',
    'all.textSizes.body',
    'all.textSizes.figureLabel',
  ]);
  // Video bắt buộc tăng nét, nên bỏ trống cũng là lỗi.
  assert.deepEqual(paths(validateMediumTuning({ medium: 'video', all: {} })), ['all.strokeMultiplier']);
  assert.deepEqual(
    paths(validateMediumTuning({ medium: 'slide', all: { readingModes: { value: ['paper'], reasonVi: 'x' } } as never })),
    ['all.readingModes'],
  );
});

test('Giới hạn cỡ chữ đúng bảng 4.4 của guide-008', () => {
  const floors = Object.values(MEDIUM_TUNING_LIMITS).map(({ minTextPx: px }) => [px.body, px.caption, px.figureLabel]);
  assert.deepEqual(floors, [[24, 18, 16], [18, 14, 12], [15, 12, 11]]);
});

test('Phép kiểm kiểu: tệp theme-contract.types.ts biên dịch sạch', () => {
  const program = ts.createProgram([fileURLToPath(new URL('./theme-contract.types.ts', import.meta.url))], {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: [],
  });
  const messages = ts.getPreEmitDiagnostics(program).map((item) => ts.flattenDiagnosticMessageText(item.messageText, '\n'));
  assert.deepEqual(messages, []);
});
