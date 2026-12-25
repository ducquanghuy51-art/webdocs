'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { TimelineMilestone } from '../../../../core/types';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideTimelineEvolutionTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly milestones?: TimelineMilestone[];
  readonly footerNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideTimelineEvolutionSampleProps: Required<Omit<SlideTimelineEvolutionTemplateProps, 'theme'>> = {
  kicker: 'Tiến trình Lịch sử · Khoa học Máy tính Lý thuyết',
  title: 'Bốn Cột mốc Định hình Giới hạn của Tính toán',
  subtitle:
    'Từ mô hình máy trừu tượng đầu tiên đến độ phức tạp thuật toán và khả năng tính toán lượng tử hiện đại.',
  milestones: [
    {
      id: 'tl-ed-1',
      marker: '1936',
      title: 'Máy Turing & Bài toán Dừng',
      summary:
        'Alan Turing hình thức hóa khái niệm thuật toán và chứng minh tồn tại những bài toán không thể giải bằng máy.',
    },
    {
      id: 'tl-ed-2',
      marker: '1948',
      title: 'Lý thuyết Thông tin Shannon',
      summary:
        'Claude Shannon định nghĩa Entropy và thiết lập giới hạn nén dữ liệu cùng tốc độ truyền tin qua kênh nhiễu.',
    },
    {
      id: 'tl-ed-3',
      marker: '1971',
      title: 'Định lý Cook–Levin & Lớp NP',
      summary:
        'Đặt nền móng lý thuyết độ phức tạp tính toán, phân tách bài toán giải nhanh (P) và kiểm chứng nhanh (NP).',
    },
    {
      id: 'tl-ed-4',
      marker: '1994',
      title: 'Thuật toán Lượng tử Shor',
      summary:
        'Chứng minh máy tính lượng tử phân tích thừa số nguyên tố trong thời gian đa thức, mở ra kỷ nguyên hậu lượng tử.',
    },
  ],
  footerNote: 'CS101 · Nhập môn Khoa học Máy tính · Dòng thời gian',
};

export function buildSlideTimelineEvolutionMdx(props: SlideTimelineEvolutionTemplateProps): string {
  const merged = { ...slideTimelineEvolutionSampleProps, ...props };
  return buildStandardMdxSnippet('SlideTimelineEvolutionTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideTimelineEvolutionJsx(props: SlideTimelineEvolutionTemplateProps): string {
  const merged = { ...slideTimelineEvolutionSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideTimelineEvolutionTemplate',
    'TimelineSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideTimelineEvolutionTemplate(props: SlideTimelineEvolutionTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideTimelineEvolutionSampleProps, ...props };
  const visible = merged.milestones.slice(0, 5);
  const colsClass =
    visible.length <= 3 ? 'grid-cols-3' : visible.length === 4 ? 'grid-cols-4' : 'grid-cols-5';
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Slide dòng thời gian: ${merged.title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[46px] pb-[38px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
          aria-hidden="true"
        />

        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="pb-5 border-b"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <p className="text-[12.5px] font-medium" style={{ color: 'var(--theme-accent)' }}>
            {merged.kicker}
          </p>
          <h1
            className="mt-1.5 font-display text-[38px] leading-[1.14] font-semibold tracking-[-0.02em] max-w-[920px] [text-wrap:balance]"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {merged.title}
          </h1>
          <p className="mt-2.5 text-[16px] leading-[1.55] max-w-[820px]" style={{ color: 'var(--theme-text-secondary)' }}>
            {merged.subtitle}
          </p>
        </motion.header>

        <div className="flex-1 min-h-0 flex flex-col justify-center py-6">
          <div className="relative">
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              aria-hidden="true"
              className="absolute left-0 right-0 top-[46px] h-px origin-left opacity-40"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            />

            <div className={`grid ${colsClass} gap-6`}>
              {visible.map((item, idx) => (
                <motion.article
                  key={item.id || idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.05,
                    ease: EASE,
                  }}
                  className="flex flex-col"
                >
                  <span
                    className={`${isEditorial ? 'font-display' : 'font-mono'} text-[28px] leading-none font-semibold tabular-nums`}
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    {item.marker}
                  </span>

                  <div className="mt-3 mb-5 flex items-center" aria-hidden="true">
                    <span
                      className="w-3 h-3 rounded-full border-2"
                      style={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-accent)' }}
                    />
                  </div>

                  <div
                    className={`border rounded-lg p-5 flex-1 ${isChalkboard ? 'border-dashed' : ''}`}
                    style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
                  >
                    <h2
                      className="font-display text-[19px] leading-[1.28] font-semibold"
                      style={{ color: 'var(--theme-text-primary)' }}
                    >
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.58]" style={{ color: 'var(--theme-text-secondary)' }}>
                      {item.summary}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between text-[12.5px]"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span>{merged.footerNote}</span>
          <span className="font-mono tabular-nums">{visible.length} cột mốc</span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
