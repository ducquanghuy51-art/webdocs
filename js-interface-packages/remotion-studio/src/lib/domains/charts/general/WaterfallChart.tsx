import React, {useMemo} from 'react';
import {
  spring} from 'remotion';
import {
  mapDomainToSvg,
  niceTickValues,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type WaterfallItemKind = 'start' | 'delta' | 'total';

export interface WaterfallItem {
  id: string;
  label?: string;
  labelLatex?: string;
  /** Numeric amount (for 'total', omit or leave undefined to auto-sum running total). */
  value?: number;
  kind?: WaterfallItemKind;
  color?: string;
}

export interface WaterfallChartProps {
  items: WaterfallItem[];
  title?: string;
  yLabel?: string;
  yLabelLatex?: string;
  unit?: string;
  prefix?: string;
  decimalPlaces?: number;
  yDomain?: [number, number];
  showConnectors?: boolean;
  showValues?: boolean;
  width?: number;
  height?: number;
  staggerFrames?: number;
  delayFrames?: number;
  totalColor?: string;
  positiveColor?: string;
  negativeColor?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface ComputedWaterfallBar {
  id: string;
  label: string;
  labelLatex?: string;
  kind: WaterfallItemKind;
  displayAmount: number;
  startY: number;
  endY: number;
  connectorY: number;
  color: string;
}

const fmtAmount = (val: number, decimals: number): string => {
  if (!Number.isFinite(val)) return '0';
  const rounded = Number(val.toFixed(decimals));
  return decimals > 0 ? rounded.toFixed(decimals) : String(rounded);
};

export const WaterfallChart: React.FC<WaterfallChartProps> = ({
  items,
  title,
  yLabel,
  yLabelLatex,
  unit = '',
  prefix = '',
  decimalPlaces = 0,
  yDomain,
  showConnectors = true,
  showValues = true,
  width = 1100,
  height = 650,
  staggerFrames = 3,
  delayFrames = 0,
  totalColor,
  positiveColor,
  negativeColor,
  ariaLabel = 'Cumulative waterfall bridge chart',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const resolvedTotalColor = totalColor ?? theme.colors.accent;
  const resolvedPosColor = positiveColor ?? theme.colors.tones.success.ink;
  const resolvedNegColor = negativeColor ?? theme.colors.tones.danger.ink;

  const computedBars: ComputedWaterfallBar[] = useMemo(() => {
    let running = 0;
    return items.map((item, idx) => {
      const kind: WaterfallItemKind =
        item.kind ?? (idx === 0 ? 'start' : 'delta');

      if (kind === 'start') {
        const val = item.value ?? 0;
        running = val;
        return {
          id: item.id,
          label: item.label ?? item.id,
          labelLatex: item.labelLatex,
          kind,
          displayAmount: val,
          startY: 0,
          endY: val,
          connectorY: val,
          color: item.color ?? resolvedTotalColor,
        };
      }

      if (kind === 'total') {
        const totalVal = item.value ?? running;
        running = totalVal;
        return {
          id: item.id,
          label: item.label ?? item.id,
          labelLatex: item.labelLatex,
          kind,
          displayAmount: totalVal,
          startY: 0,
          endY: totalVal,
          connectorY: totalVal,
          color: item.color ?? resolvedTotalColor,
        };
      }

      const delta = item.value ?? 0;
      const startY = running;
      const endY = running + delta;
      running = endY;
      return {
        id: item.id,
        label: item.label ?? item.id,
        labelLatex: item.labelLatex,
        kind,
        displayAmount: delta,
        startY,
        endY,
        connectorY: endY,
        color: item.color ?? (delta >= 0 ? resolvedPosColor : resolvedNegColor),
      };
    });
  }, [items, resolvedTotalColor, resolvedPosColor, resolvedNegColor]);

  const resolvedDomain: [number, number] = useMemo(() => {
    if (yDomain) return yDomain;
    const allY = [0];
    for (const b of computedBars) {
      allY.push(b.startY, b.endY);
    }
    const minY = Math.min(...allY);
    const maxY = Math.max(...allY);
    const span = Math.max(1, maxY - minY);
    return [
      minY < 0 ? minY - span * 0.16 : 0,
      maxY > 0 ? maxY + span * 0.18 : span * 0.18,
    ];
  }, [yDomain, computedBars]);

  const yTicks = useMemo(() => {
    const t = niceTickValues(resolvedDomain, 5);
    return resolvedDomain[0] <= 0 && resolvedDomain[1] >= 0 ? [0, ...t] : t;
  }, [resolvedDomain]);

  const hasTitle = Boolean(title);
  const padTop = hasTitle ? 68 : 38;
  const padBottom = 86;
  const padLeft = yLabel || yLabelLatex ? 104 : 84;
  const padRight = 44;
  const plotW = Math.max(120, width - padLeft - padRight);
  const plotH = Math.max(120, height - padTop - padBottom);

  const toSvgY = (v: number) =>
    mapDomainToSvg(v, resolvedDomain, [padTop + plotH, padTop]);

  const slotW = plotW / Math.max(1, computedBars.length);
  const barW = Math.min(96, slotW * 0.56);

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

      {/* Grid Lines & Ticks */}
      {yTicks.map((tv) => {
        const y = toSvgY(tv);
        if (y < padTop - 2 || y > padTop + plotH + 2) return null;
        return (
          <g key={`wy-${tv}`}>
            <line
              x1={padLeft}
              y1={y}
              x2={padLeft + plotW}
              y2={y}
              stroke={tv === 0 ? theme.colors.axis : theme.colors.grid}
              strokeWidth={tv === 0 ? 2.2 : 1.5}
              strokeOpacity={tv === 0 ? 0.75 : 1}
            />
            <text
              x={padLeft - 12}
              y={y + 6}
              fill={theme.colors.textSecondary}
              fontSize={18}
              textAnchor="end"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {prefix}
              {fmtAmount(tv, decimalPlaces)}
              {unit}
            </text>
          </g>
        );
      })}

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

      {/* Connector Lines & Waterfall Bars */}
      {computedBars.map((bar, idx) => {
        const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
        const prog = Math.max(
          0,
          (reducedMotion ? 1 : spring({
            frame: localFrame,
            fps,
            config: {damping: 18, stiffness: 120},
          }))
        );

        const cx = padLeft + slotW * (idx + 0.5);
        const yStart = toSvgY(bar.startY);
        const yEnd = toSvgY(bar.endY);
        const yAnimEnd = yStart + (yEnd - yStart) * prog;
        const rectTop = Math.min(yStart, yAnimEnd);
        const rectH = Math.max(2, Math.abs(yAnimEnd - yStart));
        const isUp = bar.endY >= bar.startY;
        const valTextY = isUp ? rectTop - 12 : rectTop + rectH + 24;

        const signedPrefix =
          bar.kind === 'delta' && bar.displayAmount > 0 ? '+' : '';
        const formattedVal = `${signedPrefix}${prefix}${fmtAmount(bar.displayAmount * Math.min(1, prog), decimalPlaces)}${unit}`;

        const nextBar = idx < computedBars.length - 1 ? computedBars[idx + 1] : null;
        const nextCx = padLeft + slotW * (idx + 1.5);
        const connY = toSvgY(bar.connectorY);

        return (
          <g key={`wf-${bar.id}`}>
            {showConnectors && nextBar && (
              <line
                x1={cx + barW / 2}
                y1={connY}
                x2={nextCx - barW / 2}
                y2={connY}
                stroke={theme.colors.axis}
                strokeOpacity={0.55 * Math.min(1, prog * 1.6)}
                strokeWidth={2}
                strokeDasharray="5 4"
              />
            )}

            <rect
              x={cx - barW / 2}
              y={rectTop}
              width={barW}
              height={rectH}
              rx={6}
              fill={bar.color}
              fillOpacity={bar.kind === 'total' || bar.kind === 'start' ? 0.92 : 0.85}
            />

            {showValues && (
              <text
                x={cx}
                y={valTextY}
                fill={bar.kind === 'delta' ? bar.color : theme.colors.textPrimary}
                fontSize={19}
                fontWeight={600}
                textAnchor="middle"
                opacity={Math.min(1, prog * 2)}
                style={{fontVariantNumeric: 'tabular-nums'}}
              >
                {formattedVal}
              </text>
            )}

            {bar.labelLatex ? (
              <SvgLatex
                latex={bar.labelLatex}
                x={cx}
                y={padTop + plotH + 34}
                fontSize={19}
                color={theme.colors.textSecondary}
              />
            ) : (
              <text
                x={cx}
                y={padTop + plotH + 34}
                fill={
                  bar.kind === 'total'
                    ? theme.colors.textPrimary
                    : theme.colors.textSecondary
                }
                fontSize={18}
                fontWeight={bar.kind === 'total' ? 600 : 400}
                textAnchor="middle"
              >
                {bar.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Y Axis Label */}
      {yLabelLatex ? (
        <SvgLatex
          latex={yLabelLatex}
          x={26}
          y={padTop + plotH / 2}
          fontSize={20}
          color={theme.colors.textSecondary}
          rotation={-90}
        />
      ) : (
        yLabel && (
          <text
            x={26}
            y={padTop + plotH / 2}
            fill={theme.colors.textSecondary}
            fontSize={20}
            fontWeight={600}
            textAnchor="middle"
            transform={`rotate(-90 26 ${padTop + plotH / 2})`}
          >
            {yLabel}
          </text>
        )
      )}
    </svg>
  );
};
