import type { FC } from 'react';
import { UNIFIED_STROKE_SCALE, clampProgress, resolveVisualTokens } from '../../theme.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { HistogramViewProps } from './types.js';

/**
 * Pure SVG frequency histogram.
 */
export const HistogramView: FC<HistogramViewProps> = ({
  bins,
  showPolygon = false,
  showOgive = false,
  highlightBins,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const padL = 52;
  const padR = 24;
  const padT = title ? 46 : 24;
  const padB = 44;
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const maxC = Math.max(1, ...bins.map((b) => b.count));
  const totalCount = Math.max(1, bins.reduce((s, b) => s + b.count, 0));
  const barW = plotW / Math.max(1, bins.length);
  const yTicks = [0, maxC / 2, maxC];
  const polygonPts = bins.map((b, idx) => {
    const h = (b.count / maxC) * plotH * p;
    const x = padL + idx * barW + barW / 2;
    const y = height - padB - h;
    return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  let cumCount = 0;
  const ogivePts = bins.map((b, idx) => {
    cumCount += b.count;
    const h = (cumCount / totalCount) * plotH * p;
    const x = padL + idx * barW + barW / 2;
    const y = height - padB - h;
    return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Histogram" className={className} medium={medium}>
      {yTicks.map((yt, i) => {
        const y = height - padB - (yt / maxC) * plotH;
        return (
          <g key={`hyt-${i}`}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
              {fmtNum(yt, yt % 1 === 0 ? 0 : 1)}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={UNIFIED_STROKE_SCALE.axis} />

      {bins.map((b, idx) => {
        const h = (b.count / maxC) * plotH * p;
        const x = padL + idx * barW + 0.5;
        const y = height - padB - h;
        const isHi = highlightBins?.includes(idx) ?? false;
        return (
          <g key={`bin-${idx}`}>
            <rect
              x={x}
              y={y}
              width={Math.max(2, barW - 1)}
              height={Math.max(0, h)}
              fill={isHi ? t.accent : t.primary}
              fillOpacity={isHi ? 0.92 : 0.82}
              rx={1.5}
            />
            <text x={padL + idx * barW + barW / 2} y={height - 18} textAnchor="middle" fill={t.muted} fontSize={11}>
              {b.label}
            </text>
          </g>
        );
      })}
      {showPolygon && bins.length > 0 ? <path d={polygonPts} fill="none" stroke={t.secondary} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {showOgive && bins.length > 0 ? <path d={ogivePts} fill="none" stroke={t.highlight} strokeWidth={2} strokeDasharray="6 4" /> : null}
    </SvgFrame>
  );
};
