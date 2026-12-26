'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import { Step, useSlideStep } from '../../../../core/state/StepContext';
import type { DiscussionQuestionItem } from '../../../../core/types';
import { SlideFootnoteReferenceBar } from '../../../../primitives';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideClosingQaTemplateProps {
  readonly eyebrow?: string;
  readonly sectionCode?: string;
  readonly closingThesis?: string;
  readonly closingNote?: string;
  readonly questionsHeading?: string;
  readonly questions?: DiscussionQuestionItem[];
  readonly speakerName?: string;
  readonly speakerRole?: string;
  readonly contactInfo?: string;
  readonly referenceText?: string;
  readonly sectionTag?: string;
  readonly theme?: CanonicalThemeId;
}

export const slideClosingQaSampleProps: Required<Omit<SlideClosingQaTemplateProps, 'theme'>> = {
  eyebrow: 'Tổng kết & Thảo luận Mở · Q&A',
  sectionCode: 'COLOPHON · END OF LECTURE',
  closingThesis:
    'Một mô hình toán học tốt không nhằm làm bài toán phức tạp hơn — nó giúp ta nhìn xuyên qua chi tiết để thấy đại lượng bất biến.',
  closingNote:
    'Toàn bộ bài tập thực hành, mã nguồn kiểm chứng và tài liệu đọc thêm được lưu trữ tại kho bài giảng môn học.',
  questionsHeading: 'Câu hỏi gợi mở thảo luận',
  questions: [
    {
      id: 'q1',
      index: '01',
      question:
        'Điều kiện lồi có thể nới lỏng sang hàm bán-lồi (quasiconvex) mà vẫn bảo toàn điểm cực tiểu toàn cục hay không?',
      hint: 'Gợi ý: Xét tập mức dưới (sublevel set) và trường hợp điểm dừng phẳng.',
    },
    {
      id: 'q2',
      index: '02',
      question:
        'Trong thực nghiệm đo đạc có nhiễu Gaussian, ngưỡng dừng ε nên chọn theo sai số phần cứng hay giới hạn số học?',
      hint: 'Gợi ý: So sánh độ lệch chuẩn cảm biến σ với sai số làm tròn FP64.',
    },
    {
      id: 'q3',
      index: '03',
      question: 'Ứng dụng nào trong lĩnh vực của bạn có thể chuẩn hóa về bài toán tối ưu ràng buộc tuyến tính?',
      hint: 'Thảo luận trực tiếp cùng giảng viên và nhóm nghiên cứu.',
    },
  ],
  speakerName: 'PGS.TS. Trần Hoàng Minh',
  speakerRole: 'Khoa Toán – Tin học · Đại học Khoa học Tự nhiên',
  contactInfo: 'minh.tran@university.edu.vn · Phòng B204',
  referenceText: 'Boyd, S. & Vandenberghe, L. Convex Optimization (Cambridge University Press).',
  sectionTag: 'Kết thúc Bài giảng · Hỏi & Đáp',
};

export function buildSlideClosingQaMdx(props: SlideClosingQaTemplateProps): string {
  const merged = { ...slideClosingQaSampleProps, ...props };
  return buildStandardMdxSnippet('SlideClosingQaTemplate', merged.closingThesis, merged as Record<string, unknown>);
}

export function buildSlideClosingQaJsx(props: SlideClosingQaTemplateProps): string {
  const merged = { ...slideClosingQaSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideClosingQaTemplate',
    'ClosingQaSlide',
    merged as Record<string, unknown>,
  );
}

export function SlideClosingQaTemplate(props: SlideClosingQaTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReduced = Boolean(useReducedMotion());
  const { printMode } = useSlideStep();
  const instant = prefersReduced || printMode;

  const merged = { ...slideClosingQaSampleProps, ...props };
  const isEditorial = activeId === 'editorial';
  const isBlueprint = activeId === 'blueprint';
  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        aria-label={merged.eyebrow}
        style={{ ...cssVars, backgroundColor: 'var(--theme-background)', color: 'var(--theme-text-primary)', fontFamily: 'var(--theme-font-body)' }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[68px] pt-[50px] pb-[36px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        <div
          className="pointer-events-none absolute top-0 left-[68px] right-[68px] h-[3px]"
          style={{ backgroundColor: 'var(--theme-accent)' }}
        />

        <header
          className="flex items-baseline justify-between border-b pb-3.5"
          style={{ borderColor: 'var(--theme-border)' }}
        >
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
        </header>

        <div className="grid grid-cols-12 gap-12 items-start flex-1 py-7">
          <motion.div
            initial={instant ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: instant ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex flex-col justify-between h-full pr-4"
          >
            <div className="flex flex-col gap-5">
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: 'var(--theme-accent)' }}
              >
                THÔNG ĐIỆP ĐỌNG LẠI
              </span>
              <h1
                className="font-display text-[34px] leading-[1.24] tracking-[-0.015em] font-semibold"
                style={{ color: 'var(--theme-text-primary)', textWrap: 'balance' }}
              >
                “{merged.closingThesis}”
              </h1>
              <p className="font-sans text-[15px] leading-[1.62]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.closingNote}
              </p>
            </div>

            <div className="pt-5 border-t flex flex-col gap-1" style={{ borderColor: 'var(--theme-border)' }}>
              <div
                className="font-display text-[20px] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {merged.speakerName}
              </div>
              <div className="font-sans text-[13.5px]" style={{ color: 'var(--theme-text-secondary)' }}>
                {merged.speakerRole}
              </div>
              <div className="font-mono text-[12px] mt-1" style={{ color: 'var(--theme-accent)' }}>
                {merged.contactInfo}
              </div>
            </div>
          </motion.div>

          <div
            className="col-span-6 border-l pl-10 flex flex-col gap-4"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            <div
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {merged.questionsHeading}
            </div>

            <ol className="flex flex-col divide-y border-t" style={{ borderColor: 'var(--theme-border)' }}>
              {merged.questions.map((item, idx) => (
                <Step key={item.id} order={idx + 1}>
                  <li className="py-4 flex items-start gap-4" style={{ borderColor: 'var(--theme-border)' }}>
                    <span
                      className={`${isEditorial ? 'font-display' : 'font-mono'} text-[24px] leading-none font-bold tabular-nums w-9 shrink-0 pt-0.5`}
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      {item.index}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <p
                        className="font-sans text-[15.5px] leading-[1.48] font-semibold"
                        style={{ color: 'var(--theme-text-primary)' }}
                      >
                        {item.question}
                      </p>
                      <p className="font-sans text-[13px] leading-[1.5]" style={{ color: 'var(--theme-text-secondary)' }}>
                        {item.hint}
                      </p>
                    </div>
                  </li>
                </Step>
              ))}
            </ol>
          </div>
        </div>

        <SlideFootnoteReferenceBar
          sectionTag={merged.sectionTag}
          references={[{ id: 'ref-1', marker: '[1]', text: merged.referenceText }]}
        />
      </section>
    </SlideThemeProvider>
  );
}
