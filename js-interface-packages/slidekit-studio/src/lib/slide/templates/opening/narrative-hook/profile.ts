import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { narrativeHookSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'narrative-hook'>;

export const buildSlideNarrativeHookMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideNarrativeHookTemplate', props.title, { ...props });

export const buildSlideNarrativeHookJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideNarrativeHookTemplate', 'NarrativeHookSlide', { ...props });

export const narrativeHookProfile: TemplateProfile<'slide', 'narrative-hook'> = {
  id: 'narrative-hook',
  medium: 'slide',
  purposeVi: 'Người học mang theo một câu hỏi cụ thể, trái trực giác, trước khi vào lý thuyết.',
  rules: {
    steps: ({ statistic }) => (statistic ? 2 : 1),
    firstStepVi: 'Tên tình huống và câu hỏi.',
    lastStepVi: 'Thêm con số làm câu hỏi đáng hỏi.',
    reducedMotion: 'all-steps',
  },
  fields: {
    question: 'Câu hỏi dẫn dắt, hiểu được khi chưa học bài.',
    lead: 'Một câu bối cảnh.',
    statistic: 'Con số gây chú ý: value, unit, label, detail.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 24, max: 48 } },
    subtitle: { characters: { min: 10, ideal: 40, max: 60 } },
    question: { characters: { min: 12, ideal: 80, max: 130 } },
    lead: { characters: { min: 20, ideal: 80, max: 104 } },
    statistic: { characters: { min: 1, ideal: 48, max: 52 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu cỡ chữ và khoảng cách; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'question', reasonVi: 'Câu hỏi cỡ lớn là thứ người học mang theo suốt bài.' },
  layout: 'focus',
  samples,
  docs: {
    mdx: buildSlideNarrativeHookMdx(samples.typical),
    jsx: buildSlideNarrativeHookJsx(samples.typical),
  },
};
