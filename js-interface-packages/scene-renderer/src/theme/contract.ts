/**
 * Hợp đồng theme của hệ interface (guide-008, mục 4).
 *
 * Tầng 1 — bản sắc: `ThemeSource`, chỉ có một nơi giữ giá trị.
 * Tầng 2 — tinh chỉnh theo phương tiện: `MediumTuning`, mỗi dòng phải có lý do.
 * Tệp này chỉ có kiểu, tên vai trò và phép kiểm; không chứa mã màu.
 */
import { contrastRatio } from 'fastcalc/themes';
import { CANONICAL_THEME_IDS } from '../types.js';
import type { CanonicalThemeId, InterfaceMedium } from '../types.js';

export { CANONICAL_THEME_IDS };
export type { CanonicalThemeId, InterfaceMedium };

/** Một lỗi hợp đồng: `path` là đường dẫn tới trường sai, `message` là câu tiếng Việt cho người dùng. */
export interface ContractIssue {
  readonly path: string;
  readonly message: string;
}

/** Theme mở app ở cả ba studio (guide-008, D3). */
export const DEFAULT_THEME_ID: CanonicalThemeId = 'editorial';

// ── Vai trò màu ──────────────────────────────────────────────────────────

/** Màu đặc, viết đủ `#rrggbb` để đo được tương phản. */
export type HexColor = `#${string}`;
/** Màu có thể trong suốt: chỉ dùng cho nền nhạt, viền và lưới. */
export type LayerColor = HexColor | `rgba(${string})`;

/** Năm sắc thái ngữ nghĩa, giống nhau ở mọi thành phần. */
export const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type Tone = (typeof TONES)[number];

export interface ToneColors {
  /** Chữ, biểu tượng và nét của sắc thái. */
  readonly ink: HexColor;
  /** Nền nhạt của khối mang sắc thái. */
  readonly soft: LayerColor;
  readonly border: LayerColor;
}

/** Sáu màu chuỗi dữ liệu, dùng theo thứ tự. Quá sáu chuỗi thì gộp nhóm hoặc chia hình, không lặp màu. */
export type SeriesColors = readonly [HexColor, HexColor, HexColor, HexColor, HexColor, HexColor];

export interface ThemeColors {
  readonly background: HexColor;
  readonly surface: HexColor;
  readonly surfaceElevated: HexColor;
  readonly surfaceOverlay: LayerColor;
  readonly scrim: HexColor;
  readonly codeBackground: HexColor;
  readonly textPrimary: HexColor;
  readonly textSecondary: HexColor;
  readonly textOnAccent: HexColor;
  readonly accent: HexColor;
  readonly accentSoft: LayerColor;
  readonly secondary: HexColor;
  readonly highlight: HexColor;
  readonly highlightSoft: LayerColor;
  readonly border: LayerColor;
  readonly borderSubtle: LayerColor;
  readonly borderStrong: HexColor;
  readonly grid: LayerColor;
  readonly axis: HexColor;
  readonly halo: HexColor;
  readonly series: SeriesColors;
  readonly tones: Readonly<Record<Tone, ToneColors>>;
}

export type ThemeColorRole = keyof ThemeColors;
/** Vai trò chỉ có một màu, tức là trừ `series` và `tones`. */
export type FlatColorRole = Exclude<ThemeColorRole, 'series' | 'tones'>;

export interface ColorRoleDoc {
  readonly labelVi: string;
  readonly usageVi: string;
}

