import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { keyTakeawayQuoteSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'key-takeaway-quote'>;

export const buildSlideKeyTakeawayQuoteMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideKeyTakeawayQuoteTemplate', props.author ?? 'Câu cần nhớ', { ...props });

export const buildSlideKeyTakeawayQuoteJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideKeyTakeawayQuoteTemplate', 'QuoteSlide', { ...props });

export const keyTakeawayQuoteProfile: TemplateProfile<'slide', 'key-takeaway-quote'> = {
  id: 'key-takeaway-quote',
  medium: 'slide',
  purposeVi: 'Người học mang về đúng một phát biểu và biết vì sao nó quan trọng.',
  rules: {
    steps: ({ context }) => (context ? 2 : 1),
    firstStepVi: 'Câu cần nhớ và tác giả.',
    lastStepVi: 'Thêm ý nghĩa trong bài học.',
    reducedMotion: 'all-steps',
  },
  fields: {
    quote: 'Câu cần nhớ.',
    author: 'Người phát biểu.',
    context: 'Ý nghĩa của câu trong bài học.',
  },
  capacity: {
    quote: { characters: { min: 10, ideal: 110, max: 221 } },
    author: { characters: { min: 3, ideal: 30, max: 60 } },
    context: { characters: { min: 10, ideal: 100, max: 119 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Câu dài thì chữ nhỏ dần; vượt sức chứa thì báo lỗi.',
  },
  focalPoint: { field: 'quote', reasonVi: 'Câu cần nhớ chiếm gần cả slide.' },
  layout: 'focus',
  samples,
  docs: {
    mdx: buildSlideKeyTakeawayQuoteMdx(samples.typical),
    jsx: buildSlideKeyTakeawayQuoteJsx(samples.typical),
  },
};
