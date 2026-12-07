import React, {createContext, useContext, useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {toRgba} from '../kernel/colorUtils';
import {useVideoTheme} from '../runtime/ThemeContext';
import {useSafeVideoConfig} from '../timeline/TimelineContext';
import {
  resolvePlatformSafeArea,
  type PlatformProfileId,
} from './platformProfiles';

export const STAGE_Z_LAYERS = {
  backdrop: 0,
  content: 10,
  annotations: 20,
  spotlight: 30,
  hud: 40,
  atmosphere: 50,
} as const;

export type StageOrientation = 'landscape' | 'portrait' | 'square';

export type StageSafeAreaPreset =
  | 'none'
  | 'broadcast-action'
  | 'broadcast-title'
  | 'social-vertical';

export interface StageSafeInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface StageContextValue {
  width: number;
  height: number;
  aspectRatio: number;
  orientation: StageOrientation;
  isPortrait: boolean;
  isLandscape: boolean;
  isSquare: boolean;
  scaleFrom1080p: number;
  safeArea: StageSafeAreaPreset;
  safeInsets: StageSafeInsets;
  zLayers: typeof STAGE_Z_LAYERS;
}

export function computeStageSafeInsets(
  width: number,
  height: number,
  safeArea: StageSafeAreaPreset = 'none'
): StageSafeInsets {
  if (safeArea === 'broadcast-action') {
    const padX = Math.round(width * 0.035);
    const padY = Math.round(height * 0.035);
    return {top: padY, right: padX, bottom: padY, left: padX};
  }
  if (safeArea === 'broadcast-title') {
    const padX = Math.round(width * 0.08);
    const padY = Math.round(height * 0.06);
    return {top: padY, right: padX, bottom: padY, left: padX};
  }
  if (safeArea === 'social-vertical') {
    return {
      top: Math.round(height * 0.12),
      right: Math.round(width * 0.15),
      bottom: Math.round(height * 0.28),
      left: Math.round(width * 0.05),
    };
  }
  return {top: 0, right: 0, bottom: 0, left: 0};
}

export function deriveStageContextValue(
  width: number,
  height: number,
  safeArea: StageSafeAreaPreset = 'none'
): StageContextValue {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const aspectRatio = safeW / safeH;
  const maxDim = Math.max(safeW, safeH);
  const orientation: StageOrientation =
    Math.abs(safeW - safeH) <= maxDim * 0.05
      ? 'square'
      : safeH > safeW
        ? 'portrait'
        : 'landscape';

  const scaleFrom1080p = Math.min(safeW / 1920, safeH / 1080);

  return {
    width: safeW,
    height: safeH,
    aspectRatio,
    orientation,
    isPortrait: orientation === 'portrait',
    isLandscape: orientation === 'landscape',
    isSquare: orientation === 'square',
    scaleFrom1080p,
    safeArea,
    safeInsets: computeStageSafeInsets(safeW, safeH, safeArea),
    zLayers: STAGE_Z_LAYERS,
  };
}

const StageContext = createContext<StageContextValue | null>(null);

export function useStageContext(): StageContextValue {
  const ctx = useContext(StageContext);
  const {width, height} = useSafeVideoConfig();
  return useMemo(
    () => ctx ?? deriveStageContextValue(width, height, 'none'),
    [ctx, width, height]
  );
}

export interface StageLayoutProps {
  children: React.ReactNode;
  backgroundColor?: string;
  padding?: number;
  align?: 'center' | 'start';
  safeArea?: StageSafeAreaPreset;
  /** Optional target platform profile; derives default `safeArea` when `safeArea` is omitted. */
  platform?: PlatformProfileId;
  /** When true, applies safe-area insets directly to StageLayout padding (default: false so backdrops stay full-bleed edge-to-edge). */
  applySafeInsets?: boolean;
  /** Draws dashed visual guide lines around the active safe-area bounds during authoring. */
  showSafeGuides?: boolean;
  style?: React.CSSProperties;
}

export const StageLayout: React.FC<StageLayoutProps> = ({
  children,
  backgroundColor,
  padding = 0,
  align = 'center',
  safeArea,
  platform,
  applySafeInsets = false,
  showSafeGuides = false,
  style,
}) => {
  const theme = useVideoTheme();
  const {width, height, isStatic} = useSafeVideoConfig();
  const resolvedSafeArea = resolvePlatformSafeArea(platform, safeArea);

  const stageValue = useMemo(
    () => deriveStageContextValue(width, height, resolvedSafeArea),
    [width, height, resolvedSafeArea]
  );

  const safeInsets = stageValue.safeInsets;
  const resolvedPadding: React.CSSProperties = applySafeInsets
    ? {
        paddingTop: padding + safeInsets.top,
        paddingRight: padding + safeInsets.right,
        paddingBottom: padding + safeInsets.bottom,
        paddingLeft: padding + safeInsets.left,
      }
    : {padding};

  const layoutStyle: React.CSSProperties = {
    backgroundColor: backgroundColor ?? theme.colors.background,
    color: theme.colors.textPrimary,
    fontFamily: theme.typography.fontFamily,
    justifyContent: align === 'center' ? 'center' : 'flex-start',
    alignItems: align === 'center' ? 'center' : 'flex-start',
    ...resolvedPadding,
    ...style,
  };

  const guideOverlay =
    showSafeGuides && resolvedSafeArea !== 'none' ? (
      <div
        aria-hidden="true"
        data-stage-safe-guides={resolvedSafeArea}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: STAGE_Z_LAYERS.atmosphere + 10,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: safeInsets.top,
            right: safeInsets.right,
            bottom: safeInsets.bottom,
            left: safeInsets.left,
            border: `2px dashed ${toRgba(theme.colors.accent, 0.72)}`,
            borderRadius: theme.layout.radiusSm,
            backgroundColor: 'transparent',
            boxSizing: 'border-box',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 8,
              left: 10,
              padding: '3px 8px',
              borderRadius: theme.layout.radiusSm,
              backgroundColor: toRgba(theme.colors.background, 0.86),
              border: `1px solid ${toRgba(theme.colors.accent, 0.5)}`,
              color: theme.colors.accent,
              fontFamily: theme.typography.monoFamily,
              fontSize: Math.max(12, Math.round(theme.typography.captionSize * 0.85)),
              fontWeight: 600,
            }}
          >
            {safeArea} · {stageValue.orientation} ({stageValue.width}×{stageValue.height})
          </span>
        </div>
      </div>
    ) : null;

  const content = (
    <StageContext.Provider value={stageValue}>
      {children}
      {guideOverlay}
    </StageContext.Provider>
  );

  if (isStatic) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          ...layoutStyle,
        }}
      >
        {content}
      </div>
    );
  }

  return <AbsoluteFill style={layoutStyle}>{content}</AbsoluteFill>;
};
