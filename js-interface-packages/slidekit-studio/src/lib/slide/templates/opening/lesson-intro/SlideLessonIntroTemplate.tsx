'use client';

import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { CANONICAL_TEMPLATE_SAMPLES } from '@webdocs/domain-visuals/templates';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../../core/tokens';
import type { ObjectiveItem } from '../../../../core/types';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';

export interface SlideLessonIntroTemplateProps {
  readonly lessonNumber?: string;
  readonly subject?: string;
  readonly seriesLabel?: string;
  readonly moduleCode?: string;
  readonly level?: string;
  readonly specCode?: string;
  readonly trackLabel?: string;
  readonly highlightKeyword?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly objectivesHeading?: string;
  readonly objectives?: ObjectiveItem[];
  readonly instructor?: string;
  readonly duration?: string;
  readonly course?: string;
  readonly theme?: CanonicalThemeId;
}

const LESSON_INTRO_SAMPLE = CANONICAL_TEMPLATE_SAMPLES['lesson-intro'];

export const slideLessonIntroSampleProps: Required<
  Pick<
    SlideLessonIntroTemplateProps,
    | 'lessonNumber'
    | 'subject'
    | 'seriesLabel'
    | 'title'
    | 'subtitle'
    | 'objectivesHeading'
    | 'objectives'
    | 'instructor'
    | 'duration'
    | 'course'
  >
> = {
  lessonNumber: '04',
  subject: 'Toán Rời Rạc & Giải Thuật',
  seriesLabel: LESSON_INTRO_SAMPLE.defaultEyebrow,
  title: LESSON_INTRO_SAMPLE.defaultTitle,
  subtitle:
    LESSON_INTRO_SAMPLE.subtitle ??
    'Xây dựng lập luận chặt chẽ về tính đúng đắn, điều kiện dừng và giới hạn trạng thái của các hệ thống rời rạc thông qua đại lượng bất biến.',
  objectivesHeading: 'Mục tiêu bài học',
  objectives: [
    {
      id: 'obj-1',
      title: 'Nhận diện đại lượng bất biến cốt lõi',
      description: 'Xác định tính chất bảo toàn qua từng bước chuyển trạng thái trong bài toán tổ hợp và trò chơi.',
    },
    {
      id: 'obj-2',
      title: 'Chứng minh tính đúng đắn vòng lặp',
      description: 'Thiết lập Loop Invariant cho các thuật toán sắp xếp, tìm kiếm nhị phân và đồ thị kinh điển.',
    },
    {
      id: 'obj-3',
      title: 'Kết hợp đơn biến chứng minh dừng',
      description: 'Sử dụng hàm thế năng đơn điệu để đảm bảo thuật toán hội tụ trong hữu hạn bước thực thi.',
    },
  ],
  instructor: 'TS. Nguyễn Minh Quân',
  duration: '90 phút · 2 tiết',
  course: 'CS204 · Khoa học Máy tính',
};

export function buildSlideLessonIntroMdx(props: SlideLessonIntroTemplateProps): string {
  const merged = { ...slideLessonIntroSampleProps, ...props };
  return buildStandardMdxSnippet('SlideLessonIntroTemplate', merged.title, merged as Record<string, unknown>);
}

