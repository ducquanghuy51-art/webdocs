'use client';

import type { CSSProperties } from 'react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { SlideFootnoteReferenceBar, SlideMathBlock } from '../../../../primitives';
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
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const merged = { ...slidePropertyAxiomsSampleProps, ...props };
  const themeVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        style={{
          ...themeVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden px-12 py-10"
      >
        <div className="flex flex-col gap-5">
          <div>
            <span
              className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: 'var(--theme-accent)' }}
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
                  borderColor: 'var(--theme-border)',
                  backgroundColor: 'var(--theme-surface)',
                }}
              >
                <div className="text-sm font-bold" style={{ color: 'var(--theme-accent)' }}>
                  {idx + 1}. {item.name}
                </div>
                <SlideMathBlock latex={item.formula} displayMode={false} />
                {item.note ? (
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--theme-text-secondary)' }}>
                    {item.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
