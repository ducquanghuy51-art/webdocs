import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { closingQaSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'closing-qa'>;

export const buildSlideClosingQaMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideClosingQaTemplate', props.title, { ...props });

export const buildSlideClosingQaJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideClosingQaTemplate', 'ClosingQaSlide', { ...props });

export const closingQaProfile: TemplateProfile<'slide', 'closing-qa'> = {
  id: 'closing-qa',
  medium: 'slide',
  purposeVi: 'Khép bài bằng một thông điệp và mở thảo luận.',
  rules: {
    steps: ({ questions }) => questions.length + 1,
    firstStepVi: 'Thông điệp và người giảng.',
    lastStepVi: 'Đủ câu hỏi.',
    reducedMotion: 'all-steps',
  },
  fields: {
    questions: 'Mỗi câu: question, hint, badge; hoặc một câu.',
    lead: 'Thông điệp đọng lại.',
    instructor: 'Tên người giảng.',
    instructorRole: 'Đơn vị, vai trò.',
    contact: 'Cách liên hệ.',
  },
  capacity: {
    title: { characters: { min: 10, ideal: 28, max: 29 } },
    subtitle: { characters: { min: 0, ideal: 55, max: 70 } },
    questions: { items: { min: 1, ideal: 2, max: 3 }, characters: { min: 20, ideal: 55, max: 72 } },
    lead: { characters: { min: 0, ideal: 60, max: 85 } },
    instructor: { characters: { min: 0, ideal: 20, max: 29 } },
    instructorRole: { characters: { min: 0, ideal: 28, max: 28 } },
    contact: { characters: { min: 0, ideal: 30, max: 36 } },
  },
  overflow: { strategy: 'condense', noteVi: 'Ba câu dài thì thu cỡ chữ; nhiều hơn thì chọn lại câu.' },
  focalPoint: { field: 'lead', reasonVi: 'Thông điệp cỡ lớn là điều cuối cùng cần nhớ.' },
  layout: 'split',
  samples,
  docs: {
    mdx: buildSlideClosingQaMdx(samples.typical),
    jsx: buildSlideClosingQaJsx(samples.typical),
  },
};
