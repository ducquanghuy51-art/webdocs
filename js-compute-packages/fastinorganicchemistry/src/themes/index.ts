import { FastInorganicChemistryError } from '../errors/index.js';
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

export const THEMES: Readonly<Record<ThemeId, ThemeSpec>> = deepFreeze({
  'sgk-vietnam': {
    id: 'sgk-vietnam',
    meta: { name: 'SGK Việt Nam', mode: 'light', printSafe: true, colorblindSafe: true, category: 'textbook' },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#E2E8F0',
      axis: '#334155',
      ink: '#0F172A',
      primary: '#1D4ED8',
      secondary: '#0F766E',
      accent: '#B91C1C',
      highlight: '#D97706',
      muted: '#64748B',
      series: ['#1D4ED8', '#0F766E', '#B91C1C', '#7C3AED', '#B45309', '#0369A1'],
    },
  },
  'nordic-textbook': {
    id: 'nordic-textbook',
    meta: { name: 'Nordic Textbook', mode: 'light', printSafe: true, colorblindSafe: true, category: 'textbook' },
    showBackground: true,
    slots: {
      canvas: '#F8FAFC',
      grid: '#CBD5E1',
      axis: '#475569',
      ink: '#1E293B',
      primary: '#0369A1',
      secondary: '#047857',
      accent: '#C2410C',
      highlight: '#A16207',
      muted: '#64748B',
      series: ['#0369A1', '#047857', '#C2410C', '#4F46E5', '#BE123C', '#0E7490'],
    },
  },
  'ams-classic': {
    id: 'ams-classic',
    meta: { name: 'AMS Classic', mode: 'light', printSafe: true, colorblindSafe: true, category: 'editorial' },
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
      muted: '#6B7280',
      series: ['#1E3A8A', '#991B1B', '#065F46', '#4338CA', '#92400E', '#374151'],
    },
  },
  'swiss-editorial': {
    id: 'swiss-editorial',
    meta: { name: 'Swiss Editorial', mode: 'light', printSafe: true, colorblindSafe: true, category: 'editorial' },
    showBackground: true,
    slots: {
      canvas: '#FAFAFA',
      grid: '#E4E4E7',
      axis: '#27272A',
      ink: '#09090B',
      primary: '#DC2626',
      secondary: '#18181B',
      accent: '#1D4ED8',
      highlight: '#CA8A04',
      muted: '#71717A',
      series: ['#DC2626', '#1D4ED8', '#18181B', '#047857', '#B45309', '#6D28D9'],
    },
  },
  'architect-sketch': {
    id: 'architect-sketch',
    meta: { name: 'Architect Sketch', mode: 'light', printSafe: true, colorblindSafe: true, category: 'technical' },
    showBackground: true,
    slots: {
      canvas: '#F5F5F4',
      grid: '#D6D3D1',
      axis: '#44403C',
      ink: '#1C1917',
      primary: '#0F766E',
      secondary: '#57534E',
      accent: '#C2410C',
      highlight: '#A16207',
      muted: '#78716C',
      series: ['#0F766E', '#C2410C', '#1D4ED8', '#57534E', '#9333EA', '#B45309'],
    },
  },
  'manuscript-parchment': {
    id: 'manuscript-parchment',
    meta: { name: 'Manuscript Parchment', mode: 'light', printSafe: true, colorblindSafe: true, category: 'editorial' },
    showBackground: true,
    slots: {
      canvas: '#FAF6EE',
      grid: '#E7DFD1',
      axis: '#4A3F35',
      ink: '#29211A',
      primary: '#7C2D12',
      secondary: '#1E40AF',
      accent: '#065F46',
      highlight: '#B45309',
      muted: '#786B5E',
      series: ['#7C2D12', '#1E40AF', '#065F46', '#6B21A8', '#B45309', '#374151'],
    },
  },
  'exam-universal': {
    id: 'exam-universal',
    meta: { name: 'Exam Universal (B&W Print)', mode: 'light', printSafe: true, colorblindSafe: true, category: 'textbook' },
    showBackground: true,
    slots: {
      canvas: '#FFFFFF',
      grid: '#D4D4D8',
      axis: '#18181B',
      ink: '#000000',
      primary: '#18181B',
      secondary: '#3F3F46',
      accent: '#27272A',
      highlight: '#52525B',
      muted: '#71717A',
      series: ['#000000', '#3F3F46', '#52525B', '#71717A', '#27272A', '#18181B'],
    },
  },
  'blueprint-cad': {
    id: 'blueprint-cad',
    meta: { name: 'Blueprint CAD', mode: 'dark', printSafe: false, colorblindSafe: true, category: 'technical' },
    showBackground: true,
    slots: {
      canvas: '#0C1E35',
      grid: '#1E3A5F',
      axis: '#93C5FD',
      ink: '#EFF6FF',
      primary: '#38BDF8',
      secondary: '#60A5FA',
      accent: '#FBBF24',
      highlight: '#34D399',
      muted: '#94A3B8',
      series: ['#38BDF8', '#FBBF24', '#34D399', '#F472B6', '#A78BFA', '#FB923C'],
    },
  },
  'chalkboard-atelier': {
    id: 'chalkboard-atelier',
    meta: { name: 'Chalkboard Atelier', mode: 'dark', printSafe: false, colorblindSafe: true, category: 'textbook' },
    showBackground: true,
    slots: {
      canvas: '#162822',
      grid: '#264239',
      axis: '#A7C4B8',
      ink: '#F4F7F5',
      primary: '#FDE047',
      secondary: '#6EE7B7',
      accent: '#FDA4AF',
      highlight: '#7DD3FC',
      muted: '#94B0A4',
      series: ['#FDE047', '#7DD3FC', '#FDA4AF', '#6EE7B7', '#FDBA74', '#C4B5FD'],
    },
  },
  'cinema-dark': {
    id: 'cinema-dark',
    meta: { name: 'Cinema Dark', mode: 'dark', printSafe: false, colorblindSafe: true, category: 'cinema' },
    showBackground: true,
    slots: {
      canvas: '#0B0F19',
      grid: '#1E293B',
      axis: '#94A3B8',
      ink: '#F8FAFC',
      primary: '#60A5FA',
      secondary: '#2DD4BF',
      accent: '#F87171',
      highlight: '#FBBF24',
      muted: '#94A3B8',
      series: ['#60A5FA', '#2DD4BF', '#FBBF24', '#F87171', '#C084FC', '#4ADE80'],
    },
  },
  'obsidian-glass': {
    id: 'obsidian-glass',
    meta: { name: 'Obsidian Glass', mode: 'dark', printSafe: false, colorblindSafe: true, category: 'technical' },
    showBackground: true,
    slots: {
      canvas: '#111318',
      grid: '#232732',
      axis: '#9CA3AF',
      ink: '#F3F4F6',
      primary: '#38BDF8',
      secondary: '#818CF8',
      accent: '#FB7185',
      highlight: '#F59E0B',
      muted: '#9CA3AF',
      series: ['#38BDF8', '#818CF8', '#34D399', '#F59E0B', '#FB7185', '#E879F9'],
    },
  },
  'risograph-studio': {
    id: 'risograph-studio',
    meta: { name: 'Risograph Studio', mode: 'dark', printSafe: false, colorblindSafe: true, category: 'cinema' },
    showBackground: true,
    slots: {
      canvas: '#181425',
      grid: '#2D2640',
      axis: '#C4B5FD',
      ink: '#FAF5FF',
      primary: '#F472B6',
      secondary: '#38BDF8',
      accent: '#FACC15',
      highlight: '#4ADE80',
      muted: '#A799C4',
      series: ['#F472B6', '#38BDF8', '#FACC15', '#4ADE80', '#FB923C', '#C084FC'],
    },
  },
});

