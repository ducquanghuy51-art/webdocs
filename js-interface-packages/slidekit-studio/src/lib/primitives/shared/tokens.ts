import type { CSSProperties } from 'react';
import type {
  PrimitiveCategory,
  PrimitiveCategoryMeta,
  PrimitiveSurface,
  PrimitiveSurfaceTokens,
  ResolvedPrimitiveSurface,
} from './types';

export const PRIMITIVE_CATEGORY_META: Record<PrimitiveCategory, PrimitiveCategoryMeta> = {
  core: {
    id: 'core',
    label: 'Học thuật & Lập trình',
    shortLabel: 'Core',
    description: 'KaTeX, biến đổi công thức, mã nguồn có syntax highlight, diff, terminal và khung sơ đồ.',
  },
  data: {
    id: 'data',
    label: 'Biểu đồ & Bảng dữ liệu',
    shortLabel: 'Data',
    description: 'Biểu đồ cột, đường, vòng tròn, phân tán, bảng Keynote và khối KPI thuần SVG.',
  },
  diagrams: {
    id: 'diagrams',
    label: 'SmartArt & Sơ đồ cấu trúc',
    shortLabel: 'Diagrams',
    description: 'Quy trình, cây phân cấp, chu trình, ma trận 2×2, Venn, timeline và mũi tên chú thích.',
  },
  media: {
    id: 'media',
    label: 'Đa phương tiện & Biên tập',
    shortLabel: 'Media',
    description: 'Khung cắt ảnh Keynote, khung thiết bị tối giản, so sánh trước/sau, hộp định nghĩa và trích dẫn.',
  },
  signature: {
    id: 'signature',
    label: 'Signature Thẩm mỹ Vượt trội',
    shortLabel: 'Signature',
    description: 'Các khối trình diễn độc quyền SlideKit: Knuth Theorem, Tufte Marginalia, Liquid Glass, CAD & Formula Dissector.',
  },
};

export const PRIMITIVE_SURFACE_TOKENS: Record<ResolvedPrimitiveSurface, PrimitiveSurfaceTokens> = {
  editorial: {
    surface: 'editorial',
    label: 'Academic Editorial',
    isDark: false,
    canvasBg: '#F9F8F4',
    panelBg: '#FFFFFF',
    panelElevatedBg: '#F4F2EC',
    codeBg: '#F6F4EE',
    codeHeaderBg: '#EEEAE0',
    border: '#DDD8CC',
    borderStrong: '#B7B0A1',
    inkPrimary: '#18181B',
    inkSecondary: '#4A4945',
    inkMuted: '#71706A',
    accent: '#9F2D20',
    accentSoft: 'rgba(159, 45, 32, 0.09)',
    accentInk: '#7F1D1D',
    positive: '#166534',
    positiveSoft: 'rgba(22, 101, 52, 0.10)',
    negative: '#991B1B',
    negativeSoft: 'rgba(153, 27, 27, 0.10)',
    warning: '#9A3412',
    warningSoft: 'rgba(154, 52, 18, 0.10)',
    gridLine: 'rgba(24, 24, 27, 0.065)',
    seriesPalette: ['#9F2D20', '#1E3A8A', '#0F766E', '#B45309', '#52525B'],
    syntax: {
      plain: '#1F2328',
      keyword: '#9F2D20',
      string: '#166534',
      number: '#1D4ED8',
      comment: '#78716C',
      type: '#0F766E',
      function: '#4338CA',
      operator: '#57534E',
      punctuation: '#78716C',
    },
    fontDisplay: 'var(--font-serif, "Playfair Display", Georgia, serif)',
    fontBody: 'var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif)',
    fontMono: 'var(--font-mono, "JetBrains Mono", ui-monospace, monospace)',
    radiusPx: 6,
  },
  kinetic: {
    surface: 'kinetic',
    label: 'Obsidian Kinetic',
    isDark: true,
    canvasBg: '#090B10',
    panelBg: '#10141E',
    panelElevatedBg: '#161B28',
    codeBg: '#0B0E16',
    codeHeaderBg: '#131826',
    border: 'rgba(255, 255, 255, 0.11)',
    borderStrong: 'rgba(255, 255, 255, 0.22)',
    inkPrimary: '#F4F6FA',
    inkSecondary: '#B3BDD0',
    inkMuted: '#7E8AA2',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.15)',
    accentInk: '#7DD3FC',
    positive: '#34D399',
    positiveSoft: 'rgba(52, 211, 153, 0.14)',
    negative: '#FB7185',
    negativeSoft: 'rgba(251, 113, 133, 0.15)',
    warning: '#FBBF24',
    warningSoft: 'rgba(251, 191, 36, 0.14)',
    gridLine: 'rgba(226, 232, 240, 0.065)',
    seriesPalette: ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#FB7185'],
    syntax: {
      plain: '#E5EAF4',
      keyword: '#7DD3FC',
      string: '#6EE7B7',
      number: '#FCD34D',
      comment: '#6B7794',
      type: '#C4B5FD',
      function: '#93C5FD',
      operator: '#94A3B8',
      punctuation: '#7E8AA2',
    },
    fontDisplay: 'var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif)',
    fontBody: 'var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif)',
    fontMono: 'var(--font-mono, "JetBrains Mono", ui-monospace, monospace)',
    radiusPx: 12,
  },
  blueprint: {
    surface: 'blueprint',
    label: 'Blueprint Studio',
    isDark: false,
    canvasBg: '#F3F6FA',
    panelBg: '#FFFFFF',
    panelElevatedBg: '#EAF0F8',
    codeBg: '#F8FAFD',
    codeHeaderBg: '#E7EEF7',
    border: '#C9D6E8',
    borderStrong: '#7E98BC',
    inkPrimary: '#0F172A',
    inkSecondary: '#334155',
    inkMuted: '#64748B',
    accent: '#1D4ED8',
    accentSoft: 'rgba(29, 78, 216, 0.10)',
    accentInk: '#1E40AF',
    positive: '#047857',
    positiveSoft: 'rgba(4, 120, 87, 0.10)',
    negative: '#B91C1C',
    negativeSoft: 'rgba(185, 28, 28, 0.10)',
    warning: '#C2410C',
    warningSoft: 'rgba(194, 65, 12, 0.10)',
    gridLine: 'rgba(29, 78, 216, 0.085)',
    seriesPalette: ['#1D4ED8', '#C2410C', '#0F766E', '#4338CA', '#475569'],
    syntax: {
      plain: '#0F172A',
      keyword: '#1D4ED8',
      string: '#047857',
      number: '#C2410C',
      comment: '#64748B',
      type: '#0E7490',
      function: '#4338CA',
      operator: '#475569',
      punctuation: '#64748B',
    },
    fontDisplay: 'var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif)',
    fontBody: 'var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif)',
    fontMono: 'var(--font-mono, "JetBrains Mono", ui-monospace, monospace)',
    radiusPx: 4,
  },
};

