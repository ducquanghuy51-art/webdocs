import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { lessonIntroSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'lesson-intro'>;

export const buildSlideLessonIntroMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideLessonIntroTemplate', props.title, { ...props });

export const buildSlideLessonIntroJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideLessonIntroTemplate', 'LessonIntroSlide', { ...props });

export const lessonIntroProfile: TemplateProfile<'slide', 'lesson-intro'> = {
  id: 'lesson-intro',
  medium: 'slide',
  purposeVi: 'Người học biết đang ở bài nào và học xong phải làm được những gì.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Tên bài, thông tin buổi học và mục tiêu.',
    lastStepVi: 'Như bước đầu.',
    reducedMotion: 'all-steps',
  },
  fields: {
    objectives: 'Mục tiêu bài học, mỗi mục một việc làm được.',
    courseLabel: 'Môn học, lớp.',
    lessonNumber: 'Số bài, ghi cả chữ như "Bài 1".',
    instructor: 'Người hoặc tổ giảng.',
    durationLabel: 'Thời lượng, ghi sẵn đơn vị.',
    subject: 'Lĩnh vực.',
    level: 'Trình độ của buổi học.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 28, max: 56 } },
    subtitle: { characters: { min: 10, ideal: 40, max: 64 } },
    objectives: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 20, ideal: 45, max: 70 } },
    courseLabel: { characters: { min: 2, ideal: 20, max: 24 } },
    lessonNumber: { characters: { min: 1, ideal: 6, max: 7 } },
    subject: { characters: { min: 2, ideal: 14, max: 18 } },
    level: { characters: { min: 2, ideal: 8, max: 9 } },
    instructor: { characters: { min: 2, ideal: 20, max: 32 } },
    durationLabel: { characters: { min: 2, ideal: 16, max: 20 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu cỡ chữ và khoảng cách; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'objectives', reasonVi: 'Khối mục tiêu là khối duy nhất có vạch nhấn; tên bài dẫn mắt bằng cỡ chữ.' },
  layout: 'focus',
  samples,
  docs: {
    mdx: buildSlideLessonIntroMdx(samples.typical),
    jsx: buildSlideLessonIntroJsx(samples.typical),
  },
};
