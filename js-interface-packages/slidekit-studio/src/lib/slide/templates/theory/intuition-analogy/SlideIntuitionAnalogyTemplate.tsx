'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { useSlideTheme } from '../../../themes';
import { buildSlideThemeCssVars } from '../../../../core/tokens';
import type { AnalogyMappingItem } from '../../../../core/types';
import { MathBlock } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideIntuitionAnalogyTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly analogyTitle?: string;
  readonly analogyDescription?: string;
  readonly formalTitle?: string;
  readonly formalDescription?: string;
  readonly formalFormula?: string;
  readonly mappings?: AnalogyMappingItem[];
  readonly footerNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideIntuitionAnalogySampleProps: Required<Omit<SlideIntuitionAnalogyTemplateProps, 'theme'>> = {
  kicker: 'Cầu nối Tư duy · Từ Trực giác đến Hình thức',
  title: 'Hiểu Đạo hàm qua Đồng hồ Tốc độ của Chuyến xe',
  analogyTitle: 'Trực giác: Tốc độ tức thời trên xa lộ',
  analogyDescription:
    'Tốc độ trung bình cả chuyến đi chỉ cho biết tổng quãng đường chia tổng thời gian. Để biết kim đồng hồ tốc độ đang chỉ đúng bao nhiêu tại một khoảnh khắc, ta thu hẹp khoảng thời gian đo về sát bằng 0.',
  formalTitle: 'Mô hình Hình thức: Giới hạn Thương sai phân',
  formalDescription:
    'Đạo hàm của hàm vị trí s(t) tại thời điểm t₀ là giới hạn của tỷ số thay đổi quãng đường khi khoảng thời gian Δt tiến tới 0.',
  formalFormula: String.raw`v(t_0) = s'(t_0) = \lim_{\Delta t \to 0} \frac{s(t_0 + \Delta t) - s(t_0)}{\Delta t}`,
  mappings: [
    { id: 'an-ed-1', intuition: 'Vị trí chiếc xe theo đồng hồ', formal: 'Hàm số liên tục s(t)' },
    { id: 'an-ed-2', intuition: 'Khoảng thời gian bấm giây thật ngắn', formal: 'Gia số vô cùng bé Δt → 0' },
    { id: 'an-ed-3', intuition: 'Con số trên kim công-tơ-mét', formal: 'Độ dốc tiếp tuyến s′(t₀)' },
  ],
  footerNote: 'Giải tích Một biến · Cầu nối Trực giác — Hình thức',
};