/** Từ điển vai trò màu. Component hỏi theo tên ở đây, không hỏi theo mã màu. */
export const THEME_COLOR_ROLES: Readonly<Record<ThemeColorRole, ColorRoleDoc>> = {
  background: { labelVi: 'Nền', usageVi: 'Nền của khung hình, slide hoặc trang' },
  surface: { labelVi: 'Thẻ', usageVi: 'Nền thẻ và vùng vẽ đặt trên nền' },
  surfaceElevated: { labelVi: 'Thẻ nổi', usageVi: 'Hộp chú thích, đầu bảng, đầu khối mã' },
  surfaceOverlay: { labelVi: 'Lớp phủ', usageVi: 'Nền bảng nổi hoặc nhãn đè lên nội dung' },
  scrim: { labelVi: 'Màn tối', usageVi: 'Làm lùi phần xung quanh tiêu điểm; màu gốc của bóng và viền tối, dùng kèm độ trong suốt' },
  codeBackground: { labelVi: 'Nền mã', usageVi: 'Nền khối mã và mã trong dòng' },
  textPrimary: { labelVi: 'Chữ chính', usageVi: 'Tiêu đề, thân bài, công thức' },
  textSecondary: { labelVi: 'Chữ phụ', usageVi: 'Phụ đề, chú thích, nhãn trục' },
  textOnAccent: { labelVi: 'Chữ trên nhấn', usageVi: 'Chữ đặt trên nền màu nhấn chính' },
  accent: { labelVi: 'Nhấn chính', usageVi: 'Điểm nhấn duy nhất của khung; liên kết, nét chính' },
  accentSoft: { labelVi: 'Nhấn chính nhạt', usageVi: 'Nền nhạt của phần đang được nhấn' },
  secondary: { labelVi: 'Nhấn phụ', usageVi: 'Đối tượng thứ hai cần phân biệt với nhấn chính' },
  highlight: { labelVi: 'Nổi bật', usageVi: 'Nét hoặc chữ lớn đánh dấu điểm đặc biệt; không dùng cho chữ nhỏ' },
  highlightSoft: { labelVi: 'Nền bút dạ', usageVi: 'Nền tô chữ như bút dạ, kết quả tìm kiếm' },
  border: { labelVi: 'Viền', usageVi: 'Viền thẻ, bảng' },
  borderSubtle: { labelVi: 'Viền nhạt', usageVi: 'Đường chia bên trong thẻ' },
  borderStrong: { labelVi: 'Viền rõ', usageVi: 'Viền ô nhập, nút và ranh giới cần nhìn thấy' },
  grid: { labelVi: 'Lưới', usageVi: 'Lưới nền của biểu đồ và mặt phẳng tọa độ' },
  axis: { labelVi: 'Trục', usageVi: 'Trục, vạch chia, đường dẫn' },
  halo: { labelVi: 'Viền tách chữ', usageVi: 'Viền quanh nhãn để nét vẽ không cắt qua chữ' },
  series: { labelVi: 'Màu chuỗi dữ liệu', usageVi: 'Phân biệt các chuỗi, dùng theo thứ tự' },
  tones: { labelVi: 'Sắc thái', usageVi: 'Trung tính, thông tin, đạt, lưu ý, nguy hiểm' },
};

/** Loại mẩu mã lập trình → vai trò màu có sẵn. Tô mã không có bảng màu riêng. */
export const SYNTAX_COLORS = {
  plain: 'textPrimary',
  keyword: 'accent',
  string: 'tones.success',
  number: 'tones.warning',
  comment: 'textSecondary',
  type: 'secondary',
  function: 'tones.info',
  operator: 'textSecondary',
  punctuation: 'textSecondary',
} as const satisfies Readonly<Record<string, FlatColorRole | `tones.${Tone}`>>;
export type SyntaxToken = keyof typeof SYNTAX_COLORS;

export function resolveSyntaxColor(colors: ThemeColors, token: SyntaxToken): HexColor {
  const role = SYNTAX_COLORS[token];
  switch (role) {
    case 'tones.success':
      return colors.tones.success.ink;
    case 'tones.warning':
      return colors.tones.warning.ink;
    case 'tones.info':
      return colors.tones.info.ink;
    default:
      return colors[role];
  }
}

const toKebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** Tên biến CSS của một vai trò; ba studio và hình chuyên ngành dùng chung tên này. */
export function themeCssVar(role: FlatColorRole): `--theme-${string}` {
  return `--theme-${toKebab(role)}`;
}

/** Trải bảng màu thành biến CSS: `--theme-accent`, `--theme-series-1`, `--theme-tone-info-ink`… */
export function buildThemeCssVars(colors: ThemeColors): Readonly<Record<`--theme-${string}`, string>> {
  const vars: Record<`--theme-${string}`, string> = {};
  for (const role of Object.keys(THEME_COLOR_ROLES) as ThemeColorRole[]) {
    if (role !== 'series' && role !== 'tones') vars[themeCssVar(role)] = colors[role];
  }
  colors.series.forEach((color, index) => {
    vars[`--theme-series-${index + 1}`] = color;
  });
  for (const tone of TONES) {
    vars[`--theme-tone-${tone}-ink`] = colors.tones[tone].ink;
    vars[`--theme-tone-${tone}-soft`] = colors.tones[tone].soft;
    vars[`--theme-tone-${tone}-border`] = colors.tones[tone].border;
  }
  return vars;
}

