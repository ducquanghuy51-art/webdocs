'use client';

import { useMemo, type CSSProperties } from 'react';
import { FastComputeErrorBox, type CanonicalThemeId } from '@webdocs/scene-renderer';
import { motion, useReducedMotion } from 'motion/react';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { DerivationStep } from '../../../../core/types';
import { SlideMathBlock, SlideStepItem } from '../../../../primitives';
import { computeFastCalcPlot } from '../../../../compute';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideStepDerivationTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly problemPrompt?: string;
  readonly initialFormula?: string;
  readonly steps?: DerivationStep[];
  readonly conclusion?: string;
  readonly fastCalcExpression?: string;
  readonly referenceNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideStepDerivationSampleProps: Required<
  Omit<SlideStepDerivationTemplateProps, 'theme' | 'fastCalcExpression'>
> = {
  kicker: 'Chứng minh & Biến đổi · Giải tích',
  title: 'Đạo hàm của hàm hợp qua giới hạn sai phân',
  problemPrompt: 'Cho y = f(g(x)) khả vi tại x và u = g(x). Thiết lập công thức quy tắc dây chuyền.',
  initialFormula: String.raw`\frac{d}{dx}\big[f(g(x))\big] = \lim_{h \to 0} \frac{f(g(x+h)) - f(g(x))}{h}`,
  steps: [
    {
      id: 'st-1',
      label: 'Đặt gia số trung gian',
      formula: String.raw`\Delta u = g(x+h) - g(x) \implies g(x+h) = u + \Delta u`,
      note: 'Khi h → 0 thì Δu → 0 do hàm g liên tục tại điểm x.',
    },
    {
      id: 'st-2',
      label: 'Nhân và chia cho Δu',
      formula: String.raw`\frac{f(u + \Delta u) - f(u)}{\Delta u} \cdot \frac{g(x+h) - g(x)}{h}`,
      note: 'Tách tỉ số sai phân thành tích hai thương sai phân độc lập.',
    },
    {
      id: 'st-3',
      label: 'Chuyển qua giới hạn',
      formula: String.raw`\lim_{\Delta u \to 0}\frac{f(u+\Delta u)-f(u)}{\Delta u} \cdot \lim_{h \to 0}\frac{g(x+h)-g(x)}{h}`,
      note: 'Áp dụng tính chất giới hạn của tích khi cả hai đạo hàm tồn tại.',
    },
  ],
  conclusion: String.raw`(f \circ g)'(x) = f'(g(x)) \cdot g'(x)`,
  referenceNote: 'Chứng minh chuẩn · Giải tích Một biến · Mục 3.4',
};

export function buildSlideStepDerivationMdx(props: SlideStepDerivationTemplateProps): string {
  const merged = { ...slideStepDerivationSampleProps, ...props };
  return buildStandardMdxSnippet('SlideStepDerivationTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideStepDerivationJsx(props: SlideStepDerivationTemplateProps): string {
  const merged = { ...slideStepDerivationSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideStepDerivationTemplate',
    'DerivationSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideStepDerivationTemplate(props: SlideStepDerivationTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideStepDerivationSampleProps, ...props };
  const visibleSteps = merged.steps.slice(0, 4);
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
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
        aria-label={`Slide biến đổi từng bước: ${merged.title}`}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[44px] pb-[38px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[4px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
          aria-hidden="true"
        />

        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-end justify-between gap-8 pb-[18px] border-b"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="min-w-0 flex-1">
            <p
              className="text-[12px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.kicker}
            </p>
            <h1
              className="mt-1.5 font-display text-[34px] leading-[1.15] font-semibold tracking-[-0.02em]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {merged.title}
            </h1>
            <p className="mt-1.5 text-[14.5px] leading-[1.45] max-w-[660px]" style={{ color: 'var(--theme-text-secondary)' }}>
              {merged.problemPrompt}
            </p>
          </div>

          <div
            className={`shrink-0 max-w-[460px] border border-l-[3px] rounded-r-md px-5 py-3 ${
              isChalkboard ? 'border-dashed' : ''
            }`}
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              borderLeftColor: 'var(--theme-accent)',
            }}
          >
            <span
              className="block font-mono text-[10.5px] uppercase tracking-[0.14em] mb-1"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Biểu thức xuất phát
            </span>
            <div className="text-[17px]" style={{ color: 'var(--theme-text-primary)' }}>
              <SlideMathBlock latex={merged.initialFormula} displayMode={false} />
            </div>
            {fastCalcCheck && (
              <div className="mt-1.5 text-[11px] font-mono" style={{ color: 'var(--theme-accent)' }}>
                {fastCalcCheck.error ? (
                  <FastComputeErrorBox error={fastCalcCheck.error} />
                ) : (
                  <span>
                    fastcalc · miền: {fastCalcCheck.out!.domainSummary}
                    {fastCalcCheck.out!.integralValue !== null
                      ? ` · ∫₀¹ ≈ ${fastCalcCheck.out!.integralValue.toFixed(3)}`
                      : ''}
                  </span>
                )}
              </div>
            )}
          </div>
        </motion.header>

        <div className="flex-1 min-h-0 flex flex-col justify-center py-4 gap-3.5">
          {visibleSteps.map((step, index) => (
            <SlideStepItem key={step.id || index} order={index + 1} mode="highlight" inactiveOpacity={0.26} className="w-full">
              <div
                className="grid grid-cols-12 items-center gap-5 border rounded-md px-5 py-3.5"
                style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
              >
                <div className="col-span-3 flex items-start gap-3">
                  <span
                    className="font-mono text-[13px] font-semibold tabular-nums pt-0.5 shrink-0"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <span
                      className="block text-[10.5px] font-mono uppercase tracking-[0.12em]"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      Bước {index + 1}
                    </span>
                    <h2 className="text-[15px] font-semibold leading-[1.3]" style={{ color: 'var(--theme-text-primary)' }}>
                      {step.label}
                    </h2>
                  </div>
                </div>

                <div
                  className="col-span-5 border-x px-5 py-1 flex items-center justify-center text-[18px] overflow-hidden"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-primary)' }}
                >
                  <SlideMathBlock latex={step.formula} displayMode={false} />
                </div>

                <div className="col-span-4 text-[13.5px] leading-[1.48]" style={{ color: 'var(--theme-text-secondary)' }}>
                  {step.note}
                </div>
              </div>
            </SlideStepItem>
          ))}
        </div>

        <motion.footer
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
          className="pt-3 border-t flex items-center justify-between gap-6"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div
            className="flex items-center gap-4 border px-5 py-2.5 rounded-md"
            style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
          >
            <span
              className="font-display italic text-[14px] font-semibold shrink-0"
              style={{ color: 'var(--theme-accent)' }}
            >
              Kết luận ∎
            </span>
            <span className="h-4 w-px" style={{ backgroundColor: 'var(--theme-border)' }} aria-hidden="true" />
            <div className="text-[19px]" style={{ color: 'var(--theme-text-primary)' }}>
              <SlideMathBlock latex={merged.conclusion} displayMode={false} />
            </div>
          </div>

          <span className="text-[12.5px] font-medium shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
            {merged.referenceNote}
          </span>
        </motion.footer>
      </section>
    </SlideThemeProvider>
  );
}
