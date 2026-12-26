'use client';

import { useMemo } from 'react';
import { SlideMotionBlock } from '../../../primitives/animation/SlideMotionBlock';
import { SlideMorphElement } from '../../../core/motion/SlideMorphElement';
import { useSlideStep } from '../../../core/state/StepContext';
import { useSlideTheme } from '../../../core/tokens';
import type { KpiMetricItem } from '../../../primitives/shared/charts/types';
import {
  buildMonotoneSplinePath,
  formatMetricValue,
} from '../../../primitives/shared/charts/utils';

export interface KpiMetricTileProps {
  /** One to four KPI metric items arranged in a clean single-elevation horizontal strip. */
  items: KpiMetricItem[];
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Renders numerals immediately without odometer roll for print/PDF export. */
  printMode?: boolean;
  className?: string;
}

function MiniSparkline({
  values,
  color,
}: {
  values: number[];
  color: string;
}) {
  const path = useMemo(() => {
    if (values.length < 2) return '';
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = Math.max(1e-6, max - min);
    const w = 78;
    const h = 24;
    const pts = values.map((v, idx) => ({
      x: (idx / (values.length - 1)) * w,
      y: h - 3 - ((v - min) / span) * (h - 6),
    }));
    return buildMonotoneSplinePath(pts);
  }, [values]);

  if (!path) return null;

  return (
    <svg
      viewBox="0 0 78 24"
      className="w-[78px] h-[24px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Executive KPI metric showcase primitive inspired by Apple Keynote metric slides.
 * Uses single-elevation hairline dividers (never nested cards-in-cards), tabular odometer roll,
 * explicit semantic trend arrows (never hue-only), and crisp inline SVG sparklines.
 */
export function KpiMetricTile({
  items,
  morphId,
  printMode: printModeProp,
  className = '',
}: KpiMetricTileProps) {
  const { printMode: contextPrintMode } = useSlideStep();
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const theme = useSlideTheme();

  const colsClass =
    items.length <= 1
      ? 'grid-cols-1'
      : items.length === 2
        ? 'grid-cols-2'
        : items.length === 3
          ? 'grid-cols-3'
          : 'grid-cols-4';

  const strip = (
    <div
      data-testid="kpi-metric-tile"
      data-primitive="kpi-metric-tile"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        color: theme.colors.textPrimary,
        borderRadius: `${theme.radius.md}px`,
        fontFamily: theme.fonts.body,
      }}
      className={`w-full border overflow-hidden grid ${colsClass} divide-x ${className}`}
    >
      {items.map((item, idx) => {
        const displayValue =
          typeof item.value === 'number'
            ? formatMetricValue(item.value, item.unit ?? '')
            : item.value;

        const trendColor =
          item.trend === 'up'
            ? theme.colors.tones.success.ink
            : item.trend === 'down'
              ? theme.colors.tones.danger.ink
              : theme.colors.textSecondary;

        const trendGlyph =
          item.trend === 'up' ? '▲' : item.trend === 'down' ? '▼' : '—';

        const sparkColor = item.highlight
          ? theme.colors.accent
          : theme.colors.series[idx % theme.colors.series.length];

        return (
          <div
            key={item.id}
            style={{
              borderColor: theme.colors.border,
              backgroundColor: item.highlight ? theme.colors.accentSoft : 'transparent',
            }}
            className="px-5 py-4 flex flex-col justify-between gap-2 min-w-0"
          >
            <div className="flex items-start justify-between gap-2">
              <span
                style={{ color: theme.colors.textSecondary }}
                className="text-[12px] font-medium leading-snug truncate"
              >
                {item.label}
              </span>
              {item.sparkline && item.sparkline.length >= 2 && (
                <MiniSparkline values={item.sparkline} color={sparkColor} />
              )}
            </div>

            <div className="flex items-baseline gap-2.5 flex-wrap">
              <div
                style={{
                  color: item.highlight ? theme.colors.accent : theme.colors.textPrimary,
                  fontFamily: theme.fonts.mono,
                }}
                className="text-[28px] font-bold tracking-[-0.03em] leading-none tabular-nums"
              >
                <SlideMotionBlock
                  animation="number-counter-roll"
                  trigger="on-mount"
                  printMode={effectivePrintMode}
                  config={{ durationMs: 650, delayMs: idx * 70 }}
                >
                  {displayValue}
                </SlideMotionBlock>
              </div>

              {item.delta && (
                <span
                  style={{ color: trendColor, fontFamily: theme.fonts.mono }}
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold tabular-nums whitespace-nowrap"
                >
                  <span aria-hidden="true" className="text-[9px]">
                    {trendGlyph}
                  </span>
                  {item.delta}
                </span>
              )}
            </div>

            {item.caption && (
              <div style={{ color: theme.colors.textSecondary }} className="text-[11.5px] truncate">
                {item.caption}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {strip}
      </SlideMorphElement>
    );
  }

  return strip;
}
