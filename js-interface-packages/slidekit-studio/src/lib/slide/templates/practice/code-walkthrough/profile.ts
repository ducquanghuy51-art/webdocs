import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { codeWalkthroughSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'code-walkthrough'>;

export const buildSlideCodeWalkthroughMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideCodeWalkthroughTemplate', props.title, { ...props });

export const buildSlideCodeWalkthroughJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideCodeWalkthroughTemplate', 'CodeWalkthroughSlide', { ...props });

export const codeWalkthroughProfile: TemplateProfile<'slide', 'code-walkthrough'> = {
  id: 'code-walkthrough',
  medium: 'slide',
  purposeVi: 'Người học đọc được đoạn mã bằng cách nối từng ý với đúng dòng.',
  rules: {
    steps: ({ codeNotes }) => codeNotes.length + 1,
    firstStepVi: 'Toàn bộ mã.',
    lastStepVi: 'Đủ các ý giải thích.',
    reducedMotion: 'all-steps',
  },
  fields: {
    code: 'Mã nguồn, giữ nguyên thụt đầu dòng.',
    language: 'Ngôn ngữ để tô cú pháp.',
    codeNotes: 'Mỗi ý: lines (ví dụ 2-4), title, detail.',
    filename: 'Tên tệp trên đầu khối mã.',
    complexityNote: 'Một câu về độ phức tạp.',
  },
  capacity: {
    title: { characters: { min: 9, ideal: 23, max: 37 } },
    subtitle: { characters: { min: 0, ideal: 49, max: 49 } },
    code: { lines: { min: 0, ideal: 9, max: 13 } },
    codeNotes: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 11, ideal: 40, max: 46 } },
    complexityNote: { characters: { min: 0, ideal: 31, max: 31 } },
  },
  overflow: { strategy: 'condense', noteVi: 'Mã dài thì giảm cỡ chữ mã; quá 16 dòng hoặc 4 ý thì tách slide.' },
  focalPoint: { field: 'code', reasonVi: 'Mã nguồn chiếm phần rộng; dòng đang nói được tô nhấn.' },
  layout: 'split',
  samples,
  docs: {
    mdx: buildSlideCodeWalkthroughMdx(samples.typical),
    jsx: buildSlideCodeWalkthroughJsx(samples.typical),
  },
};
