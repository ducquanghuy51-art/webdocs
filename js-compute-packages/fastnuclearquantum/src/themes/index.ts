import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import type { ThemeId, ThemeSpec } from '../types/index.js';

export const THEME_IDS = deepFreeze([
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
] as const satisfies readonly ThemeId[]);

const THEME_ID_SET: ReadonlySet<string> = new Set(THEME_IDS);

function parseHexColor(hex: string, operation: string): readonly [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean) && !/^[0-9a-fA-F]{3}$/.test(clean)) {
    throw new FastNuclearQuantumError(
      'PARSE_ERROR',
      operation,
      `Invalid hex color "${hex}". Expected #RGB or #RRGGBB.`,
      { field: 'hex', received: hex },
    );
  }
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean;
  const r = Number.parseInt(full.slice(0, 2), 16) / 255;
  const g = Number.parseInt(full.slice(2, 4), 16) / 255;
  const b = Number.parseInt(full.slice(4, 6), 16) / 255;
  return [r, g, b] as const;
}

function linearizeChannel(channel: number): number {
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHexColor(hex, 'relativeLuminance');
  return 0.2126 * linearizeChannel(r) + 0.7152 * linearizeChannel(g) + 0.0722 * linearizeChannel(b);
}

export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = relativeLuminance(foregroundHex);
  const l2 = relativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function isWcagAA(foregroundHex: string, backgroundHex: string, largeText = false): boolean {
  const ratio = contrastRatio(foregroundHex, backgroundHex);
  return ratio >= (largeText ? 3.0 : 4.5);
}

const RAW_THEMES: Record<ThemeId, ThemeSpec> = {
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
      muted: '#64748B',
      series: ['#1D4ED8', '#DC2626', '#0F766E', '#7C3AED', '#C2410C', '#0369A1'],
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
      ink: '#0F172A',
      primary: '#0369A1',
      secondary: '#0E7490',
      accent: '#B91C1C',
      highlight: '#A16207',
      muted: '#475569',
      series: ['#0369A1', '#B91C1C', '#15803D', '#6D28D9', '#B45309', '#0F766E'],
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
      secondary: '#374151',
      accent: '#991B1B',
      highlight: '#92400E',
      muted: '#4B5563',
      series: ['#1E3A8A', '#991B1B', '#065F46', '#5B21B6', '#92400E', '#1F2937'],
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
      accent: '#0F766E',
      highlight: '#B45309',
      muted: '#52525B',
      series: ['#DC2626', '#1D4ED8', '#0F766E', '#18181B', '#A16207', '#7C3AED'],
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
      grid: '#D7DDD8',
      axis: '#2F3E46',
      ink: '#1B262C',
      primary: '#1B4965',
      secondary: '#2D6A4F',
      accent: '#9B2226',
      highlight: '#AE2012',
      muted: '#52606D',
      series: ['#1B4965', '#9B2226', '#2D6A4F', '#6C3483', '#B45309', '#2F3E46'],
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
      grid: '#E6DEC8',
      axis: '#44403C',
      ink: '#1C1917',
      primary: '#1E3A8A',
      secondary: '#166534',
      accent: '#9A3412',
      highlight: '#854D0E',
      muted: '#57534E',
      series: ['#1E3A8A', '#9A3412', '#166534', '#6B21A8', '#854D0E', '#44403C'],
    },
  },
  'exam-universal': {
    id: 'exam-universal',
    meta: {
      name: 'Exam Universal (B&W Print)',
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
      accent: '#52525B',
      highlight: '#27272A',
      muted: '#52525B',
      series: ['#000000', '#3F3F46', '#52525B', '#18181B', '#27272A', '#71717A'],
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
      axis: '#8892B0',
      ink: '#E6F1FF',
      primary: '#38BDF8',
      secondary: '#5EEAD4',
      accent: '#FBBF24',
      highlight: '#FB7185',
      muted: '#94A3B8',
      series: ['#38BDF8', '#FBBF24', '#5EEAD4', '#FB7185', '#C084FC', '#4ADE80'],
    },
  },
  'chalkboard-atelier': {
    id: 'chalkboard-atelier',
    meta: {
      name: 'Chalkboard Atelier',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'textbook',
    },
    showBackground: true,
    slots: {
      canvas: '#15221D',
      grid: '#23352E',
      axis: '#A3B8AE',
      ink: '#F1F5F2',
      primary: '#FDE047',
      secondary: '#7DD3FC',
      accent: '#FDA4AF',
      highlight: '#86EFAC',
      muted: '#9EB3A9',
      series: ['#FDE047', '#7DD3FC', '#FDA4AF', '#86EFAC', '#FDBA74', '#D8B4FE'],
    },
  },
  'cinema-dark': {
    id: 'cinema-dark',
    meta: {
      name: 'Cinema Dark',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'cinema',
    },
    showBackground: true,
    slots: {
      canvas: '#0B0F19',
      grid: '#1E293B',
      axis: '#94A3B8',
      ink: '#F8FAFC',
      primary: '#60A5FA',
      secondary: '#34D399',
      accent: '#F59E0B',
      highlight: '#F472B6',
      muted: '#94A3B8',
      series: ['#60A5FA', '#F43F5E', '#34D399', '#F59E0B', '#A78BFA', '#22D3EE'],
    },
  },
  'obsidian-glass': {
    id: 'obsidian-glass',
    meta: {
      name: 'Obsidian Glass',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'cinema',
    },
    showBackground: true,
    slots: {
      canvas: '#09090B',
      grid: '#27272A',
      axis: '#A1A1AA',
      ink: '#FAFAFA',
      primary: '#38BDF8',
      secondary: '#A78BFA',
      accent: '#FB923C',
      highlight: '#4ADE80',
      muted: '#A1A1AA',
      series: ['#38BDF8', '#FB923C', '#4ADE80', '#A78BFA', '#F472B6', '#FACC15'],
    },
  },
  'risograph-studio': {
    id: 'risograph-studio',
    meta: {
      name: 'Risograph Studio',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'technical',
    },
    showBackground: true,
    slots: {
      canvas: '#161320',
      grid: '#2A253D',
      axis: '#A59EC0',
      ink: '#F4F1FA',
      primary: '#FF6B9D',
      secondary: '#4FD1C5',
      accent: '#F6E05E',
      highlight: '#63B3ED',
      muted: '#A59EC0',
      series: ['#FF6B9D', '#4FD1C5', '#F6E05E', '#63B3ED', '#B794F4', '#FBD38D'],
    },
  },
};

