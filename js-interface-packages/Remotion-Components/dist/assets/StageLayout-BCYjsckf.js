var e=`import React, {createContext, useContext, useMemo} from 'react';\r
import {AbsoluteFill} from 'remotion';\r
import {toRgba} from '../kernel/colorUtils';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {useSafeVideoConfig} from '../timeline/TimelineContext';\r
import {\r
  resolvePlatformSafeArea,\r
  type PlatformProfileId,\r
} from './platformProfiles';\r
\r
export const STAGE_Z_LAYERS = {\r
  backdrop: 0,\r
  content: 10,\r
  annotations: 20,\r
  spotlight: 30,\r
  hud: 40,\r
  atmosphere: 50,\r
} as const;\r
\r
export type StageOrientation = 'landscape' | 'portrait' | 'square';\r
\r
export type StageSafeAreaPreset =\r
  | 'none'\r
  | 'broadcast-action'\r
  | 'broadcast-title'\r
  | 'social-vertical';\r
\r
export interface StageSafeInsets {\r
  top: number;\r
  right: number;\r
  bottom: number;\r
  left: number;\r
}\r
\r
export interface StageContextValue {\r
  width: number;\r
  height: number;\r
  aspectRatio: number;\r
  orientation: StageOrientation;\r
  isPortrait: boolean;\r
  isLandscape: boolean;\r
  isSquare: boolean;\r
  scaleFrom1080p: number;\r
  safeArea: StageSafeAreaPreset;\r
  safeInsets: StageSafeInsets;\r
  zLayers: typeof STAGE_Z_LAYERS;\r
}\r
\r
export function computeStageSafeInsets(\r
  width: number,\r
  height: number,\r
  safeArea: StageSafeAreaPreset = 'none'\r
): StageSafeInsets {\r
  if (safeArea === 'broadcast-action') {\r
    const padX = Math.round(width * 0.035);\r
    const padY = Math.round(height * 0.035);\r
    return {top: padY, right: padX, bottom: padY, left: padX};\r
  }\r
  if (safeArea === 'broadcast-title') {\r
    const padX = Math.round(width * 0.08);\r
    const padY = Math.round(height * 0.06);\r
    return {top: padY, right: padX, bottom: padY, left: padX};\r
  }\r
  if (safeArea === 'social-vertical') {\r
    return {\r
      top: Math.round(height * 0.12),\r
      right: Math.round(width * 0.15),\r
      bottom: Math.round(height * 0.28),\r
      left: Math.round(width * 0.05),\r
    };\r
  }\r
  return {top: 0, right: 0, bottom: 0, left: 0};\r
}\r
\r
export function deriveStageContextValue(\r
  width: number,\r
  height: number,\r
  safeArea: StageSafeAreaPreset = 'none'\r
): StageContextValue {\r
  const safeW = Math.max(1, width);\r
  const safeH = Math.max(1, height);\r
  const aspectRatio = safeW / safeH;\r
  const maxDim = Math.max(safeW, safeH);\r
  const orientation: StageOrientation =\r
    Math.abs(safeW - safeH) <= maxDim * 0.05\r
      ? 'square'\r
      : safeH > safeW\r
        ? 'portrait'\r
        : 'landscape';\r
\r
  const scaleFrom1080p = Math.min(safeW / 1920, safeH / 1080);\r
\r
  return {\r
    width: safeW,\r
    height: safeH,\r
    aspectRatio,\r
    orientation,\r
    isPortrait: orientation === 'portrait',\r
    isLandscape: orientation === 'landscape',\r
    isSquare: orientation === 'square',\r
    scaleFrom1080p,\r
    safeArea,\r
    safeInsets: computeStageSafeInsets(safeW, safeH, safeArea),\r
    zLayers: STAGE_Z_LAYERS,\r
  };\r
}\r
\r
const StageContext = createContext<StageContextValue | null>(null);\r
\r
export function useStageContext(): StageContextValue {\r
  const ctx = useContext(StageContext);\r
  const {width, height} = useSafeVideoConfig();\r
  return useMemo(\r
    () => ctx ?? deriveStageContextValue(width, height, 'none'),\r
    [ctx, width, height]\r
  );\r
}\r
\r
export interface StageLayoutProps {\r
  children: React.ReactNode;\r
  backgroundColor?: string;\r
  padding?: number;\r
  align?: 'center' | 'start';\r
  safeArea?: StageSafeAreaPreset;\r
  /** Optional target platform profile; derives default \`safeArea\` when \`safeArea\` is omitted. */\r
  platform?: PlatformProfileId;\r
  /** When true, applies safe-area insets directly to StageLayout padding (default: false so backdrops stay full-bleed edge-to-edge). */\r
  applySafeInsets?: boolean;\r
  /** Draws dashed visual guide lines around the active safe-area bounds during authoring. */\r
  showSafeGuides?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
export const StageLayout: React.FC<StageLayoutProps> = ({\r
  children,\r
  backgroundColor,\r
  padding = 0,\r
  align = 'center',\r
  safeArea,\r
  platform,\r
  applySafeInsets = false,\r
  showSafeGuides = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const {width, height, isStatic} = useSafeVideoConfig();\r
  const resolvedSafeArea = resolvePlatformSafeArea(platform, safeArea);\r
\r
  const stageValue = useMemo(\r
    () => deriveStageContextValue(width, height, resolvedSafeArea),\r
    [width, height, resolvedSafeArea]\r
  );\r
\r
  const safeInsets = stageValue.safeInsets;\r
  const resolvedPadding: React.CSSProperties = applySafeInsets\r
    ? {\r
        paddingTop: padding + safeInsets.top,\r
        paddingRight: padding + safeInsets.right,\r
        paddingBottom: padding + safeInsets.bottom,\r
        paddingLeft: padding + safeInsets.left,\r
      }\r
    : {padding};\r
\r
  const layoutStyle: React.CSSProperties = {\r
    backgroundColor: backgroundColor ?? theme.colors.background,\r
    color: theme.colors.textPrimary,\r
    fontFamily: theme.typography.fontFamily,\r
    justifyContent: align === 'center' ? 'center' : 'flex-start',\r
    alignItems: align === 'center' ? 'center' : 'flex-start',\r
    ...resolvedPadding,\r
    ...style,\r
  };\r
\r
  const guideOverlay =\r
    showSafeGuides && resolvedSafeArea !== 'none' ? (\r
      <div\r
        aria-hidden="true"\r
        data-stage-safe-guides={resolvedSafeArea}\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          pointerEvents: 'none',\r
          zIndex: STAGE_Z_LAYERS.atmosphere + 10,\r
        }}\r
      >\r
        <div\r
          style={{\r
            position: 'absolute',\r
            top: safeInsets.top,\r
            right: safeInsets.right,\r
            bottom: safeInsets.bottom,\r
            left: safeInsets.left,\r
            border: \`2px dashed \${toRgba(theme.colors.accent, 0.72)}\`,\r
            borderRadius: theme.layout.radiusSm,\r
            backgroundColor: 'transparent',\r
            boxSizing: 'border-box',\r
          }}\r
        >\r
          <span\r
            style={{\r
              position: 'absolute',\r
              top: 8,\r
              left: 10,\r
              padding: '3px 8px',\r
              borderRadius: theme.layout.radiusSm,\r
              backgroundColor: toRgba(theme.colors.background, 0.86),\r
              border: \`1px solid \${toRgba(theme.colors.accent, 0.5)}\`,\r
              color: theme.colors.accent,\r
              fontFamily: theme.typography.monoFamily,\r
              fontSize: Math.max(12, Math.round(theme.typography.captionSize * 0.85)),\r
              fontWeight: 600,\r
            }}\r
          >\r
            {safeArea} · {stageValue.orientation} ({stageValue.width}×{stageValue.height})\r
          </span>\r
        </div>\r
      </div>\r
    ) : null;\r
\r
  const content = (\r
    <StageContext.Provider value={stageValue}>\r
      {children}\r
      {guideOverlay}\r
    </StageContext.Provider>\r
  );\r
\r
  if (isStatic) {\r
    return (\r
      <div\r
        style={{\r
          position: 'relative',\r
          width: '100%',\r
          height: '100%',\r
          display: 'flex',\r
          flexDirection: 'column',\r
          boxSizing: 'border-box',\r
          ...layoutStyle,\r
        }}\r
      >\r
        {content}\r
      </div>\r
    );\r
  }\r
\r
  return <AbsoluteFill style={layoutStyle}>{content}</AbsoluteFill>;\r
};\r
`;export{e as default};