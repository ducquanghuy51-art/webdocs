import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { intuitionAnalogySamples as samples } from './samples';

type Props = TemplateProps<'slide', 'intuition-analogy'>;

export const buildSlideIntuitionAnalogyMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideIntuitionAnalogyTemplate', props.title, { ...props });

export const buildSlideIntuitionAnalogyJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideIntuitionAnalogyTemplate', 'IntuitionAnalogySlide', { ...props });

export const intuitionAnalogyProfile: TemplateProfile<'slide', 'intuition-analogy'> = {
  id: 'intuition-analogy',
  medium: 'slide',
  purposeVi: 'Người học nối được khái niệm chính thức với một hình ảnh đã quen.',
  rules: {
    steps: ({ mappings }) => (mappings?.length ? 3 : 2),
    firstStepVi: 'Hình ảnh trực giác.',
    lastStepVi: 'Đủ hình ảnh, khái niệm và đối chiếu từng ý.',
    reducedMotion: 'all-steps',
  },
  fields: {
    analogy: 'Hình ảnh đời thường: title và detail, hoặc một câu.',
    concept: 'Khái niệm chính thức tương ứng.',
    formulaLatex: 'Công thức của khái niệm.',
    mappings: 'Đối chiếu từng ý: intuition và concept.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 39 } },
    subtitle: { characters: { min: 10, ideal: 60, max: 67 } },
    analogy: { characters: { min: 8, ideal: 141, max: 141 } },
    concept: { characters: { min: 31, ideal: 65, max: 65 } },
    mappings: { items: { min: 1, ideal: 3, max: 3 }, characters: { min: 6, ideal: 32, max: 32 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và cỡ chữ; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'concept', reasonVi: 'Khối có vạch nhấn là đích đến của phép so sánh.' },
  layout: 'split',
  samples,
  docs: {
    mdx: buildSlideIntuitionAnalogyMdx(samples.typical),
    jsx: buildSlideIntuitionAnalogyJsx(samples.typical),
  },
};
