import React, {createContext, useContext, useMemo} from 'react';
import {DEFAULT_THEME, PartialVideoTheme, VideoTheme} from '../tokens/tokens';

const ThemeContext = createContext<VideoTheme>(DEFAULT_THEME);

export interface VideoThemeProviderProps {
  theme?: PartialVideoTheme | VideoTheme;
  children: React.ReactNode;
}

export const VideoThemeProvider: React.FC<VideoThemeProviderProps> = ({
  theme,
  children,
}) => {
  const parentTheme = useContext(ThemeContext);

  const mergedTheme = useMemo<VideoTheme>(() => {
    if (!theme) {
      return parentTheme;
    }
    return {
      mode: theme.mode ?? parentTheme.mode,
      colors: {
        ...parentTheme.colors,
        ...theme.colors,
      },
      typography: {
        ...parentTheme.typography,
        ...theme.typography,
        mathScale:
          theme.typography?.mathScale ?? parentTheme.typography.mathScale ?? 1,
        scaleFloors: {
          ...parentTheme.typography.scaleFloors,
          ...theme.typography?.scaleFloors,
        },
        lineHeights: {
          ...parentTheme.typography.lineHeights,
          ...theme.typography?.lineHeights,
        },
        letterSpacings: {
          ...parentTheme.typography.letterSpacings,
          ...theme.typography?.letterSpacings,
        },
      },
      layout: {
        ...parentTheme.layout,
        ...theme.layout,
        spacing: {
          ...parentTheme.layout.spacing,
          ...theme.layout?.spacing,
        },
        densityMultipliers: {
          ...parentTheme.layout.densityMultipliers,
          ...theme.layout?.densityMultipliers,
        },
        strokeScale: {
          ...parentTheme.layout.strokeScale,
          ...theme.layout?.strokeScale,
        },
      },
      motion: {
        ...parentTheme.motion,
        ...theme.motion,
        springs: {
          spatial: {
            ...parentTheme.motion.springs.spatial,
            ...theme.motion?.springs?.spatial,
          },
          effects: {
            ...parentTheme.motion.springs.effects,
            ...theme.motion?.springs?.effects,
          },
          snappy: {
            ...parentTheme.motion.springs.snappy,
            ...theme.motion?.springs?.snappy,
          },
          gentle: {
            ...parentTheme.motion.springs.gentle,
            ...theme.motion?.springs?.gentle,
          },
          bouncy: {
            ...parentTheme.motion.springs.bouncy,
            ...theme.motion?.springs?.bouncy,
          },
          editorial: {
            ...parentTheme.motion.springs.editorial,
            ...theme.motion?.springs?.editorial,
          },
        },
      },
      effects: {
        ...parentTheme.effects,
        ...theme.effects,
        elevationShadows: {
          ...parentTheme.effects.elevationShadows,
          ...theme.effects?.elevationShadows,
        },
      },
    };
  }, [parentTheme, theme]);

  return (
    <ThemeContext.Provider value={mergedTheme}>{children}</ThemeContext.Provider>
  );
};

export const useVideoTheme = (): VideoTheme => {
  return useContext(ThemeContext);
};
