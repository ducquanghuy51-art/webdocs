import React from 'react';
import {pickReadableTextColor} from '../../kernel/colorUtils';
import {Latex, SvgLatex} from '../../typography/Latex';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {resolveTimingFrames, useSafeVideoConfig} from '../../timeline/TimelineContext';
import {
  BaseEffectProps,
  EasingPreset,
  NonSpringEasingPreset,
  useMotionProgress,
} from '../../timeline/useMotionProgress';
import {
  type CalloutPlacement,
  type CalloutRouting,
  computeElbowCalloutPath,
  relaxVerticalCalloutPositions,
  resolveAutoCalloutLabelPoint,
} from '../opticsMath';

export type CalloutAnchorMarker = 'dot' | 'ring' | 'arrow' | 'crosshair' | 'none';
export type CalloutBadgeVariant = 'glass' | 'solid' | 'minimal';

export interface LeaderCalloutBaseProps extends BaseEffectProps {
  /** Anchor coordinate on the diagram/chart/code target. */
  anchorX: number;
  anchorY: number;
  /** Optional explicit coordinate for the label landing shelf. Auto-computed from `placement` & `distancePx` if omitted. */
  labelX?: number;
  labelY?: number;
  placement?: CalloutPlacement;
  distancePx?: number;
  routing?: CalloutRouting;
  cornerRadius?: number;
  marker?: CalloutAnchorMarker;
  /** Draws a background-colored stroke halo underneath the leader line for crisp separation over gridlines/curves. */
  halo?: boolean;
  haloWidth?: number;
  color?: string;
  strokeWidth?: number;
  /** Scientific LaTeX expression rendered inside the callout badge via <Latex> / <SvgLatex>. */
  latex?: string;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  /** Fraction [0.2..0.9] of progress dedicated to drawing the leader path before the label settles. */
  lineLeadRatio?: number;
  badgeVariant?: CalloutBadgeVariant;
  easing?: EasingPreset | ((t: number) => number);
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  exit?: 'auto' | 'none';
  exitEasing?: NonSpringEasingPreset | ((t: number) => number);
}

export interface LeaderCalloutProps extends LeaderCalloutBaseProps {
  unit?: 'px' | 'percent';
  width?: number;
  height?: number;
  zIndex?: number;
}

export interface SvgLeaderCalloutProps extends LeaderCalloutBaseProps {
  badgeWidth?: number;
  badgeHeight?: number;
  boundsWidth?: number;
  boundsHeight?: number;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

interface AnchorMarkerSvgProps {
  marker: CalloutAnchorMarker;
  ax: number;
  ay: number;
  nextPoint: {x: number; y: number};
  color: string;
  haloColor: string;
  strokeWidth: number;
  progress: number;
  intensity: number;
}

const AnchorMarkerSvg: React.FC<AnchorMarkerSvgProps> = ({
  marker,
  ax,
  ay,
  nextPoint,
  color,
  haloColor,
  strokeWidth,
  progress,
  intensity,
}) => {
  if (marker === 'none' || progress <= 0.002) {
    return null;
  }
  const scale = 0.2 + 0.8 * progress;
  const opacity = progress * intensity;

  if (marker === 'dot') {
    return (
      <g opacity={opacity}>
        <circle
          cx={ax}
          cy={ay}
          r={Math.max(4, strokeWidth * 3.4) * scale}
          fill={color}
          fillOpacity={0.2}
        />
        <circle
          cx={ax}
          cy={ay}
          r={Math.max(3, strokeWidth * 1.9) * scale}
          fill={color}
        />
      </g>
    );
  }

  if (marker === 'ring') {
    return (
      <circle
        cx={ax}
        cy={ay}
        r={Math.max(4.5, strokeWidth * 2.4) * scale}
        fill={haloColor}
        stroke={color}
        strokeWidth={strokeWidth}
        opacity={opacity}
      />
    );
  }

  if (marker === 'crosshair') {
    const r = Math.max(7, strokeWidth * 3.6) * scale;
    return (
      <g
        stroke={color}
        strokeWidth={Math.max(1.5, strokeWidth * 0.85)}
        strokeLinecap="round"
        opacity={opacity}
      >
        <line x1={ax - r} y1={ay} x2={ax - r * 0.35} y2={ay} />
        <line x1={ax + r * 0.35} y1={ay} x2={ax + r} y2={ay} />
        <line x1={ax} y1={ay - r} x2={ax} y2={ay - r * 0.35} />
        <line x1={ax} y1={ay + r * 0.35} x2={ax} y2={ay + r} />
        <circle cx={ax} cy={ay} r={Math.max(2, strokeWidth * 0.9)} fill={color} stroke="none" />
      </g>
    );
  }

  // 'arrow': arrowhead pointing into (ax, ay) from the first leader segment
  const dx = ax - nextPoint.x;
  const dy = ay - nextPoint.y;
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const size = Math.max(8, strokeWidth * 4.2) * scale;
  return (
    <g
      transform={`translate(${ax.toFixed(2)}, ${ay.toFixed(2)}) rotate(${angleDeg.toFixed(2)})`}
      opacity={opacity}
    >
      <path
        d={`M 0 0 L ${(-size).toFixed(2)} ${(-size * 0.45).toFixed(2)} L ${(-size * 0.72).toFixed(2)} 0 L ${(-size).toFixed(2)} ${(size * 0.45).toFixed(2)} Z`}
        fill={color}
      />
    </g>
  );
};

export const SvgLeaderCallout: React.FC<SvgLeaderCalloutProps> = ({
  anchorX,
  anchorY,
  labelX,
  labelY,
  placement = 'auto',
  distancePx = 92,
  routing = 'elbow-45',
  cornerRadius = 8,
  marker = 'dot',
  halo = true,
  haloWidth = 5,
  color,
  strokeWidth,
  latex,
  title,
  subtitle,
  children,
  lineLeadRatio = 0.55,
  badgeVariant = 'solid',
  badgeWidth = 220,
  badgeHeight = 56,
  boundsWidth = 1000,
  boundsHeight = 600,
  delayFrames,
  delaySec,
  durationFrames = 24,
  durationSec,
  easing = 'editorialOut',
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled,
  });

