var e=`import React, {useMemo} from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {\r
  computePolylineLength,\r
  Fade,\r
  mapDomainToSvg,\r
  SpringSlide,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface KpiStatCardProps {\r
  label: React.ReactNode;\r
  value: number;\r
  prefix?: string;\r
  suffix?: string;\r
  decimalPlaces?: number;\r
  /** Percentage delta (e.g. 12.4 for +12.4%, -4.2 for -4.2%). */\r
  delta?: number;\r
  deltaLabel?: string;\r
  /** Invert positive/negative badge colors when a decrease is favorable (e.g. latency, cost). */\r
  deltaInvertColor?: boolean;\r
  /** Optional trend values rendered as an animated inline SVG sparkline. */\r
  sparkline?: number[];\r
  targetLabel?: React.ReactNode;\r
  badge?: React.ReactNode;\r
  accentColor?: string;\r
  width?: number | string;\r
  compact?: boolean;\r
  delayFrames?: number;\r
  countDurationFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const formatCountValue = (val: number, decimals: number): string => {\r
  if (!Number.isFinite(val)) return '0';\r
  if (decimals > 0) {\r
    return val.toLocaleString('en-US', {\r
      minimumFractionDigits: decimals,\r
      maximumFractionDigits: decimals,\r
    });\r
  }\r
  return Math.round(val).toLocaleString('en-US');\r
};\r
\r
export const KpiStatCard: React.FC<KpiStatCardProps> = ({\r
  label,\r
  value,\r
  prefix = '',\r
  suffix = '',\r
  decimalPlaces = 0,\r
  delta,\r
  deltaLabel,\r
  deltaInvertColor = false,\r
  sparkline,\r
  targetLabel,\r
  badge,\r
  accentColor,\r
  width = 460,\r
  compact = false,\r
  delayFrames = 0,\r
  countDurationFrames = 32,\r
  ariaLabel = 'Quantitative KPI stat card',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const gradId = useSvgId('kpi-spark');\r
\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const localFrame = Math.max(0, frame - delayFrames);\r
\r
  const countProgress =\r
    countDurationFrames > 0\r
      ? interpolate(localFrame, [0, countDurationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : frame >= delayFrames\r
        ? 1\r
        : 0;\r
  // Ease out cubic for smooth deceleration on counter\r
  const easedCount = 1 - Math.pow(1 - countProgress, 3);\r
  const animatedVal = value * easedCount;\r
\r
  const sparkProgress = Math.max(\r
    0,\r
    Math.min(\r
      1,\r
      spring({\r
        frame: Math.max(0, localFrame - 6),\r
        fps,\r
        config: {damping: 20, stiffness: 95},\r
      })\r
    )\r
  );\r
\r
  const isPositiveDelta = (delta ?? 0) >= 0;\r
  const isFavorable = deltaInvertColor ? !isPositiveDelta : isPositiveDelta;\r
  const deltaColor =\r
    delta === 0\r
      ? theme.colors.textMuted\r
      : isFavorable\r
        ? theme.colors.success\r
        : theme.colors.danger;\r
  const deltaBg =\r
    delta === 0\r
      ? theme.colors.surfaceElevated\r
      : isFavorable\r
        ? theme.mode === 'dark'\r
          ? 'rgba(52, 211, 153, 0.16)'\r
          : 'rgba(5, 150, 105, 0.12)'\r
        : theme.mode === 'dark'\r
          ? 'rgba(248, 113, 113, 0.16)'\r
          : 'rgba(220, 38, 38, 0.12)';\r
\r
  const sparkSvgW = 360;\r
  const sparkSvgH = compact ? 58 : 78;\r
\r
  const sparkGeom = useMemo(() => {\r
    if (!sparkline || sparkline.length < 2) return null;\r
    const minV = Math.min(...sparkline);\r
    const maxV = Math.max(...sparkline);\r
    const span = Math.max(1e-6, maxV - minV);\r
    const padX = 8;\r
    const padY = 10;\r
    const pts = sparkline.map((v, idx) => ({\r
      x: mapDomainToSvg(idx, [0, sparkline.length - 1], [padX, sparkSvgW - padX]),\r
      y: mapDomainToSvg(\r
        v,\r
        [minV - span * 0.1, maxV + span * 0.1],\r
        [sparkSvgH - padY, padY]\r
      ),\r
    }));\r
    const lineD = pts\r
      .map((p, idx) => \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)\r
      .join(' ');\r
    const areaD = \`\${lineD} L \${pts[pts.length - 1].x.toFixed(2)} \${sparkSvgH} L \${pts[0].x.toFixed(2)} \${sparkSvgH} Z\`;\r
    const length = Math.max(1, computePolylineLength(pts));\r
    return {pts, lineD, areaD, length, lastPt: pts[pts.length - 1]};\r
  }, [sparkline, sparkSvgH]);\r
\r
  return (\r
    <Fade delayFrames={delayFrames} inFrames={12}>\r
      <SpringSlide delayFrames={delayFrames} fromY={16} damping={19} stiffness={130}>\r
        <div\r
          aria-label={ariaLabel}\r
          style={{\r
            width,\r
            maxWidth: '100%',\r
            backgroundColor: theme.colors.surfaceOverlay,\r
            border: \`1px solid \${theme.colors.border}\`,\r
            borderTop: \`4px solid \${resolvedAccent}\`,\r
            borderRadius: 16,\r
            padding: compact ? '18px 22px' : '24px 28px',\r
            fontFamily: theme.typography.fontFamily,\r
            display: 'flex',\r
            flexDirection: 'column',\r
            gap: compact ? 10 : 14,\r
            boxSizing: 'border-box',\r
            ...style,\r
          }}\r
        >\r
          {/* Header Row: Label + Badge */}\r
          <div\r
            style={{\r
              display: 'flex',\r
              alignItems: 'center',\r
              justifyContent: 'space-between',\r
              gap: 12,\r
            }}\r
          >\r
            <div\r
              style={{\r
                fontSize: Math.round(theme.typography.bodySize * 0.78),\r
                fontWeight: 600,\r
                color: theme.colors.textSecondary,\r
              }}\r
            >\r
              {label}\r
            </div>\r
            {badge && (\r
              <div\r
                style={{\r
                  padding: '4px 10px',\r
                  borderRadius: 8,\r
                  backgroundColor: theme.colors.surfaceElevated,\r
                  border: \`1px solid \${theme.colors.borderSubtle}\`,\r
                  fontSize: Math.round(theme.typography.bodySize * 0.56),\r
                  fontWeight: 700,\r
                  color: resolvedAccent,\r
                }}\r
              >\r
                {badge}\r
              </div>\r
            )}\r
          </div>\r
\r
          {/* Primary Metric Value + Delta Pill */}\r
          <div\r
            style={{\r
              display: 'flex',\r
              alignItems: 'baseline',\r
              justifyContent: 'space-between',\r
              flexWrap: 'wrap',\r
              gap: 12,\r
            }}\r
          >\r
            <div\r
              style={{\r
                fontSize: Math.round(\r
                  theme.typography.headingSize * (compact ? 0.85 : 1.05)\r
                ),\r
                fontWeight: 800,\r
                lineHeight: 1.05,\r
                color: theme.colors.textPrimary,\r
                fontVariantNumeric: 'tabular-nums',\r
              }}\r
            >\r
              {prefix}\r
              {formatCountValue(animatedVal, decimalPlaces)}\r
              {suffix}\r
            </div>\r
\r
            {delta !== undefined && (\r
              <div\r
                style={{\r
                  display: 'inline-flex',\r
                  alignItems: 'center',\r
                  gap: 6,\r
                  padding: '5px 11px',\r
                  borderRadius: 8,\r
                  backgroundColor: deltaBg,\r
                  color: deltaColor,\r
                  fontSize: Math.round(theme.typography.bodySize * 0.64),\r
                  fontWeight: 700,\r
                  fontVariantNumeric: 'tabular-nums',\r
                }}\r
              >\r
                <svg width={12} height={12} viewBox="0 0 12 12">\r
                  {isPositiveDelta ? (\r
                    <path d="M6 2 L11 9 L1 9 Z" fill={deltaColor} />\r
                  ) : (\r
                    <path d="M6 10 L11 3 L1 3 Z" fill={deltaColor} />\r
                  )}\r
                </svg>\r
                <span>\r
                  {isPositiveDelta ? '+' : ''}\r
                  {delta.toFixed(1)}%\r
                </span>\r
              </div>\r
            )}\r
          </div>\r
\r
          {/* Subtext / Target + Delta Label */}\r
          {(deltaLabel || targetLabel) && (\r
            <div\r
              style={{\r
                display: 'flex',\r
                alignItems: 'center',\r
                justifyContent: 'space-between',\r
                gap: 10,\r
                fontSize: Math.round(theme.typography.bodySize * 0.62),\r
                color: theme.colors.textMuted,\r
              }}\r
            >\r
              <span>{deltaLabel}</span>\r
              {targetLabel && (\r
                <span style={{fontWeight: 600, color: theme.colors.textSecondary}}>\r
                  {targetLabel}\r
                </span>\r
              )}\r
            </div>\r
          )}\r
\r
          {/* Optional Sparkline */}\r
          {sparkGeom && (\r
            <svg\r
              width={sparkSvgW}\r
              height={sparkSvgH}\r
              viewBox={\`0 0 \${sparkSvgW} \${sparkSvgH}\`}\r
              style={{display: 'block', width: '100%', height: 'auto', marginTop: 2}}\r
            >\r
              <defs>\r
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">\r
                  <stop offset="0%" stopColor={resolvedAccent} stopOpacity={0.34} />\r
                  <stop offset="100%" stopColor={resolvedAccent} stopOpacity={0} />\r
                </linearGradient>\r
              </defs>\r
              <path\r
                d={sparkGeom.areaD}\r
                fill={\`url(#\${gradId})\`}\r
                opacity={sparkProgress}\r
              />\r
              <path\r
                d={sparkGeom.lineD}\r
                fill="none"\r
                stroke={resolvedAccent}\r
                strokeWidth={3}\r
                strokeLinecap="round"\r
                strokeLinejoin="round"\r
                strokeDasharray={sparkGeom.length}\r
                strokeDashoffset={sparkGeom.length * (1 - sparkProgress)}\r
              />\r
              <circle\r
                cx={sparkGeom.lastPt.x}\r
                cy={sparkGeom.lastPt.y}\r
                r={5}\r
                fill={resolvedAccent}\r
                stroke={theme.colors.background}\r
                strokeWidth={2}\r
                opacity={sparkProgress >= 0.9 ? 1 : 0}\r
              />\r
            </svg>\r
          )}\r
        </div>\r
      </SpringSlide>\r
    </Fade>\r
  );\r
};\r
`;export{e as default};