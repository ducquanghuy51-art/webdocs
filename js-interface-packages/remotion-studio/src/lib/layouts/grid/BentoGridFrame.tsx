import React from 'react';
import {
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
import {computeLayoutScale, resolveBentoGridLayout} from '../math/layoutMath';

export type BentoCardSurface = 'card' | 'glass' | 'muted' | 'outline';

export interface BentoItem {
  id: string;
  title?: React.ReactNode;
  eyebrow?: React.ReactNode;
  badge?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  /** Column span on landscape viewports (default `1`). */
  colSpan?: number;
  /** Row span on landscape/square viewports (default `1`). */
  rowSpan?: number;
  /** Card-specific accent color override. */
  accentColor?: string;
  /** Card-specific surface style override. */
  surface?: BentoCardSurface;
}

export interface BentoGridFrameProps extends MotionTimingProps {
  /** Modular Bento cells rendered inside the grid. */
  items: BentoItem[];
  /** Optional header strip above the Bento grid. */
  header?: React.ReactNode;
  /** Requested columns on landscape viewports (`1..4`, default `3`). */
  columns?: number;
  /** Column count when automatically reflowed onto portrait `9:16` stages (`1 | 2`, default `1`). */
  portraitColumns?: 1 | 2;
  /** Grid gap in pixels. */
  gap?: number;
  /** Density multiplier applied to default spacing tokens (`'spacious' | 'standard' | 'dense'`). */
  density?: VideoThemeDensityMode;
  /** Outer container padding in pixels. */
  padding?: number;
  /** Default card surface style across items (default `'card'`). */
  defaultSurface?: BentoCardSurface;
  /** Enables staggered entrance animation across cells (default `true`). */
  animateItems?: boolean;
  /** Delay step between cells in frames (default `5`). */
  staggerFrames?: number;
  /** Caps total stagger window in frames for large grids (default `24`). */
  maxStaggerWindowFrames?: number;
  /** Adds `StageContext.safeInsets` to outer padding when rendered standalone (default `false`). */
  respectSafeArea?: boolean;
  /** Default accent color across Bento cards. */
  accentColor?: string;
  style?: React.CSSProperties;
}

export const BentoGridFrame: React.FC<BentoGridFrameProps> = ({
  items,
  header,
  columns = 3,
  portraitColumns = 1,
  gap,
  density = 'standard',
  padding = 0,
  defaultSurface = 'card',
  animateItems = true,
  staggerFrames = 3,
  maxStaggerWindowFrames = 24,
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

  const gridLayout = resolveBentoGridLayout({
    itemCount: items.length,
    spans: items,
    columns,
    portraitColumns,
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

  const resolvedGap =
    gap ?? resolveSpacing(theme, stage.isPortrait ? 16 : 24, density, uiScale);
  const cardPad = Math.round(theme.spacing[24] * (stage.isPortrait ? 0.85 : 0.95));
  const eyebrowSize = Math.max(13, Math.round(theme.textSizes.caption * uiScale * 0.88));
  const cardTitleSize = Math.max(20, Math.round(theme.textSizes.subtitle * typeScale * 0.72));
  const footerSize = Math.max(14, Math.round(theme.textSizes.caption * uiScale));

  const safeInsets = effectiveRespectSafeArea
    ? stage.safeInsets
    : {top: 0, right: 0, bottom: 0, left: 0};

  const totalStaggerSpan =
    items.length > 1
      ? Math.min(maxStaggerWindowFrames, (items.length - 1) * Math.max(0, staggerFrames))
      : 0;

  const isAcademicInkTheme = theme.mode === 'light' && theme.radius.lg <= 10;

  return (
    <div
      data-bento-grid-frame="true"
      data-bento-columns={gridLayout.columns}
      data-bento-orientation={gridLayout.orientation}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: Math.round(resolvedGap * 0.85),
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
        <div data-bento-header="true" style={{width: '100%', flexShrink: 0}}>
          {header}
        </div>
      )}

      <div
        data-bento-grid="true"
        style={{
          flex: '1 1 0%',
          minHeight: 0,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: `repeat(${gridLayout.columns}, minmax(0, 1fr))`,
          gridAutoRows: stage.isPortrait ? 'minmax(0, auto)' : 'minmax(0, 1fr)',
          gap: resolvedGap,
        }}
      >
        {items.map((item, idx) => {
          const span = gridLayout.items[idx] ?? {index: idx, colSpan: 1, rowSpan: 1};
          const surface = item.surface ?? defaultSurface;
          const itemAccent = item.accentColor ?? accentColor ?? theme.colors.accent;
          const itemDelay =
            items.length > 1
              ? resolvedDelay + Math.round((idx / (items.length - 1)) * totalStaggerSpan)
              : resolvedDelay;

          const cellBody = (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: Math.round(12 * uiScale),
                minHeight: 0,
                boxSizing: 'border-box',
              }}
            >
              {(item.eyebrow || item.badge || item.title) && (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: Math.round(6 * uiScale),
                    flexShrink: 0,
                  }}
                >
                  {(item.eyebrow || item.badge) && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      {item.eyebrow ? (
                        <span
                          style={{
                            fontSize: eyebrowSize,
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: itemAccent,
                            lineHeight: 1.2,
                          }}
                        >
                          {item.eyebrow}
                        </span>
                      ) : (
                        <span />
                      )}
                      {item.badge && <div style={{flexShrink: 0}}>{item.badge}</div>}
                    </div>
                  )}
                  {item.title && (
                    <div
                      style={{
                        fontFamily: theme.fonts.display,
                        fontSize: cardTitleSize,
                        fontWeight: theme.fonts.displayWeight,
                        color: theme.colors.textPrimary,
                        lineHeight: 1.22,
                      }}
                    >
                      {item.title}
                    </div>
                  )}
                </div>
              )}

              <div
                style={{
                  flex: '1 1 0%',
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {item.content}
              </div>

              {item.footer && (
                <div
                  style={{
                    flexShrink: 0,
                    paddingTop: Math.round(10 * uiScale),
                    borderTop: `1px solid ${theme.colors.borderSubtle}`,
                    fontSize: footerSize,
                    color: theme.colors.textSecondary,
                    lineHeight: 1.35,
                  }}
                >
                  {item.footer}
                </div>
              )}
            </div>
          );

          let cardNode: React.ReactNode;
          if (surface === 'glass') {
            cardNode = (
              <GlassSurface
                elevation="md"
                rimLight
                borderRadius={theme.radius.lg}
                padding={cardPad}
                borderColor={
                  item.accentColor ? toRgba(item.accentColor, 0.32) : undefined
                }
                style={{
                  width: '100%',
                  height: '100%',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {cellBody}
              </GlassSurface>
            );
          } else {
            const bgColor =
              surface === 'muted'
                ? theme.colors.surfaceElevated
                : surface === 'outline'
                  ? toRgba(theme.colors.surface, 0.35)
                  : theme.colors.surface;
            const borderColor =
              surface === 'outline'
                ? toRgba(itemAccent, 0.48)
                : item.accentColor
                  ? toRgba(item.accentColor, 0.36)
                  : surface === 'muted'
                    ? theme.colors.borderSubtle
                    : theme.colors.border;

            cardNode = (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: theme.radius.lg,
                  backgroundColor: bgColor,
                  border: `${surface === 'outline' ? Math.max(1.5, theme.stroke.axis) : 1}px solid ${borderColor}`,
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
                {cellBody}
              </div>
            );
          }

          return (
            <div
              key={item.id}
              data-bento-item={item.id}
              data-bento-surface={surface}
              data-bento-colspan={span.colSpan}
              data-bento-rowspan={span.rowSpan}
              style={{
                gridColumn: span.colSpan > 1 ? `span ${span.colSpan}` : undefined,
                gridRow: span.rowSpan > 1 ? `span ${span.rowSpan}` : undefined,
                minWidth: 0,
                minHeight: 0,
                display: 'flex',
              }}
            >
              {animateItems && !capabilities.reducedMotion ? (
                <ScalePop
                  delayFrames={itemDelay}
                  durationFrames={resolvedDuration}
                  fromScale={0.94}
                  fromOpacity={0}
                  springPreset="snappy"
                  style={{width: '100%', height: '100%', display: 'flex'}}
                >
                  {cardNode}
                </ScalePop>
              ) : (
                cardNode
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
