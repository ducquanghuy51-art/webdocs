'use client';

import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {Latex} from '@lib/primitives';
import {statContinuousDist, type ContinuousDistKind} from 'faststats';

export interface StatContinuousDistExplorerProps extends MotionTimingProps {
  /** Loại phân phối liên tục của faststats. */
  dist: ContinuousDistKind;
  /** Tham số phân phối (vd: {mean: 0, stdDev: 1} hoặc {df: 5}). */
  params?: Record<string, number>;
  /** Tiêu đề hiển thị. */
  title?: string;
  /** Miền tô xác suất P(a <= X <= b). */
  shadeRange?: readonly [number, number];
  /** Điểm phân vị cần đánh dấu. */
  quantileX?: number | null;
  /** Chiều rộng SVG. */
  width?: number;
  /** Chiều cao SVG. */
  height?: number;
  /** Style container gốc. */
  style?: React.CSSProperties;
}

/**
 * Khung trực quan hàm mật độ xác suất liên tục (`statContinuousDist` của `faststats`).
 */
export const StatContinuousDistExplorer: React.FC<StatContinuousDistExplorerProps> = ({
  dist,
  params = {},
  title,
  shadeRange,
  quantileX,
  width = 680,
  height = 320,
  delayFrames = 0,
  durationFrames = 30,
  style,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const clipId = useSvgId('cont-dist-clip');
  const safeDur = Math.max(1, durationFrames);

  const progress = interpolate(frame, [delayFrames, delayFrames + safeDur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const summary = useMemo(() => {
    const query = shadeRange
      ? {between: [shadeRange[0], shadeRange[1]] as [number, number]}
      : undefined;
    return statContinuousDist(dist, params, query);
  }, [dist, params, shadeRange]);

  const {xMin, xMax, samples, yMax} = useMemo(() => {
    const mean = Number.isFinite(summary.mean) ? summary.mean : 0;
    const sd = Number.isFinite(summary.stdDev) && summary.stdDev > 0 ? summary.stdDev : 1;
    const lo =
      dist === 'chi-square' || dist === 'f' || dist === 'exponential' || dist === 'gamma' || dist === 'beta'
        ? 0.02
        : mean - 3.6 * sd;
    const hi =
      dist === 'uniform' && params.b !== undefined
        ? params.b + 0.5
        : mean + 3.6 * sd;
    const minX = dist === 'uniform' && params.a !== undefined ? params.a - 0.5 : lo;
    const maxX = Math.max(minX + 1, hi);
    const n = 120;
    const pts: Array<{x: number; y: number}> = [];
    let maxY = 0.01;
    for (let i = 0; i <= n; i++) {
      const x = minX + ((maxX - minX) * i) / n;
      const r = statContinuousDist(dist, params, {pdf: x});
      const y = r.pdf !== null && Number.isFinite(r.pdf) ? r.pdf : 0;
      if (y > maxY) maxY = y;
      pts.push({x, y});
    }
    return {xMin: minX, xMax: maxX, samples: pts, yMax: maxY * 1.15};
  }, [dist, params, summary.mean, summary.stdDev]);

  const pad = {left: 44, right: 24, top: 24, bottom: 38};
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toX = (x: number) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => pad.top + plotH - (y / yMax) * plotH;
  const baseY = toY(0);

  const linePath = samples
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.x).toFixed(2)} ${toY(p.y).toFixed(2)}`)
    .join(' ');

  const shadePath = useMemo(() => {
    if (!shadeRange) return '';
    const [a, b] = shadeRange;
    const sub = samples.filter((p) => p.x >= a && p.x <= b);
    if (sub.length === 0) return '';
    const head = `M ${toX(sub[0]!.x).toFixed(2)} ${baseY.toFixed(2)}`;
    const body = sub
      .map((p) => `L ${toX(p.x).toFixed(2)} ${toY(p.y).toFixed(2)}`)
      .join(' ');
    const tail = `L ${toX(sub[sub.length - 1]!.x).toFixed(2)} ${baseY.toFixed(2)} Z`;
    return `${head} ${body} ${tail}`;
  }, [shadeRange, samples, baseY]);

  return (
    <div
      style={{
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 18,
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <span style={{fontFamily: theme.fonts.display, fontSize: 17, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary}}>
          {title ?? `Phân phối ${dist.toUpperCase()}`}
        </span>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <Latex
            latex={`\\mu=${summary.mean.toFixed(2)},\\; \\sigma=${summary.stdDev.toFixed(2)}`}
            fontSize={14}
            color={theme.colors.textSecondary}
          />
          {summary.betweenProb !== null && (
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                fontFamily: theme.fonts.mono,
                padding: '3px 9px',
                borderRadius: 999,
                background: toRgba(theme.colors.accent, 0.16),
                color: theme.colors.accent,
              }}
            >
              P = {(summary.betweenProb * 100).toFixed(2)}%
            </span>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title ?? `Phân phối liên tục ${dist}`}
        style={{ fontVariantNumeric: 'tabular-nums',width: '100%', height: 'auto', display: 'block'}}
      >
        <defs>
          <clipPath id={clipId}>
            <rect
              x={pad.left}
              y={pad.top}
              width={Math.max(0, plotW * progress)}
              height={plotH + pad.bottom}
            />
          </clipPath>
        </defs>

        <line
          x1={pad.left}
          y1={baseY}
          x2={pad.left + plotW}
          y2={baseY}
          stroke={theme.colors.border}
          strokeWidth={1.5}
        />

        {shadePath && progress > 0.01 && (
          <path
            d={shadePath}
            fill={toRgba(theme.colors.accent, 0.25)}
            clipPath={`url(#${clipId})`}
          />
        )}

        {progress > 0.002 && (
          <path
            d={linePath}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3}
            strokeLinecap="round"
            clipPath={`url(#${clipId})`}
          />
        )}

        {quantileX !== undefined && quantileX !== null && progress > 0.5 && (
          <line
            x1={toX(quantileX)}
            y1={pad.top}
            x2={toX(quantileX)}
            y2={baseY}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={2}
            strokeDasharray="5 4"
          />
        )}
      </svg>
    </div>
  );
};
