'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { FastSceneView, computeFastStatsSummary } from '../../../../compute';
import { parseFastStatsCsv } from '../../../../compute/runtime/scene-helpers';
import { useSlideStep } from '../../../../core/state/StepContext';
import { useSlideTheme } from '../../../../core/tokens';
import { BarChartBlock } from '../../../../domains/charts/general/BarChartBlock';
import { SlideBarChart } from '../../../../domains/charts/SlideBarChart';
import { FocusSlideLayout } from '../../../../layouts/focus';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { panelStyle } from '../../theory/parts';
import { dataStoryChartProfile } from './profile';

export type SlideDataStoryChartTemplateProps = TemplateProps<'slide', 'data-story-chart'>;

const TREND = { up: '▲', down: '▼', neutral: '■' } as const;

/** Đường xu hướng nhỏ cạnh số liệu. */
function Sparkline({ values, color }: { readonly values: readonly number[]; readonly color: string }) {
  const low = Math.min(...values);
  const span = Math.max(...values) - low || 1;
  const points = values
    .map((value, index) => `${(index / Math.max(1, values.length - 1)) * 72},${22 - ((value - low) / span) * 20}`)
    .join(' ');
  return (
    <svg width={72} height={24} viewBox="0 0 72 24" aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth={2} />
    </svg>
  );
}

/** Biểu đồ là bằng chứng bên trái; số liệu chính và nhận định (điểm nhấn) bên phải. */
function DataStoryChartBody({
  insight,
  chart,
  metrics = [],
  fastStatsValues,
  fastStatsCsv,
  headings,
}: SlideDataStoryChartTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const { printMode } = useSlideStep();
  const values = parseFastStatsCsv(fastStatsCsv, fastStatsValues ? [...fastStatsValues] : undefined);
  const caption = { fontSize: textSizes.label + 2, fontWeight: 600, marginBottom: spacing[12] } as const;

  let figure = null;
  if (values.length > 0) {
    figure = (
      <FastSceneView
        ariaLabel={chart?.title ?? 'Tóm tắt dãy số'}
        render={() => computeFastStatsSummary({ values, width: 640, height: 380, theme: theme.id }).svg}
      />
    );
  } else if (chart) {
    const single = chart.series.length === 1 && !chart.baseline;
    figure = (
      <>
        {chart.title ? <div style={caption}>{chart.title}</div> : null}
        {chart.subtitle ? <div style={{ fontSize: textSizes.label, color: colors.textSecondary }}>{chart.subtitle}</div> : null}
        {single ? (
          <SlideBarChart
            bars={chart.categories.map((label, index) => ({ label, value: chart.series[0].values[index] ?? 0 }))}
            unit={chart.unit}
            width={560}
            className="w-full h-auto"
            height={300}
          />
        ) : (
          <BarChartBlock
            categories={[...chart.categories]}
            series={chart.series.map((series, index) => ({
              id: series.label ?? String(index),
              label: series.label ?? '',
              values: [...series.values],
            }))}
            unit={chart.unit}
            baseline={chart.baseline}
            stepSync
            printMode={printMode}
          />
        )}
      </>
    );
  }

  return (
    <FocusSlideLayout
      ratio={[2, 1]}
      focus={<div>{figure}</div>}
      aside={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[metrics.length > 1 ? 16 : 24] }}>
          {metrics.map((metric, index) => (
            <div key={metric.label ?? index}>
              <div style={{ display: 'flex', alignItems: 'center', gap: spacing[12] }}>
                <span
                  className="tabular-nums"
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: textSizes.title,
                    lineHeight: 1.15,
                    color: metric.emphasis ? colors.accent : colors.textPrimary,
                  }}
                >
                  {metric.value}
                  {metric.unit ? <span style={{ fontSize: textSizes.body, marginLeft: spacing[4] }}>{metric.unit}</span> : null}
                </span>
                {metric.sparkline ? <Sparkline values={metric.sparkline} color={colors.textSecondary} /> : null}
                {metric.delta ? (
                  <span style={{ fontSize: textSizes.label }}>
                    {metric.trend ? `${TREND[metric.trend]} ` : ''}
                    {metric.delta}
                  </span>
                ) : null}
              </div>
              {metric.label ? (
                <SlideRichMathText content={metric.label} lineHeight={1.35} style={{ fontSize: textSizes.label, color: colors.textSecondary }} />
              ) : null}
              {metric.detail ? (
                <SlideRichMathText content={metric.detail} lineHeight={1.35} style={{ fontSize: textSizes.caption, color: colors.textSecondary }} />
              ) : null}
            </div>
          ))}
          <div style={panelStyle(theme, true, insight.length > 120)}>
            <div style={{ fontSize: textSizes.label, fontWeight: 700, color: colors.accent, marginBottom: spacing[8] }}>
              {headings?.insight ?? 'Nhận định'}
            </div>
            <SlideRichMathText content={insight} lineHeight={1.45} style={{ fontSize: insight.length > 120 ? textSizes.label + 2 : textSizes.body }} />
          </div>
        </div>
      }
    />
  );
}

export const SlideDataStoryChartTemplate = defineSlideTemplate(dataStoryChartProfile, DataStoryChartBody);
