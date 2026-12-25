import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import type { ThemeId, ThemeSpec } from '../types/index.js';

export const THEME_IDS: readonly ThemeId[] = deepFreeze([
  'sgk-vietnam',
  'nordic-textbook',
  'ams-classic',
  'swiss-editorial',
  'architect-sketch',
  'manuscript-parchment',
  'exam-universal',
  'blueprint-cad',
  'chalkboard-atelier',
  'cinema-dark',
  'obsidian-glass',
  'risograph-studio',
] as const);

const THEME_ID_SET = new Set<string>(THEME_IDS);

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && THEME_ID_SET.has(value);
}

function parseHexColor(hex: string): readonly [number, number, number] {
  const cleaned = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(cleaned)) {
    throw new FastAppliedChemistryError(
      'PARSE_ERROR',
      'contrastRatio',
      `Mã màu hex không hợp lệ: "${hex}".`,
      { field: 'color', received: hex }
    );
  }
  const full =
    cleaned.length === 3
      ? `${cleaned[0]}${cleaned[0]}${cleaned[1]}${cleaned[1]}${cleaned[2]}${cleaned[2]}`
      : cleaned;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  return [r, g, b];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHexColor(hex);
  const toLin = (c: number): number =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

/**
 * Computes WCAG 2.1 contrast ratio between two hex colors (range 1..21).
 */
export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = relativeLuminance(foregroundHex);
  const l2 = relativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function isWcagAA(foregroundHex: string, backgroundHex: string, largeText = false): boolean {
  return contrastRatio(foregroundHex, backgroundHex) >= (largeText ? 3.0 : 4.5);
}

