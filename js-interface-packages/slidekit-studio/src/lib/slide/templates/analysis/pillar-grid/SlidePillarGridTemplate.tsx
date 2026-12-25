'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { PillarItem } from '../../../../core/types';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlidePillarGridTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly pillars?: PillarItem[];
  readonly footerNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slidePillarGridSampleProps: Required<Omit<SlidePillarGridTemplateProps, 'theme'>> = {
  kicker: 'Cấu trúc Chứng minh · Toán Rời Rạc',
  title: 'Ba Trụ cột Chứng minh Tính đúng đắn của Vòng lặp',
  subtitle:
    'Một phép chứng minh bằng bất biến chỉ hoàn chỉnh khi đồng thời kiểm chứng trọn vẹn ba điều kiện độc lập dưới đây.',
  pillars: [
    {
      id: 'pg-ed-1',
      index: '01',
      title: 'Khởi tạo (Initialization)',
      description:
        'Bất biến P(s₀) phải đúng ngay trước lần lặp đầu tiên, tạo nền tảng vững chắc cho chuỗi quy nạp.',
      metric: 'Kiểm tra tại k = 0',
    },
    {
      id: 'pg-ed-2',
      index: '02',
      title: 'Bảo toàn (Maintenance)',
      description:
        'Nếu P đúng trước một vòng lặp và điều kiện tiếp tục thỏa mãn, P vẫn đúng sau khi thân vòng lặp thực thi xong.',
      metric: 'P(k) ⇒ P(k + 1)',
    },
    {
      id: 'pg-ed-3',
      index: '03',
      title: 'Kết thúc (Termination)',
      description:
        'Khi điều kiện vòng lặp sai, sự kết hợp giữa P và phủ định điều kiện lặp suy ra đúng kết quả bài toán yêu cầu.',
      metric: 'P ∧ ¬B ⇒ Đích',
    },
  ],
  footerNote: 'CS204 · Nguyên lý Bất biến · 3 Trụ cột Quy nạp',
};

export function buildSlidePillarGridMdx(props: SlidePillarGridTemplateProps): string {
  const merged = { ...slidePillarGridSampleProps, ...props };
  return buildStandardMdxSnippet('SlidePillarGridTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlidePillarGridJsx(props: SlidePillarGridTemplateProps): string {
  const merged = { ...slidePillarGridSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlidePillarGridTemplate',
    'PillarSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlidePillarGridTemplate(props: SlidePillarGridTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slidePillarGridSampleProps, ...props };
  const visiblePillars = merged.pillars.slice(0, 4);
  const gridColsClass = visiblePillars.length === 4 ? 'grid-cols-4 gap-5' : 'grid-cols-3 gap-7';
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Slide các trụ cột: ${merged.title}`}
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

        <div className={`flex-1 min-h-0 grid ${gridColsClass} items-stretch py-7`}>
          {visiblePillars.map((pillar, idx) => (
            <motion.article
              key={pillar.id || idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.05, ease: EASE }}
              className={`border rounded-lg p-6 flex flex-col justify-between ${
                isChalkboard ? 'border-dashed' : ''
              }`}
              style={{
                backgroundColor: 'var(--theme-surface)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <div>
                <span
                  className={`${isEditorial ? 'font-display' : 'font-mono'} text-[34px] leading-none font-semibold tabular-nums`}
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {pillar.index}
                </span>
                <h2
                  className="mt-4 font-display text-[21px] leading-[1.26] font-semibold"
                  style={{ color: 'var(--theme-text-primary)' }}
                >
                  {pillar.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6]" style={{ color: 'var(--theme-text-secondary)' }}>
                  {pillar.description}
                </p>
              </div>

              <div
                className="pt-4 mt-5 border-t font-mono text-[12.5px] font-medium tabular-nums"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-primary)' }}
              >
                {pillar.metric}
              </div>
            </motion.article>
          ))}
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between text-[12.5px]"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span>{merged.footerNote}</span>
          <span className="font-mono tabular-nums">{visiblePillars.length} trụ cột</span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
