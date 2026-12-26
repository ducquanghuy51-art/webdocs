import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { chemistryMolecularSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'chemistry-molecular'>;

export const buildSlideChemistryMolecularMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideChemistryMolecularTemplate', props.title, { ...props });

export const buildSlideChemistryMolecularJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideChemistryMolecularTemplate', 'EthanolMolecule', { ...props });

export const chemistryMolecularProfile: TemplateProfile<'slide', 'chemistry-molecular'> = {
  id: 'chemistry-molecular',
  medium: 'slide',
  purposeVi: 'Người học liên hệ được cấu trúc phân tử hoặc nguyên tử với tính chất của chất.',
  rules: {
    steps: ({ insight }) => 1 + (insight ? 1 : 0),
    firstStepVi: 'Công thức, hình và thông số.',
    lastStepVi: 'Thêm nhận xét.',
    reducedMotion: 'all-steps',
  },
  fields: {
    formulaLatex: 'Công thức hóa học.',
    atoms: 'Nguyên tử và vị trí trên hình.',
    bonds: 'Liên kết giữa các nguyên tử.',
    bohrAtom: 'Mô hình Bohr của một nguyên tử.',
    moleculeName: 'Tên chất.',
    geometry: 'Dạng hình học và góc liên kết.',
    properties: 'Thông số hóa lý.',
    insight: 'Nhận xét nối cấu trúc với tính chất.',
  },
  capacity: {
    title: { characters: { min: 12, ideal: 36, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 70 } },
    geometry: { characters: { min: 0, ideal: 40, max: 60 } },
    properties: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 1, ideal: 18, max: 22 } },
    insight: { characters: { min: 10, ideal: 60, max: 80 } },
    atoms: { items: { min: 2, ideal: 4, max: 10 }, characters: { min: 1, ideal: 3, max: 6 } },
    bonds: { items: { min: 1, ideal: 3, max: 9 }, characters: { min: 2, ideal: 4, max: 6 } },
    moleculeName: { characters: { min: 3, ideal: 10, max: 22 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Hình tự vừa bề rộng cột; nhiều thông số thì thu khoảng cách.',
  },
  focalPoint: { field: 'atoms', reasonVi: 'Hình phân tử là thứ để nhìn ra liên kết phân cực.' },
  layout: 'split',
  samples,
  docs: { mdx: buildSlideChemistryMolecularMdx(samples.typical), jsx: buildSlideChemistryMolecularJsx(samples.typical) },
};
