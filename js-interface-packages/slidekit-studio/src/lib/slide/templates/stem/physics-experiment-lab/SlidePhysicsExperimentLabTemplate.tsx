'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import { SlideFootnoteReferenceBar, type DataTableColumn, type DataTableRow, type ScatterPoint } from '../../../../primitives';
import { DataTableBlock, ScatterPlotMatrix } from '../../../../domains';
import { SlideElectricCircuit, type SlideElectricCircuitProps } from '../../../../domains/physics';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlidePhysicsExperimentLabTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly apparatusSummary?: string;
  readonly circuit?: Omit<SlideElectricCircuitProps, 'theme'>;
  readonly plotTitle?: string;
  readonly plotSubtitle?: string;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly xUnit?: string;
  readonly yUnit?: string;
  readonly points?: ScatterPoint[];
  readonly tableTitle?: string;
  readonly columns?: DataTableColumn[];
  readonly rows?: DataTableRow[];
  readonly conclusionHeading?: string;
  readonly conclusionBody?: string;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slidePhysicsExperimentLabSampleProps: Required<
  Omit<SlidePhysicsExperimentLabTemplateProps, 'theme' | 'circuit'>
> = {
  eyebrow: 'Thực nghiệm Vật lý · Kiểm chứng Định luật Con lắc Đơn',
  sectionCode: 'LAB-03 · ERROR ANALYSIS',
  title: 'Tuyến tính hóa Quan hệ T² theo Chiều dài dây l để Xác định Gia tốc g',
  apparatusSummary: 'Đo chu kỳ T qua 20 dao động nhỏ (θ₀ < 6°) bằng cổng quang điện độ phân giải ±0.001 s.',
  plotTitle: 'Hồi quy Tuyến tính T² = (4π²/g) · l',
  plotSubtitle: 'Độ dốc thực nghiệm k = 4.028 s²/m ⇒ g = 9.80 ± 0.04 m/s²',
  xLabel: 'Chiều dài l',
  yLabel: 'Bình phương chu kỳ T²',
  xUnit: 'm',
  yUnit: 's²',
  points: [
    { id: 'p1', x: 0.25, y: 1.01, label: '0.25 m' },
    { id: 'p2', x: 0.4, y: 1.62, label: '0.40 m' },
    { id: 'p3', x: 0.55, y: 2.21, label: '0.55 m' },
    { id: 'p4', x: 0.7, y: 2.83, label: '0.70 m', highlight: true },
    { id: 'p5', x: 0.85, y: 3.42, label: '0.85 m' },
    { id: 'p6', x: 1.0, y: 4.03, label: '1.00 m' },
  ],
  tableTitle: 'Bảng Số liệu Đo thực nghiệm (N = 5 lần lặp)',
  columns: [
    { key: 'l', label: 'l (m)', align: 'right', numeric: true },
    { key: 't', label: 'T̄ (s)', align: 'right', numeric: true },
    { key: 't2', label: 'T² (s²)', align: 'right', numeric: true },
    { key: 'err', label: '±ΔT²', align: 'right', numeric: true },
  ],
  rows: [
    { id: 'r1', cells: { l: '0.250', t: '1.005', t2: '1.010', err: '±0.012' } },
    { id: 'r2', cells: { l: '0.400', t: '1.273', t2: '1.620', err: '±0.015' } },
    { id: 'r3', cells: { l: '0.700', t: '1.682', t2: '2.830', err: '±0.018' }, emphasis: true },
    { id: 'r4', cells: { l: '1.000', t: '2.007', t2: '4.030', err: '±0.021' } },
  ],
  conclusionHeading: 'Đánh giá Sai số Hệ thống',
  conclusionBody:
    'Hệ số xác định R² = 0.9999 chứng minh mối liên hệ tuyến tính chặt chẽ. Sai lệch nhỏ +0.1% so với g₀ = 9.79 m/s² chủ yếu do bán kính quả cầu và sức cản không khí.',
  sourceCitation: 'Phòng Thí nghiệm Vật lý Đại cương · Giáo trình Thực hành Cơ – Nhiệt.',
  sectionTag: 'Vật lý Thực nghiệm · Lab Plate',
};

export function buildSlidePhysicsExperimentLabMdx(props: SlidePhysicsExperimentLabTemplateProps): string {
  const merged = { ...slidePhysicsExperimentLabSampleProps, ...props };
  return buildStandardMdxSnippet('SlidePhysicsExperimentLabTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlidePhysicsExperimentLabJsx(props: SlidePhysicsExperimentLabTemplateProps): string {
  const merged = { ...slidePhysicsExperimentLabSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlidePhysicsExperimentLabTemplate',
    'PhysicsExperimentLabSlide',
    merged as Record<string, unknown>,
  );
}

export function SlidePhysicsExperimentLabTemplate(props: SlidePhysicsExperimentLabTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slidePhysicsExperimentLabSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.title}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[40px] pb-[34px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header className="flex flex-col gap-1.5 border-b pb-3.5" style={{ borderColor: 'var(--theme-border)' }}>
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
            className="font-display text-[32px] leading-[1.16] tracking-[-0.02em] font-semibold"
            style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
          >
            {merged.title}
          </h1>
        </header>

        <div className="grid grid-cols-12 gap-7 items-center flex-1 py-4">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: instant ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6"
          >
            <ScatterPlotMatrix
              points={merged.points}
              title={merged.plotTitle}
              subtitle={merged.plotSubtitle}
              xLabel={merged.xLabel}
              yLabel={merged.yLabel}
              xUnit={merged.xUnit}
              yUnit={merged.yUnit}
              showRegression
              stepSync
              printMode={printMode}
            />
          </motion.div>

          <motion.div
            initial={instant ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.52, delay: instant ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex flex-col gap-4"
          >
            <div
              className="border px-4 py-3 text-[13px] leading-[1.5]"
              style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-primary)' }}
            >
              <span
                className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] mr-2"
                style={{ color: 'var(--theme-accent)' }}
              >
                THIẾT BỊ ĐO:
              </span>
              {merged.apparatusSummary}
            </div>

            {props.circuit && (
              <div
                className="border p-2"
                style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
              >
                <SlideElectricCircuit theme={activeId} {...props.circuit} />
              </div>
            )}

            <DataTableBlock
              title={merged.tableTitle}
              columns={merged.columns}
              rows={merged.rows}
              printMode={printMode}
            />

            <div className="border-t pt-3 flex flex-col gap-1" style={{ borderColor: 'var(--theme-border)' }}>
              <span
                className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                {merged.conclusionHeading}
              </span>
              <p className="font-sans text-[13.5px] leading-[1.56]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.conclusionBody}
              </p>
            </div>
          </motion.div>
        </div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
