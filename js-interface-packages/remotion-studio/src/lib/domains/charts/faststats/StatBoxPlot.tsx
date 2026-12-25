import React, {useMemo} from 'react';
import {
  spring} from 'remotion';
import {
  computeQuartiles,
  mapDomainToSvg,
  niceTickValues,
  QuartileSummary,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface BoxPlotStatsInput {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  mean?: number;
  outliers?: number[];
}

export interface BoxPlotGroup {
  id: string;
  label?: string;
  labelLatex?: string;
  /** Raw sample observations (auto-computes Q1, Me, Q3, IQR, and 1.5*IQR outliers). */
  values?: readonly number[];
  /** Explicit five-number summary when values are pre-aggregated. */
  stats?: BoxPlotStatsInput;
  color?: string;
}

export interface BoxPlotReferenceLine {
  value: number;
  label?: string;
  color?: string;
}

export interface StatBoxPlotProps {
  groups: BoxPlotGroup[];
  orientation?: 'vertical' | 'horizontal';
  domain?: [number, number];
  title?: string;
  valueLabel?: string;
  valueLabelLatex?: string;
  showOutliers?: boolean;
  showMean?: boolean;
  showAnnotations?: boolean;
  showIqrBracket?: boolean;
  referenceLine?: BoxPlotReferenceLine;
  highlightGroupId?: string;
  decimalPlaces?: number;
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const formatStat = (val: number, decimals = 2): string => {
  if (!Number.isFinite(val)) return '0';
  const rounded = Number(val.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

export const StatBoxPlot: React.FC<StatBoxPlotProps> = ({
  groups,
  orientation = 'vertical',
  domain,
  title,
  valueLabel,
  valueLabelLatex,
  showOutliers = true,
  showMean = true,
  showAnnotations = true,
  showIqrBracket = false,
  referenceLine,
  highlightGroupId,
  decimalPlaces = 2,
  width = 1080,
  height = 640,
  staggerFrames = 3,
  delayFrames = 0,
  ariaLabel = 'Box and whisker quartile distribution chart',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedGroups = useMemo(() => {
    const palette =
      theme.colors.series.length > 0
        ? theme.colors.series
        : [theme.colors.accent, theme.colors.tones.success.ink, theme.colors.tones.warning.ink];
    return groups.map((g, idx) => {
      const summary: QuartileSummary = g.stats
        ? {
            min: g.stats.min,
            q1: g.stats.q1,
            median: g.stats.median,
            q3: g.stats.q3,
            max: g.stats.max,
            iqr: g.stats.q3 - g.stats.q1,
            mean: g.stats.mean ?? g.stats.median,
            rawMin: Math.min(g.stats.min, ...(g.stats.outliers ?? [g.stats.min])),
            rawMax: Math.max(g.stats.max, ...(g.stats.outliers ?? [g.stats.max])),
            outliers: g.stats.outliers ?? [],
            n: g.values?.length ?? 0,
          }
        : computeQuartiles(g.values ?? []);
      return {
        ...g,
        summary,
        color: g.color ?? palette[idx % palette.length],
      };
    });
  }, [groups, theme.colors]);

  const resolvedDomain: [number, number] = useMemo(() => {
    if (domain) return domain;
    const allVals: number[] = [];
    for (const g of resolvedGroups) {
      allVals.push(g.summary.min, g.summary.max);
      if (showOutliers) {
        allVals.push(...g.summary.outliers);
      }
    }
    if (referenceLine) {
      allVals.push(referenceLine.value);
    }
    if (allVals.length === 0) return [0, 10];
    const lo = Math.min(...allVals);
    const hi = Math.max(...allVals);
    const pad = Math.max(1e-3, (hi - lo) * 0.14);
    return [lo - pad, hi + pad];
  }, [domain, resolvedGroups, showOutliers, referenceLine]);

  const hasTitle = Boolean(title);
  const padTop = hasTitle ? 72 : 44;
  const padBottom = orientation === 'vertical' ? 84 : valueLabel || valueLabelLatex ? 92 : 68;
  const padLeft = orientation === 'vertical' ? (valueLabel || valueLabelLatex ? 102 : 84) : 170;
  const padRight = showIqrBracket ? 120 : 56;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const ticks = useMemo(() => niceTickValues(resolvedDomain, 6), [resolvedDomain]);

  const toValPos = (v: number): number =>
    orientation === 'vertical'
      ? mapDomainToSvg(v, resolvedDomain, [padTop + plotH, padTop])
      : mapDomainToSvg(v, resolvedDomain, [padLeft, padLeft + plotW]);

  const hasHighlight = Boolean(highlightGroupId);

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
          y={36}
          fill={theme.colors.textPrimary}
          fontSize={26}
          fontWeight={theme.fonts.displayWeight}
          textAnchor="middle"
        >
          {title}
        </text>
      )}

      {/* Numeric Grid & Ticks */}
      {ticks.map((tv) => {
        const pos = toValPos(tv);
        if (orientation === 'vertical') {
          return (
            <g key={`bpt-${tv}`}>
              <line
                x1={padLeft}
                y1={pos}
                x2={padLeft + plotW}
                y2={pos}
                stroke={theme.colors.grid}
                strokeWidth={1.5}
              />
              <text
                x={padLeft - 12}
                y={pos + 6}
                fill={theme.colors.textSecondary}
                fontSize={18}
                textAnchor="end"
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {formatStat(tv, 2)}
              </text>
            </g>
          );
        }
        return (
          <g key={`bpt-${tv}`}>
            <line
              x1={pos}
              y1={padTop}
              x2={pos}
              y2={padTop + plotH}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
            <text
              x={pos}
              y={padTop + plotH + 28}
              fill={theme.colors.textSecondary}
              fontSize={18}
              textAnchor="middle"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {formatStat(tv, 2)}
            </text>
          </g>
        );
      })}

      {/* Reference Benchmark Line */}
      {referenceLine && (
        <g>
          {orientation === 'vertical' ? (
            <>
              <line
                x1={padLeft}
                y1={toValPos(referenceLine.value)}
                x2={padLeft + plotW}
                y2={toValPos(referenceLine.value)}
                stroke={referenceLine.color ?? theme.colors.tones.danger.ink}
                strokeWidth={2}
                strokeDasharray="7 5"
              />
              {referenceLine.label && (
                <text
                  x={padLeft + plotW - 6}
                  y={toValPos(referenceLine.value) - 8}
                  fill={referenceLine.color ?? theme.colors.tones.danger.ink}
                  fontSize={16}
                  fontWeight={600}
                  textAnchor="end"
                >
                  {referenceLine.label}
                </text>
              )}
            </>
          ) : (
            <>
              <line
                x1={toValPos(referenceLine.value)}
                y1={padTop}
                x2={toValPos(referenceLine.value)}
                y2={padTop + plotH}
                stroke={referenceLine.color ?? theme.colors.tones.danger.ink}
                strokeWidth={2}
                strokeDasharray="7 5"
              />
              {referenceLine.label && (
                <text
                  x={toValPos(referenceLine.value) + 8}
                  y={padTop + 18}
                  fill={referenceLine.color ?? theme.colors.tones.danger.ink}
                  fontSize={16}
                  fontWeight={600}
                  textAnchor="start"
                >
                  {referenceLine.label}
                </text>
              )}
            </>
          )}
        </g>
      )}

      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop}
        x2={padLeft}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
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

      {/* Box & Whisker Groups */}
      {resolvedGroups.map((g, idx) => {
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
        const boxProgress = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: localFrame,
            fps,
            config: {damping: 18, stiffness: 120},
          }))
        );
        const whiskerProgress = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: Math.max(0, localFrame - 6),
            fps,
            config: {damping: 18, stiffness: 110},
          }))
        );

        const s = g.summary;
        const pMin = toValPos(s.min);
        const pQ1 = toValPos(s.q1);
        const pMed = toValPos(s.median);
        const pQ3 = toValPos(s.q3);
        const pMax = toValPos(s.max);
        const pMean = toValPos(s.mean);

        const animQ1 = pMed + (pQ1 - pMed) * boxProgress;
        const animQ3 = pMed + (pQ3 - pMed) * boxProgress;
        const animMin = animQ1 + (pMin - animQ1) * whiskerProgress;
        const animMax = animQ3 + (pMax - animQ3) * whiskerProgress;

        const isFocused = !hasHighlight || highlightGroupId === g.id;
        const groupOpacity = isFocused ? 1 : 0.35;

        if (orientation === 'vertical') {
          const slotW = plotW / Math.max(1, resolvedGroups.length);
          const cx = padLeft + slotW * (idx + 0.5);
          const boxW = Math.min(110, slotW * 0.44);
          const capW = boxW * 0.56;
          const boxTop = Math.min(animQ1, animQ3);
          const boxHeight = Math.max(2, Math.abs(animQ1 - animQ3));

          return (
            <g key={g.id} opacity={groupOpacity}>
              {/* Whiskers */}
              <line
                x1={cx}
                y1={animQ3}
                x2={cx}
                y2={animMax}
                stroke={g.color}
                strokeWidth={2.5}
                strokeDasharray="6 4"
              />
              <line
                x1={cx}
                y1={animQ1}
                x2={cx}
                y2={animMin}
                stroke={g.color}
                strokeWidth={2.5}
                strokeDasharray="6 4"
              />
              {/* Caps */}
              <line
                x1={cx - capW / 2}
                y1={animMax}
                x2={cx + capW / 2}
                y2={animMax}
                stroke={g.color}
                strokeWidth={3}
                strokeLinecap="round"
              />
              <line
                x1={cx - capW / 2}
                y1={animMin}
                x2={cx + capW / 2}
                y2={animMin}
                stroke={g.color}
                strokeWidth={3}
                strokeLinecap="round"
              />
              {/* IQR Box */}
              <rect
                x={cx - boxW / 2}
                y={boxTop}
                width={boxW}
                height={boxHeight}
                rx={6}
                fill={g.color}
                fillOpacity={0.24}
                stroke={g.color}
                strokeWidth={3}
              />
              {/* Median Line */}
              <line
                x1={cx - boxW / 2}
                y1={pMed}
                x2={cx + boxW / 2}
                y2={pMed}
                stroke={theme.colors.textPrimary}
                strokeWidth={4}
                opacity={Math.min(1, boxProgress * 2)}
              />
              {/* Mean Diamond */}
              {showMean && (
                <polygon
                  points={`${cx},${pMean - 7} ${cx + 7},${pMean} ${cx},${pMean + 7} ${cx - 7},${pMean}`}
                  fill={theme.colors.tones.warning.ink}
                  stroke={theme.colors.background}
                  strokeWidth={1.5}
                  opacity={whiskerProgress}
                />
              )}
              {/* Outliers */}
              {showOutliers &&
                s.outliers.map((ov, oIdx) => {
                  const oy = toValPos(ov);
                  return (
                    <circle
                      key={`${g.id}-out-${oIdx}`}
                      cx={cx}
                      cy={oy}
                      r={5.5}
                      fill={theme.colors.background}
                      stroke={theme.colors.tones.danger.ink}
                      strokeWidth={2.5}
                      opacity={whiskerProgress}
                    />
                  );
                })}
              {/* Value Annotations */}
              {showAnnotations && (
                <g opacity={Math.min(1, whiskerProgress * 1.4)}>
                  <SvgLatex
                    latex={`Q_3 = ${formatStat(s.q3, decimalPlaces)}`}
                    x={cx + boxW / 2 + 10}
                    y={pQ3}
                    fontSize={15}
                    anchor="start"
                    color={g.color}
                  />
                  <SvgLatex
                    latex={`M_e = ${formatStat(s.median, decimalPlaces)}`}
                    x={cx + boxW / 2 + 10}
                    y={pMed}
                    fontSize={15}
                    anchor="start"
                    color={theme.colors.textPrimary}
                  />
                  <SvgLatex
                    latex={`Q_1 = ${formatStat(s.q1, decimalPlaces)}`}
                    x={cx + boxW / 2 + 10}
                    y={pQ1}
                    fontSize={15}
                    anchor="start"
                    color={g.color}
                  />
                </g>
              )}
              {/* IQR Bracket */}
              {showIqrBracket && (
                <g opacity={whiskerProgress}>
                  <path
                    d={`M ${cx - boxW / 2 - 12} ${pQ3} L ${cx - boxW / 2 - 22} ${pQ3} L ${cx - boxW / 2 - 22} ${pQ1} L ${cx - boxW / 2 - 12} ${pQ1}`}
                    fill="none"
                    stroke={theme.colors.textSecondary}
                    strokeWidth={1.8}
                  />
                  <SvgLatex
                    latex={`\\Delta_Q=${formatStat(s.iqr, decimalPlaces)}`}
                    x={cx - boxW / 2 - 30}
                    y={(pQ1 + pQ3) / 2}
                    fontSize={15}
                    anchor="end"
                    color={theme.colors.textSecondary}
                  />
                </g>
              )}
              {/* Group Label */}
              {g.labelLatex ? (
                <SvgLatex
                  latex={g.labelLatex}
                  x={cx}
                  y={padTop + plotH + 34}
                  fontSize={20}
                  color={theme.colors.textPrimary}
                />
              ) : (
                <text
                  x={cx}
                  y={padTop + plotH + 34}
                  fill={theme.colors.textPrimary}
                  fontSize={20}
                  fontWeight={600}
                  textAnchor="middle"
                >
                  {g.label ?? g.id}
                </text>
              )}
            </g>
          );
        }

        // Horizontal Orientation
        const slotH = plotH / Math.max(1, resolvedGroups.length);
        const cy = padTop + slotH * (idx + 0.5);
        const boxH = Math.min(68, slotH * 0.48);
        const capH = boxH * 0.56;
        const boxLeft = Math.min(animQ1, animQ3);
        const boxWidth = Math.max(2, Math.abs(animQ3 - animQ1));

        return (
          <g key={g.id} opacity={groupOpacity}>
            <line
              x1={animMin}
              y1={cy}
              x2={animQ1}
              y2={cy}
              stroke={g.color}
              strokeWidth={2.5}
              strokeDasharray="6 4"
            />
            <line
              x1={animQ3}
              y1={cy}
              x2={animMax}
              y2={cy}
              stroke={g.color}
              strokeWidth={2.5}
              strokeDasharray="6 4"
            />
            <line
              x1={animMin}
              y1={cy - capH / 2}
              x2={animMin}
              y2={cy + capH / 2}
              stroke={g.color}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <line
              x1={animMax}
              y1={cy - capH / 2}
              x2={animMax}
              y2={cy + capH / 2}
              stroke={g.color}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <rect
              x={boxLeft}
              y={cy - boxH / 2}
              width={boxWidth}
              height={boxH}
              rx={6}
              fill={g.color}
              fillOpacity={0.24}
              stroke={g.color}
              strokeWidth={3}
            />
            <line
              x1={pMed}
              y1={cy - boxH / 2}
              x2={pMed}
              y2={cy + boxH / 2}
              stroke={theme.colors.textPrimary}
              strokeWidth={4}
              opacity={Math.min(1, boxProgress * 2)}
            />
            {showMean && (
              <polygon
                points={`${pMean},${cy - 7} ${pMean + 7},${cy} ${pMean},${cy + 7} ${pMean - 7},${cy}`}
                fill={theme.colors.tones.warning.ink}
                stroke={theme.colors.background}
                strokeWidth={1.5}
                opacity={whiskerProgress}
              />
            )}
            {showOutliers &&
              s.outliers.map((ov, oIdx) => (
                <circle
                  key={`${g.id}-hout-${oIdx}`}
                  cx={toValPos(ov)}
                  cy={cy}
                  r={5.5}
                  fill={theme.colors.background}
                  stroke={theme.colors.tones.danger.ink}
                  strokeWidth={2.5}
                  opacity={whiskerProgress}
                />
              ))}
            {showAnnotations && (
              <g opacity={Math.min(1, whiskerProgress * 1.4)}>
                <SvgLatex
                  latex={`M_e=${formatStat(s.median, decimalPlaces)},\\;\\Delta_Q=${formatStat(s.iqr, decimalPlaces)}`}
                  x={pMed}
                  y={cy - boxH / 2 - 16}
                  fontSize={15}
                  anchor="center"
                  color={theme.colors.textPrimary}
                />
              </g>
            )}
            {g.labelLatex ? (
              <SvgLatex
                latex={g.labelLatex}
                x={padLeft - 16}
                y={cy}
                fontSize={20}
                anchor="end"
                color={theme.colors.textPrimary}
              />
            ) : (
              <text
                x={padLeft - 16}
                y={cy + 6}
                fill={theme.colors.textPrimary}
                fontSize={20}
                fontWeight={600}
                textAnchor="end"
              >
                {g.label ?? g.id}
              </text>
            )}
          </g>
        );
      })}

      {/* Numeric Axis Label */}
      {valueLabelLatex ? (
        orientation === 'vertical' ? (
          <SvgLatex
            latex={valueLabelLatex}
            x={26}
            y={padTop + plotH / 2}
            fontSize={20}
            color={theme.colors.textSecondary}
            rotation={-90}
          />
        ) : (
          <SvgLatex
            latex={valueLabelLatex}
            x={padLeft + plotW / 2}
            y={height - 22}
            fontSize={20}
            color={theme.colors.textSecondary}
          />
        )
      ) : (
        valueLabel &&
        (orientation === 'vertical' ? (
          <text
            x={26}
            y={padTop + plotH / 2}
            fill={theme.colors.textSecondary}
            fontSize={20}
            fontWeight={600}
            textAnchor="middle"
            transform={`rotate(-90 26 ${padTop + plotH / 2})`}
          >
            {valueLabel}
          </text>
        ) : (
          <text
            x={padLeft + plotW / 2}
            y={height - 18}
            fill={theme.colors.textSecondary}
            fontSize={20}
            fontWeight={600}
            textAnchor="middle"
          >
            {valueLabel}
          </text>
        ))
      )}
    </svg>
  );
};
