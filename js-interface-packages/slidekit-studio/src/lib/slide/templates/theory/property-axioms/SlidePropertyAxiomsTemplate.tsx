'use client';

import type { CSSProperties } from 'react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { useSlideTheme } from '../../../themes';
import { buildSlideThemeCssVars } from '../../../../core/tokens';
import { FootnoteReferenceBar, MathBlock } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlidePropertyAxiomItem {
  readonly name: string;
  readonly formula: string;
  readonly note?: string;
}

export interface SlidePropertyAxiomsTemplateProps {
  readonly eyebrow?: string;
  readonly systemName?: string;
  readonly items?: ReadonlyArray<SlidePropertyAxiomItem>;
  readonly sectionTag?: string;
  readonly sourceCitation?: string;
  readonly theme?: CanonicalThemeId;
}

export const slidePropertyAxiomsSampleProps: Required<
  Omit<SlidePropertyAxiomsTemplateProps, 'theme'>
> = {
  eyebrow: 'THEORY · 06 · Hệ Tiên đề & Tính chất',
  systemName: 'Hệ Tiên đề Xác suất Kolmogorov',
  items: [
    {
      name: 'Tính không âm',
      formula: 'P(A) \\ge 0, \\quad \\forall A \\in \\mathcal{F}',
      note: 'Xác suất luôn là số thực không âm.',
    },
    {
      name: 'Chuẩn hóa không gian mẫu',
      formula: 'P(\\Omega) = 1',
      note: 'Biến cố chắc chắn luôn có xác suất bằng 1.',
    },
    {
      name: 'Cộng tính đếm được',
      formula: 'P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right) = \\sum_{i=1}^{\\infty} P(A_i)',
      note: 'Áp dụng khi các biến cố đôi một xung khắc.',
    },
  ],
  sectionTag: 'THEORY · 06',
  sourceCitation: 'Lý thuyết Xác suất · Tiên đề Kolmogorov',
};

export function buildSlidePropertyAxiomsMdx(
  props: SlidePropertyAxiomsTemplateProps = slidePropertyAxiomsSampleProps,
): string {
  return buildStandardMdxSnippet('SlidePropertyAxiomsTemplate', 'PropertyAxiomsSlide', { ...slidePropertyAxiomsSampleProps, ...props });
}

export function buildSlidePropertyAxiomsJsx(
  props: SlidePropertyAxiomsTemplateProps = slidePropertyAxiomsSampleProps,
): string {
  return buildStandardJsxSnippet('SlidePropertyAxiomsTemplate', 'PropertyAxiomsSlide', { ...slidePropertyAxiomsSampleProps, ...props });
}

export function SlidePropertyAxiomsTemplate(props: SlidePropertyAxiomsTemplateProps) {
  const ctxTheme = useSlideTheme();
  const activeId = props.theme ?? ctxTheme.id;
  const merged = { ...slidePropertyAxiomsSampleProps, ...props };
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
        <div>
          <span
            className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--slide-accent)' }}
          >
            {merged.eyebrow}
          </span>
          <h2 className="mt-1 text-3xl font-bold">{merged.systemName}</h2>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {merged.items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-3 rounded-xl border p-5"
              style={{
                borderColor: 'var(--slide-border)',
                backgroundColor: 'var(--slide-surface)',
              }}
            >
              <div className="text-sm font-bold" style={{ color: 'var(--slide-accent)' }}>
                {idx + 1}. {item.name}
              </div>
              <MathBlock formula={item.formula} displayMode={false} surface={surfaceKind} />
              {item.note ? (
                <p className="text-xs leading-relaxed" style={{ color: 'var(--slide-muted)' }}>
                  {item.note}
                </p>
              ) : null}
            </div>
          ))}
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
