'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { ComparisonRow } from '../../../../core/types';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideSplitComparisonTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly leftTitle?: string;
  readonly leftSubtitle?: string;
  readonly rightTitle?: string;
  readonly rightSubtitle?: string;
  readonly rows?: ComparisonRow[];
  readonly takeaway?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideSplitComparisonSampleProps: Required<Omit<SlideSplitComparisonTemplateProps, 'theme'>> = {
  kicker: 'Đối chiếu Phương pháp · Giải thuật Đồ thị',
  title: 'Duyệt theo Chiều Rộng (BFS) so với Chiều Sâu (DFS)',
  leftTitle: 'Breadth-First Search (BFS)',
  leftSubtitle: 'Mở rộng theo từng lớp khoảng cách từ gốc',
  rightTitle: 'Depth-First Search (DFS)',
  rightSubtitle: 'Đi sâu tối đa theo một nhánh rồi quay lui',
  rows: [
    {
      id: 'c1',
      criterion: 'Cấu trúc dữ liệu lõi',
      leftValue: 'Hàng đợi FIFO (Queue)',
      rightValue: 'Ngăn xếp LIFO (Stack / Đệ quy)',
    },
    {
      id: 'c2',
      criterion: 'Đường đi ngắn nhất',
      leftValue: 'Đảm bảo tối ưu trên đồ thị không trọng số',
      rightValue: 'Không đảm bảo đường đi ngắn nhất',
    },
    {
      id: 'c3',
      criterion: 'Chi phí bộ nhớ xấu nhất',
      leftValue: 'Tỷ lệ theo bề rộng tối đa O(b^d)',
      rightValue: 'Tỷ lệ theo chiều sâu tối đa O(h)',
    },
    {
      id: 'c4',
      criterion: 'Ứng dụng điển hình',
      leftValue: 'Tìm đường ngắn nhất, lan truyền theo lớp',
      rightValue: 'Sắp xếp Topo, phát hiện chu trình, thành phần liên thông mạnh',
    },
  ],
  takeaway:
    'Cả hai đều có độ phức tạp thời gian O(V + E), nhưng khác nhau căn bản ở thứ tự khám phá biên và bộ nhớ.',
};

export function buildSlideSplitComparisonMdx(props: SlideSplitComparisonTemplateProps): string {
  const merged = { ...slideSplitComparisonSampleProps, ...props };
  return buildStandardMdxSnippet('SlideSplitComparisonTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideSplitComparisonJsx(props: SlideSplitComparisonTemplateProps): string {
  const merged = { ...slideSplitComparisonSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideSplitComparisonTemplate',
    'SplitComparisonSlide',
    merged as Record<string, unknown>,
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SlideSplitComparisonTemplate(props: SlideSplitComparisonTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();
  const dur = (s: number) => (prefersReducedMotion ? 0 : s);

  const merged = { ...slideSplitComparisonSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Đối chiếu: ${merged.title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[44px] pb-[38px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header>
          <p
            className="text-[12.5px] font-semibold uppercase tracking-[0.14em] mb-2"
            style={{ color: 'var(--theme-accent)' }}
          >
            {merged.kicker}
          </p>
          <h1
            className="font-display text-[38px] leading-[1.15] font-semibold tracking-[-0.02em]"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {merged.title}
          </h1>
        </header>

        <div className="flex-1 flex flex-col justify-center py-4">
          <div
            className={`border ${isChalkboard ? 'border-dashed' : ''}`}
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <div className="grid grid-cols-12 border-b" style={{ borderColor: 'var(--theme-border)' }}>
              <div className="col-span-3 px-5 py-4 flex items-end">
                <span
                  className="font-mono text-[11.5px] uppercase tracking-[0.12em]"
                  style={{ color: 'var(--theme-text-secondary)' }}
                >
                  Tiêu chí đánh giá
                </span>
              </div>
              <div
                className="col-span-4 px-6 py-4 border-l"
                style={{ borderColor: 'var(--theme-border)', backgroundColor: 'var(--theme-background)' }}
              >
                <h2
                  className="font-display text-[22px] font-semibold"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {merged.leftTitle}
                </h2>
                <p className="text-[13px] mt-0.5" style={{ color: 'var(--theme-text-secondary)' }}>
                  {merged.leftSubtitle}
                </p>
              </div>
              <div
                className="col-span-5 px-6 py-4 border-l"
                style={{ borderColor: 'var(--theme-border)', backgroundColor: 'var(--theme-background)' }}
              >
                <h2
                  className="font-display text-[22px] font-semibold"
                  style={{ color: 'var(--theme-text-primary)' }}
                >
                  {merged.rightTitle}
                </h2>
                <p className="text-[13px] mt-0.5" style={{ color: 'var(--theme-text-secondary)' }}>
                  {merged.rightSubtitle}
                </p>
              </div>
            </div>

            <div className="divide-y" style={{ borderColor: 'var(--theme-border)' }}>
              {merged.rows.slice(0, 4).map((row, idx) => (
                <motion.div
                  key={row.id || idx}
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur(0.38), delay: dur(0.08 + idx * 0.06), ease: EASE }}
                  className="grid grid-cols-12 items-center"
                  style={{ backgroundColor: 'var(--theme-background)', borderColor: 'var(--theme-border)' }}
                >
                  <div
                    className="col-span-3 px-5 py-4 h-full flex items-center"
                    style={{ backgroundColor: 'var(--theme-surface)' }}
                  >
                    <span className="text-[14.5px] font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                      {row.criterion}
                    </span>
                  </div>
                  <div
                    className="col-span-4 px-6 py-4 border-l h-full flex items-center"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <p className="text-[15px] leading-[1.48]" style={{ color: 'var(--theme-text-primary)' }}>
                      {row.leftValue}
                    </p>
                  </div>
                  <div
                    className="col-span-5 px-6 py-4 border-l h-full flex items-center"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <p className="text-[15px] leading-[1.48]" style={{ color: 'var(--theme-text-primary)' }}>
                      {row.rightValue}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <footer
          className="pt-3.5 border-t flex items-baseline justify-between gap-6"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <p className="text-[14.5px]" style={{ color: 'var(--theme-text-secondary)' }}>
            <span className="font-semibold mr-2" style={{ color: 'var(--theme-text-primary)' }}>
              Kết luận:
            </span>
            {merged.takeaway}
          </p>
          <span className="font-mono text-[11.5px] uppercase shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
            {activeId} THEME
          </span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
