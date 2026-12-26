'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import { SlideFootnoteReferenceBar, type BarChartSeries, type KpiMetricItem } from '../../../../primitives';
import { BarChartBlock, KpiMetricTile } from '../../../../domains';
import { FastSceneView, computeFastStatsSummary } from '../../../../compute';
import { parseFastStatsCsv } from '../../../../compute/runtime/scene-helpers';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideDataStoryChartTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly chartTitle?: string;
  readonly chartSubtitle?: string;
  readonly unit?: string;
  readonly categories?: string[];
  readonly series?: BarChartSeries[];
  readonly baselineValue?: number;
  readonly baselineLabel?: string;
  readonly kpis?: KpiMetricItem[];
  readonly fastStatsValues?: number[];
  readonly fastStatsCsv?: string;
  readonly insightHeading?: string;
  readonly insightBody?: string;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideDataStoryChartSampleProps: Required<
  Omit<SlideDataStoryChartTemplateProps, 'theme' | 'fastStatsValues' | 'fastStatsCsv'>
> = {
  eyebrow: 'Phân tích Thực nghiệm · Claim-to-Proof Adjacency',
  sectionCode: 'DATA STORY · FIG. 04',
  title: 'Hội tụ hàm mục tiêu nhanh gấp 3.4× khi dùng Momentum Nesterov',
  chartTitle: 'Số vòng lặp đạt ngưỡng sai số ε = 10⁻⁴',
  chartSubtitle: 'Thấp hơn là tốt hơn · Bài toán tối ưu lồi bậc 2 (n = 500 chiều)',
  unit: 'vòng',
  categories: ['κ = 10', 'κ = 50', 'κ = 200', 'κ = 1000'],
  series: [
    { id: 'gd', label: 'Gradient Descent', values: [42, 168, 490, 980] },
    { id: 'nag', label: 'Nesterov Accelerated', values: [24, 61, 142, 285] },
  ],
  baselineValue: 300,
  baselineLabel: 'Ngân sách tính toán chuẩn (300)',
  kpis: [
    {
      id: 'k1',
      label: 'Tốc độ hội tụ',
      value: '3.4×',
      delta: 'κ = 1000',
      trend: 'up',
      caption: 'Giảm từ 980 xuống 285 vòng lặp',
      highlight: true,
    },
    {
      id: 'k2',
      label: 'Độ phức tạp bậc',
      value: 'O(1/k²)',
      delta: 'so với O(1/k)',
      trend: 'up',
      caption: 'Đạt cận dưới tối ưu Nesterov',
    },
  ],
  insightHeading: 'Nhận xét cốt lõi từ số liệu',
  insightBody:
    'Khi chỉ số điều kiện κ tăng lớn, Gradient Descent truyền thống bị dao động mạnh dọc thung lũng hẹp. Bước nhìn trước (look-ahead gradient) của Nesterov triệt tiêu dao động này và đạt ngưỡng ε dưới ngân sách chuẩn.',
  sourceCitation: 'Nesterov, Y. Lectures on Convex Optimization · Thử nghiệm số trên tập chuẩn Quadratic-500.',
  sectionTag: 'Toán Tối ưu · Data Story',
};

export function buildSlideDataStoryChartMdx(props: SlideDataStoryChartTemplateProps): string {
  const merged = { ...slideDataStoryChartSampleProps, ...props };
  return buildStandardMdxSnippet('SlideDataStoryChartTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideDataStoryChartJsx(props: SlideDataStoryChartTemplateProps): string {
  const merged = { ...slideDataStoryChartSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideDataStoryChartTemplate',
    'DataStoryChartSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideDataStoryChartTemplate(props: SlideDataStoryChartTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideDataStoryChartSampleProps, ...props };
  const parsedStatsValues = parseFastStatsCsv(props.fastStatsCsv, props.fastStatsValues);
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.title}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[44px] pb-[34px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header className="flex flex-col gap-2 border-b pb-4" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-baseline justify-between">
            <span
              className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.eyebrow}
            </span>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {merged.sectionCode}
            </span>
          </div>
          <h1
            className="font-display text-[34px] leading-[1.16] tracking-[-0.02em] font-semibold"
            style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
          >
            {merged.title}
          </h1>
        </header>

        <div className="grid grid-cols-12 gap-8 items-center flex-1 py-4">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: instant ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-7"
          >
            {parsedStatsValues.length > 0 ? (
              <div
                className="w-full h-[350px] border p-4 rounded"
                style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
              >
                <FastSceneView
                  ariaLabel={merged.chartTitle}
                  render={() =>
                    computeFastStatsSummary({
                      values: parsedStatsValues,
                      width: 560,
                      height: 310,
                      theme: activeId,
                    }).svg
                  }
                />
              </div>
            ) : (
              <BarChartBlock
                categories={merged.categories}
                series={merged.series}
                title={merged.chartTitle}
                subtitle={merged.chartSubtitle}
                unit={merged.unit}
                baseline={
                  typeof merged.baselineValue === 'number'
                    ? { value: merged.baselineValue, label: merged.baselineLabel }
                    : undefined
                }
                stepSync
                printMode={printMode}
              />
            )}
          </motion.div>

          <motion.aside
            initial={instant ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.52, delay: instant ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-5 flex flex-col gap-5"
          >
            <KpiMetricTile items={merged.kpis} printMode={printMode} />

            <div className="border-t pt-4 flex flex-col gap-2" style={{ borderColor: 'var(--theme-border)' }}>
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                {merged.insightHeading}
              </span>
              <p className="font-sans text-[15px] leading-[1.64]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.insightBody}
              </p>
            </div>
          </motion.aside>
        </div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
