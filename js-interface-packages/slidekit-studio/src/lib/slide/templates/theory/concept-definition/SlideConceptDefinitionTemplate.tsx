'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { NotationItem } from '../../../../core/types';
import { MathBlock } from '../../../../primitives/typography/MathBlock';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideConceptDefinitionTemplateProps {
  readonly categoryLabel?: string;
  readonly termCode?: string;
  readonly title?: string;
  readonly statement?: string;
  readonly formula?: string;
  readonly equationNumber?: string;
  readonly notations?: NotationItem[];
  readonly boundaryCondition?: string;
  readonly theme?: CanonicalThemeId;
}

const CONCEPT_DEFINITION_SAMPLE = CANONICAL_TEMPLATE_SAMPLES['concept-definition'];

export const slideConceptDefinitionSampleProps: Required<Omit<SlideConceptDefinitionTemplateProps, 'theme'>> = {
  categoryLabel: `${CONCEPT_DEFINITION_SAMPLE.defaultEyebrow} · Toán Rời Rạc`,
  termCode: 'Định nghĩa 2.1',
  title: CONCEPT_DEFINITION_SAMPLE.defaultTitle,
  statement:
    'Một vị từ P(s) trên không gian trạng thái S được gọi là bất biến của vòng lặp với hàm chuyển trạng thái f nếu giá trị chân lý của P được bảo toàn qua mọi lần lặp hợp lệ.',
  formula: String.raw`P(s_0) \;\wedge\; \forall k \ge 0,\; \bigl(P(s_k) \wedge B(s_k) \implies P(f(s_k))\bigr) \implies P(s_{\text{final}})`,
  equationNumber: '(2.1)',
  notations: [
    { id: 'n1', symbol: String.raw`s_0`, meaning: 'Trạng thái khởi tạo ngay trước khi bước vào vòng lặp đầu tiên.' },
    { id: 'n2', symbol: String.raw`B(s_k)`, meaning: 'Điều kiện tiếp tục lặp đang nhận giá trị đúng tại bước thứ k.' },
    { id: 'n3', symbol: String.raw`f(s_k)`, meaning: 'Trạng thái kế tiếp sau khi thực thi trọn vẹn một thân vòng lặp.' },
  ],
  boundaryCondition:
    'Điều kiện biên: Vòng lặp phải kết thúc sau hữu hạn bước (chứng minh độc lập bằng hàm đơn biến giảm ngặt).',
};

export function buildSlideConceptDefinitionMdx(props: SlideConceptDefinitionTemplateProps): string {
  const merged = { ...slideConceptDefinitionSampleProps, ...props };
  return buildStandardMdxSnippet('SlideConceptDefinitionTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideConceptDefinitionJsx(props: SlideConceptDefinitionTemplateProps): string {
  const merged = { ...slideConceptDefinitionSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideConceptDefinitionTemplate',
    'LoopInvariantDefinition',
    merged as Record<string, unknown>,
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SlideConceptDefinitionTemplate(props: SlideConceptDefinitionTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();
  const dur = (s: number) => (prefersReducedMotion ? 0 : s);

  const merged = { ...slideConceptDefinitionSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        data-template-purpose="concept-definition"
        data-template-group={CONCEPT_DEFINITION_SAMPLE.groupTag}
        aria-label={`Định nghĩa: ${merged.title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[72px] pt-[46px] pb-[40px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header>
          <div
            className="flex items-center justify-between text-[13px] pb-3.5"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            <span className="font-medium" style={{ color: 'var(--theme-text-primary)' }}>
              {merged.categoryLabel}
            </span>
            <span
              className="font-mono text-[12.5px] font-semibold tabular-nums"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.termCode}
            </span>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: dur(0.35), ease: EASE }}
            className="h-px w-full origin-left"
            style={{ backgroundColor: 'var(--theme-border)' }}
          />
        </header>

        <div className="flex-1 flex flex-col justify-center py-4 gap-6">
          <motion.h1
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(0.3), ease: EASE }}
            className="font-display text-[40px] leading-[1.15] font-semibold tracking-[-0.02em]"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {merged.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(0.32), delay: dur(0.04), ease: EASE }}
            className={`border relative ${isChalkboard ? 'border-dashed' : ''}`}
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: dur(0.35), delay: dur(0.08), ease: EASE }}
              className="h-[2px] w-full origin-left"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            />
            <div className="px-8 py-6 space-y-5">
              <p className="text-[19px] leading-[1.58] font-normal" style={{ color: 'var(--theme-text-primary)' }}>
                {merged.statement}
              </p>
              <div
                className="border px-6 py-4"
                style={{
                  backgroundColor: 'var(--theme-background)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text-primary)',
                }}
              >
                <MathBlock
                  formula={merged.formula}
                  displayMode={true}
                  equationNumber={merged.equationNumber}
                  className="text-[21px]"
                />
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-3 gap-5">
            {merged.notations.slice(0, 3).map((item, idx) => (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur(0.28), delay: dur(0.1 + idx * 0.04), ease: EASE }}
                className="border-t pt-3.5"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <div className="mb-1.5" style={{ color: 'var(--theme-accent)' }}>
                  <MathBlock formula={item.symbol} displayMode={false} className="text-[18px]" />
                </div>
                <p className="text-[14.5px] leading-[1.52]" style={{ color: 'var(--theme-text-secondary)' }}>
                  {item.meaning}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <footer
          className="pt-3.5 border-t flex items-baseline justify-between gap-6"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <p className="text-[14px] leading-snug" style={{ color: 'var(--theme-text-secondary)' }}>
            <span className="font-semibold mr-2" style={{ color: 'var(--theme-accent)' }}>
              Lưu ý biên:
            </span>
            {merged.boundaryCondition.replace(/^Điều kiện biên:\s*/i, '')}
          </p>
          <span className="font-mono text-[11.5px] uppercase shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
            {activeId} THEME
          </span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
