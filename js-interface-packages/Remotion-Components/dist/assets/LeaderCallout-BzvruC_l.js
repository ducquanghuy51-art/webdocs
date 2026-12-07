var e=`import React from 'react';\r
import {pickReadableTextColor} from '../../kernel/colorUtils';\r
import {Latex, SvgLatex} from '../../typography/Latex';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {resolveTimingFrames, useSafeVideoConfig} from '../../timeline/TimelineContext';\r
import {\r
  BaseEffectProps,\r
  EasingPreset,\r
  NonSpringEasingPreset,\r
  useMotionProgress,\r
} from '../../timeline/useMotionProgress';\r
import {\r
  type CalloutPlacement,\r
  type CalloutRouting,\r
  computeElbowCalloutPath,\r
  relaxVerticalCalloutPositions,\r
  resolveAutoCalloutLabelPoint,\r
} from '../opticsMath';\r
\r
export type CalloutAnchorMarker = 'dot' | 'ring' | 'arrow' | 'crosshair' | 'none';\r
export type CalloutBadgeVariant = 'glass' | 'solid' | 'minimal';\r
\r
export interface LeaderCalloutBaseProps extends BaseEffectProps {\r
  /** Anchor coordinate on the diagram/chart/code target. */\r
  anchorX: number;\r
  anchorY: number;\r
  /** Optional explicit coordinate for the label landing shelf. Auto-computed from \`placement\` & \`distancePx\` if omitted. */\r
  labelX?: number;\r
  labelY?: number;\r
  placement?: CalloutPlacement;\r
  distancePx?: number;\r
  routing?: CalloutRouting;\r
  cornerRadius?: number;\r
  marker?: CalloutAnchorMarker;\r
  /** Draws a background-colored stroke halo underneath the leader line for crisp separation over gridlines/curves. */\r
  halo?: boolean;\r
  haloWidth?: number;\r
  color?: string;\r
  strokeWidth?: number;\r
  /** Scientific LaTeX expression rendered inside the callout badge via <Latex> / <SvgLatex>. */\r
  latex?: string;\r
  title?: string;\r
  subtitle?: string;\r
  children?: React.ReactNode;\r
  /** Fraction [0.2..0.9] of progress dedicated to drawing the leader path before the label settles. */\r
  lineLeadRatio?: number;\r
  badgeVariant?: CalloutBadgeVariant;\r
  easing?: EasingPreset | ((t: number) => number);\r
  outFrames?: number;\r
  outSec?: number;\r
  totalFrames?: number;\r
  totalSec?: number;\r
  exit?: 'auto' | 'none';\r
  exitEasing?: NonSpringEasingPreset | ((t: number) => number);\r
}\r
\r
export interface LeaderCalloutProps extends LeaderCalloutBaseProps {\r
  unit?: 'px' | 'percent';\r
  width?: number;\r
  height?: number;\r
  zIndex?: number;\r
}\r
\r
export interface SvgLeaderCalloutProps extends LeaderCalloutBaseProps {\r
  badgeWidth?: number;\r
  badgeHeight?: number;\r
  boundsWidth?: number;\r
  boundsHeight?: number;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
interface AnchorMarkerSvgProps {\r
  marker: CalloutAnchorMarker;\r
  ax: number;\r
  ay: number;\r
  nextPoint: {x: number; y: number};\r
  color: string;\r
  haloColor: string;\r
  strokeWidth: number;\r
  progress: number;\r
  intensity: number;\r
}\r
\r
const AnchorMarkerSvg: React.FC<AnchorMarkerSvgProps> = ({\r
  marker,\r
  ax,\r
  ay,\r
  nextPoint,\r
  color,\r
  haloColor,\r
  strokeWidth,\r
  progress,\r
  intensity,\r
}) => {\r
  if (marker === 'none' || progress <= 0.002) {\r
    return null;\r
  }\r
  const scale = 0.2 + 0.8 * progress;\r
  const opacity = progress * intensity;\r
\r
  if (marker === 'dot') {\r
    return (\r
      <g opacity={opacity}>\r
        <circle\r
          cx={ax}\r
          cy={ay}\r
          r={Math.max(4, strokeWidth * 3.4) * scale}\r
          fill={color}\r
          fillOpacity={0.2}\r
        />\r
        <circle\r
          cx={ax}\r
          cy={ay}\r
          r={Math.max(3, strokeWidth * 1.9) * scale}\r
          fill={color}\r
        />\r
      </g>\r
    );\r
  }\r
\r
  if (marker === 'ring') {\r
    return (\r
      <circle\r
        cx={ax}\r
        cy={ay}\r
        r={Math.max(4.5, strokeWidth * 2.4) * scale}\r
        fill={haloColor}\r
        stroke={color}\r
        strokeWidth={strokeWidth}\r
        opacity={opacity}\r
      />\r
    );\r
  }\r
\r
  if (marker === 'crosshair') {\r
    const r = Math.max(7, strokeWidth * 3.6) * scale;\r
    return (\r
      <g\r
        stroke={color}\r
        strokeWidth={Math.max(1.5, strokeWidth * 0.85)}\r
        strokeLinecap="round"\r
        opacity={opacity}\r
      >\r
        <line x1={ax - r} y1={ay} x2={ax - r * 0.35} y2={ay} />\r
        <line x1={ax + r * 0.35} y1={ay} x2={ax + r} y2={ay} />\r
        <line x1={ax} y1={ay - r} x2={ax} y2={ay - r * 0.35} />\r
        <line x1={ax} y1={ay + r * 0.35} x2={ax} y2={ay + r} />\r
        <circle cx={ax} cy={ay} r={Math.max(2, strokeWidth * 0.9)} fill={color} stroke="none" />\r
      </g>\r
    );\r
  }\r
\r
  // 'arrow': arrowhead pointing into (ax, ay) from the first leader segment\r
  const dx = ax - nextPoint.x;\r
  const dy = ay - nextPoint.y;\r
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;\r
  const size = Math.max(8, strokeWidth * 4.2) * scale;\r
  return (\r
    <g\r
      transform={\`translate(\${ax.toFixed(2)}, \${ay.toFixed(2)}) rotate(\${angleDeg.toFixed(2)})\`}\r
      opacity={opacity}\r
    >\r
      <path\r
        d={\`M 0 0 L \${(-size).toFixed(2)} \${(-size * 0.45).toFixed(2)} L \${(-size * 0.72).toFixed(2)} 0 L \${(-size).toFixed(2)} \${(size * 0.45).toFixed(2)} Z\`}\r
        fill={color}\r
      />\r
    </g>\r
  );\r
};\r
\r
export const SvgLeaderCallout: React.FC<SvgLeaderCalloutProps> = ({\r
  anchorX,\r
  anchorY,\r
  labelX,\r
  labelY,\r
  placement = 'auto',\r
  distancePx = 92,\r
  routing = 'elbow-45',\r
  cornerRadius = 8,\r
  marker = 'dot',\r
  halo = true,\r
  haloWidth = 5,\r
  color,\r
  strokeWidth,\r
  latex,\r
  title,\r
  subtitle,\r
  children,\r
  lineLeadRatio = 0.55,\r
  badgeVariant = 'solid',\r
  badgeWidth = 220,\r
  badgeHeight = 56,\r
  boundsWidth = 1000,\r
  boundsHeight = 600,\r
  delayFrames,\r
  delaySec,\r
  durationFrames = 24,\r
  durationSec,\r
  easing = 'editorialOut',\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit,\r
  exitEasing,\r
  intensity = 1,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing,\r
    outFrames,\r
    outSec,\r
    totalFrames,\r
    totalSec,\r
    exit,\r
    exitEasing,\r
    staticBehavior,\r
    disabled,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  const resolvedColor =\r
    color ?? theme.effects?.calloutLineColor ?? theme.colors.accent;\r
  const resolvedHaloColor =\r
    theme.effects?.calloutHaloColor ?? theme.colors.background;\r
  const resolvedStroke = strokeWidth ?? theme.layout.strokeBase;\r
  const clampedIntensity = clamp01(intensity);\r
  const clampedProgress = clamp01(progress);\r
\r
  if (clampedProgress <= 0.002) {\r
    return null;\r
  }\r
\r
  const autoPoint = resolveAutoCalloutLabelPoint({\r
    anchorX,\r
    anchorY,\r
    placement,\r
    distancePx,\r
    boundsWidth,\r
    boundsHeight,\r
  });\r
  const endX = labelX ?? autoPoint.x;\r
  const endY = labelY ?? autoPoint.y;\r
\r
  const route = computeElbowCalloutPath({\r
    anchorX,\r
    anchorY,\r
    labelX: endX,\r
    labelY: endY,\r
    routing,\r
    cornerRadius,\r
  });\r
\r
  const lead = Math.max(0.2, Math.min(0.88, lineLeadRatio));\r
  const markerProgress = capabilities.reducedMotion\r
    ? clampedProgress\r
    : clamp01(clampedProgress / 0.28);\r
  const lineProgress = capabilities.reducedMotion\r
    ? clampedProgress\r
    : clamp01((clampedProgress - 0.08) / lead);\r
  const badgeProgress = capabilities.reducedMotion\r
    ? clampedProgress\r
    : clamp01((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));\r
\r
  const badgeX = route.isRightward ? route.endX + 8 : route.endX - badgeWidth - 8;\r
  const badgeY = route.endY - badgeHeight / 2;\r
  const badgeSlideY = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 8;\r
\r
  const cardBg =\r
    badgeVariant === 'minimal'\r
      ? 'none'\r
      : badgeVariant === 'glass'\r
        ? theme.effects?.glassBg ?? theme.colors.surface\r
        : theme.colors.surfaceElevated;\r
  const cardBorder =\r
    badgeVariant === 'minimal' ? 'none' : resolvedColor;\r
\r
  return (\r
    <g style={style}>\r
      {halo && (\r
        <path\r
          d={route.pathD}\r
          fill="none"\r
          stroke={resolvedHaloColor}\r
          strokeWidth={resolvedStroke + haloWidth}\r
          strokeLinecap="round"\r
          strokeLinejoin="round"\r
          pathLength={1}\r
          strokeDasharray={1}\r
          strokeDashoffset={1 - lineProgress}\r
          strokeOpacity={lineProgress > 0.002 ? 0.92 * clampedIntensity : 0}\r
        />\r
      )}\r
\r
      <path\r
        d={route.pathD}\r
        fill="none"\r
        stroke={resolvedColor}\r
        strokeWidth={resolvedStroke}\r
        strokeLinecap="round"\r
        strokeLinejoin="round"\r
        pathLength={1}\r
        strokeDasharray={1}\r
        strokeDashoffset={1 - lineProgress}\r
        strokeOpacity={lineProgress > 0.002 ? clampedIntensity : 0}\r
      />\r
\r
      <AnchorMarkerSvg\r
        marker={marker}\r
        ax={anchorX}\r
        ay={anchorY}\r
        nextPoint={route.elbowPoints[1] ?? {x: endX, y: endY}}\r
        color={resolvedColor}\r
        haloColor={resolvedHaloColor}\r
        strokeWidth={resolvedStroke}\r
        progress={markerProgress}\r
        intensity={clampedIntensity}\r
      />\r
\r
      {badgeProgress > 0.002 && (\r
        <g\r
          transform={\`translate(0, \${badgeSlideY.toFixed(2)})\`}\r
          opacity={badgeProgress * clampedIntensity}\r
        >\r
          {badgeVariant !== 'minimal' && (\r
            <rect\r
              x={badgeX}\r
              y={badgeY}\r
              width={badgeWidth}\r
              height={badgeHeight}\r
              rx={theme.layout.radiusMd}\r
              ry={theme.layout.radiusMd}\r
              fill={cardBg}\r
              stroke={cardBorder}\r
              strokeWidth={1.5}\r
            />\r
          )}\r
\r
          {latex ? (\r
            <SvgLatex\r
              latex={latex}\r
              x={route.isRightward ? badgeX + 12 : badgeX + badgeWidth - 12}\r
              y={badgeY + badgeHeight / 2}\r
              boxWidth={Math.max(40, badgeWidth - 24)}\r
              boxHeight={Math.max(24, badgeHeight - 8)}\r
              fontSize={Math.max(18, theme.typography.labelSize)}\r
              color={theme.colors.textPrimary}\r
              anchor={route.isRightward ? 'start' : 'end'}\r
              vAnchor="center"\r
            />\r
          ) : title || subtitle ? (\r
            <g>\r
              {title && (\r
                <text\r
                  x={route.isRightward ? badgeX + 14 : badgeX + badgeWidth - 14}\r
                  y={badgeY + (subtitle ? badgeHeight * 0.42 : badgeHeight * 0.56)}\r
                  textAnchor={route.isRightward ? 'start' : 'end'}\r
                  dominantBaseline="middle"\r
                  fill={theme.colors.textPrimary}\r
                  fontSize={Math.max(16, theme.typography.captionSize + 2)}\r
                  fontWeight={700}\r
                  fontFamily={theme.typography.fontFamily}\r
                >\r
                  {title}\r
                </text>\r
              )}\r
              {subtitle && (\r
                <text\r
                  x={route.isRightward ? badgeX + 14 : badgeX + badgeWidth - 14}\r
                  y={badgeY + badgeHeight * 0.74}\r
                  textAnchor={route.isRightward ? 'start' : 'end'}\r
                  dominantBaseline="middle"\r
                  fill={theme.colors.textSecondary}\r
                  fontSize={Math.max(13, theme.typography.captionSize - 2)}\r
                  fontWeight={500}\r
                  fontFamily={theme.typography.fontFamily}\r
                >\r
                  {subtitle}\r
                </text>\r
              )}\r
            </g>\r
          ) : (\r
            children\r
          )}\r
        </g>\r
      )}\r
    </g>\r
  );\r
};\r
\r
export const LeaderCallout: React.FC<LeaderCalloutProps> = ({\r
  anchorX,\r
  anchorY,\r
  labelX,\r
  labelY,\r
  placement = 'auto',\r
  distancePx = 110,\r
  routing = 'elbow-45',\r
  cornerRadius = 10,\r
  marker = 'dot',\r
  halo = true,\r
  haloWidth = 6,\r
  color,\r
  strokeWidth,\r
  latex,\r
  title,\r
  subtitle,\r
  children,\r
  lineLeadRatio = 0.55,\r
  badgeVariant = 'glass',\r
  unit = 'px',\r
  width,\r
  height,\r
  zIndex = STAGE_Z_LAYERS.annotations,\r
  delayFrames,\r
  delaySec,\r
  durationFrames = 24,\r
  durationSec,\r
  easing = 'editorialOut',\r
  outFrames,\r
  outSec,\r
  totalFrames,\r
  totalSec,\r
  exit,\r
  exitEasing,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const {width: videoW, height: videoH} = useSafeVideoConfig();\r
  const resolvedQuality = quality ?? capabilities.quality;\r
\r
  const {progress} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: durationSec !== undefined ? undefined : durationFrames,\r
    durationSec,\r
    easing,\r
    outFrames,\r
    outSec,\r
    totalFrames,\r
    totalSec,\r
    exit,\r
    exitEasing,\r
    staticBehavior,\r
    disabled,\r
  });\r
\r
  if (disabled) {\r
    return null;\r
  }\r
\r
  const canvasW = width ?? videoW;\r
  const canvasH = height ?? videoH;\r
  const ax = unit === 'percent' ? (anchorX / 100) * canvasW : anchorX;\r
  const ay = unit === 'percent' ? (anchorY / 100) * canvasH : anchorY;\r
\r
  const autoPt = resolveAutoCalloutLabelPoint({\r
    anchorX: ax,\r
    anchorY: ay,\r
    placement,\r
    distancePx,\r
    boundsWidth: canvasW,\r
    boundsHeight: canvasH,\r
  });\r
\r
  const lx =\r
    labelX !== undefined\r
      ? unit === 'percent'\r
        ? (labelX / 100) * canvasW\r
        : labelX\r
      : autoPt.x;\r
  const ly =\r
    labelY !== undefined\r
      ? unit === 'percent'\r
        ? (labelY / 100) * canvasH\r
        : labelY\r
      : autoPt.y;\r
\r
  const clampedProgress = clamp01(progress);\r
  const clampedIntensity = clamp01(intensity);\r
  if (clampedProgress <= 0.002) {\r
    return null;\r
  }\r
\r
  const resolvedColor =\r
    color ?? theme.effects?.calloutLineColor ?? theme.colors.accent;\r
  const resolvedHaloColor =\r
    theme.effects?.calloutHaloColor ?? theme.colors.background;\r
  const resolvedStroke = strokeWidth ?? theme.layout.strokeBase;\r
\r
  const route = computeElbowCalloutPath({\r
    anchorX: ax,\r
    anchorY: ay,\r
    labelX: lx,\r
    labelY: ly,\r
    routing,\r
    cornerRadius,\r
  });\r
\r
  const lead = Math.max(0.2, Math.min(0.88, lineLeadRatio));\r
  const markerProgress = capabilities.reducedMotion\r
    ? clampedProgress\r
    : clamp01(clampedProgress / 0.28);\r
  const lineProgress = capabilities.reducedMotion\r
    ? clampedProgress\r
    : clamp01((clampedProgress - 0.08) / lead);\r
  const badgeProgress = capabilities.reducedMotion\r
    ? clampedProgress\r
    : clamp01((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));\r
\r
  const useGlass = badgeVariant === 'glass';\r
  const glassBg =\r
    resolvedQuality === 'fast'\r
      ? theme.effects?.glassFallbackBg ?? theme.colors.surface\r
      : theme.effects?.glassBg ?? theme.colors.surface;\r
  const blurPx = theme.effects?.glassBlurPx ?? 12;\r
  const badgeBg =\r
    badgeVariant === 'minimal'\r
      ? 'transparent'\r
      : useGlass\r
        ? glassBg\r
        : theme.colors.surfaceElevated;\r
  const textColor =\r
    badgeVariant === 'minimal'\r
      ? theme.colors.textPrimary\r
      : pickReadableTextColor(badgeBg);\r
\r
  const leftPct = (route.endX / Math.max(1, canvasW)) * 100;\r
  const topPct = (route.endY / Math.max(1, canvasH)) * 100;\r
  const slidePx = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 10;\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      <svg\r
        width="100%"\r
        height="100%"\r
        viewBox={\`0 0 \${canvasW} \${canvasH}\`}\r
        preserveAspectRatio="none"\r
        aria-hidden="true"\r
        style={{\r
          position: 'absolute',\r
          inset: 0,\r
          overflow: 'visible',\r
          pointerEvents: 'none',\r
        }}\r
      >\r
        {halo && (\r
          <path\r
            d={route.pathD}\r
            fill="none"\r
            stroke={resolvedHaloColor}\r
            strokeWidth={resolvedStroke + haloWidth}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            pathLength={1}\r
            strokeDasharray={1}\r
            strokeDashoffset={1 - lineProgress}\r
            strokeOpacity={lineProgress > 0.002 ? 0.9 * clampedIntensity : 0}\r
          />\r
        )}\r
\r
        <path\r
          d={route.pathD}\r
          fill="none"\r
          stroke={resolvedColor}\r
          strokeWidth={resolvedStroke}\r
          strokeLinecap="round"\r
          strokeLinejoin="round"\r
          pathLength={1}\r
          strokeDasharray={1}\r
          strokeDashoffset={1 - lineProgress}\r
          strokeOpacity={lineProgress > 0.002 ? clampedIntensity : 0}\r
        />\r
\r
        <AnchorMarkerSvg\r
          marker={marker}\r
          ax={ax}\r
          ay={ay}\r
          nextPoint={route.elbowPoints[1] ?? {x: lx, y: ly}}\r
          color={resolvedColor}\r
          haloColor={resolvedHaloColor}\r
          strokeWidth={resolvedStroke}\r
          progress={markerProgress}\r
          intensity={clampedIntensity}\r
        />\r
      </svg>\r
\r
      {badgeProgress > 0.002 && (\r
        <div\r
          style={{\r
            position: 'absolute',\r
            left: \`\${leftPct.toFixed(3)}%\`,\r
            top: \`\${topPct.toFixed(3)}%\`,\r
            transform: \`translate(\${route.isRightward ? '10px' : 'calc(-100% - 10px)'}, calc(-50% + \${slidePx.toFixed(2)}px))\`,\r
            opacity: badgeProgress * clampedIntensity,\r
            backgroundColor: badgeBg,\r
            color: textColor,\r
            border:\r
              badgeVariant === 'minimal'\r
                ? 'none'\r
                : \`1px solid \${badgeVariant === 'glass' ? theme.effects?.glassBorder ?? resolvedColor : resolvedColor}\`,\r
            borderBottom:\r
              badgeVariant === 'minimal'\r
                ? \`2px solid \${resolvedColor}\`\r
                : undefined,\r
            borderRadius: badgeVariant === 'minimal' ? 0 : theme.layout.radiusMd,\r
            padding: badgeVariant === 'minimal' ? '4px 6px' : '10px 16px',\r
            boxShadow:\r
              badgeVariant === 'minimal'\r
                ? undefined\r
                : useGlass\r
                  ? \`inset 1px 1px 0 \${theme.effects?.glassRimTopLeft ?? 'rgba(255,255,255,0.22)'}, \${theme.effects?.elevationShadows?.sm ?? '0 8px 24px rgba(0,0,0,0.25)'}\`\r
                  : theme.effects?.elevationShadows?.sm,\r
            backdropFilter:\r
              useGlass && resolvedQuality !== 'fast'\r
                ? \`blur(\${blurPx}px)\`\r
                : undefined,\r
            WebkitBackdropFilter:\r
              useGlass && resolvedQuality !== 'fast'\r
                ? \`blur(\${blurPx}px)\`\r
                : undefined,\r
            fontFamily: theme.typography.fontFamily,\r
            textAlign: route.textAlign,\r
            display: 'inline-flex',\r
            flexDirection: 'column',\r
            gap: 4,\r
            maxWidth: Math.round(canvasW * 0.34),\r
          }}\r
        >\r
          {title && (\r
            <div\r
              style={{\r
                fontSize: Math.max(18, theme.typography.labelSize),\r
                fontWeight: 700,\r
                lineHeight: 1.25,\r
                color: textColor,\r
              }}\r
            >\r
              {title}\r
            </div>\r
          )}\r
          {latex && (\r
            <Latex\r
              latex={latex}\r
              fontSize={Math.max(20, theme.typography.labelSize + 2)}\r
              color={textColor}\r
            />\r
          )}\r
          {subtitle && (\r
            <div\r
              style={{\r
                fontSize: Math.max(15, theme.typography.captionSize),\r
                fontWeight: 500,\r
                lineHeight: 1.35,\r
                color: theme.colors.textSecondary,\r
              }}\r
            >\r
              {subtitle}\r
            </div>\r
          )}\r
          {children}\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
\r
export interface LeaderCalloutGroupItem\r
  extends Omit<\r
    LeaderCalloutBaseProps,\r
    'delayFrames' | 'delaySec'\r
  > {\r
  id: string;\r
  delayFrames?: number;\r
  delaySec?: number;\r
}\r
\r
export interface LeaderCalloutGroupProps {\r
  items: LeaderCalloutGroupItem[];\r
  unit?: 'px' | 'percent';\r
  width?: number;\r
  height?: number;\r
  minGapPx?: number;\r
  minY?: number;\r
  maxY?: number;\r
  delayFrames?: number;\r
  delaySec?: number;\r
  staggerFrames?: number;\r
  staggerSec?: number;\r
  zIndex?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const LeaderCalloutGroup: React.FC<LeaderCalloutGroupProps> = ({\r
  items,\r
  unit = 'px',\r
  width,\r
  height,\r
  minGapPx = 64,\r
  minY,\r
  maxY,\r
  delayFrames,\r
  delaySec,\r
  staggerFrames,\r
  staggerSec,\r
  zIndex = STAGE_Z_LAYERS.annotations,\r
  style,\r
}) => {\r
  const {width: videoW, height: videoH, fps} = useSafeVideoConfig();\r
  const canvasW = width ?? videoW;\r
  const canvasH = height ?? videoH;\r
\r
  const baseDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedStagger = resolveTimingFrames({\r
    frames: staggerFrames,\r
    seconds: staggerSec,\r
    fps,\r
    fallbackFrames: 8,\r
  });\r
\r
  const resolvedTargets = items.map((item) => {\r
    const ax = unit === 'percent' ? (item.anchorX / 100) * canvasW : item.anchorX;\r
    const ay = unit === 'percent' ? (item.anchorY / 100) * canvasH : item.anchorY;\r
    const autoPt = resolveAutoCalloutLabelPoint({\r
      anchorX: ax,\r
      anchorY: ay,\r
      placement: item.placement ?? 'auto',\r
      distancePx: item.distancePx ?? 110,\r
      boundsWidth: canvasW,\r
      boundsHeight: canvasH,\r
    });\r
    const lx =\r
      item.labelX !== undefined\r
        ? unit === 'percent'\r
          ? (item.labelX / 100) * canvasW\r
          : item.labelX\r
        : autoPt.x;\r
    const ly =\r
      item.labelY !== undefined\r
        ? unit === 'percent'\r
          ? (item.labelY / 100) * canvasH\r
          : item.labelY\r
        : autoPt.y;\r
    const side: 'left' | 'right' = lx >= ax ? 'right' : 'left';\r
    return {item, ax, ay, lx, y: ly, side};\r
  });\r
\r
  const relaxed = relaxVerticalCalloutPositions(\r
    resolvedTargets.map((t) => ({id: t.item.id, y: t.y, side: t.side})),\r
    {\r
      minGapPx,\r
      minY: minY ?? Math.round(canvasH * 0.08),\r
      maxY: maxY ?? Math.round(canvasH * 0.92),\r
    }\r
  );\r
  const relaxedById = new Map(relaxed.map((r) => [r.id, r.relaxedY]));\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      {resolvedTargets.map(({item, ax, ay, lx, y}, idx) => {\r
        const finalY = relaxedById.get(item.id) ?? y;\r
        const itemDelay =\r
          item.delayFrames !== undefined || item.delaySec !== undefined\r
            ? resolveTimingFrames({\r
                frames: item.delayFrames,\r
                seconds: item.delaySec,\r
                fps,\r
                fallbackFrames: 0,\r
              })\r
            : baseDelay + idx * resolvedStagger;\r
\r
        return (\r
          <LeaderCallout\r
            key={item.id}\r
            {...item}\r
            unit="px"\r
            width={canvasW}\r
            height={canvasH}\r
            anchorX={ax}\r
            anchorY={ay}\r
            labelX={lx}\r
            labelY={finalY}\r
            delayFrames={itemDelay}\r
            zIndex={1}\r
          />\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};