import { FastElectromagneticsError } from '../errors/index.js';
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
] as const);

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
      secondary: '#B91C1C',
      accent: '#0F766E',
      highlight: '#B45309',
      muted: '#475569',
      series: ['#1D4ED8', '#B91C1C', '#0F766E', '#B45309', '#6D28D9', '#0369A1'],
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
      axis: '#3B4C63',
      ink: '#132032',
      primary: '#1E4E79',
      secondary: '#A63A3A',
      accent: '#2B6E68',
      highlight: '#9A5B13',
      muted: '#4B5B70',
      series: ['#1E4E79', '#A63A3A', '#2B6E68', '#9A5B13', '#52489C', '#2E6F95'],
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
      secondary: '#991B1B',
      accent: '#065F46',
      highlight: '#92400E',
      muted: '#4B5563',
      series: ['#1E3A8A', '#991B1B', '#065F46', '#92400E', '#4C1D95', '#155E75'],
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
      ink: '#18181B',
      primary: '#C81E1E',
      secondary: '#1D4ED8',
      accent: '#0E7490',
      highlight: '#A16207',
      muted: '#52525B',
      series: ['#C81E1E', '#1D4ED8', '#0E7490', '#A16207', '#3F3F46', '#6D28D9'],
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
      canvas: '#F6F5F0',
      grid: '#DDD9CE',
      axis: '#3F3D38',
      ink: '#1E1D1A',
      primary: '#1F4E5F',
      secondary: '#9C3D28',
      accent: '#3B6E4C',
      highlight: '#8C5E14',
      muted: '#57534E',
      series: ['#1F4E5F', '#9C3D28', '#3B6E4C', '#8C5E14', '#4B3F72', '#2E5E73'],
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
      canvas: '#FBF6EC',
      grid: '#E6DCC8',
      axis: '#44382A',
      ink: '#231C14',
      primary: '#7C2D12',
      secondary: '#1E3A5F',
      accent: '#1F5C4A',
      highlight: '#854D0E',
      muted: '#5C4F3E',
      series: ['#7C2D12', '#1E3A5F', '#1F5C4A', '#854D0E', '#581C87', '#164E63'],
    },
  },
  'exam-universal': {
    id: 'exam-universal',
    meta: {
      name: 'Exam Universal',
      mode: 'light',
      printSafe: true,
      colorblindSafe: true,
      category: 'textbook',
    },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#D1D5DB',
      axis: '#111827',
      ink: '#000000',
      primary: '#111827',
      secondary: '#374151',
      accent: '#1F2937',
      highlight: '#4B5563',
      muted: '#4B5563',
      series: ['#000000', '#374151', '#1D4ED8', '#B91C1C', '#047857', '#6B21A8'],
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
      canvas: '#0C1E38',
      grid: '#1A365D',
      axis: '#93C5FD',
      ink: '#F0F7FF',
      primary: '#60A5FA',
      secondary: '#FBBF24',
      accent: '#34D399',
      highlight: '#F87171',
      muted: '#94B4D8',
      series: ['#60A5FA', '#FBBF24', '#34D399', '#F87171', '#C084FC', '#38BDF8'],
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
      canvas: '#16241E',
      grid: '#243B32',
      axis: '#A7C4B5',
      ink: '#F4F7F2',
      primary: '#FDE047',
      secondary: '#7DD3FC',
      accent: '#FCA5A5',
      highlight: '#86EFAC',
      muted: '#A3B8AE',
      series: ['#FDE047', '#7DD3FC', '#FCA5A5', '#86EFAC', '#DDD6FE', '#FDBA74'],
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
      canvas: '#0B0F19',
      grid: '#1E293B',
      axis: '#94A3B8',
      ink: '#F8FAFC',
      primary: '#38BDF8',
      secondary: '#FB7185',
      accent: '#34D399',
      highlight: '#FBBF24',
      muted: '#94A3B8',
      series: ['#38BDF8', '#FB7185', '#34D399', '#FBBF24', '#A78BFA', '#2DD4BF'],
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
      canvas: '#111318',
      grid: '#232834',
      axis: '#9CA3AF',
      ink: '#F3F4F6',
      primary: '#60A5FA',
      secondary: '#F59E0B',
      accent: '#2DD4BF',
      highlight: '#F472B6',
      muted: '#9CA3AF',
      series: ['#60A5FA', '#F59E0B', '#2DD4BF', '#F472B6', '#A78BFA', '#4ADE80'],
    },
  },
  'risograph-studio': {
    id: 'risograph-studio',
    meta: {
      name: 'Risograph Studio',
      mode: 'dark',
      printSafe: false,
      colorblindSafe: true,
      category: 'presentation',
    },
    showBackground: true,
    slots: {
      canvas: '#1B1528',
      grid: '#2E2544',
      axis: '#C4B5FD',
      ink: '#FAF5FF',
      primary: '#FF6B9D',
      secondary: '#38BDF8',
      accent: '#FACC15',
      highlight: '#4ADE80',
      muted: '#B8ACD6',
      series: ['#FF6B9D', '#38BDF8', '#FACC15', '#4ADE80', '#FB923C', '#C084FC'],
    },
  },
});