// ── Nguồn theme ──────────────────────────────────────────────────────────

export const THEME_EDITIONS = ['screen', 'paper'] as const;
export type ThemeEditionId = (typeof THEME_EDITIONS)[number];

export interface ThemeEdition<TMode extends 'light' | 'dark' = 'light' | 'dark'> {
  readonly mode: TMode;
  readonly colors: ThemeColors;
}

/** Bốn cấp chữ có giãn dòng và khoảng cách chữ riêng. */
export interface TextRhythm<T> {
  readonly display: T;
  readonly heading: T;
  readonly body: T;
  readonly code: T;
}

/** Kiểu đọc phụ của sách. Chỉ ghi vai trò đổi so với bản gốc `base`. */
export interface ReadingVariant {
  readonly base: ThemeEditionId;
  /** Ghi riêng vì có thể khác bản gốc: Editorial có màn hình sáng nhưng đêm phải tối. */
  readonly mode: 'light' | 'dark';
  readonly colors: Partial<ThemeColors>;
}

/**
 * Một kiểu chữ mà theme cần có sẵn trong kho, không tải từ mạng.
 * `document.fonts.load` nhận được từ `family`, `weight`, `style`; `css` là tệp khai `@font-face` để studio import.
 */
export interface ThemeFontFace {
  readonly family: string;
  readonly weight: number;
  readonly style: 'normal' | 'italic';
  readonly css: `@fontsource/${string}.css`;
}

/** Hai bản của theme và hai kiểu đọc phụ; sepia và đêm chỉ có ở sách. */
export const READING_MODES = [...THEME_EDITIONS, 'sepia', 'night'] as const;
export type ReadingMode = (typeof READING_MODES)[number];

export interface ThemeSource {
  readonly id: CanonicalThemeId;
  readonly labelVi: string;
  /** Tinh thần của theme trong một câu. */
  readonly spiritVi: string;
  /** Danh sách phông CSS đầy đủ, có phông dự phòng đủ dấu tiếng Việt. */
  readonly fonts: {
    readonly display: string;
    /** Độ đậm có thật của phông tiêu đề, để trình duyệt không tự làm đậm giả. */
    readonly displayWeight: number;
    readonly body: string;
    readonly mono: string;
    /** Đủ mọi kiểu chữ của ba danh sách trên; studio chỉ dùng độ đậm có ở đây. */
    readonly faces: readonly ThemeFontFace[];
  };
  readonly letterSpacing: TextRhythm<string>;
  /** Bo góc, đơn vị px. */
  readonly radius: { readonly sm: number; readonly md: number; readonly lg: number };
  /** Độ dày nét chuẩn (hệ số 1,0) trên khung vẽ rộng 640, đơn vị px. */
  readonly stroke: {
    readonly grid: number;
    readonly axis: number;
    readonly primary: number;
    readonly emphasis: number;
    readonly cap: 'round' | 'butt';
    readonly borderStyle: 'solid' | 'dashed';
  };
  readonly texture: 'none' | 'paper' | 'grid' | 'chalk';
  /** Phông, góc và nét nằm ngoài hai bản, nên bản giấy luôn giữ bản sắc của bản màn hình. */
  readonly editions: {
    readonly screen: ThemeEdition;
    readonly paper: ThemeEdition<'light'>;
  };
  readonly readingVariants: { readonly sepia: ReadingVariant; readonly night: ReadingVariant };
}

export type ThemeSources = {
  readonly [Id in CanonicalThemeId]: ThemeSource & { readonly id: Id };
};

/** Thang khoảng cách dùng chung (guide-008, LAY-3), đơn vị px. */
export const SPACING_STEPS = [4, 8, 12, 16, 24, 32, 48, 64] as const;
export type SpacingStep = (typeof SPACING_STEPS)[number];

// ── Tương phản ───────────────────────────────────────────────────────────

