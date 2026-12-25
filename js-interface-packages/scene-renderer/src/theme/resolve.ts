import { SPACING_STEPS, buildThemeCssVars, THEME_EDITIONS } from './contract.js';
import type {
  CanonicalThemeId,
  HexColor,
  InterfaceMedium,
  LayerColor,
  ReadingMode,
  SpacingStep,
  TextRhythm,
  ThemeColors,
  ThemeEditionId,
  ThemeSource,
  Tuned,
  TuningEntries,
  TuningValues,
} from './contract.js';
import { THEME_SOURCES } from './sources/index.js';
import { MEDIUM_TUNINGS, baseTuning } from './tuning.js';

/** Theme đã chọn bản và áp tinh chỉnh của phương tiện: component chỉ cần đọc. */
export interface ResolvedTheme extends Omit<TuningValues, 'strokeMultiplier' | 'density'> {
  readonly id: CanonicalThemeId;
  readonly labelVi: string;
  readonly edition: ReadingMode;
  readonly medium: InterfaceMedium;
  /** Dùng cho `color-scheme`; không dùng để tự chọn màu. */
  readonly mode: 'light' | 'dark';
  readonly colors: ThemeColors;
  readonly fonts: ThemeSource['fonts'];
  readonly letterSpacing: TextRhythm<string>;
  readonly radius: ThemeSource['radius'];
  /** Độ dày nét đã nhân hệ số của phương tiện. */
  readonly stroke: ThemeSource['stroke'];
  readonly texture: ThemeSource['texture'];
  /** Khoảng cách theo bậc, đã nhân mật độ và vẫn nằm trên thang 4–64. */
  readonly spacing: Readonly<Record<SpacingStep, number>>;
}

const isEdition = (mode: ReadingMode): mode is ThemeEditionId =>
  (THEME_EDITIONS as readonly string[]).includes(mode);

function pickColors(source: ThemeSource, edition: ReadingMode): Pick<ResolvedTheme, 'mode' | 'colors'> {
  if (isEdition(edition)) return source.editions[edition];
  const variant = source.readingVariants[edition];
  return { mode: variant.mode, colors: { ...source.editions[variant.base].colors, ...variant.colors } };
}

function pickTuning(id: CanonicalThemeId, medium: InterfaceMedium): TuningValues {
  const tuning = MEDIUM_TUNINGS[medium];
  const declared = { ...tuning.all, ...tuning.byTheme?.[id] } as TuningEntries<'book'>;
  const values = Object.entries(declared).map(([key, entry]) => [key, (entry as Tuned<unknown>).value]);
  return { ...baseTuning(medium), ...Object.fromEntries(values) };
}

const round = (value: number) => Math.round(value * 100) / 100;

const nearestStep = (value: number) =>
  SPACING_STEPS.reduce((best, step) => (Math.abs(step - value) < Math.abs(best - value) ? step : best));

const cache = new Map<string, ResolvedTheme>();

/**
 * Lấy theme theo (mã, bản, phương tiện). Cùng tham số trả về cùng một đối tượng.
 * Mã lạ, hoặc bản mà phương tiện không có, là lỗi; không tự đổi sang theme khác.
 */
export function resolveTheme(id: CanonicalThemeId, edition: ReadingMode, medium: InterfaceMedium): ResolvedTheme {
  const key = `${id}/${edition}/${medium}`;
  const cached = cache.get(key);
  if (cached) return cached;

  if (!Object.hasOwn(THEME_SOURCES, id)) throw new Error(`Không có theme "${id}".`);
  if (!Object.hasOwn(MEDIUM_TUNINGS, medium)) throw new Error(`Không có phương tiện "${medium}".`);
  const source: ThemeSource = THEME_SOURCES[id];
  const { strokeMultiplier, density, ...tuning } = pickTuning(id, medium);
  if (!tuning.readingModes.includes(edition)) {
    throw new Error(`Bản "${edition}" không dùng được ở ${medium}; chọn một trong: ${tuning.readingModes.join(', ')}.`);
  }

  const { grid, axis, primary, emphasis, cap, borderStyle } = source.stroke;
  const theme: ResolvedTheme = {
    id,
    labelVi: source.labelVi,
    edition,
    medium,
    ...pickColors(source, edition),
    fonts: source.fonts,
    letterSpacing: source.letterSpacing,
    radius: source.radius,
    stroke: {
      grid: round(grid * strokeMultiplier),
      axis: round(axis * strokeMultiplier),
      primary: round(primary * strokeMultiplier),
      emphasis: round(emphasis * strokeMultiplier),
      cap,
      borderStyle,
    },
    texture: source.texture,
    spacing: Object.fromEntries(
      SPACING_STEPS.map((step) => [step, nearestStep(step * density)]),
    ) as Record<SpacingStep, number>,
    ...tuning,
  };
  cache.set(key, theme);
  return theme;
}

/** Màu đặc thêm độ trong suốt, ví dụ bóng và màn tối từ vai trò `scrim`. */
export function withAlpha(color: HexColor, alpha: number): LayerColor {
  const [red, green, blue] = [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export type ThemeCssVars = Readonly<Record<`--theme-${string}`, string>>;

/** Mọi biến CSS của theme đã áp tinh chỉnh; gắn được thẳng vào `style` của React. */
export function themeCssVars(theme: ResolvedTheme): ThemeCssVars {
  const vars: Record<`--theme-${string}`, string> = {
    ...buildThemeCssVars(theme.colors),
    '--theme-font-display': theme.fonts.display,
    '--theme-font-display-weight': String(theme.fonts.displayWeight),
    '--theme-font-body': theme.fonts.body,
    '--theme-font-mono': theme.fonts.mono,
    '--theme-border-style': theme.stroke.borderStyle,
    '--theme-stroke-cap': theme.stroke.cap,
    '--theme-measure': `${theme.measureCh}ch`,
  };
  for (const name of ['grid', 'axis', 'primary', 'emphasis'] as const) {
    vars[`--theme-stroke-${name}`] = `${theme.stroke[name]}px`;
  }
  for (const [name, px] of Object.entries(theme.radius)) vars[`--theme-radius-${name}`] = `${px}px`;
  for (const [step, px] of Object.entries(theme.spacing)) vars[`--theme-space-${step}`] = `${px}px`;
  for (const [name, px] of Object.entries(theme.textSizes)) {
    vars[`--theme-size-${name === 'figureLabel' ? 'figure-label' : name}`] = `${px}px`;
  }
  for (const [name, value] of Object.entries(theme.lineHeights)) vars[`--theme-line-height-${name}`] = String(value);
  for (const [name, value] of Object.entries(theme.letterSpacing)) vars[`--theme-letter-spacing-${name}`] = value;
  return vars;
}

/** Một khối CSS hoàn chỉnh, cho nơi cần chuỗi thay vì `style`: tệp CSS sinh sẵn, `<style>` ở máy chủ, `@media print`. */
export function themeCssRule(selector: string, theme: ResolvedTheme): string {
  const lines = Object.entries(themeCssVars(theme)).map(([name, value]) => `  ${name}: ${value};`);
  return `${selector} {\n  color-scheme: ${theme.mode};\n${lines.join('\n')}\n}`;
}