export const THEMES: Readonly<Record<ThemeId, ThemeSpec>> = deepFreeze(RAW_THEMES);

const customThemes = new Map<string, ThemeSpec>();
const themeStack: ThemeSpec[] = [];

export function defineTheme(id: string, spec: ThemeSpec): ThemeSpec {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new FastNuclearQuantumError('INVALID_ID', 'defineTheme', 'Theme id must be a non-empty string.');
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    throw new FastNuclearQuantumError('INVALID_OPTION', 'defineTheme', 'Theme spec must be a plain object.');
  }
  const frozen = deepFreeze({ ...spec, id: id as ThemeId });
  customThemes.set(id, frozen);
  return frozen;
}

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && THEME_ID_SET.has(value);
}

export function getTheme(id: ThemeId): ThemeSpec {
  const custom = customThemes.get(id);
  if (custom) return custom;
  if (!isThemeId(id)) {
    throw new FastNuclearQuantumError(
      'NOT_FOUND',
      'getTheme',
      `Unknown theme id "${String(id)}".`,
      { field: 'id', expected: THEME_IDS.join(', '), received: id },
    );
  }
  return THEMES[id];
}

export function resolveTheme(theme?: ThemeId | ThemeSpec | string): ThemeSpec {
  if (theme === undefined) {
    return themeStack[themeStack.length - 1] ?? THEMES['sgk-vietnam'];
  }
  if (typeof theme === 'string') {
    const custom = customThemes.get(theme);
    if (custom) return custom;
    return getTheme(theme as ThemeId);
  }
  if (
    theme !== null &&
    typeof theme === 'object' &&
    typeof theme.id === 'string' &&
    theme.slots !== undefined
  ) {
    return deepFreeze(theme);
  }
  throw new FastNuclearQuantumError(
    'INVALID_OPTION',
    'resolveTheme',
    'Expected a valid ThemeId string or ThemeSpec object.',
    { field: 'theme', received: theme },
  );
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
    '--fnq-canvas': t.slots.canvas,
    '--fnq-grid': t.slots.grid,
    '--fnq-axis': t.slots.axis,
    '--fnq-ink': t.slots.ink,
    '--fnq-primary': t.slots.primary,
    '--fnq-secondary': t.slots.secondary,
    '--fnq-accent': t.slots.accent,
    '--fnq-highlight': t.slots.highlight,
    '--fnq-muted': t.slots.muted,
  });
}
