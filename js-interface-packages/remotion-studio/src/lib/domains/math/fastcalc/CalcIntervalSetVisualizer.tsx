import React from 'react';
import {
  interpolate} from 'remotion';
import {
  mapDomainToSvg,
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import type {NumberInterval} from './CalcNumberLine';

export type IntervalSetOperation =
  | 'union'
  | 'intersection'
  | 'difference'
  | 'complement';

export interface CalcIntervalSetVisualizerProps extends MotionTimingProps {
  /** Shared numeric domain `[min, max]` for all stacked number lines. */
  domain?: [number, number];
  /** Intervals for set A. */
  intervalsA: NumberInterval[];
  /** Intervals for set B (ignored when `operation === 'complement'`). */
  intervalsB?: NumberInterval[];
  /** Resulting intervals of the set operation. */
  resultIntervals: NumberInterval[];
  operation?: IntervalSetOperation;
  labelALatex?: string;
  labelBLatex?: string;
  resultLabelLatex?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const OP_DEFAULT_LABEL: Record<IntervalSetOperation, string> = {
  union: 'A \\cup B',
  intersection: 'A \\cap B',
  difference: 'A \\setminus B',
  complement: '\\mathbb{R} \\setminus A',
};

const isClosed = (b?: '(' | '[' | ')' | ']' | 'open' | 'closed'): boolean =>
  b === '[' || b === ']' || b === 'closed';

const renderBracket = (
  x: number,
  y: number,
  side: 'left' | 'right',
  closed: boolean,
  color: string,
) => {
  const halfH = 12;
  const arm = 6;
  if (closed) {
    const dir = side === 'left' ? 1 : -1;
    const d = `M ${x + dir * arm} ${y - halfH} L ${x} ${y - halfH} L ${x} ${y + halfH} L ${x + dir * arm} ${y + halfH}`;
    return (
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }
  const ctrl = side === 'left' ? -7 : 7;
  const endOff = side === 'left' ? 4 : -4;
  const d = `M ${x + endOff} ${y - halfH} Q ${x + ctrl} ${y} ${x + endOff} ${y + halfH}`;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  );
};

export const CalcIntervalSetVisualizer: React.FC<CalcIntervalSetVisualizerProps> = ({
  domain = [-6, 6],
  intervalsA,
  intervalsB = [],
  resultIntervals,
  operation = 'intersection',
  labelALatex = 'A',
  labelBLatex = 'B',
  resultLabelLatex,
  width = 920,
  height = 360,
  delayFrames = 0,
  durationFrames = 42,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const isComplement = operation === 'complement';
  const padLeft = 140;
  const padRight = 44;
  const svgRange: [number, number] = [padLeft, width - padRight];

  const yA = isComplement ? height * 0.34 : height * 0.22;
  const yB = height * 0.5;
  const yRes = isComplement ? height * 0.72 : height * 0.8;

  const pInput = Math.min(1, progress * 2);
  const pResult = Math.max(0, Math.min(1, (progress - 0.35) * 1.55));

  const renderTrack = (
    y: number,
    label: string,
    intervals: NumberInterval[],
    color: string,
    op: number,
  ) => (
    <g opacity={op}>
      <SvgLatex
        latex={label}
        x={64}
        y={y}
        fontSize={22}
        color={color}
      />
      <line
        x1={svgRange[0]}
        y1={y}
        x2={svgRange[1]}
        y2={y}
        stroke={theme.colors.axis}
        strokeWidth={2}
      />
      {intervals.map((iv, idx) => {
        const xStart =
          iv.from === '-inf'
            ? svgRange[0]
            : mapDomainToSvg(iv.from, domain, svgRange);
        const xEnd =
          iv.to === '+inf'
            ? svgRange[1]
            : mapDomainToSvg(iv.to, domain, svgRange);
        const segColor = iv.color ?? color;
        return (
          <g key={`iv-${idx}`}>
            <rect
              x={xStart}
              y={y - 7}
              width={Math.max(2, xEnd - xStart)}
              height={14}
              rx={4}
              fill={toRgba(segColor, 0.26)}
              stroke={segColor}
              strokeWidth={2}
            />
            {iv.from !== '-inf' && (
              <g>
                {renderBracket(
                  xStart,
                  y,
                  'left',
                  isClosed(iv.leftBracket),
                  segColor,
                )}
                <SvgLatex
                  latex={String(iv.from)}
                  x={xStart}
                  y={y + 24}
                  fontSize={16}
                  color={theme.colors.textSecondary}
                />
              </g>
            )}
            {iv.to !== '+inf' && (
              <g>
                {renderBracket(
                  xEnd,
                  y,
                  'right',
                  isClosed(iv.rightBracket),
                  segColor,
                )}
                <SvgLatex
                  latex={String(iv.to)}
                  x={xEnd}
                  y={y + 24}
                  fontSize={16}
                  color={theme.colors.textSecondary}
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );

  const resLabel = resultLabelLatex ?? OP_DEFAULT_LABEL[operation];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label="Interval set operation visualizer"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        ...style,
      }}
    >
      {renderTrack(yA, labelALatex, intervalsA, theme.colors.accent, pInput)}
      {!isComplement &&
        renderTrack(yB, labelBLatex, intervalsB, theme.colors.tones.warning.ink, pInput)}

      {/* Vertical projection guides from result endpoints */}
      {pResult > 0.01 &&
        resultIntervals.map((iv, idx) => (
          <g
            key={`guide-${idx}`}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={1.4}
            strokeDasharray="4 4"
            opacity={pResult * 0.7}
          >
            {iv.from !== '-inf' && (
              <line
                x1={mapDomainToSvg(iv.from, domain, svgRange)}
                y1={yA}
                x2={mapDomainToSvg(iv.from, domain, svgRange)}
                y2={yRes}
              />
            )}
            {iv.to !== '+inf' && (
              <line
                x1={mapDomainToSvg(iv.to, domain, svgRange)}
                y1={yA}
                x2={mapDomainToSvg(iv.to, domain, svgRange)}
                y2={yRes}
              />
            )}
          </g>
        ))}

      {renderTrack(
        yRes,
        resLabel,
        resultIntervals,
        theme.colors.tones.success.ink,
        pResult,
      )}
    </svg>
  );
};
