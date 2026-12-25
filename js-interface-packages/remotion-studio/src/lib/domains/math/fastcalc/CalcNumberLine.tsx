import React from 'react';
import {
  interpolate} from 'remotion';
import {
  mapDomainToSvg,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import type {IntervalSetInput} from '../contexts/fastcalcTypes';

export type BracketEndpoint = '(' | '[' | ')' | ']' | 'open' | 'closed';

export interface NumberInterval {
  from: number | '-inf';
  to: number | '+inf';
  leftBracket?: '(' | '[' | 'open' | 'closed';
  rightBracket?: ')' | ']' | 'open' | 'closed';
  color?: string;
  mode?: 'keep' | 'exclude';
  label?: string;
}

export interface NumberLineTick {
  value: number;
  latex: string;
}

export interface CalcNumberLineProps {
  domain?: [number, number];
  ticks?: NumberLineTick[];
  intervals?: NumberInterval[];
  intervalSet?: IntervalSetInput;
  bracketStyle?: 'vn' | 'dot';
  axisLabel?: string;
  width?: number;
  height?: number;
  delayFrames?: number;
  staggerFrames?: number;
  style?: React.CSSProperties;
}

const isClosedBracket = (b: BracketEndpoint | undefined): boolean => {
  return b === '[' || b === ']' || b === 'closed';
};

const renderVnBracketPath = (
  x: number,
  y: number,
  side: 'left' | 'right',
  closed: boolean,
  color: string
) => {
  const halfH = 17;
  const arm = 8;
  if (closed) {
    const dir = side === 'left' ? 1 : -1;
    const d = `M ${x + dir * arm} ${y - halfH} L ${x} ${y - halfH} L ${x} ${y + halfH} L ${x + dir * arm} ${y + halfH}`;
    return <path d={d} fill="none" stroke={color} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />;
  }
  const curveCtrl = side === 'left' ? -10 : 10;
  const endOffset = side === 'left' ? 5 : -5;
  const d = `M ${x + endOffset} ${y - halfH} Q ${x + curveCtrl} ${y} ${x + endOffset} ${y + halfH}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={3.5} strokeLinecap="round" />;
};

export const CalcNumberLine: React.FC<CalcNumberLineProps> = ({
  domain: domainProp,
  ticks: ticksProp,
  intervals: intervalsProp,
  intervalSet,
  bracketStyle = 'vn',
  axisLabel,
  width = 960,
  height = 200,
  delayFrames = 0,
  staggerFrames = 14,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hatchId = useSvgId('numline-exclude');

  const intervals: NumberInterval[] =
    intervalsProp ??
    (intervalSet
      ? intervalSet.intervals.map((iv) => ({
          from: iv.start === -Infinity ? '-inf' : iv.start,
          to: iv.end === Infinity ? '+inf' : iv.end,
          leftBracket:
            iv.leftClosed !== undefined
              ? iv.leftClosed
                ? '['
                : '('
              : iv.startOpen
                ? '('
                : '[',
          rightBracket:
            iv.rightClosed !== undefined
              ? iv.rightClosed
                ? ']'
                : ')'
              : iv.endOpen
                ? ')'
                : ']',
        }))
      : []);

  const finitePoints = Array.from(
    new Set(
      intervals
        .flatMap((iv) => [iv.from, iv.to])
        .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
    )
  ).sort((a, b) => a - b);

  const ticks: NumberLineTick[] =
    ticksProp ??
    finitePoints.map((v) => ({
      value: v,
      latex: String(Object.is(Number(v.toFixed(3)), -0) ? 0 : Number(v.toFixed(3))),
    }));

  const domain: [number, number] =
    domainProp ??
    (finitePoints.length >= 2
      ? [
          finitePoints[0] - Math.max(1, (finitePoints[finitePoints.length - 1] - finitePoints[0]) * 0.25),
          finitePoints[finitePoints.length - 1] + Math.max(1, (finitePoints[finitePoints.length - 1] - finitePoints[0]) * 0.25),
        ]
      : finitePoints.length === 1
        ? [finitePoints[0] - 4, finitePoints[0] + 4]
        : [-5, 5]);

  const padLeft = 56;
  const padRight = 72;
  const axisLeft = padLeft;
  const axisRight = width - padRight;
  const axisY = Math.round(height * 0.52);

  const toSvgX = (val: number) => mapDomainToSvg(val, domain, [axisLeft, axisRight]);

  const baseProgress = interpolate(frame - delayFrames, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const currentAxisEnd = axisLeft + (axisRight - axisLeft) * baseProgress;
  const arrowLen = 12;
  const arrowHalf = 5.5;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Number line"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <defs>
        <pattern
          id={hatchId}
          width={12}
          height={12}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={12}
            stroke={theme.colors.tones.danger.ink}
            strokeWidth={2.5}
            strokeOpacity={0.65}
          />
        </pattern>
      </defs>

      {/* Main horizontal axis */}
      <line
        x1={axisLeft}
        y1={axisY}
        x2={currentAxisEnd}
        y2={axisY}
        stroke={theme.colors.axis}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {baseProgress > 0.85 && (
        <polygon
          points={`${axisRight + 5},${axisY} ${axisRight - arrowLen + 2},${axisY - arrowHalf} ${axisRight - arrowLen + 2},${axisY + arrowHalf}`}
          fill={theme.colors.axis}
          opacity={interpolate(baseProgress, [0.85, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
        />
      )}

      {axisLabel && (
        <SvgLatex
          latex={axisLabel}
          x={axisRight + 22}
          y={axisY}
          fontSize={24}
          color={theme.colors.textSecondary}
          anchor="start"
          opacity={baseProgress}
          boxWidth={64}
          boxHeight={36}
        />
      )}

      {/* Intervals */}
      {intervals.map((iv, idx) => {
        const ivLocal = frame - (delayFrames + 8 + idx * staggerFrames);
        const p = interpolate(ivLocal, [0, 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (p <= 0.01) {
          return null;
        }

        const x1 = iv.from === '-inf' ? axisLeft : toSvgX(iv.from);
        const x2 = iv.to === '+inf' ? axisRight - 8 : toSvgX(iv.to);
        const spanStart = Math.min(x1, x2);
        const spanEnd = Math.max(x1, x2);
        const curEnd = spanStart + (spanEnd - spanStart) * p;
        const color = iv.color ?? theme.colors.accent;
        const isExclude = iv.mode === 'exclude';

        const leftClosed = isClosedBracket(iv.leftBracket ?? '(');
        const rightClosed = isClosedBracket(iv.rightBracket ?? ')');

        return (
          <g key={`iv-${idx}`} opacity={Math.min(1, p * 2)}>
            {isExclude ? (
              <rect
                x={spanStart}
                y={axisY - 12}
                width={Math.max(0, curEnd - spanStart)}
                height={24}
                fill={`url(#${hatchId})`}
              />
            ) : (
              <>
                <rect
                  x={spanStart}
                  y={axisY - 8}
                  width={Math.max(0, curEnd - spanStart)}
                  height={16}
                  rx={4}
                  fill={color}
                  opacity={0.22}
                />
                <line
                  x1={spanStart}
                  y1={axisY}
                  x2={curEnd}
                  y2={axisY}
                  stroke={color}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Left endpoint */}
            {iv.from !== '-inf' && (
              bracketStyle === 'vn' ? (
                renderVnBracketPath(x1, axisY, 'left', leftClosed, isExclude ? theme.colors.axis : color)
              ) : (
                <circle
                  cx={x1}
                  cy={axisY}
                  r={7}
                  fill={leftClosed ? color : theme.colors.background}
                  stroke={color}
                  strokeWidth={3}
                />
              )
            )}

            {/* Right endpoint */}
            {iv.to !== '+inf' && p > 0.9 && (
              bracketStyle === 'vn' ? (
                renderVnBracketPath(x2, axisY, 'right', rightClosed, isExclude ? theme.colors.axis : color)
              ) : (
                <circle
                  cx={x2}
                  cy={axisY}
                  r={7}
                  fill={rightClosed ? color : theme.colors.background}
                  stroke={color}
                  strokeWidth={3}
                />
              )
            )}

            {iv.label && (
              <SvgLatex
                latex={iv.label}
                x={(spanStart + spanEnd) / 2}
                y={axisY - 40}
                fontSize={22}
                color={isExclude ? theme.colors.tones.danger.ink : color}
                opacity={p}
                boxWidth={160}
                boxHeight={40}
              />
            )}
          </g>
        );
      })}

      {/* Ticks & LaTeX values */}
      {ticks.map((tick, idx) => {
        const tx = toSvgX(tick.value);
        return (
          <g key={`nt-${idx}`} opacity={baseProgress}>
            <line
              x1={tx}
              y1={axisY - 9}
              x2={tx}
              y2={axisY + 9}
              stroke={theme.colors.axis}
              strokeWidth={2.5}
            />
            <SvgLatex
              latex={tick.latex}
              x={tx}
              y={axisY + 38}
              fontSize={23}
              color={theme.colors.textPrimary}
              anchor="center"
              boxWidth={90}
              boxHeight={40}
              halo
            />
          </g>
        );
      })}
    </svg>
  );
};
