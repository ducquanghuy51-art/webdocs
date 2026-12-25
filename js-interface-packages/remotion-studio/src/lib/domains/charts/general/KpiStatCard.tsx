import React, {useMemo} from 'react';
import {
  interpolate,
  spring} from 'remotion';
import {
  computePolylineLength,
  Fade,
  mapDomainToSvg,
  SpringSlide,
  toRgba,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';

export interface KpiStatCardProps {
  label: React.ReactNode;
  value: number;
  prefix?: string;
  suffix?: string;
  decimalPlaces?: number;
  /** Percentage delta (e.g. 12.4 for +12.4%, -4.2 for -4.2%). */
  delta?: number;
  deltaLabel?: string;
  /** Invert positive/negative badge colors when a decrease is favorable (e.g. latency, cost). */
  deltaInvertColor?: boolean;
  /** Optional trend values rendered as an animated inline SVG sparkline. */
  sparkline?: number[];
  targetLabel?: React.ReactNode;
  badge?: React.ReactNode;
  accentColor?: string;
  width?: number | string;
  compact?: boolean;
  delayFrames?: number;
  countDurationFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const formatCountValue = (val: number, decimals: number): string => {
  if (!Number.isFinite(val)) return '0';
  if (decimals > 0) {
    return val.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return Math.round(val).toLocaleString('en-US');
};

export const KpiStatCard: React.FC<KpiStatCardProps> = ({
  label,
  value,
  prefix = '',
  suffix = '',
  decimalPlaces = 0,
  delta,
  deltaLabel,
  deltaInvertColor = false,
  sparkline,
  targetLabel,
  badge,
  accentColor,
  width = 460,
  compact = false,
  delayFrames = 0,
  countDurationFrames = 32,
  ariaLabel = 'Quantitative KPI stat card',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const gradId = useSvgId('kpi-spark');

  const resolvedAccent = accentColor ?? theme.colors.accent;
  const localFrame = Math.max(0, frame - delayFrames);

  const countProgress =
    countDurationFrames > 0
      ? interpolate(localFrame, [0, countDurationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= delayFrames
        ? 1
        : 0;
  // Ease out cubic for smooth deceleration on counter
  const easedCount = 1 - Math.pow(1 - countProgress, 3);
  const animatedVal = value * easedCount;

  const sparkProgress = Math.max(
    0,
    Math.min(
      1,
      (reducedMotion ? 1 : spring({
        frame: Math.max(0, localFrame - 6),
        fps,
        config: {damping: 20, stiffness: 95},
      }))
    )
  );

  const isPositiveDelta = (delta ?? 0) >= 0;
  const isFavorable = deltaInvertColor ? !isPositiveDelta : isPositiveDelta;
  const deltaColor =
    delta === 0
      ? theme.colors.textSecondary
      : isFavorable
        ? theme.colors.tones.success.ink
        : theme.colors.tones.danger.ink;
  const deltaBg =
    delta === 0
      ? theme.colors.surfaceElevated
      : isFavorable
        ? toRgba(theme.colors.tones.success.ink, theme.mode === 'dark' ? 0.16 : 0.12)
        : toRgba(theme.colors.tones.danger.ink, theme.mode === 'dark' ? 0.16 : 0.12);

  const sparkSvgW = 360;
  const sparkSvgH = compact ? 58 : 78;

  const sparkGeom = useMemo(() => {
    if (!sparkline || sparkline.length < 2) return null;
    const minV = Math.min(...sparkline);
    const maxV = Math.max(...sparkline);
    const span = Math.max(1e-6, maxV - minV);
    const padX = 8;
    const padY = 10;
    const pts = sparkline.map((v, idx) => ({
      x: mapDomainToSvg(idx, [0, sparkline.length - 1], [padX, sparkSvgW - padX]),
      y: mapDomainToSvg(
        v,
        [minV - span * 0.1, maxV + span * 0.1],
        [sparkSvgH - padY, padY]
      ),
    }));
    const lineD = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(' ');
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(2)} ${sparkSvgH} L ${pts[0].x.toFixed(2)} ${sparkSvgH} Z`;
    const length = Math.max(1, computePolylineLength(pts));
    return {pts, lineD, areaD, length, lastPt: pts[pts.length - 1]};
  }, [sparkline, sparkSvgH]);

  return (
    <Fade delayFrames={delayFrames} inFrames={12}>
      <SpringSlide delayFrames={delayFrames} fromY={16} damping={19} stiffness={130}>
        <div
          aria-label={ariaLabel}
          style={{
            width,
            maxWidth: '100%',
            backgroundColor: theme.colors.surfaceOverlay,
            border: `1px solid ${theme.colors.border}`,
            borderTop: `4px solid ${resolvedAccent}`,
            borderRadius: 16,
            padding: compact ? '18px 22px' : '24px 28px',
            fontFamily: theme.fonts.body,
            display: 'flex',
            flexDirection: 'column',
            gap: compact ? 10 : 14,
            boxSizing: 'border-box',
            ...style,
          }}
        >
          {/* Header Row: Label + Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div
              style={{
                fontSize: Math.round(theme.textSizes.body * 0.78),
                fontWeight: 600,
                color: theme.colors.textSecondary,
              }}
            >
              {label}
            </div>
            {badge && (
              <div
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.borderSubtle}`,
                  fontSize: Math.round(theme.textSizes.body * 0.56),
                  fontWeight: 600,
                  color: resolvedAccent,
                }}
              >
                {badge}
              </div>
            )}
          </div>

          {/* Primary Metric Value + Delta Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div
              style={{
                fontSize: Math.round(
                  theme.textSizes.title * (compact ? 0.85 : 1.05)
                ),
                fontWeight: 600,
                lineHeight: 1.05,
                color: theme.colors.textPrimary,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {prefix}
              {formatCountValue(animatedVal, decimalPlaces)}
              {suffix}
            </div>

            {delta !== undefined && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 11px',
                  borderRadius: 8,
                  backgroundColor: deltaBg,
                  color: deltaColor,
                  fontSize: Math.round(theme.textSizes.body * 0.64),
                  fontWeight: 600,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <svg width={12} height={12} viewBox="0 0 12 12">
                  {isPositiveDelta ? (
                    <path d="M6 2 L11 9 L1 9 Z" fill={deltaColor} />
                  ) : (
                    <path d="M6 10 L11 3 L1 3 Z" fill={deltaColor} />
                  )}
                </svg>
                <span>
                  {isPositiveDelta ? '+' : ''}
                  {delta.toFixed(1)}%
                </span>
              </div>
            )}
          </div>

          {/* Subtext / Target + Delta Label */}
          {(deltaLabel || targetLabel) && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                fontSize: Math.round(theme.textSizes.body * 0.62),
                color: theme.colors.textSecondary,
              }}
            >
              <span>{deltaLabel}</span>
              {targetLabel && (
                <span style={{fontWeight: 600, color: theme.colors.textSecondary}}>
                  {targetLabel}
                </span>
              )}
            </div>
          )}

          {/* Optional Sparkline */}
          {sparkGeom && (
            <svg
              width={sparkSvgW}
              height={sparkSvgH}
              viewBox={`0 0 ${sparkSvgW} ${sparkSvgH}`}
              style={{display: 'block', width: '100%', height: 'auto', marginTop: 2}}
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={resolvedAccent} stopOpacity={0.34} />
                  <stop offset="100%" stopColor={resolvedAccent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <path
                d={sparkGeom.areaD}
                fill={`url(#${gradId})`}
                opacity={sparkProgress}
              />
              <path
                d={sparkGeom.lineD}
                fill="none"
                stroke={resolvedAccent}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={sparkGeom.length}
                strokeDashoffset={sparkGeom.length * (1 - sparkProgress)}
              />
              <circle
                cx={sparkGeom.lastPt.x}
                cy={sparkGeom.lastPt.y}
                r={5}
                fill={resolvedAccent}
                stroke={theme.colors.background}
                strokeWidth={2}
                opacity={sparkProgress >= 0.9 ? 1 : 0}
              />
            </svg>
          )}
        </div>
      </SpringSlide>
    </Fade>
  );
};