export function buildSlideIntuitionAnalogyMdx(props: SlideIntuitionAnalogyTemplateProps): string {
  const merged = { ...slideIntuitionAnalogySampleProps, ...props };
  return buildStandardMdxSnippet('SlideIntuitionAnalogyTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideIntuitionAnalogyJsx(props: SlideIntuitionAnalogyTemplateProps): string {
  const merged = { ...slideIntuitionAnalogySampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideIntuitionAnalogyTemplate',
    'IntuitionAnalogySlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideIntuitionAnalogyTemplate(props: SlideIntuitionAnalogyTemplateProps) {
  const ctxTheme = useSlideTheme();
  const activeId = props.theme ?? ctxTheme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideIntuitionAnalogySampleProps, ...props };
  const visibleMappings = merged.mappings.slice(0, 3);
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const surfaceKind = activeId === 'editorial' ? 'editorial' : activeId === 'blueprint' ? 'blueprint' : 'kinetic';
  const cssVars = buildSlideThemeCssVars(activeId) as CSSProperties;

  return (
    <section
      data-slide-theme={activeId}
      aria-label={`Slide cầu nối trực giác: ${merged.title}`}
      style={{
        ...cssVars,
        backgroundColor: 'var(--slide-bg)',
        color: 'var(--slide-text)',
      }}
      className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[44px] pb-[36px] ${
        isBlueprint ? 'blueprint-grid' : ''
      }`}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ backgroundColor: 'var(--slide-accent)' }}
        aria-hidden="true"
      />

      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE }}
        className="pb-4 border-b"
        style={{ borderColor: 'var(--slide-border)' }}
      >
        <p className="text-[12.5px] font-medium" style={{ color: 'var(--slide-accent)' }}>
          {merged.kicker}
        </p>
        <h1
          className={`mt-1 ${isEditorial ? 'font-serif' : 'font-sans'} text-[36px] leading-[1.15] font-semibold tracking-[-0.02em]`}
          style={{ color: 'var(--slide-text)' }}
        >
          {merged.title}
        </h1>
      </motion.header>

      <div className="flex-1 min-h-0 flex flex-col justify-center gap-5 py-4">
        <div className="grid grid-cols-2 gap-7 items-stretch">
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: prefersReducedMotion ? 0 : 0.05, ease: EASE }}
            className={`border rounded-lg p-6 flex flex-col justify-between ${
              isChalkboard ? 'border-dashed' : ''
            }`}
            style={{
              backgroundColor: 'var(--slide-surface)',
              borderColor: 'var(--slide-border)',
            }}
          >
            <div>
              <span className="font-mono text-[11.5px] font-semibold" style={{ color: 'var(--slide-accent)' }}>
                01 · Trực giác đời thường
              </span>
              <h2
                className={`mt-2 ${isEditorial ? 'font-serif' : 'font-sans'} text-[23px] leading-[1.24] font-semibold`}
                style={{ color: 'var(--slide-text)' }}
              >
                {merged.analogyTitle}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.62]" style={{ color: 'var(--slide-muted)' }}>
                {merged.analogyDescription}
              </p>
            </div>
          </motion.article>

          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: prefersReducedMotion ? 0 : 0.1, ease: EASE }}
            className={`border rounded-lg p-6 flex flex-col justify-between gap-4 ${
              isChalkboard ? 'border-dashed' : ''
            }`}
            style={{
              backgroundColor: 'var(--slide-surface)',
              borderColor: 'var(--slide-border)',
            }}
          >
            <div>
              <span className="font-mono text-[11.5px] font-semibold" style={{ color: 'var(--slide-accent)' }}>
                02 · Mô hình toán học
              </span>
              <h2
                className={`mt-2 ${isEditorial ? 'font-serif' : 'font-sans'} text-[23px] leading-[1.24] font-semibold`}
                style={{ color: 'var(--slide-text)' }}
              >
                {merged.formalTitle}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.58]" style={{ color: 'var(--slide-muted)' }}>
                {merged.formalDescription}
              </p>
            </div>

            <div
              className="border rounded-md px-5 py-3 text-[17px]"
              style={{
                backgroundColor: 'var(--slide-bg)',
                borderColor: 'var(--slide-border)',
                color: 'var(--slide-text)',
              }}
            >
              <MathBlock formula={merged.formalFormula} displayMode={true} surface={surfaceKind} />
            </div>
          </motion.article>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {visibleMappings.map((m, idx) => (
            <div
              key={m.id || idx}
              className="border rounded-lg px-4 py-3 flex items-center justify-between gap-2.5 text-[13.5px]"
              style={{
                backgroundColor: 'var(--slide-surface)',
                borderColor: 'var(--slide-border)',
              }}
            >
              <span className="leading-[1.35]" style={{ color: 'var(--slide-muted)' }}>
                {m.intuition}
              </span>
              <ArrowRight
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: 'var(--slide-accent)' }}
                aria-hidden="true"
              />
              <span className="font-semibold text-right leading-[1.35]" style={{ color: 'var(--slide-text)' }}>
                {m.formal}
              </span>
            </div>
          ))}
        </div>
      </div>

      <footer
        className="pt-3 border-t flex items-center justify-between text-[12.5px]"
        style={{ borderColor: 'var(--slide-border)', color: 'var(--slide-muted)' }}
      >
        <span>{merged.footerNote}</span>
        <span className="font-mono uppercase">{activeId} · Intuition Bridge</span>
      </footer>
    </section>
  );
}