const HEX_PATTERN = /^#[0-9a-f]{6}$/i;
const LAYER_PATTERN = /^(#[0-9a-f]{6}|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(0|1|0?\.\d+|1\.0+)\s*\))$/i;
const LAYER_ROLES: readonly FlatColorRole[] = [
  'surfaceOverlay',
  'accentSoft',
  'highlightSoft',
  'border',
  'borderSubtle',
  'grid',
];
const BACKDROPS = ['background', 'surface', 'surfaceElevated', 'codeBackground'] as const;

/** Mức tương phản tối thiểu với mọi lớp nền (THM-4): chữ 4,5; nét và chữ lớn 3,0. */
export const MIN_TEXT_CONTRAST = 4.5;
export const MIN_GRAPHIC_CONTRAST = 3;
const TEXT_ROLES = ['textPrimary', 'textSecondary', 'accent', 'secondary'] as const;
const SOFT_ROLES = ['accentSoft', 'highlightSoft'] as const;
const GRAPHIC_ROLES = ['highlight', 'borderStrong', 'axis'] as const;

/** Trộn màu nhạt có độ trong suốt lên nền đặc để đo tương phản đúng như mắt thấy. */
export function blendOver(layer: string, back: string): string {
  if (!layer.startsWith('rgba(')) return layer;
  const [red, green, blue, alpha] = layer.slice(5, -1).split(',').map(Number);
  const mixed = [red, green, blue].map((channel, index) => {
    const under = parseInt(back.slice(1 + index * 2, 3 + index * 2), 16);
    return Math.round(channel * alpha + under * (1 - alpha));
  });
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

/** Kiểm định dạng và tương phản của một bảng màu. Danh sách rỗng nghĩa là đạt. */
export function validateThemeColors(colors: ThemeColors, path = 'colors'): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const checkFormat = (value: string, at: string, layer: boolean) => {
    if ((layer ? LAYER_PATTERN : HEX_PATTERN).test(value)) return true;
    issues.push({
      path: at,
      message: layer
        ? `"${value}" phải là #rrggbb hoặc rgba(r, g, b, a).`
        : `"${value}" phải là màu đặc dạng #rrggbb.`,
    });
    return false;
  };
  const checkContrast = (ink: string, back: string, min: number, at: string, backName: string) => {
    if (!HEX_PATTERN.test(ink) || !HEX_PATTERN.test(back)) return;
    const ratio = contrastRatio(ink, back);
    if (ratio < min) {
      issues.push({ path: at, message: `Tương phản ${ratio.toFixed(2)} với ${backName}, cần từ ${min}.` });
    }
  };
  const checkOnBackdrops = (ink: string, min: number, at: string) => {
    for (const back of BACKDROPS) checkContrast(ink, colors[back], min, at, back);
  };

  /** Mọi màu chữ đặt trên một nền nhạt, nền nhạt đặt trên từng lớp nền. */
  const inks = [
    ...TEXT_ROLES.map((role) => [role, colors[role]] as const),
    ...TONES.map((tone) => [`tones.${tone}.ink`, colors.tones[tone].ink] as const),
  ];
  const checkOnSoft = (soft: string, at: string) => {
    if (!LAYER_PATTERN.test(soft)) return;
    for (const back of BACKDROPS) {
      if (!HEX_PATTERN.test(colors[back])) continue;
      for (const [name, ink] of inks) {
        checkContrast(ink, blendOver(soft, colors[back]), MIN_TEXT_CONTRAST, at, `${name} khi đặt trên ${back}`);
      }
    }
  };

  for (const role of Object.keys(THEME_COLOR_ROLES) as ThemeColorRole[]) {
    if (role === 'series' || role === 'tones') continue;
    checkFormat(colors[role], `${path}.${role}`, LAYER_ROLES.includes(role));
  }
  for (const role of TEXT_ROLES) checkOnBackdrops(colors[role], MIN_TEXT_CONTRAST, `${path}.${role}`);
  for (const role of GRAPHIC_ROLES) checkOnBackdrops(colors[role], MIN_GRAPHIC_CONTRAST, `${path}.${role}`);
  checkContrast(colors.textOnAccent, colors.accent, MIN_TEXT_CONTRAST, `${path}.textOnAccent`, 'accent');
  for (const role of SOFT_ROLES) checkOnSoft(colors[role], `${path}.${role}`);

  colors.series.forEach((color, index) => {
    const at = `${path}.series[${index}]`;
    checkFormat(color, at, false);
    checkOnBackdrops(color, MIN_GRAPHIC_CONTRAST, at);
    if (colors.series.indexOf(color) !== index) issues.push({ path: at, message: `Màu "${color}" bị lặp.` });
  });
  for (const tone of TONES) {
    const at = `${path}.tones.${tone}`;
    checkFormat(colors.tones[tone].ink, `${at}.ink`, false);
    checkFormat(colors.tones[tone].soft, `${at}.soft`, true);
    checkFormat(colors.tones[tone].border, `${at}.border`, true);
    checkOnBackdrops(colors.tones[tone].ink, MIN_TEXT_CONTRAST, `${at}.ink`);
    checkOnSoft(colors.tones[tone].soft, `${at}.soft`);
  }
  return issues;
}

/** Kiểm cả hai bản và hai kiểu đọc của một theme. */
export function validateThemeSource(source: ThemeSource): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  for (const edition of THEME_EDITIONS) {
    issues.push(...validateThemeColors(source.editions[edition].colors, `${source.id}.${edition}`));
  }
  for (const id of ['sepia', 'night'] as const) {
    const variant = source.readingVariants[id];
    const colors = { ...source.editions[variant.base].colors, ...variant.colors };
    issues.push(...validateThemeColors(colors, `${source.id}.${id}`));
  }
  return issues;
}