const RAW_THEME_SPECS: Record<ThemeId, ThemeSpec> = {
  'sgk-vietnam': {
    id: 'sgk-vietnam',
    meta: {
      name: 'SGK Việt Nam',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'book',
    },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#E2E8F0',
      axis: '#334155',
      ink: '#0F172A',
      primary: '#1D4ED8',
      secondary: '#0F766E',
      accent: '#C2410C',
      highlight: '#B45309',
      muted: '#475569',
      series: ['#1D4ED8', '#C2410C', '#0F766E', '#7C3AED', '#B45309', '#BE123C'],
    },
  },
  'nordic-textbook': {
    id: 'nordic-textbook',
    meta: {
      name: 'Nordic Textbook',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'book',
    },
    showBackground: true,
    slots: {
      canvas: '#F8FAFC',
      grid: '#DCE4EE',
      axis: '#3B4C63',
      ink: '#132030',
      primary: '#2563EB',
      secondary: '#0D9488',
      accent: '#D97706',
      highlight: '#DC2626',
      muted: '#52637A',
      series: ['#2563EB', '#0D9488', '#D97706', '#6D28D9', '#DC2626', '#0369A1'],
    },
  },
  'ams-classic': {
    id: 'ams-classic',
    meta: {
      name: 'AMS Classic',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'book',
    },
    showBackground: true,
    slots: {
      canvas: '#FFFEFA',
      grid: '#E5E7EB',
      axis: '#1F2937',
      ink: '#111827',
      primary: '#1E3A8A',
      secondary: '#166534',
      accent: '#991B1B',
      highlight: '#92400E',
      muted: '#4B5563',
      series: ['#1E3A8A', '#991B1B', '#166534', '#6B21A8', '#92400E', '#155E75'],
    },
  },
  'swiss-editorial': {
    id: 'swiss-editorial',
    meta: {
      name: 'Swiss Editorial',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'editorial',
    },
    showBackground: true,
    slots: {
      canvas: '#FAFAFA',
      grid: '#E4E4E7',
      axis: '#27272A',
      ink: '#09090B',
      primary: '#DC2626',
      secondary: '#1D4ED8',
      accent: '#047857',
      highlight: '#B45309',
      muted: '#52525B',
      series: ['#DC2626', '#1D4ED8', '#047857', '#B45309', '#6D28D9', '#0E7490'],
    },
  },
  'architect-sketch': {
    id: 'architect-sketch',
    meta: {
      name: 'Architect Sketch',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'technical',
    },
    showBackground: true,
    slots: {
      canvas: '#F6F7F5',
      grid: '#D9DDD6',
      axis: '#2D3732',
      ink: '#1A211E',
      primary: '#1F5C4A',
      secondary: '#2B5B84',
      accent: '#A64B2A',
      highlight: '#8F621B',
      muted: '#4E5B54',
      series: ['#1F5C4A', '#A64B2A', '#2B5B84', '#8F621B', '#6A4C93', '#3D7068'],
    },
  },
  'manuscript-parchment': {
    id: 'manuscript-parchment',
    meta: {
      name: 'Manuscript Parchment',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'editorial',
    },
    showBackground: true,
    slots: {
      canvas: '#FAF6EE',
      grid: '#E6DEC9',
      axis: '#3F362B',
      ink: '#211B13',
      primary: '#7C2D12',
      secondary: '#1E40AF',
      accent: '#166534',
      highlight: '#A16207',
      muted: '#5C5042',
      series: ['#7C2D12', '#1E40AF', '#166534', '#A16207', '#6B21A8', '#0F766E'],
    },
  },
  'exam-universal': {
    id: 'exam-universal',
    meta: {
      name: 'Exam Universal (B&W Print)',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'book',
    },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#D4D4D8',
      axis: '#18181B',
      ink: '#09090B',
      primary: '#18181B',
      secondary: '#3F3F46',
      accent: '#52525B',
      highlight: '#27272A',
      muted: '#52525B',
      series: ['#09090B', '#3F3F46', '#52525B', '#71717A', '#27272A', '#18181B'],
    },
  },
  'blueprint-cad': {
    id: 'blueprint-cad',
    meta: {
      name: 'Blueprint CAD',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'technical',
    },
    showBackground: true,
    slots: {
      canvas: '#0C1E35',
      grid: '#1A365D',
      axis: '#7FB3D5',
      ink: '#EBF5FF',
      primary: '#38BDF8',
      secondary: '#34D399',
      accent: '#FBBF24',
      highlight: '#FB7185',
      muted: '#93C5FD',
      series: ['#38BDF8', '#FBBF24', '#34D399', '#FB7185', '#C084FC', '#F97316'],
    },
  },
  'chalkboard-atelier': {
    id: 'chalkboard-atelier',
    meta: {
      name: 'Chalkboard Atelier',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'presentation',
    },
    showBackground: true,
    slots: {
      canvas: '#162521',
      grid: '#263C36',
      axis: '#A3BFB7',
      ink: '#F2F7F4',
      primary: '#6EE7B7',
      secondary: '#FDE68A',
      accent: '#FCA5A5',
      highlight: '#93C5FD',
      muted: '#B5CCC5',
      series: ['#6EE7B7', '#FDE68A', '#FCA5A5', '#93C5FD', '#D8B4FE', '#FDBA74'],
    },
  },
  'cinema-dark': {
    id: 'cinema-dark',
    meta: {
      name: 'Cinema Dark',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'presentation',
    },
    showBackground: true,
    slots: {
      canvas: '#0B0F17',
      grid: '#1E293B',
      axis: '#94A3B8',
      ink: '#F8FAFC',
      primary: '#60A5FA',
      secondary: '#2DD4BF',
      accent: '#F59E0B',
      highlight: '#F43F5E',
      muted: '#94A3B8',
      series: ['#60A5FA', '#F59E0B', '#2DD4BF', '#F43F5E', '#A78BFA', '#34D399'],
    },
  },
  'obsidian-glass': {
    id: 'obsidian-glass',
    meta: {
      name: 'Obsidian Glass',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'technical',
    },
    showBackground: true,
    slots: {
      canvas: '#0E1116',
      grid: '#21262D',
      axis: '#8B949E',
      ink: '#F0F6FC',
      primary: '#58A6FF',
      secondary: '#3FB950',
      accent: '#D29922',
      highlight: '#F85149',
      muted: '#8B949E',
      series: ['#58A6FF', '#3FB950', '#D29922', '#F85149', '#BC8CFF', '#39C5CF'],
    },
  },
  'risograph-studio': {
    id: 'risograph-studio',
    meta: {
      name: 'Risograph Studio',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'editorial',
    },
    showBackground: true,
    slots: {
      canvas: '#19142A',
      grid: '#2D2548',
      axis: '#B4A9D6',
      ink: '#FAF8FF',
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      accent: '#FFE66D',
      highlight: '#A78BFA',
      muted: '#C4B5FD',
      series: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A78BFA', '#FB923C', '#38BDF8'],
    },
  },
};

