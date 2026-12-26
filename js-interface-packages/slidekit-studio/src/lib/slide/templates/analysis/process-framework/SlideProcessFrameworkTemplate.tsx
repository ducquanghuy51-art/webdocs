'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import type { PrimitiveItem } from '@webdocs/domain-visuals/contracts';
import { SlideFootnoteReferenceBar, SlideProcessChevronFlow } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideProcessFrameworkTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly steps?: PrimitiveItem[];
  readonly principleHeading?: string;
  readonly principleBody?: string;
  readonly constraintHeading?: string;
  readonly constraintBody?: string;
  readonly sourceCitation?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideProcessFrameworkSampleProps: Required<Omit<SlideProcessFrameworkTemplateProps, 'theme'>> = {
  eyebrow: 'Khung Phương pháp · Quy trình Nghiên cứu',
  sectionCode: 'FRAMEWORK · 04 GIAI ĐOẠN',
  title: 'Chu trình Khảo sát Khoa học & Kiểm chứng Giả thuyết',
  subtitle:
    'Tách biệt rõ ràng giữa khâu thiết kế mô hình lý thuyết, đo đạc thực nghiệm độc lập và kiểm định sai số để đảm bảo tính lặp lại.',
  steps: [
    {
      id: 'pf-1',
      title: 'Phát biểu Giả thuyết',
      detail: 'Xác định biến độc lập, đại lượng bảo toàn và miền điều kiện biên.',
      badge: 'Giai đoạn 01',
    },
    {
      id: 'pf-2',
      title: 'Mô hình hóa Toán học',
      detail: 'Xây dựng phương trình trạng thái và dự đoán định lượng trước khi đo.',
      badge: 'Giai đoạn 02',
    },
    {
      id: 'pf-3',
      title: 'Thực nghiệm Đối chứng',
      detail: 'Thu thập tập mẫu đa lần với cảm biến hiệu chuẩn và khử nhiễu nền.',
      badge: 'Giai đoạn 03',
    },
    {
      id: 'pf-4',
      title: 'Kiểm định & Tổng quát',
      detail: 'Đối chiếu R², phân tích sai số hệ thống và phát biểu định luật tổng quát.',
      badge: 'Giai đoạn 04',
    },
  ],
  principleHeading: 'Nguyên tắc kiểm soát sai số',
  principleBody:
    'Mọi tham số mô hình phải được cố định trước khi thu thập bộ dữ liệu kiểm định (hold-out) nhằm loại bỏ thiên lệch hậu nghiệm.',
  constraintHeading: 'Điều kiện áp dụng',
  constraintBody:
    'Hệ đo phải duy trì ổn định nhiệt độ và độ trễ lấy mẫu nhỏ hơn 1/10 chu kỳ dao động tự nhiên của đại lượng khảo sát.',
  sourceCitation: 'Popper, K. Logic of Scientific Discovery · Chuẩn thực hành phòng thí nghiệm STEM.',
  sectionTag: 'Phương pháp luận · SlideKit',
};

export function buildSlideProcessFrameworkMdx(props: SlideProcessFrameworkTemplateProps): string {
  const merged = { ...slideProcessFrameworkSampleProps, ...props };
  return buildStandardMdxSnippet('SlideProcessFrameworkTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideProcessFrameworkJsx(props: SlideProcessFrameworkTemplateProps): string {
  const merged = { ...slideProcessFrameworkSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideProcessFrameworkTemplate',
    'ProcessFrameworkSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideProcessFrameworkTemplate(props: SlideProcessFrameworkTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideProcessFrameworkSampleProps, ...props };
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.title}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[64px] pt-[46px] pb-[36px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <header className="flex flex-col gap-2.5 border-b pb-4" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-baseline justify-between">
            <span
              className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--theme-accent)' }}
            >
              {merged.eyebrow}
            </span>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {merged.sectionCode}
            </span>
          </div>
          <h1
            className="font-display text-[36px] leading-[1.15] tracking-[-0.02em] font-semibold"
            style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
          >
            {merged.title}
          </h1>
          <p className="font-sans text-[15.5px] leading-[1.52] max-w-[880px]" style={{ color: 'var(--theme-text-secondary)' }}>
            {merged.subtitle}
          </p>
        </header>

        <motion.div
          initial={instant ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: instant ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto py-4 flex flex-col gap-6"
        >
          <SlideProcessChevronFlow
            steps={merged.steps}
            orientation="horizontal"
            stepSync
            printMode={printMode}
          />

          <div className="grid grid-cols-12 gap-8 pt-4 border-t" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="col-span-6 flex flex-col gap-1.5">
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                01 · {merged.principleHeading}
              </span>
              <p className="font-sans text-[14.5px] leading-[1.6]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.principleBody}
              </p>
            </div>
            <div
              className="col-span-6 flex flex-col gap-1.5 pl-8 border-l"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                02 · {merged.constraintHeading}
              </span>
              <p className="font-sans text-[14.5px] leading-[1.6]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.constraintBody}
              </p>
            </div>
          </div>
        </motion.div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.sourceCitation }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
