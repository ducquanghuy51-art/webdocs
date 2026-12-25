import { FastOrganicChemistryError } from '../errors/index.js';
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

const HEX_PATTERN = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function parseHexColor(hex: string): readonly [number, number, number] {
  const match = HEX_PATTERN.exec(hex.trim());
  if (!match || !match[1]) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'parseHexColor',
      `Invalid hex color "${hex}". Expected #RGB or #RRGGBB.`,
      { field: 'hex', expected: '#RGB or #RRGGBB', received: hex },
    );
  }
  const raw = match[1];
  const full =
    raw.length === 3
      ? `${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`
      : raw;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  return [r, g, b] as const;
}

export function relativeLuminance(hex: string): number {
  const [r8, g8, b8] = parseHexColor(hex);
  const toLinear = (c8: number): number => {
    const s = c8 / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const r = toLinear(r8);
  const g = toLinear(g8);
  const b = toLinear(b8);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function isWcagAA(foregroundHex: string, backgroundHex: string, largeText = false): boolean {
  const ratio = contrastRatio(foregroundHex, backgroundHex);
  return largeText ? ratio >= 3.0 : ratio >= 4.5;
}

export const THEMES: Readonly<Record<ThemeId, ThemeSpec>> = deepFreeze({
  'sgk-vietnam': {
    id: 'sgk-vietnam',
    meta: {
      name: 'SGK Việt Nam',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'textbook',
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
      series: ['#1D4ED8', '#0F766E', '#C2410C', '#7C3AED', '#BE123C', '#0369A1'],
    },
  },
  'nordic-textbook': {
    id: 'nordic-textbook',
    meta: {
      name: 'Nordic Textbook',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'textbook',
    },
    showBackground: true,
    slots: {
      canvas: '#F8FAFC',
      grid: '#DCE4EE',
      axis: '#334155',
      ink: '#1E293B',
      primary: '#0369A1',
      secondary: '#0D9488',
      accent: '#D97706',
      highlight: '#4F46E5',
      muted: '#475569',
      series: ['#0369A1', '#0D9488', '#D97706', '#6366F1', '#E11D48', '#15803D'],
    },
  },
  'ams-classic': {
    id: 'ams-classic',
    meta: {
      name: 'AMS Classic',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'editorial',
    },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#E5E7EB',
      axis: '#1F2937',
      ink: '#111827',
      primary: '#1E3A8A',
      secondary: '#065F46',
      accent: '#991B1B',
      highlight: '#92400E',
      muted: '#4B5563',
      series: ['#1E3A8A', '#991B1B', '#065F46', '#6D28D9', '#B45309', '#1F2937'],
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
      secondary: '#0F766E',
      accent: '#2563EB',
      highlight: '#CA8A04',
      muted: '#52525B',
      series: ['#DC2626', '#2563EB', '#0F766E', '#CA8A04', '#7C3AED', '#18181B'],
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
      canvas: '#F5F5F4',
      grid: '#D6D3D1',
      axis: '#44403C',
      ink: '#1C1917',
      primary: '#1D4ED8',
      secondary: '#15803D',
      accent: '#B45309',
      highlight: '#9333EA',
      muted: '#57534E',
      series: ['#1D4ED8', '#B45309', '#15803D', '#BE123C', '#6D28D9', '#292524'],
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
      grid: '#E5DCCB',
      axis: '#4A3F35',
      ink: '#231B12',
      primary: '#7C2D12',
      secondary: '#115E59',
      accent: '#1E40AF',
      highlight: '#A16207',
      muted: '#5C4F42',
      series: ['#7C2D12', '#115E59', '#1E40AF', '#A16207', '#6B21A8', '#3F3022'],
    },
  },
  'exam-universal': {
    id: 'exam-universal',
    meta: {
      name: 'Exam Universal (Print B&W)',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'textbook',
    },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#D4D4D8',
      axis: '#18181B',
      ink: '#000000',
      primary: '#18181B',
      secondary: '#3F3F46',
      accent: '#1D4ED8',
      highlight: '#52525B',
      muted: '#52525B',
      series: ['#000000', '#3F3F46', '#1D4ED8', '#52525B', '#0F766E', '#71717A'],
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
      canvas: '#0A192F',
      grid: '#172A45',
      axis: '#93C5FD',
      ink: '#F0F9FF',
      primary: '#38BDF8',
      secondary: '#34D399',
      accent: '#FBBF24',
      highlight: '#F472B6',
      muted: '#94A3B8',
      series: ['#38BDF8', '#34D399', '#FBBF24', '#F472B6', '#A78BFA', '#FB923C'],
    },
  },
  'chalkboard-atelier': {
    id: 'chalkboard-atelier',
    meta: {
      name: 'Chalkboard Atelier',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'studio',
    },
    showBackground: true,
    slots: {
      canvas: '#16241D',
      grid: '#23382E',
      axis: '#CBD5E1',
      ink: '#F8FAFC',
      primary: '#67E8F9',
      secondary: '#86EFAC',
      accent: '#FDE047',
      highlight: '#FCA5A5',
      muted: '#A7B9AE',
      series: ['#FDE047', '#67E8F9', '#86EFAC', '#FCA5A5', '#DDD6FE', '#FDBA74'],
    },
  },
  'cinema-dark': {
    id: 'cinema-dark',
    meta: {
      name: 'Cinema Dark',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'studio',
    },
    showBackground: true,
    slots: {
      canvas: '#0B0F17',
      grid: '#1E293B',
      axis: '#94A3B8',
      ink: '#F1F5F9',
      primary: '#60A5FA',
      secondary: '#2DD4BF',
      accent: '#F59E0B',
      highlight: '#FB7185',
      muted: '#94A3B8',
      series: ['#60A5FA', '#2DD4BF', '#F59E0B', '#FB7185', '#C084FC', '#4ADE80'],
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
      canvas: '#09090B',
      grid: '#27272A',
      axis: '#A1A1AA',
      ink: '#FAFAFA',
      primary: '#22D3EE',
      secondary: '#4ADE80',
      accent: '#FB923C',
      highlight: '#E879F9',
      muted: '#A1A1AA',
      series: ['#22D3EE', '#4ADE80', '#FB923C', '#E879F9', '#818CF8', '#FACC15'],
    },
  },
  'risograph-studio': {
    id: 'risograph-studio',
    meta: {
      name: 'Risograph Studio',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'studio',
    },
    showBackground: true,
    slots: {
      canvas: '#1A1325',
      grid: '#2E2242',
      axis: '#D8B4FE',
      ink: '#FAF5FF',
      primary: '#F472B6',
      secondary: '#38BDF8',
      accent: '#FACC15',
      highlight: '#4ADE80',
      muted: '#C4B5FD',
      series: ['#F472B6', '#38BDF8', '#FACC15', '#4ADE80', '#FB923C', '#A78BFA'],
    },
  },
});

