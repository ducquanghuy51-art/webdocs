'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { ChecklistItem } from '../../../../core/types';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideSummaryChecklistTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly items?: ChecklistItem[];
  readonly actionTitle?: string;
  readonly homeworkTask?: string;
  readonly nextSession?: string;
  readonly readingReference?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideSummaryChecklistSampleProps: Required<Omit<SlideSummaryChecklistTemplateProps, 'theme'>> = {
  kicker: 'Tổng kết Buổi học · Bài 04',
  title: 'Những Điểm Cốt lõi Cần ghi nhớ & Bài tập Thực hành',
  items: [
    {
      id: 'sc-ed-1',
      title: 'Xác định đại lượng bảo toàn trước khi viết mã',
      detail: 'Một bất biến tốt giúp giảm một nửa thời gian gỡ lỗi biên và khẳng định tính đúng đắn sớm.',
    },
    {
      id: 'sc-ed-2',
      title: 'Kiểm chứng đủ ba bước Khởi tạo — Bảo toàn — Kết thúc',
      detail: 'Thiếu bất kỳ điều kiện nào cũng có thể khiến chứng minh quy nạp sụp đổ trên dữ liệu biên.',
    },
    {
      id: 'sc-ed-3',
      title: 'Tách riêng chứng minh dừng bằng đơn biến giảm ngặt',
      detail: 'Đảm bảo vòng lặp không rơi vào trạng thái vô hạn bằng một hàm thế năng nguyên không âm.',
    },
    {
      id: 'sc-ed-4',
      title: 'Ưu tiên quy ước nửa khoảng [left, right)',
      detail: 'Giúp công thức tính độ dài đoạn là right − left và loại trừ sai lệch ±1 khi chia đôi.',
    },
  ],
  actionTitle: 'Nhiệm vụ & Tài liệu Tiếp theo',
  homeworkTask:
    'Chứng minh tính đúng đắn của thuật toán Partition (Lomuto & Hoare) trong QuickSort bằng Loop Invariant; nộp bài trước 23:59 Thứ Sáu.',
  nextSession: 'Tuần 05 · Phân tích Đệ quy & Định lý Master',
  readingReference: 'CLRS (4th Ed.) · Chương 2, mục 2.1 – 2.3',
};

export function buildSlideSummaryChecklistMdx(props: SlideSummaryChecklistTemplateProps): string {
  const merged = { ...slideSummaryChecklistSampleProps, ...props };
  return buildStandardMdxSnippet('SlideSummaryChecklistTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideSummaryChecklistJsx(props: SlideSummaryChecklistTemplateProps): string {
  const merged = { ...slideSummaryChecklistSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideSummaryChecklistTemplate',
    'SummaryChecklistSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideSummaryChecklistTemplate(props: SlideSummaryChecklistTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideSummaryChecklistSampleProps, ...props };
  const visible = merged.items.slice(0, 4);
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Slide tổng kết: ${merged.title}`}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="pb-4 border-b"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <p className="text-[12.5px] font-medium" style={{ color: 'var(--theme-accent)' }}>
            {merged.kicker}
          </p>
          <h1
            className="mt-1 font-display text-[36px] leading-[1.15] font-semibold tracking-[-0.02em]"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {merged.title}
          </h1>
        </motion.header>

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-8 py-6 items-stretch">
          <div className="col-span-7 flex flex-col justify-between gap-3">
            {visible.map((item, idx) => (
              <motion.article
                key={item.id || idx}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.28,
                  delay: prefersReducedMotion ? 0 : 0.04 + idx * 0.05,
                  ease: EASE,
                }}
                className="flex items-start gap-4 border rounded-lg px-5 py-3.5"
                style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
              >
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5"
                  style={{ borderColor: 'var(--theme-accent)', color: 'var(--theme-accent)' }}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[16px] font-semibold leading-[1.3]" style={{ color: 'var(--theme-text-primary)' }}>
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.48]" style={{ color: 'var(--theme-text-secondary)' }}>
                    {item.detail}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <aside
            className="col-span-5 border rounded-lg p-7 flex flex-col justify-between"
            style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
          >
            <div>
              <span className="font-mono text-[11.5px] font-semibold" style={{ color: 'var(--theme-accent)' }}>
                Hành động sau buổi học
              </span>
              <h2
                className="mt-2 font-display text-[24px] leading-[1.24] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {merged.actionTitle}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.62]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.homeworkTask}
              </p>
            </div>

            <div className="pt-5 border-t space-y-3 text-[13.5px]" style={{ borderColor: 'var(--theme-border)' }}>
              <div>
                <span className="block font-mono text-[11px]" style={{ color: 'var(--theme-text-secondary)' }}>
                  Buổi học tiếp theo
                </span>
                <span className="mt-0.5 block font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                  {merged.nextSession}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px]" style={{ color: 'var(--theme-text-secondary)' }}>
                  Tài liệu tham khảo
                </span>
                <span className="mt-0.5 block font-medium" style={{ color: 'var(--theme-accent)' }}>
                  {merged.readingReference}
                </span>
              </div>
            </div>
          </aside>
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between text-[12.5px]"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span className="font-mono uppercase">{activeId} · Summary Checklist</span>
          <span className="font-mono tabular-nums">{visible.length} điểm chốt</span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
