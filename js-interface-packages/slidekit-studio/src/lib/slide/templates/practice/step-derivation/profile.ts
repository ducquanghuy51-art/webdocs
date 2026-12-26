import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { stepDerivationSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'step-derivation'>;

export const buildSlideStepDerivationMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideStepDerivationTemplate', props.title, { ...props });

export const buildSlideStepDerivationJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideStepDerivationTemplate', 'StepDerivationSlide', { ...props });

export const stepDerivationProfile: TemplateProfile<'slide', 'step-derivation'> = {
  id: 'step-derivation',
  medium: 'slide',
  purposeVi: 'Người học đi theo từng bước biến đổi và thấy vì sao đến được kết luận.',
  rules: {
    steps: ({ steps }) => steps.length + 1,
    firstStepVi: 'Đề bài.',
    lastStepVi: 'Đủ các bước và kết luận.',
    reducedMotion: 'all-steps',
  },
  fields: {
    problem: 'Đề bài hoặc giả thiết.',
    givenLatex: 'Công thức được dùng.',
    steps: 'Mỗi bước: title, detail, latex.',
    conclusion: 'Kết quả cuối.',
    fastCalcExpression: 'Biểu thức theo x để fastcalc tính miền và tích phân.',
  },
  capacity: {
    title: { characters: { min: 17, ideal: 33, max: 37 } },
    subtitle: { characters: { min: 0, ideal: 60, max: 70 } },
    problem: { characters: { min: 0, ideal: 50, max: 50 } },
    steps: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 6, ideal: 28, max: 28 } },
    conclusion: { characters: { min: 0, ideal: 12, max: 12 } },
  },
  overflow: { strategy: 'condense', noteVi: 'Bốn bước thì thu khoảng cách và cỡ chữ; nhiều hơn thì tách slide.' },
  focalPoint: { field: 'conclusion', reasonVi: 'Khối có vạch nhấn là kết quả của cả chuỗi.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideStepDerivationMdx(samples.typical),
    jsx: buildSlideStepDerivationJsx(samples.typical),
  },
};