const customThemes = new Map<string, ThemeSpec>();
const themeStack: ThemeSpec[] = [];

export function getTheme(id: ThemeId | string): ThemeSpec {
  const custom = customThemes.get(id);
  if (custom) return custom;
  const theme = (THEMES as Record<string, ThemeSpec | undefined>)[id];
  if (!theme) {
    throw new FastOrganicChemistryError(
      'NOT_FOUND',
      'getTheme',
      `Unknown theme "${String(id)}".`,
      { field: 'id', expected: THEME_IDS.join(' | '), received: id },
    );
  }
  return theme;
}

export function defineTheme(id: string, spec: ThemeSpec): ThemeSpec {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new FastOrganicChemistryError(
      'INVALID_ID',
      'defineTheme',
      'Theme id must be a non-empty string.',
    );
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    throw new FastOrganicChemistryError(
      'INVALID_INPUT',
      'defineTheme',
      'Theme spec must be a plain object.',
    );
  }
  const frozen = deepFreeze({ ...spec, id: id as ThemeId });
  customThemes.set(id, frozen);
  return frozen;
}

export function resolveTheme(
  themeOrId?: ThemeId | ThemeSpec | string,
  overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']> },
): ThemeSpec {
  let base: ThemeSpec;
  if (themeOrId === undefined) {
    base = themeStack[themeStack.length - 1] ?? THEMES['sgk-vietnam'];
  } else if (typeof themeOrId === 'string') {
    base = getTheme(themeOrId);
  } else {
    base = deepFreeze({ ...themeOrId });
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
  minRatio = 4.5,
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