  if (disabled) {
    return null;
  }

  const resolvedColor =
    color ?? theme.effects?.calloutLineColor ?? theme.colors.accent;
  const resolvedHaloColor =
    theme.effects?.calloutHaloColor ?? theme.colors.background;
  const resolvedStroke = strokeWidth ?? theme.layout.strokeBase;
  const clampedIntensity = clamp01(intensity);
  const clampedProgress = clamp01(progress);

  if (clampedProgress <= 0.002) {
    return null;
  }

  const autoPoint = resolveAutoCalloutLabelPoint({
    anchorX,
    anchorY,
    placement,
    distancePx,
    boundsWidth,
    boundsHeight,
  });
  const endX = labelX ?? autoPoint.x;
  const endY = labelY ?? autoPoint.y;

  const route = computeElbowCalloutPath({
    anchorX,
    anchorY,
    labelX: endX,
    labelY: endY,
    routing,
    cornerRadius,
  });

  const lead = Math.max(0.2, Math.min(0.88, lineLeadRatio));
  const markerProgress = capabilities.reducedMotion
    ? clampedProgress
    : clamp01(clampedProgress / 0.28);
  const lineProgress = capabilities.reducedMotion
    ? clampedProgress
    : clamp01((clampedProgress - 0.08) / lead);
  const badgeProgress = capabilities.reducedMotion
    ? clampedProgress
    : clamp01((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));

  const badgeX = route.isRightward ? route.endX + 8 : route.endX - badgeWidth - 8;
  const badgeY = route.endY - badgeHeight / 2;
  const badgeSlideY = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 8;

  const cardBg =
    badgeVariant === 'minimal'
      ? 'none'
      : badgeVariant === 'glass'
        ? theme.effects?.glassBg ?? theme.colors.surface
        : theme.colors.surfaceElevated;
  const cardBorder =
    badgeVariant === 'minimal' ? 'none' : resolvedColor;

