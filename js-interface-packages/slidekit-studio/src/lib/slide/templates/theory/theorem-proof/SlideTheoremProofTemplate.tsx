'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import { SlideTheoremCard, SlideFootnoteReferenceBar, SlideMathBlock } from '../../../../primitives';
import { FastSceneView, computeFastGeoFigure } from '../../../../compute';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface TheoremProofMarginNote {
  id: string;
  tag: string;
  title: string;
  detail: string;
  latex?: string;
}

export interface SlideTheoremProofTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly theoremKind?: string;
  readonly theoremNumber?: string;
  readonly theoremTitle?: string;
  readonly statement?: string;
  readonly formula?: string;
  readonly proofSteps?: string[];
  readonly marginHeading?: string;
  readonly marginNotes?: TheoremProofMarginNote[];
  /** Optional Euclidean diagram rendered via `fastgeo` (`buildScene` + `renderSvg`). */
  readonly fastGeoPreset?: 'euler-line' | 'circumcircle';
  readonly fastGeoStepIndex?: number;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideTheoremProofSampleProps: Required<
  Omit<SlideTheoremProofTemplateProps, 'theme' | 'fastGeoPreset' | 'fastGeoStepIndex'>
> = {
  eyebrow: 'Giải tích Lồi · Chứng minh Hình thức',
  sectionCode: 'THEOREM 2.1 · PLATE',
  theoremKind: 'Định lý',
  theoremNumber: '2.1',
  theoremTitle: 'Điều kiện Bậc nhất cho Tính Lồi Khả vi',
  statement:
    'Cho hàm số f khả vi trên tập lồi mở D ⊂ ℝⁿ. Khi đó f là hàm lồi trên D khi và chỉ khi đồ thị của f luôn nằm phía trên mọi siêu phẳng tiếp tuyến tại bất kỳ điểm x ∈ D nào.',
  formula: 'f(y) \\ge f(x) + \\nabla f(x)^\\top (y - x), \\quad \\forall x, y \\in D',
  proofSteps: [
    'Chiều thuận (⇒): Vì f lồi nên với mọi t ∈ (0, 1], ta có f(x + t(y − x)) ≤ (1 − t)f(x) + tf(y).',
    'Chuyển vế và chia hai vế cho t > 0 thu được [f(x + t(y − x)) − f(x)] / t ≤ f(y) − f(x).',
    'Cho t → 0⁺, vế trái tiến về đạo hàm theo hướng ∇f(x)ᵀ(y − x), suy ra bất đẳng thức bậc nhất.',
    'Chiều đảo (⇐): Đặt z = θx + (1 − θ)y, áp dụng bất đẳng thức tại z cho cả x và y rồi tổ hợp theo trọng số θ và (1 − θ).',
  ],
  marginHeading: 'Bình chú Lề & Hệ quả',
  marginNotes: [
    {
      id: 'm1',
      tag: 'HỆ QUẢ 1',
      title: 'Điểm dừng là cực tiểu toàn cục',
      detail: 'Nếu ∇f(x*) = 0 thì f(y) ≥ f(x*) với mọi y ∈ D.',
      latex: '\\nabla f(x^*) = 0 \\implies x^* \\in \\arg\\min_D f',
    },
    {
      id: 'm2',
      tag: 'ĐIỀU KIỆN BIÊN',
      title: 'Miền D bắt buộc phải lồi',
      detail: 'Đoạn thẳng nối x và y phải nằm trọn trong D để đạo hàm hướng xác định trên [0, 1].',
    },
    {
      id: 'm3',
      tag: 'TRỰC GIÁC HÌNH HỌC',
      title: 'Tiếp tuyến là cận dưới toàn cục',
      detail: 'Xấp xỉ tuyến tính cục bộ đóng vai trò siêu phẳng đỡ cho toàn bộ epigraph của f.',
    },
  ],
  sourceCitation: 'Boyd, S. & Vandenberghe, L. Convex Optimization, Section 3.1.3.',
  sectionTag: 'Toán Giải tích · Theorem Plate',
};

export function buildSlideTheoremProofMdx(props: SlideTheoremProofTemplateProps): string {
  const merged = { ...slideTheoremProofSampleProps, ...props };
  return buildStandardMdxSnippet(
    'SlideTheoremProofTemplate',
    `${merged.theoremKind} ${merged.theoremNumber}: ${merged.theoremTitle}`,
    merged as Record<string, unknown>,
  );
}

export function buildSlideTheoremProofJsx(props: SlideTheoremProofTemplateProps): string {
  const merged = { ...slideTheoremProofSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideTheoremProofTemplate',
    'TheoremProofSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideTheoremProofTemplate(props: SlideTheoremProofTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideTheoremProofSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`${merged.theoremKind} ${merged.theoremNumber}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[42px] pb-[34px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header
          className="flex items-baseline justify-between border-b pb-3"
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

        <div className="grid grid-cols-12 gap-8 items-start flex-1 py-5">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: instant ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-8"
          >
            <SlideTheoremCard
              style={{ fontSize: 'var(--theme-size-label)' }}
              kind={merged.theoremKind}
              number={merged.theoremNumber}
              title={merged.theoremTitle}
              statement={merged.statement}
              latex={merged.formula}
              proofSteps={merged.proofSteps}
              showQed
              stepSync
              printMode={printMode}
            />
          </motion.div>

          <motion.aside
            initial={instant ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: instant ? 0 : 0.52, delay: instant ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-4 border-l pl-7 flex flex-col gap-4"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.marginHeading}
            </div>

            {props.fastGeoPreset && (
              <div
                className="w-full h-[180px] rounded border p-2"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <FastSceneView
                  ariaLabel={`${merged.theoremKind} ${merged.theoremNumber} figure`}
                  render={() =>
                    computeFastGeoFigure({
                      preset: props.fastGeoPreset,
                      stepIndex: props.fastGeoStepIndex ?? 3,
                      width: 340,
                      height: 164,
                      theme: activeId,
                    }).svg
                  }
                />
              </div>
            )}

            <div className="flex flex-col divide-y" style={{ borderColor: 'var(--theme-border)' }}>
              {merged.marginNotes.map((note) => (
                <div
                  key={note.id}
                  className="py-3.5 first:pt-0 flex flex-col gap-1.5"
                  style={{ borderColor: 'var(--theme-border)' }}
                >
                  <span
                    className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {note.tag}
                  </span>
                  <h3
                    className="font-display text-[16px] font-semibold leading-snug"
                    style={{ color: 'var(--theme-text-primary)' }}
                  >
                    {note.title}
                  </h3>
                  <p className="font-sans text-[13px] leading-[1.55]" style={{ color: 'var(--theme-text-secondary)' }}>
                    {note.detail}
                  </p>
                  {note.latex && (
                    <div className="mt-1">
                      <SlideMathBlock
                        latex={note.latex}
                        displayMode={false}
                        className="text-[12.5px]"
                      />
                    </div>
                  )}
                </div>
              ))}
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
