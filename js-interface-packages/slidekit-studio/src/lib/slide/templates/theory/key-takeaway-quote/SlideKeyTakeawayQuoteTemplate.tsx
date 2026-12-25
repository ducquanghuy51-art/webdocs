'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideKeyTakeawayQuoteTemplateProps {
  readonly kicker?: string;
  readonly quote?: string;
  readonly author?: string;
  readonly source?: string;
  readonly contextNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideKeyTakeawayQuoteSampleProps: Required<Omit<SlideKeyTakeawayQuoteTemplateProps, 'theme'>> = {
  kicker: 'Luận điểm Trọng tâm · Chứng minh Chương trình',
  quote:
    'Kiểm thử phần mềm có thể chỉ ra sự hiện diện của lỗi, nhưng không bao giờ đủ sức chứng minh sự vắng mặt hoàn toàn của chúng.',
  author: 'Edsger W. Dijkstra',
  source: 'Notes on Structured Programming (1970)',
  contextNote:
    'Đó là lý do bất biến vòng lặp và chứng minh hình thức đóng vai trò nền tảng cho mọi hệ thống đòi hỏi độ tin cậy cao.',
};

export function buildSlideKeyTakeawayQuoteMdx(props: SlideKeyTakeawayQuoteTemplateProps): string {
  const merged = { ...slideKeyTakeawayQuoteSampleProps, ...props };
  return buildStandardMdxSnippet('SlideKeyTakeawayQuoteTemplate', merged.author, merged as Record<string, unknown>);
}

export function buildSlideKeyTakeawayQuoteJsx(props: SlideKeyTakeawayQuoteTemplateProps): string {
  const merged = { ...slideKeyTakeawayQuoteSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideKeyTakeawayQuoteTemplate',
    'QuoteSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideKeyTakeawayQuoteTemplate(props: SlideKeyTakeawayQuoteTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideKeyTakeawayQuoteSampleProps, ...props };
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Slide trích dẫn trọng tâm: ${merged.author}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[88px] py-[56px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
          aria-hidden="true"
        />

        <header
          className="flex items-center justify-between text-[13px] pb-4 border-b"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span className="font-medium" style={{ color: 'var(--theme-accent)' }}>
            {merged.kicker}
          </span>
          <span className="font-mono text-[12px]">Key Takeaway</span>
        </header>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="my-auto py-8 max-w-[980px]"
        >
          <span
            aria-hidden="true"
            className="block font-display text-[72px] leading-[0.6] select-none mb-4 opacity-40"
            style={{ color: 'var(--theme-accent)' }}
          >
            “
          </span>
          <blockquote
            className={`font-display ${isEditorial ? 'italic' : ''} text-[42px] leading-[1.28] font-medium tracking-[-0.015em] [text-wrap:balance]`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {merged.quote}
          </blockquote>

          <div className="mt-8 flex items-center gap-3 text-[16px]">
            <span className="font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
              {merged.author}
            </span>
            <span style={{ color: 'var(--theme-border)' }} aria-hidden="true">
              ·
            </span>
            <span style={{ color: 'var(--theme-text-secondary)' }}>{merged.source}</span>
          </div>
        </motion.div>

        <footer
          className="pt-5 border-t flex items-center justify-between gap-8"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <p className="text-[15px] leading-[1.52] max-w-[820px]" style={{ color: 'var(--theme-text-secondary)' }}>
            {merged.contextNote}
          </p>
          <span className="font-mono text-[12.5px] uppercase shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
            {activeId}
          </span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
