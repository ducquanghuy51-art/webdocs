import {
  INTERFACE_TO_FAST_THEME,
  resolveUnifiedTheme,
  type InterfaceThemeName,
} from '@webdocs/scene-renderer';
import { getTheme, type THEME_IDS } from 'fastcalc/themes';

export type FastThemeId = (typeof THEME_IDS)[number];
export type FastThemeSpec = ReturnType<typeof getTheme>;

export type SlideComputeStyleId =
  | 'academic-editorial'
  | 'obsidian-kinetic'
  | 'blueprint-studio';

const SLIDE_STYLE_TO_UNIFIED: Record<SlideComputeStyleId, InterfaceThemeName> = {
  'academic-editorial': 'slidekit-editorial',
  'obsidian-kinetic': 'slidekit-kinetic',
  'blueprint-studio': 'slidekit-blueprint',
};

export const SLIDE_TO_FAST_THEME_ID: Record<SlideComputeStyleId, FastThemeId> = {
  'academic-editorial': INTERFACE_TO_FAST_THEME['slidekit-editorial'],
  'obsidian-kinetic': INTERFACE_TO_FAST_THEME['slidekit-kinetic'],
  'blueprint-studio': INTERFACE_TO_FAST_THEME['slidekit-blueprint'],
};

export function resolveFastThemeId(style: SlideComputeStyleId): FastThemeId {
  return SLIDE_TO_FAST_THEME_ID[style] ?? 'manuscript-parchment';
}

export function getSlideFastThemeSpec(style: SlideComputeStyleId): FastThemeSpec {
  const unifiedName = SLIDE_STYLE_TO_UNIFIED[style] ?? 'slidekit-editorial';
  return resolveUnifiedTheme(unifiedName).spec;
}

export function checkSlideFastThemeContrast(style: SlideComputeStyleId): {
  themeId: FastThemeId;
  ratio: number;
  passesAa: boolean;
} {
  const unifiedName = SLIDE_STYLE_TO_UNIFIED[style] ?? 'slidekit-editorial';
  const res = resolveUnifiedTheme(unifiedName);
  return {
    themeId: res.fastThemeId,
    ratio: res.contrastRatio,
    passesAa: res.passesWcagAa,
  };
}
