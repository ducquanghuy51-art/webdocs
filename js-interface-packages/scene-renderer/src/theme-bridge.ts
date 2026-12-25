import { THEME_IDS, contrastRatio, getTheme } from 'fastcalc/themes';
import {
  CANONICAL_THEME_IDS,
  type CanonicalThemeId,
  type CanonicalThemeSpec,
  type InterfaceMedium,
  type InterfaceThemeName,
  type ThemeId,
  type UnifiedThemeResolution,
} from './types.js';

export const CANONICAL_THEMES: Readonly<Record<CanonicalThemeId, CanonicalThemeSpec>> = {
  editorial: {
    id: 'editorial',
    label: 'Editorial',
    fastThemeId: 'manuscript-parchment',
    mediumAliases: {
      slide: 'slidekit-editorial',
      video: 'remotion-light',
      book: 'book-classic',
    },
  },
  modern: {
    id: 'modern',
    label: 'Modern',
    fastThemeId: 'obsidian-glass',
    mediumAliases: {
      slide: 'slidekit-kinetic',
      video: 'remotion-dark',
      book: 'book-modern',
    },
  },
  blueprint: {
    id: 'blueprint',
    label: 'Blueprint',
    fastThemeId: 'blueprint-cad',
    mediumAliases: {
      slide: 'slidekit-blueprint',
      video: 'remotion-dark',
      book: 'book-notebook',
    },
  },
  chalkboard: {
    id: 'chalkboard',
    label: 'Chalkboard',
    fastThemeId: 'chalkboard-atelier',
    mediumAliases: {
      slide: 'slidekit-chalkboard',
      video: 'remotion-chalkboard',
      book: 'book-chalkboard',
    },
  },
};

export const INTERFACE_TO_FAST_THEME: Record<InterfaceThemeName, ThemeId> = {
  'slidekit-editorial': 'manuscript-parchment',
  'slidekit-kinetic': 'obsidian-glass',
  'slidekit-blueprint': 'blueprint-cad',
  'slidekit-chalkboard': 'chalkboard-atelier',
  'remotion-dark': 'cinema-dark',
  'remotion-light': 'ams-classic',
  'remotion-chalkboard': 'chalkboard-atelier',
  'book-classic': 'sgk-vietnam',
  'book-modern': 'swiss-editorial',
  'book-notebook': 'manuscript-parchment',
  'book-chalkboard': 'chalkboard-atelier',
};

const VALID_FAST_THEMES = new Set<string>(THEME_IDS);

export function isCanonicalThemeId(value: string): value is CanonicalThemeId {
  return (CANONICAL_THEME_IDS as readonly string[]).includes(value);
}

export function isInterfaceThemeName(value: string): value is InterfaceThemeName {
  return Object.prototype.hasOwnProperty.call(INTERFACE_TO_FAST_THEME, value);
}

/**
 * Ánh xạ CanonicalThemeId sang InterfaceThemeName (nếu có medium) hoặc fastThemeId.
 */
export function resolveCanonicalTheme(
  id: CanonicalThemeId,
  medium?: InterfaceMedium,
): { spec: CanonicalThemeSpec; interfaceThemeName: InterfaceThemeName; fastThemeId: ThemeId } {
  const spec = CANONICAL_THEMES[id] ?? CANONICAL_THEMES.editorial;
  const interfaceThemeName = medium ? spec.mediumAliases[medium] : spec.mediumAliases.slide;
  return {
    spec,
    interfaceThemeName,
    fastThemeId: spec.fastThemeId,
  };
}

/**
 * Ánh xạ tên theme chuẩn (CanonicalThemeId), tên theme studio (InterfaceThemeName),
 * hoặc ThemeId của js-compute sang ThemeSpec đầy đủ kèm chỉ số tương phản WCAG AA.
 */
export function resolveUnifiedTheme(
  theme: CanonicalThemeId | InterfaceThemeName | ThemeId = 'editorial',
): UnifiedThemeResolution {
  let fastThemeId: ThemeId = 'manuscript-parchment';
  if (isCanonicalThemeId(theme)) {
    fastThemeId = CANONICAL_THEMES[theme].fastThemeId;
  } else if (isInterfaceThemeName(theme)) {
    fastThemeId = INTERFACE_TO_FAST_THEME[theme];
  } else if (VALID_FAST_THEMES.has(theme)) {
    fastThemeId = theme;
  }

  const spec = getTheme(fastThemeId);
  const ratio = contrastRatio(spec.slots.ink, spec.slots.canvas);

  return {
    requestedTheme: theme,
    fastThemeId,
    spec,
    contrastRatio: Number(ratio.toFixed(2)),
    passesWcagAa: ratio >= 4.5,
  };
}

/**
 * Kiểm chứng theme đạt chuẩn tương phản WCAG AA (>= 4.5).
 */
export function assertThemeWcagAa(
  theme: CanonicalThemeId | InterfaceThemeName | ThemeId = 'editorial',
): UnifiedThemeResolution {
  const resolution = resolveUnifiedTheme(theme);
  if (!resolution.passesWcagAa) {
    throw new Error(
      `Theme "${resolution.requestedTheme}" (${resolution.fastThemeId}) has contrast ratio ${resolution.contrastRatio} < 4.5`,
    );
  }
  return resolution;
}
