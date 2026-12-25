'use client';

import type { CSSProperties } from 'react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { useSlideTheme } from '../../../themes';
import { buildSlideThemeCssVars } from '../../../../core/tokens';
import { EditorialTheoremCard, FootnoteReferenceBar } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideTheoremCorollaryEdgeTemplateProps {
  readonly eyebrow?: string;
  readonly theoremTitle?: string;
  readonly statement?: string;
  readonly conditions?: ReadonlyArray<string>;
  readonly corollaries?: ReadonlyArray<{ title: string; statement: string }>;
  readonly counterexample?: string;
  readonly sectionTag?: string;
  readonly sourceCitation?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideTheoremCorollarySampleProps: Required<
  Omit<SlideTheoremCorollaryEdgeTemplateProps, 'theme'>
> = {
  eyebrow: 'THEORY · 05 · Hệ quả & Điều kiện Biên',
  theoremTitle: 'Định lý Rolle & Hệ quả Giá trị Trung bình',
  statement:
    'Nếu f liên tục trên [a, b], khả vi trên (a, b) và f(a) = f(b), khi đó tồn tại c ∈ (a, b) sao cho f′(c) = 0.',
  conditions: [
    'f liên tục trên đoạn đóng [a, b]',
    'f khả vi trên khoảng mở (a, b)',
    'Giá trị biên bằng nhau: f(a) = f(b)',
  ],
  corollaries: [
    {
      title: 'Hệ quả 1 (Nghiệm đạo hàm)',
      statement: 'Giữa hai nghiệm phân biệt của f(x) = 0 luôn có ít nhất một nghiệm của f′(x) = 0.',
    },
    {
      title: 'Hệ quả 2 (Mở rộng Lagrange)',
      statement: 'Khi f(a) ≠ f(b), tồn tại c ∈ (a, b) sao cho f′(c) = [f(b) − f(a)] / (b − a).',
    },
  ],
  counterexample:
    'Với f(x) = |x| trên [−1, 1]: f(−1) = f(1) = 1 nhưng không khả vi tại x = 0, nên không tồn tại c mà f′(c) = 0.',
  sectionTag: 'THEORY · 05',
  sourceCitation: 'Giải tích 1 · Định lý Giá trị Trung bình',
};

export function buildSlideTheoremCorollaryMdx(
  props: SlideTheoremCorollaryEdgeTemplateProps = slideTheoremCorollarySampleProps,
): string {
  return buildStandardMdxSnippet('SlideTheoremCorollaryEdgeTemplate', 'TheoremCorollarySlide', { ...slideTheoremCorollarySampleProps, ...props });
}

export function buildSlideTheoremCorollaryJsx(
  props: SlideTheoremCorollaryEdgeTemplateProps = slideTheoremCorollarySampleProps,
): string {
  return buildStandardJsxSnippet('SlideTheoremCorollaryEdgeTemplate', 'TheoremCorollarySlide', { ...slideTheoremCorollarySampleProps, ...props });
}

export function SlideTheoremCorollaryEdgeTemplate(props: SlideTheoremCorollaryEdgeTemplateProps) {
  const ctxTheme = useSlideTheme();
  const activeId = props.theme ?? ctxTheme.id;
  const merged = { ...slideTheoremCorollarySampleProps, ...props };
  const surfaceKind = activeId === 'editorial' ? 'editorial' : activeId === 'blueprint' ? 'blueprint' : 'kinetic';
  const themeVars = buildSlideThemeCssVars(activeId) as CSSProperties;

  return (
    <section
      style={{
        ...themeVars,
        backgroundColor: 'var(--slide-bg)',
        color: 'var(--slide-text)',
      }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-12 py-10"
    >
      <div className="flex flex-col gap-5">
        <span
          className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: 'var(--slide-accent)' }}
        >
          {merged.eyebrow}
        </span>

        <EditorialTheoremCard
          surface={surfaceKind}
          kind="Định lý"
          title={merged.theoremTitle}
          statement={merged.statement}
        />

        <div className="flex flex-wrap gap-2">
          {merged.conditions.map((cond, idx) => (
            <span
              key={idx}
              className="rounded-full border px-3 py-1 text-xs"
              style={{
                borderColor: 'var(--slide-border)',
                color: 'var(--slide-muted)',
              }}
            >
              {cond}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {merged.corollaries.map((c, idx) => (
            <div
              key={idx}
              className="rounded-xl border p-4"
              style={{
                borderColor: 'var(--slide-border)',
                backgroundColor: 'var(--slide-surface)',
              }}
            >
              <div className="mb-1 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--slide-accent)' }}>
                {c.title}
              </div>
              <div className="text-sm leading-relaxed" style={{ color: 'var(--slide-muted)' }}>
                {c.statement}
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl border-l-4 px-4 py-3 text-sm"
          style={{
            borderLeftColor: '#D97706',
            backgroundColor: 'rgba(217, 119, 6, 0.08)',
          }}
        >
          <strong>Phản ví dụ khi vi phạm giả thiết: </strong>
          <span>{merged.counterexample}</span>
        </div>
      </div>

      <FootnoteReferenceBar
        surface={surfaceKind}
        sectionTag={merged.sectionTag}
        references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
      />
    </section>
  );
}