// ── Tinh chỉnh theo phương tiện ──────────────────────────────────────────

export interface TextSizes {
  readonly display: number;
  readonly title: number;
  readonly subtitle: number;
  readonly body: number;
  readonly label: number;
  readonly caption: number;
  readonly figureLabel: number;
  readonly code: number;
}

export type EffectLevel = 'none' | 'subtle' | 'restrained';
export type MotionDriver = 'frame' | 'step' | 'interaction';


/** Toàn bộ những gì một studio được chỉnh. Không có màu, phông hay tên theme. */
export interface TuningValues {
  /** Cỡ chữ, đơn vị px trên khung chuẩn của phương tiện. */
  readonly textSizes: TextSizes;
  readonly lineHeights: TextRhythm<number>;
  /** Bề rộng dòng tối đa, tính bằng ký tự. */
  readonly measureCh: number;
  /** Hệ số nhân độ dày nét chuẩn của theme. */
  readonly strokeMultiplier: number;
  /** Hệ số nhân khoảng cách: nhỏ hơn 1 là dày hơn. Kết quả được đưa về bậc gần nhất của `SPACING_STEPS`. */
  readonly density: number;
  readonly shadow: EffectLevel;
  readonly glow: EffectLevel;
  readonly grain: EffectLevel;
  readonly motion: { readonly driver: MotionDriver; readonly tempo: number };
  /** Các bản người đọc được chọn. Chỉ MDX-Book được khai báo. */
  readonly readingModes: readonly ReadingMode[];
}
export type TuningKey = keyof TuningValues;

export interface Tuned<T> {
  readonly value: T;
  readonly reasonVi: string;
}

type TuningKeyFor<M extends InterfaceMedium> = M extends 'book' ? TuningKey : Exclude<TuningKey, 'readingModes'>;

export type TuningEntries<M extends InterfaceMedium> = {
  readonly [K in TuningKeyFor<M>]?: Tuned<TuningValues[K]>;
};

/** Khai báo tinh chỉnh của một studio. Mục không khai báo thì giữ đúng giá trị gốc. */
export interface MediumTuning<M extends InterfaceMedium = InterfaceMedium> {
  readonly medium: M;
  readonly all: TuningEntries<M>;
  /** Chỉnh thêm cho riêng một theme; ghi đè mục cùng tên trong `all`. */
  readonly byTheme?: Partial<Readonly<Record<CanonicalThemeId, TuningEntries<M>>>>;
}

export interface MediumTuningLimits {
  /** Cỡ chữ nhỏ nhất, px. */
  readonly minTextPx: { readonly body: number; readonly caption: number; readonly figureLabel: number };
  readonly strokeMultiplier: readonly [min: number, max: number];
  readonly maxEffect: EffectLevel;
  readonly motionDriver: MotionDriver;
}