export const THEME_SPECS: Readonly<Record<ThemeId, ThemeSpec>> = deepFreeze(RAW_THEME_SPECS);
export const THEMES: Readonly<Record<ThemeId, ThemeSpec>> = THEME_SPECS;

const customThemes = new Map<string, ThemeSpec>();
const themeStack: ThemeSpec[] = [];

export function getTheme(id: ThemeId | string): ThemeSpec {
  const custom = customThemes.get(id);
  if (custom) return custom;
  if (!isThemeId(id)) {
    throw new FastAppliedChemistryError(
      'NOT_FOUND',
      'getTheme',
      `Không tìm thấy ThemeId "${String(id)}".`,
      { field: 'id', expected: THEME_IDS.join(' | '), received: id }
    );
  }
  return THEME_SPECS[id];
}

export function defineTheme(id: string, spec: ThemeSpec): ThemeSpec {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new FastAppliedChemistryError(
      'INVALID_ID',
      'defineTheme',
      'Theme id phải là chuỗi không rỗng.'
    );
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'defineTheme',
      'Theme spec phải là plain object.'
    );
  }
  const frozen = deepFreeze({ ...spec, id: id as ThemeId });
  customThemes.set(id, frozen);
  return frozen;
}

export function resolveTheme(
  idOrSpec?: ThemeId | ThemeSpec | string,
  overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']> }
): ThemeSpec {
  let base: ThemeSpec;
  if (idOrSpec === undefined) {
    base = themeStack[themeStack.length - 1] ?? THEME_SPECS['sgk-vietnam'];
  } else if (typeof idOrSpec === 'string') {
    base = getTheme(idOrSpec);
  } else if (
    idOrSpec !== null &&
    typeof idOrSpec === 'object' &&
    'id' in idOrSpec &&
    'slots' in idOrSpec
  ) {
    base = deepFreeze({ ...idOrSpec });
  } else {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'resolveTheme',
      'Tham số theme phải là ThemeId hợp lệ hoặc ThemeSpec.',
      { field: 'theme', received: idOrSpec }
    );
  }
  if (!overrides) return base;
  return deepFreeze({
    ...base,
    ...overrides,
    meta: overrides.meta ? { ...base.meta, ...overrides.meta } : base.meta,
    slots: overrides.slots ? { ...base.slots, ...overrides.slots } : base.slots,
  });
}

export function withTheme<T>(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T {
  const active = resolveTheme(themeOrId);
  themeStack.push(active);
  try {
    return fn(active);
  } finally {
    themeStack.pop();
  }
}

export function resolveContrastSafeColor(
  preferred: string,
  fallback: string,
  background: string,
  minRatio = 4.5
): string {
  if (contrastRatio(preferred, background) >= minRatio) return preferred;
  if (contrastRatio(fallback, background) >= minRatio) return fallback;
  return relativeLuminance(background) > 0.5 ? '#000000' : '#ffffff';
}

export function toThemeCssVars(themeOrId: ThemeId | ThemeSpec | string = 'sgk-vietnam'): Readonly<Record<string, string>> {
  const t = resolveTheme(themeOrId);
  return deepFreeze({
    '--fc-canvas': t.slots.canvas,
    '--fc-grid': t.slots.grid,
    '--fc-axis': t.slots.axis,
    '--fc-ink': t.slots.ink,
    '--fc-primary': t.slots.primary,
    '--fc-secondary': t.slots.secondary,
    '--fc-accent': t.slots.accent,
    '--fc-highlight': t.slots.highlight,
    '--fc-muted': t.slots.muted,
  });
}

export function listThemes(mode?: 'light' | 'dark'): readonly ThemeSpec[] {
  const all = THEME_IDS.map((id) => THEME_SPECS[id]);
  if (mode === undefined) {
    return deepFreeze(all);
  }
  if (mode !== 'light' && mode !== 'dark') {
    throw new FastAppliedChemistryError(
      'INVALID_OPTION',
      'listThemes',
      'Tham số mode phải là "light" hoặc "dark".',
      { field: 'mode', received: mode }
    );
  }
  return deepFreeze(all.filter((t) => t.meta.mode === mode));
}
