import React from 'react';
import {
  Fade,
  MaskedRise,
  type MotionTimingProps,
  resolveSpacing,
  resolveTimingFrames,
  ScalePop,
  toRgba,
  useRenderCapabilities,
  useSafeVideoConfig,
  useVideoTheme,
  type VideoThemeDensityMode,
} from '@lib/core';
import {
  GlassSurface,
} from '@lib/primitives';
import {
  useStageContext,
} from '@lib/video';
import {clampLayoutValue, computeLayoutScale} from '../math/layoutMath';

export type ComparisonTone =
  | 'neutral'
  | 'accent'
  | 'positive'
  | 'negative'
  | 'warning';

export type ComparisonConnector = 'vs' | 'arrow' | 'neq' | 'line' | 'none';
export type ComparisonSurface = 'card' | 'glass' | 'subtle';

export interface ComparisonColumn {
  id: string;
  title: React.ReactNode;
  badge?: React.ReactNode;
  tone?: ComparisonTone;
  accentColor?: string;
  content: React.ReactNode;
  summary?: React.ReactNode;
}

export interface ComparisonFrameProps extends MotionTimingProps {
  /** 2 or 3 parallel columns to compare (e.g. Before/After or Method A vs B). */
  columns: ComparisonColumn[];
  /** Optional shared header strip above the columns. */
  header?: React.ReactNode;
  /** Optional shared footer strip below the columns. */
  footer?: React.ReactNode;
  /** Connector motif placed between adjacent columns (default `'vs'`). */
  connector?: ComparisonConnector;
  /** Card surface style for comparison columns (default `'card'`). */
  surface?: ComparisonSurface;
  /** Space between columns in pixels. */
  gap?: number;
  /** Density multiplier applied to default spacing tokens (`'spacious' | 'standard' | 'dense'`). */
  density?: VideoThemeDensityMode;
  /** Outer padding in pixels. */
  padding?: number;
  /** Animates columns and connector badge sequentially (default `true`). */
  animateColumns?: boolean;
  /** Delay step between adjacent columns in frames (default `8`). */
  staggerFrames?: number;
  /** Adds `StageContext.safeInsets` padding around the frame (default `false`). */
  respectSafeArea?: boolean;
  /** Default accent color override when column tone is `'accent'`. */
  accentColor?: string;
  style?: React.CSSProperties;
}