  return (
    <g style={style}>
      {halo && (
        <path
          d={route.pathD}
          fill="none"
          stroke={resolvedHaloColor}
          strokeWidth={resolvedStroke + haloWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - lineProgress}
          strokeOpacity={lineProgress > 0.002 ? 0.92 * clampedIntensity : 0}
        />
      )}

      <path
        d={route.pathD}
        fill="none"
        stroke={resolvedColor}
        strokeWidth={resolvedStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - lineProgress}
        strokeOpacity={lineProgress > 0.002 ? clampedIntensity : 0}
      />

      <AnchorMarkerSvg
        marker={marker}
        ax={anchorX}
        ay={anchorY}
        nextPoint={route.elbowPoints[1] ?? {x: endX, y: endY}}
        color={resolvedColor}
        haloColor={resolvedHaloColor}
        strokeWidth={resolvedStroke}
        progress={markerProgress}
        intensity={clampedIntensity}
      />

      {badgeProgress > 0.002 && (
        <g
          transform={`translate(0, ${badgeSlideY.toFixed(2)})`}
          opacity={badgeProgress * clampedIntensity}
        >
          {badgeVariant !== 'minimal' && (
            <rect
              x={badgeX}
              y={badgeY}
              width={badgeWidth}
              height={badgeHeight}
              rx={theme.layout.radiusMd}
              ry={theme.layout.radiusMd}
              fill={cardBg}
              stroke={cardBorder}
              strokeWidth={1.5}
            />
          )}

          {latex ? (
            <SvgLatex
              latex={latex}
              x={route.isRightward ? badgeX + 12 : badgeX + badgeWidth - 12}
              y={badgeY + badgeHeight / 2}
              boxWidth={Math.max(40, badgeWidth - 24)}
              boxHeight={Math.max(24, badgeHeight - 8)}
              fontSize={Math.max(18, theme.typography.labelSize)}
              color={theme.colors.textPrimary}
              anchor={route.isRightward ? 'start' : 'end'}
              vAnchor="center"
            />
          ) : title || subtitle ? (
            <g>
              {title && (
                <text
                  x={route.isRightward ? badgeX + 14 : badgeX + badgeWidth - 14}
                  y={badgeY + (subtitle ? badgeHeight * 0.42 : badgeHeight * 0.56)}
                  textAnchor={route.isRightward ? 'start' : 'end'}
                  dominantBaseline="middle"
                  fill={theme.colors.textPrimary}
                  fontSize={Math.max(16, theme.typography.captionSize + 2)}
                  fontWeight={700}
                  fontFamily={theme.typography.fontFamily}
                >
                  {title}
                </text>
              )}
              {subtitle && (
                <text
                  x={route.isRightward ? badgeX + 14 : badgeX + badgeWidth - 14}
                  y={badgeY + badgeHeight * 0.74}
                  textAnchor={route.isRightward ? 'start' : 'end'}
                  dominantBaseline="middle"
                  fill={theme.colors.textSecondary}
                  fontSize={Math.max(13, theme.typography.captionSize - 2)}
                  fontWeight={500}
                  fontFamily={theme.typography.fontFamily}
                >
                  {subtitle}
                </text>
              )}
            </g>
          ) : (
            children
          )}
        </g>
      )}
    </g>
  );
};

