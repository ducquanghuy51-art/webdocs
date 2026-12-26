import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { chemistryReactionSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'chemistry-reaction'>;

export const buildSlideChemistryReactionMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideChemistryReactionTemplate', props.title, { ...props });

export const buildSlideChemistryReactionJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideChemistryReactionTemplate', 'PeroxideDecomposition', { ...props });

export const chemistryReactionProfile: TemplateProfile<'slide', 'chemistry-reaction'> = {
  id: 'chemistry-reaction',
  medium: 'slide',
  purposeVi: 'Người học liên hệ được phương trình phản ứng với năng lượng hoạt hóa và biến thiên enthalpy.',
  rules: {
    steps: ({ mechanismSteps }) => 1 + (mechanismSteps?.length ? 1 : 0),
    firstStepVi: 'Phương trình và giản đồ năng lượng.',
    lastStepVi: 'Thêm cơ chế phản ứng.',
    reducedMotion: 'all-steps',
  },
  fields: {
    formulaLatex: 'Phương trình đã cân bằng.',
    energyProfile: 'Số liệu giản đồ năng lượng; Ea tính từ mức chất đầu.',
    conditions: 'Điều kiện phản ứng.',
    mechanismSteps: 'Các giai đoạn của cơ chế.',
  },
  capacity: {
    title: { characters: { min: 12, ideal: 30, max: 46 } },
    subtitle: { characters: { min: 0, ideal: 40, max: 66 } },
    conditions: { items: { min: 1, ideal: 1, max: 2 }, characters: { min: 4, ideal: 30, max: 45 } },
    mechanismSteps: { items: { min: 1, ideal: 2, max: 3 }, characters: { min: 1, ideal: 24, max: 32 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Phương trình tự co theo bề rộng; nội dung cao hơn khung thì thu cả phần thân.',
  },
  focalPoint: { field: 'energyProfile', reasonVi: 'Giản đồ cho thấy cùng lúc Ea, ΔH và tác dụng của xúc tác.' },
  layout: 'split',
  samples,
  docs: { mdx: buildSlideChemistryReactionMdx(samples.typical), jsx: buildSlideChemistryReactionJsx(samples.typical) },
};
