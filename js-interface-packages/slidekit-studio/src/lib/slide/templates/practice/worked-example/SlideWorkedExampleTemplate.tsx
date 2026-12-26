'use client';

import { useMemo, type CSSProperties } from 'react';
import { FastComputeErrorBox, type CanonicalThemeId } from '@webdocs/scene-renderer';
import { motion, useReducedMotion } from 'motion/react';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { WorkedExampleStep } from '../../../../core/types';
import { SlideMathBlock, SlideStepItem } from '../../../../primitives';
import { computeFastCalcPlot } from '../../../../compute';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideWorkedExampleTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly problemStatement?: string;
  readonly givenFormula?: string;
  readonly strategyTitle?: string;
  readonly strategySummary?: string;
  readonly keyInsight?: string;
  readonly steps?: WorkedExampleStep[];
  readonly fastCalcExpression?: string;
  readonly finalAnswer?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideWorkedExampleSampleProps: Required<
  Omit<SlideWorkedExampleTemplateProps, 'theme' | 'fastCalcExpression'>
> = {
  kicker: 'Ví dụ Minh họa · Xác suất Thống kê',
  title: 'Đánh giá Độ tin cậy Xét nghiệm bằng Định lý Bayes',
  problemStatement:
    'Tỷ lệ mắc bệnh hiếm trong quần thể là 1%. Bộ xét nghiệm có độ nhạy 99% và tỷ lệ dương tính giả 2%. Tính xác suất thực sự mắc bệnh khi kết quả dương tính.',
  givenFormula: String.raw`P(D)=0.01,\quad P(+\mid D)=0.99,\quad P(+\mid \neg D)=0.02`,
  strategyTitle: 'Hướng tiếp cận & Tách biến cố',
  strategySummary:
    'Áp dụng công thức xác suất toàn phần để tìm P(+) trước khi đảo ngược điều kiện bằng định lý Bayes.',
  keyInsight:
    'Vì tỷ lệ nền P(D) rất nhỏ, số ca dương tính giả từ 99% người khỏe mạnh chiếm tỷ trọng lớn trong tổng mẫu dương tính.',
  steps: [
    {
      id: 'we-ed-1',
      title: 'Tính xác suất toàn phần P(+)',
      expression: String.raw`P(+) = 0.01(0.99) + 0.99(0.02) = 0.0297`,
      explanation: 'Cộng xác suất dương tính thật và dương tính giả trên toàn quần thể.',
    },
    {
      id: 'we-ed-2',
      title: 'Thay vào công thức Bayes',
      expression: String.raw`P(D \mid +) = \frac{P(+\mid D)P(D)}{P(+)} = \frac{0.0099}{0.0297}`,
      explanation: 'Lấy tỷ số giữa nhóm dương tính thật trên tổng các ca cho kết quả dương tính.',
    },
    {
      id: 'we-ed-3',
      title: 'Rút gọn và diễn giải kết quả',
      expression: String.raw`P(D \mid +) = \frac{1}{3} \approx 33.3\%`,
      explanation: 'Dù xét nghiệm nhạy 99%, chỉ 1/3 người có kết quả dương tính thực sự mắc bệnh.',
    },
  ],
  finalAnswer: String.raw`P(D \mid +) = \frac{1}{3} \approx 33.3\%`,
};

