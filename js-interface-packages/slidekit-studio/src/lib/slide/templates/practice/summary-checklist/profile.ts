import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { summaryChecklistSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'summary-checklist'>;

export const buildSlideSummaryChecklistMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideSummaryChecklistTemplate', props.title, { ...props });

export const buildSlideSummaryChecklistJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideSummaryChecklistTemplate', 'SummaryChecklistSlide', { ...props });

export const summaryChecklistProfile: TemplateProfile<'slide', 'summary-checklist'> = {
  id: 'summary-checklist',
  medium: 'slide',
  purposeVi: 'Người học tự kiểm mình đã nắm những gì và biết việc tiếp theo.',
  rules: {
    steps: ({ checklist }) => checklist.length,
    firstStepVi: 'Ý đầu tiên và việc cần làm.',
    lastStepVi: 'Đủ danh sách.',
    reducedMotion: 'all-steps',
  },
  fields: {
    checklist: 'Mỗi ý: title và detail, hoặc một câu.',
    nextAction: 'Việc làm ngay sau buổi học.',
    nextLesson: 'Tên bài sau.',
    reading: 'Tài liệu đọc thêm.',
  },
  capacity: {
    title: { characters: { min: 0, ideal: 32, max: 38 } },
    subtitle: { characters: { min: 0, ideal: 55, max: 70 } },
    checklist: { items: { min: 0, ideal: 3, max: 5 }, characters: { min: 19, ideal: 50, max: 52 } },
    nextAction: { characters: { min: 0, ideal: 30, max: 30 } },
    nextLesson: { characters: { min: 0, ideal: 23, max: 23 } },
    reading: { characters: { min: 0, ideal: 32, max: 35 } },
  },
  overflow: { strategy: 'condense', noteVi: 'Năm ý thì thu khoảng cách; nhiều hơn thì tách slide.' },
  focalPoint: { field: 'nextAction', reasonVi: 'Khối có vạch nhấn là việc người học làm tiếp.' },
  layout: 'split',
  samples,
  docs: {
    mdx: buildSlideSummaryChecklistMdx(samples.typical),
    jsx: buildSlideSummaryChecklistJsx(samples.typical),
  },
};
