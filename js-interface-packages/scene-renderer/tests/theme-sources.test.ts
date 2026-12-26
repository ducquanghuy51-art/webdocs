import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contrastRatio } from 'fastcalc/themes';
import {
  CANONICAL_THEME_IDS,
  MEDIUM_TUNINGS,
  READING_MODES,
  THEME_SOURCES,
  TONES,
  blendOver,
  resolveTheme,
  validateMediumTuning,
  validateThemeSource,
  type ThemeColors,
} from '../src/theme/index.js';

/**
 * Khoảng cách màu là khoảng cách Euclid trong OKLab, nhân 100. Mù màu đỏ–lục được mô phỏng bằng
 * ma trận Machado, Oliveira và Fernandes (2009) ở mức nặng nhất, trên RGB tuyến tính.
 */
const PROTAN = [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]];
const DEUTAN = [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]];

function oklab(hex: string, vision?: readonly (readonly number[])[]) {
  const linear = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const seen = vision
    ? vision.map((row) => Math.min(1, Math.max(0, row[0] * linear[0] + row[1] * linear[1] + row[2] * linear[2])))
    : linear;
  const cone = (r: number, g: number, b: number) => Math.cbrt(r * seen[0] + g * seen[1] + b * seen[2]);
  const l = cone(0.4122214708, 0.5363325363, 0.0514459929);
  const m = cone(0.2119034982, 0.6806995451, 0.1073969566);
  const s = cone(0.0883024619, 0.2817188376, 0.6299787005);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function deltaE(a: string, b: string, vision?: readonly (readonly number[])[]) {
  const [first, second] = [oklab(a, vision), oklab(b, vision)];
  return 100 * Math.hypot(...first.map((value, index) => value - second[index]));
}
const deltaRedGreen = (a: string, b: string) => Math.min(deltaE(a, b, PROTAN), deltaE(a, b, DEUTAN));

/** Dưới 15, người nhìn màu bình thường dễ nhầm hai nét mảnh khi đối chiếu nét với chú giải. */
const MIN_SERIES_DELTA = 15;
/** Từ 8 trở lên, người mù màu đỏ–lục vẫn tách được hai chuỗi mà không cần đọc nhãn. */
const MIN_SERIES_DELTA_RED_GREEN = 8;
/** Từ 8: chuỗi không bị đọc nhầm thành "đạt" hay "nguy hiểm". */
const MIN_SERIES_TONE_DELTA = 8;
/** Sắc thái luôn đi kèm biểu tượng hoặc chữ, nên được phép thấp hơn chuỗi dữ liệu. */
const MIN_TONE_DELTA = 10;
const MIN_TONE_DELTA_RED_GREEN = 6;

const cases = CANONICAL_THEME_IDS.flatMap((id) =>
  READING_MODES.map((edition) => ({ name: `${id}.${edition}`, colors: resolveTheme(id, edition, 'book').colors })),
);
const backdrops = (colors: ThemeColors) =>
  (['background', 'surface', 'surfaceElevated', 'codeBackground'] as const).map((role) => [role, colors[role]] as const);

const pairs = <T,>(items: readonly T[]) => items.flatMap((a, index) => items.slice(index + 1).map((b) => [a, b] as const));

test('Bốn nguồn theme đạt phép kiểm của hợp đồng', () => {
  for (const id of CANONICAL_THEME_IDS) assert.deepEqual(validateThemeSource(THEME_SOURCES[id]), []);
});

test('Chữ đạt 4,5 trên mọi nền đặc, nền nhạt và lớp phủ, ở cả bốn bản', () => {
  const failures: string[] = [];
  for (const { name, colors } of cases) {
    const inks = {
      textPrimary: colors.textPrimary,
      textSecondary: colors.textSecondary,
      accent: colors.accent,
      secondary: colors.secondary,
      ...Object.fromEntries(TONES.map((tone) => [`tones.${tone}`, colors.tones[tone].ink])),
    };
    const softs = {
      accentSoft: colors.accentSoft,
      highlightSoft: colors.highlightSoft,
      surfaceOverlay: colors.surfaceOverlay,
      ...Object.fromEntries(TONES.map((tone) => [`tones.${tone}.soft`, colors.tones[tone].soft])),
    };
    for (const [back, solid] of backdrops(colors)) {
      const grounds = [[back, solid], ...Object.entries(softs).map(([soft, layer]) => [`${soft}/${back}`, blendOver(layer, solid)])];
      for (const [ground, hex] of grounds) {
        for (const [ink, color] of Object.entries(inks)) {
          const ratio = contrastRatio(color, hex);
          if (ratio < 4.5) failures.push(`${name}: ${ink} trên ${ground} chỉ ${ratio.toFixed(2)}`);
        }
      }
    }
    const onAccent = contrastRatio(colors.textOnAccent, colors.accent);
    if (onAccent < 4.5) failures.push(`${name}: textOnAccent chỉ ${onAccent.toFixed(2)}`);
  }
  assert.deepEqual(failures, []);
});

test('Nét và biểu tượng mang thông tin đạt 3,0 trên mọi nền đặc', () => {
  const failures: string[] = [];
  for (const { name, colors } of cases) {
    const marks = { highlight: colors.highlight, borderStrong: colors.borderStrong, axis: colors.axis, ...colors.series };
    for (const [back, hex] of backdrops(colors)) {
      for (const [mark, color] of Object.entries(marks)) {
        const ratio = contrastRatio(color, hex);
        if (ratio < 3) failures.push(`${name}: ${mark} trên ${back} chỉ ${ratio.toFixed(2)}`);
      }
    }
  }
  assert.deepEqual(failures, []);
});

test('Editorial: màu nổi bật đủ đậm cho cả chữ nhỏ, sửa điểm 4,2 của #b45309 (guide-008, 4.3)', () => {
  for (const edition of ['screen', 'paper'] as const) {
    const { colors } = THEME_SOURCES.editorial.editions[edition];
    for (const [back, hex] of backdrops(colors)) {
      assert.ok(contrastRatio('#b45309', '#f2ead8') < 4.5);
      assert.ok(contrastRatio(colors.highlight, hex) >= 4.5, `${edition}: ${back}`);
    }
  }
});

test('Màu chuỗi tách nhau, kể cả với người mù màu đỏ–lục, và không trùng sắc thái', () => {
  const failures: string[] = [];
  for (const { name, colors } of cases) {
    for (const [a, b] of pairs(colors.series)) {
      const [normal, redGreen] = [deltaE(a, b), deltaRedGreen(a, b)];
      if (normal < MIN_SERIES_DELTA || redGreen < MIN_SERIES_DELTA_RED_GREEN) {
        failures.push(`${name}: ${a} và ${b} cách ${normal.toFixed(1)}, đỏ–lục ${redGreen.toFixed(1)}`);
      }
    }
    for (const color of colors.series) {
      for (const tone of TONES) {
        const distance = deltaE(color, colors.tones[tone].ink);
        if (distance < MIN_SERIES_TONE_DELTA) failures.push(`${name}: chuỗi ${color} gần ${tone} (${distance.toFixed(1)})`);
      }
    }
  }
  assert.deepEqual(failures, []);
});

/** Vai trò mà hình thường vẽ cạnh nhau: hai nhánh, thêm và xóa, đường và điểm nhấn. */
const figureRoles = ({ accent, secondary, highlight, tones }: ThemeColors) =>
  Object.entries({
    accent,
    secondary,
    highlight,
    danger: tones.danger.ink,
    success: tones.success.ink,
    warning: tones.warning.ink,
  });

/**
 * Cặp chưa đạt ngưỡng đỏ–lục. Với người mù màu đỏ–lục, gạch, lục và nâu chỉ còn khác nhau ở độ sáng, mà trên nền
 * sáng độ sáng đã bị tương phản 4,5 chặn trên. Hai màu này phải kèm dấu, kiểu nét hoặc nhãn khi đứng cạnh nhau.
 */
const RED_GREEN_EXCEPTIONS = [
  'editorial.screen: accent và success',
  'editorial.screen: accent và warning',
  'editorial.screen: highlight và warning',
  'editorial.paper: accent và success',
  'editorial.paper: accent và warning',
  'editorial.paper: highlight và warning',
  'editorial.sepia: accent và success',
  'editorial.sepia: secondary và danger',
  'editorial.sepia: highlight và success',
  'chalkboard.sepia: secondary và danger',
  'chalkboard.sepia: success và warning',
];

/**
 * Ngoại lệ chủ dự án duyệt ngày 25/12/2026: cảnh báo của Editorial là hổ phách đậm, gần màu nhấn đỏ gạch và màu
 * nổi bật hơn ngưỡng, kể cả với người mù màu
 * đỏ–lục (bốn cặp đó cũng nằm trong RED_GREEN_EXCEPTIONS). Cảnh báo luôn đi kèm biểu tượng tam giác và nhãn chữ, nên không chỉ dựa vào màu.
 */
const WARNING_HUE_EXCEPTIONS = [
  'editorial.screen: accent và warning',
  'editorial.screen: highlight và warning',
  'editorial.paper: accent và warning',
  'editorial.paper: highlight và warning',
];

test('Vai trò vẽ cạnh nhau trong hình tách nhau như màu chuỗi, kể cả với người mù màu đỏ–lục', () => {
  const failures: string[] = [];
  const redGreenFailures: string[] = [];
  const closeToWarning: string[] = [];
  for (const { name, colors } of cases) {
    for (const [[a, first], [b, second]] of pairs(figureRoles(colors))) {
      const normal = deltaE(first, second);
      if (normal < MIN_SERIES_DELTA) {
        if (WARNING_HUE_EXCEPTIONS.includes(`${name}: ${a} và ${b}`)) closeToWarning.push(`${name}: ${a} và ${b}`);
        else failures.push(`${name}: ${a} và ${b} cách ${normal.toFixed(1)}`);
      }
      if (deltaRedGreen(first, second) < MIN_SERIES_DELTA_RED_GREEN) redGreenFailures.push(`${name}: ${a} và ${b}`);
    }
  }
  assert.deepEqual(failures, []);
  assert.deepEqual(redGreenFailures, RED_GREEN_EXCEPTIONS);
  assert.deepEqual(closeToWarning, WARNING_HUE_EXCEPTIONS);
});

test('Editorial: màu chuỗi đủ đậm cho nhãn nhỏ trên thẻ', () => {
  for (const edition of ['screen', 'paper'] as const) {
    const { series, surface } = THEME_SOURCES.editorial.editions[edition].colors;
    for (const color of series) assert.ok(contrastRatio(color, surface) >= 4.5, `${edition}: ${color}`);
  }
});

test('Bốn sắc thái có màu tách nhau, kể cả với người mù màu đỏ–lục', () => {
  const failures: string[] = [];
  for (const { name, colors } of cases) {
    for (const [a, b] of pairs(['info', 'success', 'warning', 'danger'] as const)) {
      const [first, second] = [colors.tones[a].ink, colors.tones[b].ink];
      const [normal, redGreen] = [deltaE(first, second), deltaRedGreen(first, second)];
      if (normal < MIN_TONE_DELTA || redGreen < MIN_TONE_DELTA_RED_GREEN) {
        failures.push(`${name}: ${a} và ${b} cách ${normal.toFixed(1)}, đỏ–lục ${redGreen.toFixed(1)}`);
      }
    }
  }
  assert.deepEqual(failures, []);
});

test('Bản màn hình đúng bảng 4.3 của guide-008, với màu phụ và nổi bật đã chỉnh cho tách nhau', () => {
  const table = {
    editorial: '#f7f2e6 #fffdf8 #f2ead8 #2a231a #635648 #8a2a1f #22605b',
    modern: '#09090b #141418 #1e1e24 #f4f4f5 #a1a1aa #38bdf8 #9e84ff #f59e0b',
    blueprint: '#0a1628 #11223d #172e52 #f8fafc #94a3b8 #38bdf8 #c7cfff #fcb700',
    chalkboard: '#14261c #1b3326 #234231 #f7f4e9 #a6bfb0 #facc15 #68fa8b #ff77d1',
  };
  for (const id of CANONICAL_THEME_IDS) {
    const c = THEME_SOURCES[id].editions.screen.colors;
    const row = [c.background, c.surface, c.surfaceElevated, c.textPrimary, c.textSecondary, c.accent, c.secondary];
    if (id !== 'editorial') row.push(c.highlight);
    assert.equal(row.join(' '), table[id]);
  }
});

test('Mỗi theme một cá tính: phông, góc, nét và nền không trùng nhau', () => {
  const sources = CANONICAL_THEME_IDS.map((id) => THEME_SOURCES[id]);
  const distinct = (pick: (source: (typeof sources)[number]) => unknown) =>
    new Set(sources.map((source) => JSON.stringify(pick(source)))).size;
  assert.equal(distinct((source) => source.fonts.display), 4);
  assert.equal(distinct((source) => source.radius), 4);
  assert.equal(distinct((source) => source.stroke), 4);
  assert.equal(distinct((source) => source.texture), 4);
  for (const edition of READING_MODES) {
    assert.equal(new Set(CANONICAL_THEME_IDS.map((id) => resolveTheme(id, edition, 'book').colors.background)).size, 4);
  }
});

test('Khai báo tinh chỉnh của ba studio nằm trong giới hạn', () => {
  assert.deepEqual(validateMediumTuning(MEDIUM_TUNINGS.video), []);
  assert.deepEqual(validateMediumTuning(MEDIUM_TUNINGS.slide), []);
  assert.deepEqual(validateMediumTuning(MEDIUM_TUNINGS.book), []);
});

test('Phông của theme có gói trong kho và phủ đủ ba danh sách phông', () => {
  const manifest = JSON.parse(
    readFileSync(new URL('../../mdx-book-studio/package.json', import.meta.url), 'utf8'),
  ) as { dependencies: Record<string, string> };
  for (const id of CANONICAL_THEME_IDS) {
    const { display, displayWeight, body, mono, faces } = THEME_SOURCES[id].fonts;
    const has = (stack: string, weight: number, style = 'normal') =>
      faces.some((face) => stack.startsWith(`"${face.family}"`) && face.weight === weight && face.style === style);
    assert.ok(has(display, displayWeight), `${id}: tiêu đề`);
    for (const weight of [400, 600]) {
      assert.ok(has(body, weight) && has(body, weight, 'italic'), `${id}: thân ${weight}`);
      assert.ok(has(mono, weight), `${id}: mã ${weight}`);
    }
    for (const { css, weight, style } of faces) {
      assert.ok(css.endsWith(`/${weight}${style === 'italic' ? '-italic' : ''}.css`), css);
      const name = css.split('/').slice(0, 2).join('/');
      assert.ok(name in manifest.dependencies, `${id}: thiếu gói ${name}`);
    }
  }
});
