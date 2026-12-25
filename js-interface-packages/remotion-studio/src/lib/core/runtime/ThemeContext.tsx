import React, {createContext, useContext} from 'react';
import type {CanonicalThemeId} from '@webdocs/scene-renderer/theme';
import {DEFAULT_THEME, VIDEO_THEMES, type VideoTheme} from '../tokens';

const ThemeContext = createContext<VideoTheme>(DEFAULT_THEME);

export interface VideoThemeProviderProps {
  /** Mã theme, hoặc theme lấy từ `useVideoTheme()`. Bỏ trống thì giữ theme bên ngoài. */
  theme?: CanonicalThemeId | VideoTheme;
  children: React.ReactNode;
}

export const VideoThemeProvider: React.FC<VideoThemeProviderProps> = ({theme, children}) => {
  const parentTheme = useContext(ThemeContext);
  const activeTheme = typeof theme === 'string' ? VIDEO_THEMES[theme] : (theme ?? parentTheme);
  if (!activeTheme) {
    throw new Error(`Không có theme "${String(theme)}".`);
  }

  return <ThemeContext.Provider value={activeTheme}>{children}</ThemeContext.Provider>;
};

export const useVideoTheme = (): VideoTheme => useContext(ThemeContext);
