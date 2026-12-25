import React, {useMemo} from 'react';
import {
  interpolate,
  spring} from 'remotion';
import {
  computePolylineLength,
  mapDomainToSvg,
  MotionTimingProps,
  niceTickValues,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface ComboBarSeries {
  id: string;
  label: string;
  values: number[];
  color?: string;
  axis?: 'left' | 'right';
}

export interface ComboLineSeries {
  id: string;
  label: string;
  values: number[];
  color?: string;
  axis?: 'left' | 'right';
  dashed?: boolean;
  smooth?: boolean;
  showMarkers?: boolean;
}

export interface ComboAxisConfig {
  label?: string;
  labelLatex?: string;
  unit?: string;
  domain?: [number, number];
  color?: string;
  decimalPlaces?: number;
}

export interface ComboChartProps extends MotionTimingProps {
  categories: string[];
  barSeries?: ComboBarSeries[];
  lineSeries?: ComboLineSeries[];
  leftAxis?: ComboAxisConfig;
  rightAxis?: ComboAxisConfig;
  title?: string;
  showBarValues?: boolean;
  showLineValues?: boolean;
  showLegend?: boolean;
  width?: number;
  height?: number;
  staggerFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const fmtAxisVal = (val: number, decimals?: number): string => {
  if (!Number.isFinite(val)) return '0';
  if (decimals !== undefined) return val.toFixed(decimals);
  const rounded = Number(val.toPrecision(6));
  if (Math.abs(rounded) < 1e-9) return '0';
  return String(Number(rounded.toFixed(2)));
};

const buildSmoothSvgPath = (pts: ReadonlyArray<{x: number; y: number}>): string => {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  if (pts.length === 2) {
    return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)}`;
  }
  const cmds: string[] = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    cmds.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
    );
  }
  return cmds.join(' ');
};

export const ComboChart: React.FC<ComboChartProps> = ({
  categories,
  barSeries = [],
  lineSeries = [],
  leftAxis,
  rightAxis,
  title,
  showBarValues = false,
  showLineValues = true,
  showLegend = true,
  width = 1100,
  height = 660,
  staggerFrames = 4,
  durationFrames,
  delayFrames = 0,
  ariaLabel = 'Dual-axis combo bar and line chart',
  style,
}) => {
  const resolvedDuration = durationFrames ?? 36;
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const barPalette = [
    theme.colors.accent,
    theme.colors.series[1] ?? theme.colors.accent,
    theme.colors.series[4] ?? theme.colors.accent,
  ];
  const linePalette = [theme.colors.tones.warning.ink, theme.colors.tones.danger.ink, theme.colors.tones.success.ink];

  const resolvedBars = useMemo(
    () =>
      barSeries.map((s, idx) => ({
        ...s,
        axis: s.axis ?? 'left',
        color: s.color ?? barPalette[idx % barPalette.length],
      })),
    [barSeries, theme.colors]
  );

  const resolvedLines = useMemo(
    () =>
      lineSeries.map((s, idx) => ({
        ...s,
        axis: s.axis ?? 'right',
        color: s.color ?? linePalette[idx % linePalette.length],
      })),
    [lineSeries, theme.colors]
  );

  const computeDomain = (
    axisName: 'left' | 'right',
    explicit?: [number, number]
  ): [number, number] => {
    if (explicit) return explicit;
    const vals: number[] = [];
    for (const bs of resolvedBars) {
      if (bs.axis === axisName) vals.push(...bs.values);
    }
    for (const ls of resolvedLines) {
      if (ls.axis === axisName) vals.push(...ls.values);
    }
    if (vals.length === 0) return [0, 100];
    const minVal = Math.min(0, ...vals);
    const maxVal = Math.max(0, ...vals);
    if (minVal === maxVal) return [0, Math.max(1, maxVal + 10)];
    const span = maxVal - minVal;
    return [minVal < 0 ? minVal - span * 0.1 : 0, maxVal + span * 0.16];
  };

  const leftDomain = useMemo(
    () => computeDomain('left', leftAxis?.domain),
    [resolvedBars, resolvedLines, leftAxis?.domain]
  );
  const hasRightData =
    resolvedBars.some((s) => s.axis === 'right') ||
    resolvedLines.some((s) => s.axis === 'right') ||
    Boolean(rightAxis);
  const rightDomain = useMemo(
    () => computeDomain('right', rightAxis?.domain),
    [resolvedBars, resolvedLines, rightAxis?.domain]
  );

  const leftTicks = useMemo(() => {
    const t = niceTickValues(leftDomain, 5);
    return leftDomain[0] <= 0 && leftDomain[1] >= 0 ? [0, ...t] : t;
  }, [leftDomain]);
  const rightTicks = useMemo(() => {
    const t = niceTickValues(rightDomain, 5);
    return rightDomain[0] <= 0 && rightDomain[1] >= 0 ? [0, ...t] : t;
  }, [rightDomain]);

  const hasTitle = Boolean(title);
  const legendItems = [
    ...resolvedBars.map((b) => ({kind: 'bar' as const, id: b.id, label: b.label, color: b.color, dashed: false})),
    ...resolvedLines.map((l) => ({kind: 'line' as const, id: l.id, label: l.label, color: l.color, dashed: Boolean(l.dashed)})),
  ];
  const padTop = (hasTitle ? 48 : 16) + (showLegend && legendItems.length > 0 ? 40 : 18);
  const padLeft = leftAxis?.label || leftAxis?.labelLatex ? 106 : 84;
  const padRight = hasRightData ? (rightAxis?.label || rightAxis?.labelLatex ? 106 : 84) : 48;
  const padBottom = 74;
  const plotW = Math.max(120, width - padLeft - padRight);
  const plotH = Math.max(120, height - padTop - padBottom);

  const toLeftY = (v: number) => mapDomainToSvg(v, leftDomain, [padTop + plotH, padTop]);
  const toRightY = (v: number) => mapDomainToSvg(v, rightDomain, [padTop + plotH, padTop]);
  const toAxisY = (axis: 'left' | 'right', v: number) =>
    axis === 'right' ? toRightY(v) : toLeftY(v);

  const slotW = plotW / Math.max(1, categories.length);
  const groupW = Math.min(slotW * 0.68, 120);
  const barGap = 6;
  const singleBarW =
    resolvedBars.length > 0
      ? Math.max(10, (groupW - barGap * Math.max(0, resolvedBars.length - 1)) / resolvedBars.length)
      : 0;

  const lineStartFrame = delayFrames + Math.min(20, categories.length * 2);
  const lineProgress =
    resolvedDuration > 0
      ? interpolate(frame - lineStartFrame, [0, resolvedDuration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= lineStartFrame
        ? 1
        : 0;

  const leftAxisColor = leftAxis?.color ?? resolvedBars[0]?.color ?? theme.colors.axis;
  const rightAxisColor = rightAxis?.color ?? resolvedLines[0]?.color ?? theme.colors.tones.warning.ink;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {title && (
        <text
          fontFamily={theme.fonts.display}
          x={width / 2}
          y={34}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={theme.fonts.displayWeight}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {/* Legend */}
      {showLegend && legendItems.length > 0 && (
        <g transform={`translate(${padLeft}, ${hasTitle ? 54 : 18})`}>
          {legendItems.map((item, idx) => {
            const xOff = (idx % 4) * 230;
            const yOff = Math.floor(idx / 4) * 24;
            return (
              <g key={`cleg-${item.kind}-${item.id}`} transform={`translate(${xOff}, ${yOff})`}>
                {item.kind === 'bar' ? (
                  <rect x={0} y={4} width={16} height={14} rx={3} fill={item.color} />
                ) : (
                  <g>
                    <line
                      x1={0}
                      y1={11}
                      x2={22}
                      y2={11}
                      stroke={item.color}
                      strokeWidth={3.5}
                      strokeDasharray={item.dashed ? '5 3' : undefined}
                    />
                    <circle cx={11} cy={11} r={4.5} fill={item.color} />
                  </g>
                )}
                <text
                  x={28}
                  y={16}
                  fill={theme.colors.textPrimary}
                  fontSize={17}
                  fontWeight={600}
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Left Axis Grid & Ticks */}
      {leftTicks.map((tv) => {
        const y = toLeftY(tv);
        if (y < padTop - 2 || y > padTop + plotH + 2) return null;
        return (
          <g key={`cly-${tv}`}>
            <line
              x1={padLeft}
              y1={y}
              x2={padLeft + plotW}
              y2={y}
              stroke={tv === 0 ? theme.colors.axis : theme.colors.grid}
              strokeWidth={tv === 0 ? 2 : 1.5}
              strokeOpacity={tv === 0 ? 0.65 : 1}
            />
            <text
              x={padLeft - 12}
              y={y + 6}
              fill={leftAxisColor}
              fontSize={17}
              fontWeight={600}
              textAnchor="end"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {fmtAxisVal(tv, leftAxis?.decimalPlaces)}
              {leftAxis?.unit ?? ''}
            </text>
          </g>
        );
      })}

      {/* Right Axis Ticks */}
      {hasRightData &&
        rightTicks.map((tv) => {
          const y = toRightY(tv);
          if (y < padTop - 2 || y > padTop + plotH + 2) return null;
          return (
            <g key={`cry-${tv}`}>
              <line
                x1={padLeft + plotW}
                y1={y}
                x2={padLeft + plotW + 6}
                y2={y}
                stroke={rightAxisColor}
                strokeWidth={2}
              />
              <text
                x={padLeft + plotW + 12}
                y={y + 6}
                fill={rightAxisColor}
                fontSize={17}
                fontWeight={600}
                textAnchor="start"
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {fmtAxisVal(tv, rightAxis?.decimalPlaces)}
                {rightAxis?.unit ?? ''}
              </text>
            </g>
          );
        })}

      {/* Grouped Bars */}
      {categories.map((cat, cIdx) => {
        const slotCenter = padLeft + slotW * (cIdx + 0.5);
        const totalBarsW =
          resolvedBars.length * singleBarW + Math.max(0, resolvedBars.length - 1) * barGap;
        const groupStart = slotCenter - totalBarsW / 2;

        return (
          <g key={`ccat-${cIdx}-${cat}`}>
            {resolvedBars.map((bs, bIdx) => {
              const val = bs.values[cIdx] ?? 0;
              const localFrame = Math.max(
                0,
                frame - delayFrames - (cIdx * resolvedBars.length + bIdx) * staggerFrames
              );
              const prog = Math.max(
                0,
                (reducedMotion ? 1 : spring({
                  frame: localFrame,
                  fps,
                  config: {damping: 18, stiffness: 120},
                }))
              );
              const zeroY = toAxisY(bs.axis, 0);
              const targetY = toAxisY(bs.axis, val);
              const fullH = Math.abs(zeroY - targetY);
              const animH = fullH * prog;
              const barY = val >= 0 ? zeroY - animH : zeroY;
              const barX = groupStart + bIdx * (singleBarW + barGap);

              return (
                <g key={`cbar-${bs.id}-${cIdx}`}>
                  <rect
                    x={barX}
                    y={barY}
                    width={singleBarW}
                    height={Math.max(0, animH)}
                    rx={5}
                    fill={bs.color}
                    fillOpacity={0.88}
                  />
                  {showBarValues && (
                    <text
                      x={barX + singleBarW / 2}
                      y={val >= 0 ? barY - 8 : barY + animH + 18}
                      fill={theme.colors.textSecondary}
                      fontSize={15}
                      fontWeight={600}
                      textAnchor="middle"
                      opacity={Math.min(1, prog * 2)}
                      style={{fontVariantNumeric: 'tabular-nums'}}
                    >
                      {fmtAxisVal(val * Math.min(1, prog), leftAxis?.decimalPlaces ?? 1)}
                    </text>
                  )}
                </g>
              );
            })}

            <text
              x={slotCenter}
              y={padTop + plotH + 30}
              fill={theme.colors.textSecondary}
              fontSize={18}
              fontWeight={600}
              textAnchor="middle"
            >
              {cat}
            </text>
          </g>
        );
      })}

      {/* Overlay Lines */}
      {resolvedLines.map((ls) => {
        const pts = categories.map((_, cIdx) => ({
          x: padLeft + slotW * (cIdx + 0.5),
          y: toAxisY(ls.axis, ls.values[cIdx] ?? 0),
          val: ls.values[cIdx] ?? 0,
        }));
        const d = ls.smooth
          ? buildSmoothSvgPath(pts)
          : pts
              .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
              .join(' ');
        const approxLen = Math.max(1, computePolylineLength(pts) * 1.15);

        return (
          <g key={`cline-${ls.id}`}>
            <path
              d={d}
              fill="none"
              stroke={ls.color}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={ls.dashed ? '9 6' : approxLen}
              strokeDashoffset={ls.dashed ? 0 : approxLen * (1 - lineProgress)}
              opacity={ls.dashed ? lineProgress : 1}
            />
            {pts.map((pt, pIdx) => {
              const thresh = pts.length > 1 ? pIdx / (pts.length - 1) : 0;
              const visible = lineProgress >= thresh;
              return (
                <g key={`clpt-${ls.id}-${pIdx}`} opacity={visible ? 1 : 0}>
                  {(ls.showMarkers ?? true) && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={6}
                      fill={ls.color}
                      stroke={theme.colors.background}
                      strokeWidth={2}
                    />
                  )}
                  {showLineValues && (
                    <text
                      x={pt.x}
                      y={pt.y - 12}
                      fill={ls.color}
                      fontSize={16}
                      fontWeight={600}
                      textAnchor="middle"
                      style={{fontVariantNumeric: 'tabular-nums'}}
                    >
                      {fmtAxisVal(
                        pt.val,
                        (ls.axis === 'right' ? rightAxis?.decimalPlaces : leftAxis?.decimalPlaces) ?? 1
                      )}
                      {ls.axis === 'right' ? (rightAxis?.unit ?? '') : (leftAxis?.unit ?? '')}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop}
        x2={padLeft}
        y2={padTop + plotH}
        stroke={leftAxisColor}
        strokeWidth={2.5}
      />
      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={padLeft + plotW}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />
      {hasRightData && (
        <line
          x1={padLeft + plotW}
          y1={padTop}
          x2={padLeft + plotW}
          y2={padTop + plotH}
          stroke={rightAxisColor}
          strokeWidth={2.5}
        />
      )}

      {/* Left & Right Axis Labels */}
      {leftAxis?.labelLatex ? (
        <SvgLatex
          latex={leftAxis.labelLatex}
          x={26}
          y={padTop + plotH / 2}
          fontSize={19}
          color={leftAxisColor}
          rotation={-90}
        />
      ) : (
        leftAxis?.label && (
          <text
            x={26}
            y={padTop + plotH / 2}
            fill={leftAxisColor}
            fontSize={19}
            fontWeight={600}
            textAnchor="middle"
            transform={`rotate(-90 26 ${padTop + plotH / 2})`}
          >
            {leftAxis.label}
          </text>
        )
      )}

      {hasRightData &&
        (rightAxis?.labelLatex ? (
          <SvgLatex
            latex={rightAxis.labelLatex}
            x={width - 26}
            y={padTop + plotH / 2}
            fontSize={19}
            color={rightAxisColor}
            rotation={90}
          />
        ) : (
          rightAxis?.label && (
            <text
              x={width - 26}
              y={padTop + plotH / 2}
              fill={rightAxisColor}
              fontSize={19}
              fontWeight={600}
              textAnchor="middle"
              transform={`rotate(90 ${width - 26} ${padTop + plotH / 2})`}
            >
              {rightAxis.label}
            </text>
          )
        ))}
    </svg>
  );
};
