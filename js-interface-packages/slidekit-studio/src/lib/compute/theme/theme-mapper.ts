import { resolveUnifiedTheme } from '@webdocs/scene-renderer';
import { DEFAULT_THEME_ID, type CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import type { getTheme, THEME_IDS } from 'fastcalc/themes';

export type FastThemeId = (typeof THEME_IDS)[number];
export type FastThemeSpec = ReturnType<typeof getTheme>;

export function resolveFastThemeId(theme: CanonicalThemeId = DEFAULT_THEME_ID): FastThemeId {
  return resolveUnifiedTheme(theme).fastThemeId;
}

export function getSlideFastThemeSpec(theme: CanonicalThemeId = DEFAULT_THEME_ID): FastThemeSpec {
  return resolveUnifiedTheme(theme).spec;
}

export function checkSlideFastThemeContrast(theme: CanonicalThemeId): {
  themeId: FastThemeId;
  ratio: number;
  passesAa: boolean;
} {
  const res = resolveUnifiedTheme(theme);
  return {
    themeId: res.fastThemeId,
    ratio: res.contrastRatio,
    passesAa: res.passesWcagAa,
  };
}
