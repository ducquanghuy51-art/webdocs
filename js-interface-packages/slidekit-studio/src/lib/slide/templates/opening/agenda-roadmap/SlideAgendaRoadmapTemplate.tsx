'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { AgendaItem } from '../../../../core/types';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideAgendaRoadmapTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly totalDuration?: string;
  readonly items?: AgendaItem[];
  readonly footerNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideAgendaRoadmapSampleProps: Required<Omit<SlideAgendaRoadmapTemplateProps, 'theme'>> = {
  kicker: 'Cấu trúc Buổi học · Lộ trình 90 Phút',
  title: 'Nội dung Trọng tâm Bài giảng Hôm nay',
  subtitle:
    'Đi từ động cơ trực giác đến mô hình hóa toán học, chứng minh hình thức và luyện tập phân tích trên các giải thuật thực tế.',
  totalDuration: 'Tổng thời lượng: 90 phút',
  items: [
    {
      id: 'ag-ed-1',
      index: '01',
      title: 'Trực giác về Đại lượng Bất biến',
      description: 'Quan sát các trò chơi trạng thái và nhận diện tính chất bảo toàn qua từng bước.',
      duration: '15 phút',
    },
    {
      id: 'ag-ed-2',
      index: '02',
      title: 'Phát biểu Loop Invariant & Quy nạp',
      description: 'Thiết lập bộ ba điều kiện Khởi tạo — Bảo toàn — Kết thúc cho vòng lặp tổng quát.',
      duration: '25 phút',
    },
    {
      id: 'ag-ed-3',
      index: '03',
      title: 'Phân tích Binary Search & Insertion Sort',
      description: 'Áp dụng trực tiếp trên mã nguồn chuẩn để loại trừ triệt để lỗi biên (off-by-one).',
      duration: '30 phút',
    },
    {
      id: 'ag-ed-4',
      index: '04',
      title: 'Thảo luận Bài tập & Tổng kết',
      description: 'Giải bài toán mẫu trên lớp, kiểm tra nhanh và giao tài liệu đọc mở rộng.',
      duration: '20 phút',
    },
  ],
  footerNote: 'CS204 · Toán Rời Rạc & Giải Thuật',
};

export function buildSlideAgendaRoadmapMdx(props: SlideAgendaRoadmapTemplateProps): string {
  const merged = { ...slideAgendaRoadmapSampleProps, ...props };
  return buildStandardMdxSnippet('SlideAgendaRoadmapTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideAgendaRoadmapJsx(props: SlideAgendaRoadmapTemplateProps): string {
  const merged = { ...slideAgendaRoadmapSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideAgendaRoadmapTemplate',
    'AgendaSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideAgendaRoadmapTemplate(props: SlideAgendaRoadmapTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const kicker = props.kicker ?? slideAgendaRoadmapSampleProps.kicker;
  const title = props.title ?? slideAgendaRoadmapSampleProps.title;
  const subtitle = props.subtitle ?? slideAgendaRoadmapSampleProps.subtitle;
  const totalDuration = props.totalDuration ?? slideAgendaRoadmapSampleProps.totalDuration;
  const items = props.items ?? slideAgendaRoadmapSampleProps.items;
  const footerNote = props.footerNote ?? slideAgendaRoadmapSampleProps.footerNote;
  const visible = items.slice(0, 5);

  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Slide lộ trình bài học: ${title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[48px] pb-[38px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
          aria-hidden="true"
        />

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-12 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="col-span-5 flex flex-col justify-between h-full py-2"
          >
            <div>
              <p className="text-[12.5px] font-medium" style={{ color: 'var(--theme-accent)' }}>
                {kicker}
              </p>
              <h1
                className="mt-3 font-display text-[44px] leading-[1.12] font-semibold tracking-[-0.02em] [text-wrap:balance]"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {title}
              </h1>
              <p className="mt-5 text-[16.5px] leading-[1.6]" style={{ color: 'var(--theme-text-secondary)' }}>
                {subtitle}
              </p>
            </div>

            <div className="pt-6 border-t space-y-1.5" style={{ borderColor: 'var(--theme-border)' }}>
              <span
                className="block font-mono text-[13px] font-semibold tabular-nums"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {totalDuration}
              </span>
              <span className="block text-[13px]" style={{ color: 'var(--theme-text-secondary)' }}>
                {visible.length} chặng nội dung tuần tự
              </span>
            </div>
          </motion.div>

          <div
            className="col-span-7 flex flex-col divide-y border-y"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {visible.map((item, idx) => (
              <motion.article
                key={item.id || idx}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.28,
                  delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.05,
                  ease: EASE,
                }}
                className="py-5 flex items-start gap-6"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <span
                  className={`${isEditorial ? 'font-display' : 'font-mono'} text-[32px] leading-none font-semibold tabular-nums w-12 shrink-0 pt-0.5`}
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {item.index}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2
                      className="font-display text-[21px] leading-[1.26] font-semibold"
                      style={{ color: 'var(--theme-text-primary)' }}
                    >
                      {item.title}
                    </h2>
                    <span
                      className="font-mono text-[13px] font-medium tabular-nums shrink-0"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.52]" style={{ color: 'var(--theme-text-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between text-[12.5px]"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span>{footerNote}</span>
          <span className="font-mono uppercase">{activeId} · Agenda Roadmap</span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
