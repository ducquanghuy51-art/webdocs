import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { workedExampleSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'worked-example'>;

export const buildSlideWorkedExampleMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideWorkedExampleTemplate', props.title, { ...props });

export const buildSlideWorkedExampleJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideWorkedExampleTemplate', 'WorkedExampleSlide', { ...props });

export const workedExampleProfile: TemplateProfile<'slide', 'worked-example'> = {
  id: 'worked-example',
  medium: 'slide',
  purposeVi: 'Người học thấy một bài được giải trọn vẹn để làm theo.',
  rules: {
    steps: ({ steps }) => (steps?.length ?? 0) + 2,
    firstStepVi: 'Đề bài.',
    lastStepVi: 'Đủ lời giải và đáp số.',
    reducedMotion: 'all-steps',
  },
  fields: {
    problem: 'Đề bài.',
    answer: 'Đáp số.',
    steps: 'Mỗi bước: title, detail, latex.',
    givenLatex: 'Dữ kiện viết bằng công thức.',
    strategy: 'Hướng giải: title và detail, hoặc một câu.',
    insight: 'Điều rút ra sau bài.',
    fastCalcExpression: 'Biểu thức theo x để fastcalc tính miền và tích phân.',
  },
  capacity: {
    title: { characters: { min: 15, ideal: 28, max: 50 } },
    subtitle: { characters: { min: 0, ideal: 55, max: 70 } },
    problem: { characters: { min: 0, ideal: 109, max: 109 } },
    answer: { characters: { min: 0, ideal: 4, max: 4 } },
    steps: { items: { min: 0, ideal: 3, max: 4 }, characters: { min: 0, ideal: 15, max: 23 } },
    strategy: { characters: { min: 0, ideal: 68, max: 68 } },
    insight: { characters: { min: 0, ideal: 55, max: 72 } },
  },
  overflow: { strategy: 'condense', noteVi: 'Đề dài hoặc bốn bước thì thu cỡ chữ; hơn nữa thì tách bài.' },
  focalPoint: { field: 'answer', reasonVi: 'Khối có vạch nhấn là đáp số.' },
  layout: 'split',
  samples,
  docs: {
    mdx: buildSlideWorkedExampleMdx(samples.typical),
    jsx: buildSlideWorkedExampleJsx(samples.typical),
  },
};
