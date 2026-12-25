'use client';

import { createContext, createElement, useContext, type ReactNode } from 'react';
import { CANONICAL_THEME_IDS, type CanonicalThemeId } from '@webdocs/scene-renderer';
import { SLIDE_THEME_EDITORIAL } from './editorial/editorial';
import { SLIDE_THEME_MODERN } from './modern/modern';
import { SLIDE_THEME_BLUEPRINT } from './blueprint/blueprint';
import { SLIDE_THEME_CHALKBOARD } from './chalkboard/chalkboard';

export { CANONICAL_THEME_IDS, type CanonicalThemeId };

export interface SlideThemeSpec {
  readonly id: CanonicalThemeId;
  readonly label: string;
  readonly legacyStyle: 'academic-editorial' | 'obsidian-kinetic' | 'blueprint-studio';
  readonly bg: string;
  readonly surface: string;
  readonly text: string;
  readonly accent: string;
}

export const SLIDE_CANONICAL_THEMES: Readonly<Record<CanonicalThemeId, SlideThemeSpec>> = {
  editorial: SLIDE_THEME_EDITORIAL,
  modern: SLIDE_THEME_MODERN,
  blueprint: SLIDE_THEME_BLUEPRINT,
  chalkboard: SLIDE_THEME_CHALKBOARD,
};

export function resolveSlideTheme(theme: CanonicalThemeId = 'editorial'): SlideThemeSpec {
  return SLIDE_CANONICAL_THEMES[theme] ?? SLIDE_CANONICAL_THEMES.editorial;
}

const SlideThemeContext = createContext<CanonicalThemeId>('editorial');

export interface SlideThemeProviderProps {
  readonly theme?: CanonicalThemeId;
  readonly children: ReactNode;
}

export function SlideThemeProvider({ theme = 'editorial', children }: SlideThemeProviderProps) {
  return createElement(SlideThemeContext.Provider, { value: theme }, children);
}

export function useSlideTheme(): SlideThemeSpec {
  return resolveSlideTheme(useContext(SlideThemeContext));
}
