import { CANONICAL_THEME_IDS, type CanonicalThemeId, type ThemeId } from './types.js';
import type { ResolvedTheme } from './theme/resolve.js';

export function isCanonicalThemeId(value: string): value is CanonicalThemeId {
  return (CANONICAL_THEME_IDS as readonly string[]).includes(value);
}

/** Theme sáng và tối gần nhất trong gói `fast*`, dùng khi nhờ gói đó dựng scene. */
const COMPUTE_THEMES: Readonly<Record<CanonicalThemeId, Readonly<Record<'light' | 'dark', ThemeId>>>> = {
  editorial: { light: 'manuscript-parchment', dark: 'cinema-dark' },
  modern: { light: 'nordic-textbook', dark: 'obsidian-glass' },
  blueprint: { light: 'nordic-textbook', dark: 'blueprint-cad' },
  chalkboard: { light: 'manuscript-parchment', dark: 'chalkboard-atelier' },
};

/** Mã theme truyền cho hàm dựng scene của 12 gói `fast*`, vì các gói này có bảng màu riêng. */
export function computeThemeId(theme: Pick<ResolvedTheme, 'id' | 'mode'>): ThemeId {
  return COMPUTE_THEMES[theme.id][theme.mode];
}
