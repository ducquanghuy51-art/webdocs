import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { conceptDefinitionSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'concept-definition'>;

export const buildSlideConceptDefinitionMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideConceptDefinitionTemplate', props.title, { ...props });

export const buildSlideConceptDefinitionJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideConceptDefinitionTemplate', 'LoopInvariantDefinition', { ...props });

export const conceptDefinitionProfile: TemplateProfile<'slide', 'concept-definition'> = {
  id: 'concept-definition',
  medium: 'slide',
  purposeVi: 'Người học phát biểu được khái niệm, đọc được công thức định nghĩa và biết điều kiện áp dụng.',
  rules: {
    steps: ({ formulaLatex, notations, conditions }) =>
      1 + (formulaLatex || notations?.length ? 1 : 0) + (conditions?.length ? 1 : 0),
    firstStepVi: 'Tên khái niệm và phát biểu bằng lời.',
    lastStepVi: 'Đủ phát biểu, công thức, giải thích ký hiệu và điều kiện.',
    reducedMotion: 'all-steps',
  },
  fields: {
    statement: 'Phát biểu khái niệm bằng lời; công thức xen trong câu viết giữa hai dấu $.',
    formulaLatex: 'Công thức định nghĩa, nhân vật chính của slide.',
    equationNumber: 'Số hiệu công thức để nhắc lại ở slide sau.',
    notations: 'Ý nghĩa từng ký hiệu trong công thức.',
    conditions: 'Điều kiện để định nghĩa hoặc công thức dùng được.',
  },
  capacity: {
    title: { characters: { min: 8, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 10, ideal: 40, max: 60 } },
    statement: { characters: { min: 30, ideal: 130, max: 220 } },
    equationNumber: { characters: { min: 3, ideal: 5, max: 6 } },
    notations: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 10, ideal: 30, max: 48 } },
    conditions: { items: { min: 1, ideal: 1, max: 3 }, characters: { min: 20, ideal: 55, max: 75 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Công thức tự co theo bề rộng; nội dung nhiều thì thu khoảng cách; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'formulaLatex', reasonVi: 'Khối duy nhất có vạch nhấn; không có công thức thì phát biểu thay chỗ.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideConceptDefinitionMdx(samples.typical),
    jsx: buildSlideConceptDefinitionJsx(samples.typical),
  },
};