export const ComparisonFrame: React.FC<ComparisonFrameProps> = ({
  columns,
  header,
  footer,
  connector = 'vs',
  surface = 'card',
  gap,
  density = 'standard',
  padding = 0,
  animateColumns = true,
  staggerFrames = 3,
  respectSafeArea,
  accentColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const {fps} = useSafeVideoConfig();
  const stage = useStageContext();
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== 'none';

  const {typeScale, uiScale} = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation,
  });

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18,
  });

  const isHorizontal =
    stage.orientation === 'landscape' ||
    (stage.orientation === 'square' && columns.length <= 2);

  const resolvedGap =
    gap ?? resolveSpacing(theme, isHorizontal ? 24 : 16, density, uiScale);
  const cardPad = Math.round(theme.spacing[24] * (isHorizontal ? 1 : 0.85));
  const titleSize = Math.max(22, Math.round(theme.textSizes.subtitle * typeScale * 0.78));
  const badgeSize = Math.max(13, Math.round(theme.textSizes.caption * uiScale * 0.88));
  const summarySize = Math.max(15, Math.round(theme.textSizes.caption * uiScale * 0.96));

  const safeInsets = effectiveRespectSafeArea
    ? stage.safeInsets
    : {top: 0, right: 0, bottom: 0, left: 0};
  const isAcademicInkTheme = theme.mode === 'light' && theme.radius.lg <= 10;

  const resolveToneColor = (
    tone: ComparisonTone = 'neutral',
    colAccent?: string
  ): string => {
    if (colAccent) return colAccent;
    switch (tone) {
      case 'positive':
        return theme.colors.tones.success.ink;
      case 'negative':
        return theme.colors.tones.danger.ink;
      case 'warning':
        return theme.colors.tones.warning.ink;
      case 'accent':
        return accentColor ?? theme.colors.accent;
      case 'neutral':
      default:
        return theme.colors.textSecondary;
    }
  };

  const getConnectorSymbol = (): string | null => {
    if (connector === 'vs') return 'VS';
    if (connector === 'arrow') return isHorizontal ? '→' : '↓';
    if (connector === 'neq') return '≠';
    return null;
  };

  const connectorSymbol = getConnectorSymbol();

  const renderConnector = (idx: number): React.ReactNode => {
    if (connector === 'none') return null;

    const connectorSize = Math.round(48 * clampLayoutValue(uiScale, 0.72, 1.15));
    const badgeDelay = resolvedDelay + idx * staggerFrames + Math.round(staggerFrames * 0.5);
    const pillAccent = accentColor ?? theme.colors.accent;

    const axisLineStyle: React.CSSProperties = isHorizontal
      ? {
          width: 1,
          flex: '1 1 0%',
          minHeight: 16,
          background: `linear-gradient(180deg, transparent, ${theme.colors.border}, transparent)`,
        }
      : {
          height: 1,
          flex: '1 1 0%',
          minWidth: 16,
          background: `linear-gradient(90deg, transparent, ${theme.colors.border}, transparent)`,
        };

    const innerBadge = connectorSymbol ? (
      <div
        data-comparison-connector-symbol={connectorSymbol}
        style={{
          minWidth: connectorSize,
          height: connectorSize,
          padding: `0 ${Math.round(10 * uiScale)}px`,
          borderRadius: 999,
          backgroundColor: theme.colors.surfaceElevated,
          border: `${Math.max(1.5, theme.stroke.axis)}px solid ${toRgba(pillAccent, 0.56)}`,
          boxShadow: !isAcademicInkTheme ? theme.effects.elevationShadows.sm : undefined,
          color: pillAccent,
          fontFamily: theme.fonts.mono,
          fontSize: Math.max(16, Math.round(connectorSize * 0.38)),
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxSizing: 'border-box',
        }}
      >
        {connectorSymbol}
      </div>
    ) : null;

    return (
      <div
        key={`connector-${idx}`}
        aria-hidden="true"
        data-comparison-connector={connector}
        data-comparison-connector-orientation={isHorizontal ? 'horizontal' : 'vertical'}
        style={{
          display: 'flex',
          flexDirection: isHorizontal ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Math.round(10 * uiScale),
          flexShrink: 0,
          alignSelf: 'stretch',
        }}
      >
        <div style={axisLineStyle} />
        {innerBadge &&
          (animateColumns && !capabilities.reducedMotion ? (
            <ScalePop
              delayFrames={badgeDelay}
              durationFrames={14}
              fromScale={0.72}
              fromOpacity={0}
              springPreset="snappy"
            >
              {innerBadge}
            </ScalePop>
          ) : (
            innerBadge
          ))}
        <div style={axisLineStyle} />
      </div>
    );
  };

  return (
    <div
      data-comparison-frame="true"
      data-comparison-direction={isHorizontal ? 'row' : 'column'}
      data-comparison-count={columns.length}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: Math.round(resolvedGap * 0.8),
        paddingTop: padding + safeInsets.top,
        paddingRight: padding + safeInsets.right,
        paddingBottom: padding + safeInsets.bottom,
        paddingLeft: padding + safeInsets.left,
        fontFamily: theme.fonts.body,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {header && (
        <div data-comparison-header="true" style={{width: '100%', flexShrink: 0}}>
          {header}
        </div>
      )}

      <div
        style={{
          flex: '1 1 0%',
          minHeight: 0,
          minWidth: 0,
          width: '100%',
          display: 'flex',
          flexDirection: isHorizontal ? 'row' : 'column',
          alignItems: isHorizontal ? 'stretch' : 'stretch',
          justifyContent: 'center',
          gap: connector === 'none' ? resolvedGap : Math.round(resolvedGap * 0.55),
        }}
      >
        {columns.map((col, idx) => {
          const tone = col.tone ?? 'neutral';
          const toneColor = resolveToneColor(tone, col.accentColor);
          const colDelay = resolvedDelay + idx * staggerFrames;
          const borderAccent =
            tone === 'neutral' && !col.accentColor
              ? theme.colors.border
              : toRgba(toneColor, 0.44);

          const colBody = (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: Math.round(16 * uiScale),
                minHeight: 0,
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: Math.round(8 * uiScale),
                  paddingBottom: Math.round(12 * uiScale),
                  borderBottom: `1px solid ${theme.colors.borderSubtle}`,
                  flexShrink: 0,
                }}
              >
                {col.badge && (
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      padding: `${Math.round(4 * uiScale)}px ${Math.round(10 * uiScale)}px`,
                      borderRadius: theme.radius.sm,
                      backgroundColor: toRgba(toneColor, 0.14),
                      border: `1px solid ${toRgba(toneColor, 0.42)}`,
                      color: toneColor,
                      fontSize: badgeSize,
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {col.badge}
                  </div>
                )}
                <div
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: titleSize,
                    fontWeight: theme.fonts.displayWeight,
                    color: theme.colors.textPrimary,
                    lineHeight: 1.22,
                  }}
                >
                  {col.title}
                </div>
              </div>

              <div
                style={{
                  flex: '1 1 0%',
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {col.content}
              </div>

              {col.summary && (
                <div
                  style={{
                    flexShrink: 0,
                    paddingTop: Math.round(10 * uiScale),
                    borderTop: `1px solid ${theme.colors.borderSubtle}`,
                    fontSize: summarySize,
                    fontWeight: 600,
                    color: tone === 'neutral' ? theme.colors.textSecondary : toneColor,
                    lineHeight: 1.35,
                  }}
                >
                  {col.summary}
                </div>
              )}
            </div>
          );

          const surfaceCard =
            surface === 'glass' ? (
              <GlassSurface
                elevation="md"
                rimLight
                borderRadius={theme.radius.lg}
                padding={cardPad}
                borderColor={borderAccent}
                style={{
                  width: '100%',
                  height: '100%',
                  boxSizing: 'border-box',
                  borderTop: `${Math.max(3, Math.round(theme.stroke.emphasis))}px solid ${toneColor}`,
                }}
              >
                {colBody}
              </GlassSurface>
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: theme.radius.lg,
                  backgroundColor:
                    surface === 'subtle'
                      ? theme.colors.surfaceElevated
                      : theme.colors.surface,
                  border: `1px solid ${borderAccent}`,
                  borderTop: `${Math.max(3, Math.round(theme.stroke.emphasis))}px solid ${toneColor}`,
                  boxShadow:
                    surface === 'card' && !isAcademicInkTheme
                      ? theme.effects.elevationShadows.sm
                      : undefined,
                  padding: cardPad,
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {colBody}
              </div>
            );

          const wrappedColumn = (
            <div
              key={col.id}
              data-comparison-column={col.id}
              data-comparison-tone={tone}
              style={{
                flex: isHorizontal ? '1 1 0%' : '0 0 auto',
                minWidth: 0,
                minHeight: 0,
                width: isHorizontal ? 'auto' : '100%',
                display: 'flex',
              }}
            >
              {animateColumns && !capabilities.reducedMotion ? (
                <Fade
                  delayFrames={colDelay}
                  inFrames={resolvedDuration}
                  style={{width: '100%', height: '100%', display: 'flex'}}
                >
                  <MaskedRise
                    delayFrames={colDelay}
                    durationFrames={resolvedDuration}
                    distancePct={22}
                    overflowPadding="0.12em"
                    style={{width: '100%', height: '100%', display: 'flex'}}
                  >
                    <div style={{width: '100%', height: '100%', display: 'flex'}}>
                      {surfaceCard}
                    </div>
                  </MaskedRise>
                </Fade>
              ) : (
                surfaceCard
              )}
            </div>
          );

          if (idx < columns.length - 1) {
            return (
              <React.Fragment key={`pair-${col.id}`}>
                {wrappedColumn}
                {renderConnector(idx)}
              </React.Fragment>
            );
          }
          return wrappedColumn;
        })}
      </div>

      {footer && (
        <div data-comparison-footer="true" style={{width: '100%', flexShrink: 0}}>
          {footer}
        </div>
      )}
    </div>
  );
};
