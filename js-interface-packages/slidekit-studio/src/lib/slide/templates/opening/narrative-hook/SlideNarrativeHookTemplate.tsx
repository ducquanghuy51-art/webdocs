'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import { SlideFootnoteReferenceBar, SlideSumiInkAnnotation } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideNarrativeHookTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly headlineLead?: string;
  readonly headlineHighlight?: string;
  readonly headlineTail?: string;
  readonly paradoxStatement?: string;
  readonly centralQuestion?: string;
  readonly statValue?: string;
  readonly statUnit?: string;
  readonly statCaption?: string;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideNarrativeHookSampleProps: Required<Omit<SlideNarrativeHookTemplateProps, 'theme'>> = {
  eyebrow: 'Nghịch lý Mở đầu · Tư duy Phản trực giác',
  sectionCode: 'CHƯƠNG 01 · MỞ DẪN',
  headlineLead: 'Vì sao tăng thêm đường cao tốc lại có thể khiến giao thông',
  headlineHighlight: 'tắc nghẽn nặng hơn',
  headlineTail: 'ở trạng thái cân bằng?',
  paradoxStatement:
    'Nghịch lý Braess chứng minh rằng trong một mạng lưới nơi mỗi người đều chọn lộ trình ngắn nhất cho riêng mình, việc bổ sung một tuyến nối không mất phí vẫn có thể làm tăng tổng thời gian di chuyển của toàn hệ thống.',
  centralQuestion:
    'Làm thế nào mô hình hóa cân bằng Nash trên đồ thị để dự đoán chính xác điểm gãy hiệu năng trước khi đầu tư hạ tầng?',
  statValue: '+33%',
  statUnit: 'thời gian di chuyển',
  statCaption: 'Mức tăng độ trễ quan sát được trong mô phỏng mạng 4 nút Braess khi mở tuyến cầu nối.',
  sourceCitation: 'Braess, D. (1968). Über ein Paradoxon aus der Verkehrsplanung. Unternehmensforschung.',
  sectionTag: 'Lý thuyết Trò chơi & Tối ưu Mạng',
};

export function buildSlideNarrativeHookMdx(props: SlideNarrativeHookTemplateProps): string {
  const merged = { ...slideNarrativeHookSampleProps, ...props };
  return buildStandardMdxSnippet(
    'SlideNarrativeHookTemplate',
    `${merged.headlineLead} ${merged.headlineHighlight}`,
    merged as Record<string, unknown>,
  );
}

export function buildSlideNarrativeHookJsx(props: SlideNarrativeHookTemplateProps): string {
  const merged = { ...slideNarrativeHookSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideNarrativeHookTemplate',
    'NarrativeHookSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideNarrativeHookTemplate(props: SlideNarrativeHookTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideNarrativeHookSampleProps, ...props };
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.eyebrow}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[52px] pb-[40px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="pointer-events-none absolute top-0 left-[68px] right-[68px] h-[3px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
        />
        <div
          className="pointer-events-none absolute top-[6px] left-[68px] right-[68px] h-px"
          style={{ backgroundColor: 'var(--theme-border)' }}
        />

        <header
          className="flex items-baseline justify-between gap-6 border-b pb-4"
          style={{ borderColor: 'var(--theme-border)' }}
        >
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
        </header>

        <div className="grid grid-cols-12 gap-12 items-center flex-1 py-6">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: instant ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-8 flex flex-col gap-7"
          >
            <h1
              className="font-display text-[46px] leading-[1.14] tracking-[-0.02em] font-semibold"
              style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
            >
              {merged.headlineLead}{' '}
              <SlideSumiInkAnnotation variant="underline" printMode={printMode}>
                <span className="italic" style={{ color: 'var(--theme-accent)' }}>
                  {merged.headlineHighlight}
                </span>
              </SlideSumiInkAnnotation>{' '}
              {merged.headlineTail}
            </h1>

            <p className="font-sans text-[18px] leading-[1.62] max-w-[680px]" style={{ color: 'var(--theme-text-secondary)' }}>
              {merged.paradoxStatement}
            </p>

            <div
              className="pt-5 border-t flex items-start gap-5"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold pt-1 shrink-0"
                style={{ color: 'var(--theme-accent)' }}
              >
                CÂU HỎI TRỌNG TÂM
              </span>
              <p
                className={`font-display ${isEditorial ? 'italic' : ''} text-[20px] leading-[1.45]`}
                style={{ color: 'var(--theme-text-primary)' }}
              >
                “{merged.centralQuestion}”
              </p>
            </div>
          </motion.div>

          <motion.aside
            initial={instant ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.6, delay: instant ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}
            className={`col-span-4 border px-8 py-9 flex flex-col justify-between gap-6 ${
              isChalkboard ? 'border-dashed' : ''
            }`}
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div
              className="flex items-center justify-between border-b pb-3"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-[11px] uppercase tracking-[0.16em]"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                CHỈ SỐ ĐỐI CHỨNG
              </span>
              <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--theme-accent)' }}>
                FIG. 01
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div
                className={`${isEditorial ? 'font-display' : 'font-mono'} text-[72px] leading-none font-bold tracking-[-0.03em] tabular-nums`}
                style={{ color: 'var(--theme-accent)' }}
              >
                {merged.statValue}
              </div>
              <div
                className="font-mono text-[13px] uppercase tracking-[0.12em] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {merged.statUnit}
              </div>
            </div>

            <p
              className="font-sans text-[14px] leading-[1.6] border-t pt-4"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
            >
              {merged.statCaption}
            </p>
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
