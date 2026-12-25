'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideSectionDividerTemplateProps {
  readonly sectionNumber?: string;
  readonly partLabel?: string;
  readonly title?: string;
  readonly lead?: string;
  readonly deckTitle?: string;
  readonly durationHint?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideSectionDividerSampleProps: Required<Omit<SlideSectionDividerTemplateProps, 'theme'>> = {
  sectionNumber: '02',
  partLabel: 'Phần thứ hai · Chứng minh Hình thức',
  title: 'Bất biến Vòng lặp & Bảo toàn Trạng thái',
  lead: 'Chuyển từ quan sát trực giác sang mô hình toán học chặt chẽ để chứng minh tính đúng đắn cho mọi đầu vào.',
  deckTitle: 'CS204 · Nguyên lý Bất biến',
  durationHint: '25 phút · 6 trang',
};

export function buildSlideSectionDividerMdx(props: SlideSectionDividerTemplateProps): string {
  const merged = { ...slideSectionDividerSampleProps, ...props };
  return buildStandardMdxSnippet('SlideSectionDividerTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideSectionDividerJsx(props: SlideSectionDividerTemplateProps): string {
  const merged = { ...slideSectionDividerSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideSectionDividerTemplate',
    'PartDividerSlide',
    merged as Record<string, unknown>,
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SlideSectionDividerTemplate(props: SlideSectionDividerTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();
  const dur = (s: number) => (prefersReducedMotion ? 0 : s);

  const sectionNumber = props.sectionNumber ?? slideSectionDividerSampleProps.sectionNumber;
  const partLabel = props.partLabel ?? slideSectionDividerSampleProps.partLabel;
  const title = props.title ?? slideSectionDividerSampleProps.title;
  const lead = props.lead ?? slideSectionDividerSampleProps.lead;
  const deckTitle = props.deckTitle ?? slideSectionDividerSampleProps.deckTitle;
  const durationHint = props.durationHint ?? slideSectionDividerSampleProps.durationHint;

  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Chuyển phần ${sectionNumber}: ${title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[80px] py-[56px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header className="flex items-center justify-between text-[13px]" style={{ color: 'var(--theme-text-secondary)' }}>
          <span className="font-medium" style={{ color: 'var(--theme-text-primary)' }}>
            {deckTitle}
          </span>
          <span className="font-mono text-[12px] tabular-nums">{durationHint}</span>
        </header>

        <div className="my-auto grid grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(0.55), ease: EASE }}
            className={`col-span-4 flex flex-col items-start border-r pr-10 ${isChalkboard ? 'border-dashed' : ''}`}
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <span
              className="text-[12px] font-semibold uppercase tracking-[0.18em] mb-3"
              style={{ color: 'var(--theme-accent)' }}
            >
              Chương / Phần
            </span>
            <span
              className={`${isEditorial ? 'font-display' : 'font-mono'} text-[164px] leading-[0.84] font-semibold tracking-[-0.05em] tabular-nums`}
              style={{ color: 'var(--theme-accent)' }}
            >
              {sectionNumber}
            </span>
          </motion.div>

          <div className="col-span-8 pl-2">
            <motion.p
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.45), delay: dur(0.08), ease: EASE }}
              className="text-[13px] font-semibold uppercase tracking-[0.14em] mb-4"
              style={{ color: 'var(--theme-accent)' }}
            >
              {partLabel}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.55), delay: dur(0.14), ease: EASE }}
              className="font-display text-[56px] leading-[1.1] font-semibold tracking-[-0.025em] [text-wrap:balance]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {title}
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: dur(0.6), delay: dur(0.22), ease: EASE }}
              className="h-px w-[120px] origin-left my-7"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            />

            <motion.p
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.5), delay: dur(0.26), ease: EASE }}
              className="text-[20px] leading-[1.6] max-w-[660px]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {lead}
            </motion.p>
          </div>
        </div>

        <footer>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: dur(0.65), delay: dur(0.2), ease: EASE }}
            className="h-px w-full origin-left mb-4"
            style={{ backgroundColor: 'var(--theme-border)' }}
          />
          <div
            className="flex items-center justify-between text-[12.5px] font-mono tabular-nums uppercase"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            <span>SECTION {sectionNumber}</span>
            <span>{activeId} THEME</span>
          </div>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