export function buildSlideWorkedExampleMdx(props: SlideWorkedExampleTemplateProps): string {
  const merged = { ...slideWorkedExampleSampleProps, ...props };
  return buildStandardMdxSnippet('SlideWorkedExampleTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideWorkedExampleJsx(props: SlideWorkedExampleTemplateProps): string {
  const merged = { ...slideWorkedExampleSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideWorkedExampleTemplate',
    'WorkedExampleSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideWorkedExampleTemplate(props: SlideWorkedExampleTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideWorkedExampleSampleProps, ...props };
  const visibleSteps = merged.steps.slice(0, 3);
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  const fastCalcCheck = useMemo(() => {
    if (!props.fastCalcExpression) return null;
    try {
      const out = computeFastCalcPlot({ expression: props.fastCalcExpression, integralRange: [0, 1] });
      return { out, error: null as unknown };
    } catch (error) {
      return { out: null, error };
    }
  }, [props.fastCalcExpression]);

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Ví dụ minh họa: ${merged.title}`}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[40px] pb-[36px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
          aria-hidden="true"
        />

        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="space-y-3"
        >
          <div className="flex items-baseline justify-between gap-6">
            <div>
              <p className="text-[12.5px] font-medium" style={{ color: 'var(--theme-accent)' }}>
                {merged.kicker}
              </p>
              <h1
                className="mt-1 font-display text-[32px] leading-[1.15] font-semibold tracking-[-0.02em]"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {merged.title}
              </h1>
            </div>
            <span className="font-mono text-[12px] shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
              Đề bài & Lời giải từng bước
            </span>
          </div>

          <div
            className="border rounded-lg px-6 py-3.5 flex items-center justify-between gap-6"
            style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
          >
            <p className="text-[14.5px] leading-[1.52] flex-1" style={{ color: 'var(--theme-text-primary)' }}>
              {merged.problemStatement}
            </p>
            <div
              className="shrink-0 border rounded-md px-4 py-2 text-[15.5px]"
              style={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-primary)' }}
            >
              <SlideMathBlock latex={merged.givenFormula} displayMode={false} />
              {fastCalcCheck && (
                <div className="mt-1 text-[11px] font-mono" style={{ color: 'var(--theme-accent)' }}>
                  {fastCalcCheck.error ? (
                    <FastComputeErrorBox error={fastCalcCheck.error} />
                  ) : (
                    <span>fastcalc · ∫₀¹ ≈ {fastCalcCheck.out!.integralValue?.toFixed(3) ?? '—'}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.header>

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-7 py-5 items-stretch">
          <aside
            className="col-span-4 border rounded-lg p-6 flex flex-col justify-between"
            style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
          >
            <div>
              <span
                className="font-mono text-[11px] font-semibold tracking-[0.06em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                Ý tưởng phân tích
              </span>
              <h2
                className="mt-2 font-display text-[21px] leading-[1.25] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {merged.strategyTitle}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.58]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.strategySummary}
              </p>
            </div>

            <div className="pt-4 border-t" style={{ borderColor: 'var(--theme-border)' }}>
              <span className="block font-mono text-[11px] font-semibold" style={{ color: 'var(--theme-accent)' }}>
                Lưu ý sư phạm
              </span>
              <p className="mt-1.5 text-[13.5px] leading-[1.52]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.keyInsight}
              </p>
            </div>
          </aside>

          <div className="col-span-8 flex flex-col justify-between gap-3">
            {visibleSteps.map((step, idx) => (
              <SlideStepItem key={step.id || idx} order={idx + 1} mode="highlight" inactiveOpacity={0.26}>
                <div
                  className="border rounded-lg px-5 py-3 flex items-center justify-between gap-5"
                  style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-[12px] font-semibold tabular-nums"
                        style={{ color: 'var(--theme-accent)' }}
                      >
                        0{idx + 1}.
                      </span>
                      <h3 className="text-[15px] font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[13.5px] leading-[1.45]" style={{ color: 'var(--theme-text-secondary)' }}>
                      {step.explanation}
                    </p>
                  </div>
                  <div
                    className="shrink-0 border rounded-md px-4 py-2 text-[16px]"
                    style={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-primary)' }}
                  >
                    <SlideMathBlock latex={step.expression} displayMode={false} />
                  </div>
                </div>
              </SlideStepItem>
            ))}
          </div>
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between gap-6"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="flex items-center gap-3.5 text-[14px]">
            <span className="font-display italic font-semibold" style={{ color: 'var(--theme-accent)' }}>
              Đáp số cuối cùng
            </span>
            <span style={{ color: 'var(--theme-border)' }} aria-hidden="true">
              ·
            </span>
            <span className="text-[18px]" style={{ color: 'var(--theme-text-primary)' }}>
              <SlideMathBlock latex={merged.finalAnswer} displayMode={false} />
            </span>
          </div>
          <span className="font-mono text-[12.5px] uppercase" style={{ color: 'var(--theme-text-secondary)' }}>
            {activeId} · Worked Example
          </span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
