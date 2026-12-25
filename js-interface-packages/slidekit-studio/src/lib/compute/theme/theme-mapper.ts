import { DEFAULT_THEME_ID, type CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { contrastRatio, getTheme, type THEME_IDS } from 'fastcalc/themes';

export type FastThemeId = (typeof THEME_IDS)[number];
export type FastThemeSpec = ReturnType<typeof getTheme>;

/** Theme gần nhất trong các gói `fast*`, vì các gói này có bảng màu riêng. */
const FAST_THEMES: Readonly<Record<CanonicalThemeId, FastThemeId>> = {
  editorial: 'manuscript-parchment',
  modern: 'obsidian-glass',
  blueprint: 'blueprint-cad',
  chalkboard: 'chalkboard-atelier',
};

export function resolveFastThemeId(theme: CanonicalThemeId = DEFAULT_THEME_ID): FastThemeId {
  return FAST_THEMES[theme];
}

export function getSlideFastThemeSpec(theme: CanonicalThemeId = DEFAULT_THEME_ID): FastThemeSpec {
  return getTheme(resolveFastThemeId(theme));
}

export function checkSlideFastThemeContrast(theme: CanonicalThemeId): {
  themeId: FastThemeId;
  ratio: number;
  passesAa: boolean;
} {
  const { ink, canvas } = getSlideFastThemeSpec(theme).slots;
  const ratio = contrastRatio(ink, canvas);
  return { themeId: resolveFastThemeId(theme), ratio: Number(ratio.toFixed(2)), passesAa: ratio >= 4.5 };
}