function parseHexColor(hex: string, operation: string): readonly [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  let expanded = clean;
  if (clean.length === 3) {
    expanded = `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`;
  }
  if (!/^[0-9A-Fa-f]{6}$/.test(expanded)) {
    throw new FastInorganicChemistryError(
      'PARSE_ERROR',
      operation,
      `Invalid hex color "${hex}". Expected #RRGGBB or #RGB.`,
      { received: hex },
    );
  }
  return [
    parseInt(expanded.slice(0, 2), 16),
    parseInt(expanded.slice(2, 4), 16),
    parseInt(expanded.slice(4, 6), 16),
  ];
}

export function relativeLuminance(hexColor: string): number {
  const [r8, g8, b8] = parseHexColor(hexColor, 'relativeLuminance');
  const linearize = (v: number): number => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(r8) + 0.7152 * linearize(g8) + 0.0722 * linearize(b8);
}

export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = relativeLuminance(foregroundHex);
  const l2 = relativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function isWcagAA(foregroundHex: string, backgroundHex: string, largeText = false): boolean {
  const threshold = largeText ? 3.0 : 4.5;
  return contrastRatio(foregroundHex, backgroundHex) >= threshold;
}

const customThemes = new Map<string, ThemeSpec>();
const themeStack: ThemeSpec[] = [];

export function getTheme(id: ThemeId | string): ThemeSpec {
  const custom = customThemes.get(id);
  if (custom) return custom;
  const spec = (THEMES as Record<string, ThemeSpec | undefined>)[id];
  if (!spec) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      'getTheme',
      `Unknown theme "${String(id)}".`,
      { field: 'id', expected: THEME_IDS.join(', '), received: id },
    );
  }
  return spec;
}

export function defineTheme(id: string, spec: ThemeSpec): ThemeSpec {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new FastInorganicChemistryError(
      'INVALID_ID',
      'defineTheme',
      'Theme id must be a non-empty string.',
    );
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    throw new FastInorganicChemistryError(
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
  idOrSpec?: ThemeId | ThemeSpec | string,
  overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']> },
): ThemeSpec {
  let base: ThemeSpec;
  if (idOrSpec === undefined) {
    base = themeStack[themeStack.length - 1] ?? THEMES['sgk-vietnam'];
  } else if (typeof idOrSpec === 'string') {
    base = getTheme(idOrSpec);
  } else if (typeof idOrSpec === 'object' && idOrSpec !== null && 'id' in idOrSpec && 'slots' in idOrSpec) {
    base = deepFreeze({ ...idOrSpec });
  } else {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      'resolveTheme',
      'Expected a valid ThemeId or ThemeSpec.',
      { received: idOrSpec },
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

export function listThemes(mode?: 'light' | 'dark'): readonly ThemeSpec[] {
  const all = THEME_IDS.map((id) => THEMES[id]);
  if (mode === undefined) {
    return deepFreeze(all);
  }
  return deepFreeze(all.filter((t) => t.meta.mode === mode));
}
