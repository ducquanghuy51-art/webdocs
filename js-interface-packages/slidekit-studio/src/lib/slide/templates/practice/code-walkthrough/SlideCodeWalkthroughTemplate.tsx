'use client';

import { useMemo, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { CodeWalkthroughStep } from '../../../../core/types';
import { SlideCodeBlock, SlideStepItem } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideCodeWalkthroughTemplateProps {
  readonly kicker?: string;
  readonly title?: string;
  readonly filename?: string;
  readonly language?: string;
  readonly code?: string;
  readonly steps?: CodeWalkthroughStep[];
  readonly complexityNote?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideCodeWalkthroughSampleProps: Required<Omit<SlideCodeWalkthroughTemplateProps, 'theme'>> = {
  kicker: 'Phân tích Mã nguồn · Tìm kiếm Nhị phân',
  title: 'Bảo toàn Bất biến Khoảng tìm kiếm trong Binary Search',
  filename: 'binarySearch.ts',
  language: 'typescript',
  code: `export function lowerBound(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length; // Nửa khoảng [left, right)

  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (arr[mid] < target) {
      left = mid + 1;     // Loại bỏ hoàn toàn nửa trái
    } else {
      right = mid;        // Giữ lại mid làm ứng viên
    }
  }
  return left;
}`,
  steps: [
    {
      id: 'cw-ed-1',
      lines: '2-3',
      title: 'Khởi tạo nửa khoảng [left, right)',
      explanation: 'Dùng biên phải mở arr.length giúp mọi vị trí chèn từ 0 đến n đều biểu diễn thống nhất.',
    },
    {
      id: 'cw-ed-2',
      lines: '5-6',
      title: 'Tính chỉ số giữa an toàn',
      explanation: 'Biểu thức left + ((right - left) >> 1) tránh tràn số nguyên và đảm bảo mid luôn nhỏ hơn right.',
    },
    {
      id: 'cw-ed-3',
      lines: '7-11',
      title: 'Thu hẹp nghiêm ngặt kích thước đoạn',
      explanation: 'Cả hai nhánh đều giảm độ dài (right - left) ít nhất 1, bảo đảm vòng lặp dừng sau ⌈log₂ n⌉ bước.',
    },
  ],
  complexityNote: 'Thời gian O(log n) · Bộ nhớ phụ O(1) · Không đệ quy',
};

export function buildSlideCodeWalkthroughMdx(props: SlideCodeWalkthroughTemplateProps): string {
  const merged = { ...slideCodeWalkthroughSampleProps, ...props };
  return buildStandardMdxSnippet('SlideCodeWalkthroughTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideCodeWalkthroughJsx(props: SlideCodeWalkthroughTemplateProps): string {
  const merged = { ...slideCodeWalkthroughSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideCodeWalkthroughTemplate',
    'CodeWalkthroughSlide',
    merged as Record<string, unknown>,
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SlideCodeWalkthroughTemplate(props: SlideCodeWalkthroughTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();

  const merged = { ...slideCodeWalkthroughSampleProps, ...props };
  const visibleSteps = merged.steps.slice(0, 4);
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  const stepHighlightMap = useMemo(() => {
    const map: Record<number, string> = {};
    visibleSteps.forEach((step, idx) => {
      map[idx + 1] = step.lines;
    });
    return map;
  }, [visibleSteps]);

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={`Slide phân tích mã nguồn: ${merged.title}`}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[44px] pb-[36px] ${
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
          transition={{ duration: 0.34, ease: EASE }}
          className="pb-4 border-b flex items-end justify-between gap-6"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="min-w-0">
            <p className="text-[12.5px] font-medium" style={{ color: 'var(--theme-accent)' }}>
              {merged.kicker}
            </p>
            <h1
              className="mt-1 font-display text-[34px] leading-[1.16] font-semibold tracking-[-0.02em] [text-wrap:balance]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {merged.title}
            </h1>
          </div>
          <span className="font-mono text-[12px] shrink-0 tabular-nums" style={{ color: 'var(--theme-text-secondary)' }}>
            {merged.filename} · {visibleSteps.length} điểm chú ý
          </span>
        </motion.header>

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-7 items-center py-5">
          <div className="col-span-7">
            <SlideCodeBlock
              style={{ fontSize: 'calc(var(--theme-size-code) - 4px)' }}
              code={merged.code}
              title={merged.filename}
              language={merged.language}
              stepHighlightMap={stepHighlightMap}
            />
          </div>

          <div className="col-span-5 flex flex-col gap-3.5">
            {visibleSteps.map((step, idx) => (
              <SlideStepItem key={step.id || idx} order={idx + 1} mode="highlight" inactiveOpacity={0.28}>
                <article
                  className="border rounded-lg px-5 py-3.5"
                  style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
                >
                  <div className="flex items-center justify-between gap-2 text-[12px] font-mono tabular-nums">
                    <span className="font-semibold" style={{ color: 'var(--theme-accent)' }}>
                      {String(idx + 1).padStart(2, '0')}. {step.title}
                    </span>
                    <span className="shrink-0" style={{ color: 'var(--theme-text-secondary)' }}>
                      Dòng {step.lines}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.52]" style={{ color: 'var(--theme-text-secondary)' }}>
                    {step.explanation}
                  </p>
                </article>
              </SlideStepItem>
            ))}
          </div>
        </div>

        <footer
          className="pt-3 border-t flex items-center justify-between text-[12.5px]"
          style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}
        >
          <span className="font-mono tabular-nums" style={{ color: 'var(--theme-text-primary)' }}>
            {merged.complexityNote}
          </span>
          <span className="font-mono uppercase">{activeId} · Code Walkthrough</span>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