function parseHexColor(hex: string, operation: string): readonly [number, number, number] {
  const cleaned = hex.trim();
  const match = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.exec(cleaned);
  if (match === null || match[1] === undefined) {
    throw new FastElectromagneticsError(
      'INVALID_INPUT',
      operation,
      `Invalid hex color "${hex}". Expected #RGB or #RRGGBB.`,
      { hex },
    );
  }
  const raw = match[1];
  const full = raw.length === 3
    ? `${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`
    : raw;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  return [r, g, b] as const;
}

function relativeLuminanceRgb(rgb: readonly [number, number, number]): number {
  const linearize = (channel: number): number => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(rgb[0]) + 0.7152 * linearize(rgb[1]) + 0.0722 * linearize(rgb[2]);
}

export function relativeLuminance(hex: string): number {
  return relativeLuminanceRgb(parseHexColor(hex, 'relativeLuminance'));
}

/**
 * Computes WCAG 2.1 contrast ratio between two hex colors (1 to 21).
 */
export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const lum1 = relativeLuminanceRgb(parseHexColor(foregroundHex, 'contrastRatio'));
  const lum2 = relativeLuminanceRgb(parseHexColor(backgroundHex, 'contrastRatio'));
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function isWcagAaCompliant(foregroundHex: string, backgroundHex: string, largeText = false): boolean {
  const threshold = largeText ? 3.0 : 4.5;
  return contrastRatio(foregroundHex, backgroundHex) >= threshold;
}

const customThemes = new Map<string, ThemeSpec>();
const themeStack: ThemeSpec[] = [];

export function defineTheme(id: string, spec: ThemeSpec): ThemeSpec {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new FastElectromagneticsError('INVALID_ID', 'defineTheme', 'Theme id must be a non-empty string.');
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    throw new FastElectromagneticsError('INVALID_OPTION', 'defineTheme', 'Theme spec must be a plain object.');
  }
  const frozen = deepFreeze({ ...spec, id: id as ThemeId });
  customThemes.set(id, frozen);
  return frozen;
}

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(THEMES, value);
}

export function getTheme(id: ThemeId): ThemeSpec {
  const custom = customThemes.get(id);
  if (custom) return custom;
  if (!isThemeId(id)) {
    throw new FastElectromagneticsError(
      'NOT_FOUND',
      'getTheme',
      `Unknown theme id "${String(id)}".`,
      { id, available: [...THEME_IDS] },
    );
  }
  return THEMES[id];
}

export function resolveTheme(themeOrId?: ThemeId | ThemeSpec | string): ThemeSpec {
  if (themeOrId === undefined) {
    return themeStack[themeStack.length - 1] ?? THEMES['sgk-vietnam'];
  }
  if (typeof themeOrId === 'string') {
    const custom = customThemes.get(themeOrId);
    if (custom) return custom;
    return getTheme(themeOrId as ThemeId);
  }
  if (typeof themeOrId === 'object' && themeOrId !== null && 'id' in themeOrId && isThemeId(themeOrId.id)) {
    return deepFreeze(themeOrId);
  }
  throw new FastElectromagneticsError(
    'INVALID_OPTION',
    'resolveTheme',
    'Expected a valid ThemeId or ThemeSpec.',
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
    '--fem-canvas': t.slots.canvas,
    '--fem-grid': t.slots.grid,
    '--fem-axis': t.slots.axis,
    '--fem-ink': t.slots.ink,
    '--fem-primary': t.slots.primary,
    '--fem-secondary': t.slots.secondary,
    '--fem-accent': t.slots.accent,
    '--fem-highlight': t.slots.highlight,
    '--fem-muted': t.slots.muted,
  });
}

export function listThemes(mode?: 'light' | 'dark'): readonly ThemeSpec[] {
  const all = THEME_IDS.map((id) => THEMES[id]);
  if (mode === undefined) {
    return deepFreeze(all);
  }
  return deepFreeze(all.filter((t) => t.meta.mode === mode));
}