export const LeaderCallout: React.FC<LeaderCalloutProps> = ({
  anchorX,
  anchorY,
  labelX,
  labelY,
  placement = 'auto',
  distancePx = 110,
  routing = 'elbow-45',
  cornerRadius = 10,
  marker = 'dot',
  halo = true,
  haloWidth = 6,
  color,
  strokeWidth,
  latex,
  title,
  subtitle,
  children,
  lineLeadRatio = 0.55,
  badgeVariant = 'glass',
  unit = 'px',
  width,
  height,
  zIndex = STAGE_Z_LAYERS.annotations,
  delayFrames,
  delaySec,
  durationFrames = 24,
  durationSec,
  easing = 'editorialOut',
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const {width: videoW, height: videoH} = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled,
  });

  if (disabled) {
    return null;
  }

  const canvasW = width ?? videoW;
  const canvasH = height ?? videoH;
  const ax = unit === 'percent' ? (anchorX / 100) * canvasW : anchorX;
  const ay = unit === 'percent' ? (anchorY / 100) * canvasH : anchorY;

  const autoPt = resolveAutoCalloutLabelPoint({
    anchorX: ax,
    anchorY: ay,
    placement,
    distancePx,
    boundsWidth: canvasW,
    boundsHeight: canvasH,
  });

  const lx =
    labelX !== undefined
      ? unit === 'percent'
        ? (labelX / 100) * canvasW
        : labelX
      : autoPt.x;
  const ly =
    labelY !== undefined
      ? unit === 'percent'
        ? (labelY / 100) * canvasH
        : labelY
      : autoPt.y;

  const clampedProgress = clamp01(progress);
  const clampedIntensity = clamp01(intensity);
  if (clampedProgress <= 0.002) {
    return null;
  }

  const resolvedColor =
    color ?? theme.effects?.calloutLineColor ?? theme.colors.accent;
  const resolvedHaloColor =
    theme.effects?.calloutHaloColor ?? theme.colors.background;
  const resolvedStroke = strokeWidth ?? theme.layout.strokeBase;

  const route = computeElbowCalloutPath({
    anchorX: ax,
    anchorY: ay,
    labelX: lx,
    labelY: ly,
    routing,
    cornerRadius,
  });

  const lead = Math.max(0.2, Math.min(0.88, lineLeadRatio));
  const markerProgress = capabilities.reducedMotion
    ? clampedProgress
    : clamp01(clampedProgress / 0.28);
  const lineProgress = capabilities.reducedMotion
    ? clampedProgress
    : clamp01((clampedProgress - 0.08) / lead);
  const badgeProgress = capabilities.reducedMotion
    ? clampedProgress
    : clamp01((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));

  const useGlass = badgeVariant === 'glass';
  const glassBg =
    resolvedQuality === 'fast'
      ? theme.effects?.glassFallbackBg ?? theme.colors.surface
      : theme.effects?.glassBg ?? theme.colors.surface;
  const blurPx = theme.effects?.glassBlurPx ?? 12;
  const badgeBg =
    badgeVariant === 'minimal'
      ? 'transparent'
      : useGlass
        ? glassBg
        : theme.colors.surfaceElevated;
  const textColor =
    badgeVariant === 'minimal'
      ? theme.colors.textPrimary
      : pickReadableTextColor(badgeBg);

  const leftPct = (route.endX / Math.max(1, canvasW)) * 100;
  const topPct = (route.endY / Math.max(1, canvasH)) * 100;
  const slidePx = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 10;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasW} ${canvasH}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
          pointerEvents: 'none',
        }}
      >
        {halo && (
          <path
            d={route.pathD}
            fill="none"
            stroke={resolvedHaloColor}
            strokeWidth={resolvedStroke + haloWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - lineProgress}
            strokeOpacity={lineProgress > 0.002 ? 0.9 * clampedIntensity : 0}
          />
        )}

        <path
          d={route.pathD}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={resolvedStroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - lineProgress}
          strokeOpacity={lineProgress > 0.002 ? clampedIntensity : 0}
        />

        <AnchorMarkerSvg
          marker={marker}
          ax={ax}
          ay={ay}
          nextPoint={route.elbowPoints[1] ?? {x: lx, y: ly}}
          color={resolvedColor}
          haloColor={resolvedHaloColor}
          strokeWidth={resolvedStroke}
          progress={markerProgress}
          intensity={clampedIntensity}
        />
      </svg>

      {badgeProgress > 0.002 && (
        <div
          style={{
            position: 'absolute',
            left: `${leftPct.toFixed(3)}%`,
            top: `${topPct.toFixed(3)}%`,
            transform: `translate(${route.isRightward ? '10px' : 'calc(-100% - 10px)'}, calc(-50% + ${slidePx.toFixed(2)}px))`,
            opacity: badgeProgress * clampedIntensity,
            backgroundColor: badgeBg,
            color: textColor,
            border:
              badgeVariant === 'minimal'
                ? 'none'
                : `1px solid ${badgeVariant === 'glass' ? theme.effects?.glassBorder ?? resolvedColor : resolvedColor}`,
            borderBottom:
              badgeVariant === 'minimal'
                ? `2px solid ${resolvedColor}`
                : undefined,
            borderRadius: badgeVariant === 'minimal' ? 0 : theme.layout.radiusMd,
            padding: badgeVariant === 'minimal' ? '4px 6px' : '10px 16px',
            boxShadow:
              badgeVariant === 'minimal'
                ? undefined
                : useGlass
                  ? `inset 1px 1px 0 ${theme.effects?.glassRimTopLeft ?? 'rgba(255,255,255,0.22)'}, ${theme.effects?.elevationShadows?.sm ?? '0 8px 24px rgba(0,0,0,0.25)'}`
                  : theme.effects?.elevationShadows?.sm,
            backdropFilter:
              useGlass && resolvedQuality !== 'fast'
                ? `blur(${blurPx}px)`
                : undefined,
            WebkitBackdropFilter:
              useGlass && resolvedQuality !== 'fast'
                ? `blur(${blurPx}px)`
                : undefined,
            fontFamily: theme.typography.fontFamily,
            textAlign: route.textAlign,
            display: 'inline-flex',
            flexDirection: 'column',
            gap: 4,
            maxWidth: Math.round(canvasW * 0.34),
          }}
        >
          {title && (
            <div
              style={{
                fontSize: Math.max(18, theme.typography.labelSize),
                fontWeight: 700,
                lineHeight: 1.25,
                color: textColor,
              }}
            >
              {title}
            </div>
          )}
          {latex && (
            <Latex
              latex={latex}
              fontSize={Math.max(20, theme.typography.labelSize + 2)}
              color={textColor}
            />
          )}
          {subtitle && (
            <div
              style={{
                fontSize: Math.max(15, theme.typography.captionSize),
                fontWeight: 500,
                lineHeight: 1.35,
                color: theme.colors.textSecondary,
              }}
            >
              {subtitle}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
};

export interface LeaderCalloutGroupItem
  extends Omit<
    LeaderCalloutBaseProps,
    'delayFrames' | 'delaySec'
  > {
  id: string;
  delayFrames?: number;
  delaySec?: number;
}

export interface LeaderCalloutGroupProps {
  items: LeaderCalloutGroupItem[];
  unit?: 'px' | 'percent';
  width?: number;
  height?: number;
  minGapPx?: number;
  minY?: number;
  maxY?: number;
  delayFrames?: number;
  delaySec?: number;
  staggerFrames?: number;
  staggerSec?: number;
  zIndex?: number;
  style?: React.CSSProperties;
}

export const LeaderCalloutGroup: React.FC<LeaderCalloutGroupProps> = ({
  items,
  unit = 'px',
  width,
  height,
  minGapPx = 64,
  minY,
  maxY,
  delayFrames,
  delaySec,
  staggerFrames,
  staggerSec,
  zIndex = STAGE_Z_LAYERS.annotations,
  style,
}) => {
  const {width: videoW, height: videoH, fps} = useSafeVideoConfig();
  const canvasW = width ?? videoW;
  const canvasH = height ?? videoH;

  const baseDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: 8,
  });

  const resolvedTargets = items.map((item) => {
    const ax = unit === 'percent' ? (item.anchorX / 100) * canvasW : item.anchorX;
    const ay = unit === 'percent' ? (item.anchorY / 100) * canvasH : item.anchorY;
    const autoPt = resolveAutoCalloutLabelPoint({
      anchorX: ax,
      anchorY: ay,
      placement: item.placement ?? 'auto',
      distancePx: item.distancePx ?? 110,
      boundsWidth: canvasW,
      boundsHeight: canvasH,
    });
    const lx =
      item.labelX !== undefined
        ? unit === 'percent'
          ? (item.labelX / 100) * canvasW
          : item.labelX
        : autoPt.x;
    const ly =
      item.labelY !== undefined
        ? unit === 'percent'
          ? (item.labelY / 100) * canvasH
          : item.labelY
        : autoPt.y;
    const side: 'left' | 'right' = lx >= ax ? 'right' : 'left';
    return {item, ax, ay, lx, y: ly, side};
  });

  const relaxed = relaxVerticalCalloutPositions(
    resolvedTargets.map((t) => ({id: t.item.id, y: t.y, side: t.side})),
    {
      minGapPx,
      minY: minY ?? Math.round(canvasH * 0.08),
      maxY: maxY ?? Math.round(canvasH * 0.92),
    }
  );
  const relaxedById = new Map(relaxed.map((r) => [r.id, r.relaxedY]));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    >
      {resolvedTargets.map(({item, ax, ay, lx, y}, idx) => {
        const finalY = relaxedById.get(item.id) ?? y;
        const itemDelay =
          item.delayFrames !== undefined || item.delaySec !== undefined
            ? resolveTimingFrames({
                frames: item.delayFrames,
                seconds: item.delaySec,
                fps,
                fallbackFrames: 0,
              })
            : baseDelay + idx * resolvedStagger;

        return (
          <LeaderCallout
            key={item.id}
            {...item}
            unit="px"
            width={canvasW}
            height={canvasH}
            anchorX={ax}
            anchorY={ay}
            labelX={lx}
            labelY={finalY}
            delayFrames={itemDelay}
            zIndex={1}
          />
        );
      })}
    </div>
  );
};
