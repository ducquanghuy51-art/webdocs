'use client';

import { createContext, createElement, useContext, type ReactNode } from 'react';
import { DEFAULT_THEME_ID, resolveTheme } from '@webdocs/scene-renderer/theme';
import type { CanonicalThemeId, ResolvedTheme } from '@webdocs/scene-renderer/theme';

/** Theme đã áp tinh chỉnh cho slide. Màu, phông, nét chỉ khai ở `@webdocs/scene-renderer/theme`. */
export function resolveSlideTheme(theme: CanonicalThemeId = DEFAULT_THEME_ID): ResolvedTheme {
  return resolveTheme(theme, 'screen', 'slide');
}

const SlideThemeContext = createContext<CanonicalThemeId>(DEFAULT_THEME_ID);

export interface SlideThemeProviderProps {
  readonly theme?: CanonicalThemeId;
  readonly children: ReactNode;
}

export function SlideThemeProvider({ theme = DEFAULT_THEME_ID, children }: SlideThemeProviderProps) {
  return createElement(SlideThemeContext.Provider, { value: theme }, children);
}

/** Theme đang dùng; `override` là theme mà template nhận riêng qua thuộc tính. */
export function useSlideTheme(override?: CanonicalThemeId): ResolvedTheme {
  const active = useContext(SlideThemeContext);
  return resolveSlideTheme(override ?? active);
}