export const PRIMITIVE_SURFACE_LIST: ResolvedPrimitiveSurface[] = [
  'editorial',
  'kinetic',
  'blueprint',
];

/**
 * Resolves a PrimitiveSurface token set. When `'inherit'` is provided, returns `null`
 * so legacy style-neutral callers retain exact parent color inheritance.
 */
export function resolvePrimitiveTokens(
  surface?: PrimitiveSurface,
): PrimitiveSurfaceTokens | null {
  if (!surface || surface === 'inherit') {
    return null;
  }
  return PRIMITIVE_SURFACE_TOKENS[surface];
}

/**
 * Resolves a concrete token set with a safe fallback surface (defaulting to `'editorial'`).
 */
export function getEffectivePrimitiveTokens(
  surface?: PrimitiveSurface,
  fallback: ResolvedPrimitiveSurface = 'editorial',
): PrimitiveSurfaceTokens {
  if (!surface || surface === 'inherit') {
    return PRIMITIVE_SURFACE_TOKENS[fallback];
  }
  return PRIMITIVE_SURFACE_TOKENS[surface];
}

/**
 * Builds CSS custom properties for scoped primitive theming without global CSS leakage.
 */
export function buildPrimitiveSurfaceCssVars(
  tokens: PrimitiveSurfaceTokens,
): CSSProperties {
  return {
    ['--prim-bg' as string]: tokens.panelBg,
    ['--prim-elevated' as string]: tokens.panelElevatedBg,
    ['--prim-border' as string]: tokens.border,
    ['--prim-ink' as string]: tokens.inkPrimary,
    ['--prim-ink-secondary' as string]: tokens.inkSecondary,
    ['--prim-ink-muted' as string]: tokens.inkMuted,
    ['--prim-accent' as string]: tokens.accent,
    ['--prim-accent-soft' as string]: tokens.accentSoft,
    ['--prim-radius' as string]: `${tokens.radiusPx}px`,
  };
}
