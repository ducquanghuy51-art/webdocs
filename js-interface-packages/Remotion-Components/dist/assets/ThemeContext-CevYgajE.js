var e=`import React, {createContext, useContext, useMemo} from 'react';\r
import {DEFAULT_THEME, PartialVideoTheme, VideoTheme} from '../kernel/tokens';\r
\r
const ThemeContext = createContext<VideoTheme>(DEFAULT_THEME);\r
\r
export interface VideoThemeProviderProps {\r
  theme?: PartialVideoTheme | VideoTheme;\r
  children: React.ReactNode;\r
}\r
\r
export const VideoThemeProvider: React.FC<VideoThemeProviderProps> = ({\r
  theme,\r
  children,\r
}) => {\r
  const parentTheme = useContext(ThemeContext);\r
\r
  const mergedTheme = useMemo<VideoTheme>(() => {\r
    if (!theme) {\r
      return parentTheme;\r
    }\r
    return {\r
      mode: theme.mode ?? parentTheme.mode,\r
      colors: {\r
        ...parentTheme.colors,\r
        ...theme.colors,\r
      },\r
      typography: {\r
        ...parentTheme.typography,\r
        ...theme.typography,\r
        mathScale:\r
          theme.typography?.mathScale ?? parentTheme.typography.mathScale ?? 1,\r
      },\r
      layout: {\r
        ...parentTheme.layout,\r
        ...theme.layout,\r
      },\r
      motion: {\r
        ...parentTheme.motion,\r
        ...theme.motion,\r
        springs: {\r
          spatial: {\r
            ...parentTheme.motion.springs.spatial,\r
            ...theme.motion?.springs?.spatial,\r
          },\r
          effects: {\r
            ...parentTheme.motion.springs.effects,\r
            ...theme.motion?.springs?.effects,\r
          },\r
          snappy: {\r
            ...parentTheme.motion.springs.snappy,\r
            ...theme.motion?.springs?.snappy,\r
          },\r
          gentle: {\r
            ...parentTheme.motion.springs.gentle,\r
            ...theme.motion?.springs?.gentle,\r
          },\r
          bouncy: {\r
            ...parentTheme.motion.springs.bouncy,\r
            ...theme.motion?.springs?.bouncy,\r
          },\r
          editorial: {\r
            ...parentTheme.motion.springs.editorial,\r
            ...theme.motion?.springs?.editorial,\r
          },\r
        },\r
      },\r
      effects: {\r
        ...parentTheme.effects,\r
        ...theme.effects,\r
        elevationShadows: {\r
          ...parentTheme.effects.elevationShadows,\r
          ...theme.effects?.elevationShadows,\r
        },\r
      },\r
    };\r
  }, [parentTheme, theme]);\r
\r
  return (\r
    <ThemeContext.Provider value={mergedTheme}>{children}</ThemeContext.Provider>\r
  );\r
};\r
\r
export const useVideoTheme = (): VideoTheme => {\r
  return useContext(ThemeContext);\r
};\r
`;export{e as default};