/** Giới hạn tinh chỉnh (guide-008, bảng 4.4). */
export const MEDIUM_TUNING_LIMITS: Readonly<Record<InterfaceMedium, MediumTuningLimits>> = {
  video: {
    minTextPx: { body: 24, caption: 18, figureLabel: 16 },
    strokeMultiplier: [1.15, 1.2],
    maxEffect: 'restrained',
    motionDriver: 'frame',
  },
  slide: {
    minTextPx: { body: 18, caption: 14, figureLabel: 12 },
    strokeMultiplier: [1, 1],
    maxEffect: 'subtle',
    motionDriver: 'step',
  },
  book: {
    minTextPx: { body: 15, caption: 12, figureLabel: 11 },
    strokeMultiplier: [0.85, 1],
    maxEffect: 'none',
    motionDriver: 'interaction',
  },
};

const TUNING_KEYS: Readonly<Record<TuningKey, true>> = {
  textSizes: true,
  lineHeights: true,
  measureCh: true,
  strokeMultiplier: true,
  density: true,
  shadow: true,
  glow: true,
  grain: true,
  motion: true,
  readingModes: true,
};
const EFFECT_ORDER: readonly EffectLevel[] = ['none', 'subtle', 'restrained'];

/** Kiểm khai báo tinh chỉnh: đúng mục cho phép, có lý do, nằm trong giới hạn của phương tiện. */
export function validateMediumTuning<M extends InterfaceMedium>(
  tuning: MediumTuning<M>,
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const limits = MEDIUM_TUNING_LIMITS[tuning.medium];

  const checkEntries = (entries: TuningEntries<M>, path: string) => {
    for (const [key, entry] of Object.entries(entries) as [string, Tuned<unknown> | undefined][]) {
      if (!Object.hasOwn(TUNING_KEYS, key) || (key === 'readingModes' && tuning.medium !== 'book')) {
        issues.push({ path: `${path}.${key}`, message: `Không được tinh chỉnh "${key}" ở ${tuning.medium}.` });
      } else if (!entry?.reasonVi?.trim()) {
        issues.push({ path: `${path}.${key}.reasonVi`, message: 'Thiếu lý do tinh chỉnh.' });
      }
    }
    const values = entries as TuningEntries<'book'>;
    const sizes = values.textSizes?.value;
    if (sizes) {
      for (const [name, size] of Object.entries(sizes)) {
        const floor =
          name === 'figureLabel'
            ? limits.minTextPx.figureLabel
            : name === 'caption' || name === 'label' || name === 'code'
              ? limits.minTextPx.caption
              : limits.minTextPx.body;
        if (!(size >= floor)) {
          issues.push({ path: `${path}.textSizes.${name}`, message: `Cỡ chữ ${size}px, cần từ ${floor}px.` });
        }
      }
    }
    for (const key of ['shadow', 'glow', 'grain'] as const) {
      const level = values[key]?.value;
      if (level && EFFECT_ORDER.indexOf(level) > EFFECT_ORDER.indexOf(limits.maxEffect)) {
        issues.push({ path: `${path}.${key}`, message: `Mức "${level}" vượt mức cho phép "${limits.maxEffect}".` });
      }
    }
    const driver = values.motion?.value.driver;
    if (driver && driver !== limits.motionDriver) {
      issues.push({ path: `${path}.motion.driver`, message: `Chuyển động phải theo "${limits.motionDriver}".` });
    }
  };

  const [minStroke, maxStroke] = limits.strokeMultiplier;
  const checkStroke = (value: number, path: string) => {
    if (!(value >= minStroke && value <= maxStroke)) {
      issues.push({
        path: `${path}.strokeMultiplier`,
        message: `Hệ số nét ${value}, cần trong khoảng ${minStroke} đến ${maxStroke}.`,
      });
    }
  };

  checkEntries(tuning.all, 'all');
  // Không khai báo nghĩa là giữ nét gốc, tức hệ số 1.
  checkStroke((tuning.all as TuningEntries<'video'>).strokeMultiplier?.value ?? 1, 'all');
  for (const [themeId, entries] of Object.entries(tuning.byTheme ?? {}) as [string, TuningEntries<M>][]) {
    checkEntries(entries, `byTheme.${themeId}`);
    const stroke = (entries as TuningEntries<'video'>).strokeMultiplier;
    if (stroke) checkStroke(stroke.value, `byTheme.${themeId}`);
  }
  return issues;
}