export function buildSlideLessonIntroJsx(props: SlideLessonIntroTemplateProps): string {
  const merged = { ...slideLessonIntroSampleProps, ...props };
  return buildStandardJsxSnippet(
    'SlideLessonIntroTemplate',
    'IntroSlide',
    merged as Record<string, unknown>,
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function renderTitle(title: string, keyword?: string) {
  const trimmed = keyword?.trim();
  if (!trimmed) return title;
  const idx = title.toLowerCase().indexOf(trimmed.toLowerCase());
  if (idx === -1) return title;
  return (
    <>
      {title.slice(0, idx)}
      <span style={{ color: 'var(--theme-accent)' }}>{title.slice(idx, idx + trimmed.length)}</span>
      {title.slice(idx + trimmed.length)}
    </>
  );
}

export function SlideLessonIntroTemplate(props: SlideLessonIntroTemplateProps) {
  const theme = useSlideTheme(props.theme);
  const activeId = theme.id;
  const prefersReducedMotion = useReducedMotion();
  const dur = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  const lessonNumber = props.lessonNumber ?? slideLessonIntroSampleProps.lessonNumber;
  const subject = props.subject ?? props.trackLabel ?? slideLessonIntroSampleProps.subject;
  const seriesLabel =
    props.seriesLabel ?? props.moduleCode ?? props.specCode ?? slideLessonIntroSampleProps.seriesLabel;
  const title = props.title ?? slideLessonIntroSampleProps.title;
  const subtitle = props.subtitle ?? slideLessonIntroSampleProps.subtitle;
  const objectivesHeading = props.objectivesHeading ?? slideLessonIntroSampleProps.objectivesHeading;
  const objectives = props.objectives ?? slideLessonIntroSampleProps.objectives;
  const instructor = props.instructor ?? slideLessonIntroSampleProps.instructor;
  const duration = props.duration ?? slideLessonIntroSampleProps.duration;
  const course = props.course ?? slideLessonIntroSampleProps.course;
  const visibleObjectives = objectives.slice(0, 4);

  const isEditorial = activeId === 'editorial';
  const isModern = activeId === 'modern';
  const isBlueprint = activeId === 'blueprint';
  const isChalkboard = activeId === 'chalkboard';

  const cssVars = themeCssVars(theme) as CSSProperties;

  return (
    <SlideThemeProvider theme={activeId}>
      <section
        data-slide-theme={activeId}
        data-template-purpose="lesson-intro"
        data-template-group={LESSON_INTRO_SAMPLE.groupTag}
        aria-label={`Slide mở đầu bài học: ${title}`}
        style={{
          ...cssVars,
          backgroundColor: 'var(--theme-background)',
          color: 'var(--theme-text-primary)',
          fontFamily: 'var(--theme-font-body)',
        }}
        className={`w-full h-full relative overflow-hidden flex flex-col justify-between px-[72px] pt-[48px] pb-[42px] ${
          isBlueprint ? 'blueprint-grid' : ''
        }`}
      >
        {isModern && (
          <div
            className="pointer-events-none absolute -top-[160px] right-[12%] w-[560px] h-[400px] rounded-full blur-[110px]"
            style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 72%)' }}
            aria-hidden="true"
          />
        )}

        <div
          className="pointer-events-none absolute inset-x-[72px] top-[24px] h-px opacity-25"
          style={{ backgroundColor: 'var(--theme-border)' }}
          aria-hidden="true"
        />

        {/* Running Header */}
        <header className="relative z-10">
          <div
            className="flex items-center justify-between text-[13px] tracking-[0.04em] pb-4"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            <div className="flex items-center gap-3 font-medium" style={{ color: 'var(--theme-text-primary)' }}>
              <span>{subject}</span>
              <span style={{ color: 'var(--theme-text-secondary)' }} aria-hidden="true">
                ·
              </span>
              <span className="font-normal" style={{ color: 'var(--theme-text-secondary)' }}>
                {seriesLabel}
              </span>
              {props.level && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-accent)' }}
                >
                  {props.level}
                </span>
              )}
            </div>
            <span
              className="font-mono text-[12px] tracking-[0.06em] tabular-nums"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {course}
            </span>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: dur(0.65), ease: EASE }}
            className="h-px w-full origin-left"
            style={{ backgroundColor: 'var(--theme-border)' }}
          />
        </header>

        {/* Main 12-column asymmetric grid */}
        <div className="relative z-10 grid grid-cols-12 gap-12 items-center flex-1 py-6">
          <div className="col-span-7 flex flex-col justify-center pr-3">
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.5), delay: dur(0.08), ease: EASE }}
              className="flex items-end gap-5 mb-6"
            >
              <span
                className={`${isEditorial ? 'font-display' : 'font-mono'} text-[84px] leading-[0.86] font-semibold tracking-[-0.04em] tabular-nums`}
                style={{ color: 'var(--theme-accent)' }}
              >
                {lessonNumber}
              </span>
              <div className="pb-1.5 border-l pl-5" style={{ borderColor: 'var(--theme-border)' }}>
                <p
                  className="text-[12px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {seriesLabel}
                </p>
                <p className="text-[14px] mt-0.5" style={{ color: 'var(--theme-text-secondary)' }}>
                  {subject}
                </p>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.58), delay: dur(0.16), ease: EASE }}
              className="font-display text-[48px] leading-[1.13] font-semibold tracking-[-0.02em] [text-wrap:balance]"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {renderTitle(title, props.highlightKeyword)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(0.52), delay: dur(0.24), ease: EASE }}
              className="mt-6 text-[17.5px] leading-[1.62] max-w-[580px]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {subtitle}
            </motion.p>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(0.56), delay: dur(0.22), ease: EASE }}
            aria-label={objectivesHeading}
            className={`col-span-5 border relative ${isChalkboard ? 'border-dashed' : ''} ${
              isModern ? 'rounded-xl backdrop-blur-md' : ''
            }`}
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: dur(0.6), delay: dur(0.28), ease: EASE }}
              className="h-[2px] w-full origin-left"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            />

            <div className="px-7 py-7">
              <div className="flex items-center justify-between mb-5">
                <h2
                  className="text-[12px] font-semibold tracking-[0.15em] uppercase"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {objectivesHeading}
                </h2>
                <span
                  className="font-mono text-[11px] tabular-nums"
                  style={{ color: 'var(--theme-text-secondary)' }}
                >
                  {String(visibleObjectives.length).padStart(2, '0')} trọng tâm
                </span>
              </div>

              <ol className="divide-y" style={{ borderColor: 'var(--theme-border)' }}>
                {visibleObjectives.map((item, index) => (
                  <motion.li
                    key={item.id || index}
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: dur(0.42),
                      delay: dur(0.32 + index * 0.08),
                      ease: EASE,
                    }}
                    className="py-4 first:pt-1 last:pb-0 flex items-start gap-4"
                    style={{ borderColor: 'var(--theme-border)' }}
                  >
                    <span
                      className="font-mono text-[13px] font-semibold tabular-nums pt-0.5 shrink-0"
                      style={{ color: 'var(--theme-accent)' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className="text-[15.5px] font-semibold leading-[1.35]"
                        style={{ color: 'var(--theme-text-primary)' }}
                      >
                        {item.title}
                      </h3>
                      {item.description && (
                        <p
                          className="text-[13.5px] leading-[1.52] mt-1"
                          style={{ color: 'var(--theme-text-secondary)' }}
                        >
                          {item.description}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.aside>
        </div>

        {/* Footer attribution bar */}
        <footer className="relative z-10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: dur(0.6), delay: dur(0.35), ease: EASE }}
            className="h-px w-full origin-left mb-4"
            style={{ backgroundColor: 'var(--theme-border)' }}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: dur(0.45), delay: dur(0.44), ease: EASE }}
            className="flex items-baseline justify-between gap-8 text-[13.5px]"
          >
            <div className="flex items-baseline gap-2.5">
              <span
                className="text-[11px] uppercase tracking-[0.12em] font-medium"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Giảng viên
              </span>
              <span className="font-semibold" style={{ color: 'var(--theme-text-primary)' }}>
                {instructor}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span
                className="text-[11px] uppercase tracking-[0.12em] font-medium"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Thời lượng
              </span>
              <span className="font-mono text-[13px] tabular-nums" style={{ color: 'var(--theme-text-primary)' }}>
                {duration}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span
                className="text-[11px] uppercase tracking-[0.12em] font-medium"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Học phần
              </span>
              <span className="font-medium" style={{ color: 'var(--theme-text-primary)' }}>
                {course}
              </span>
            </div>
          </motion.div>
        </footer>
      </section>
    </SlideThemeProvider>
  );
}
