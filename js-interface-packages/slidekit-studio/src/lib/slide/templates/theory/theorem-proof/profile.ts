import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { theoremProofSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'theorem-proof'>;

export const buildSlideTheoremProofMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideTheoremProofTemplate', props.title, { ...props });

export const buildSlideTheoremProofJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideTheoremProofTemplate', 'TheoremProofSlide', { ...props });

export const theoremProofProfile: TemplateProfile<'slide', 'theorem-proof'> = {
  id: 'theorem-proof',
  medium: 'slide',
  purposeVi: 'Người học phát biểu được định lý và theo được từng bước chứng minh.',
  rules: {
    steps: ({ proofSteps }) => 1 + proofSteps.length,
    firstStepVi: 'Phát biểu định lý.',
    lastStepVi: 'Đủ các bước và dấu kết thúc chứng minh.',
    reducedMotion: 'all-steps',
  },
  fields: {
    theoremLabel: 'Loại và số, ví dụ Định lý 2.1.',
    statement: 'Phát biểu định lý.',
    formulaLatex: 'Công thức kết luận.',
    proofSteps: 'Mỗi bước: title, latex, detail hoặc một câu.',
    marginNotes: 'Ghi chú bên lề: title, detail, latex.',
    fastGeoPreset: 'Hình hình học có sẵn.',
    fastGeoStepIndex: 'Bước dựng hình.',
  },
  capacity: {
    subtitle: { characters: { min: 4, ideal: 40, max: 60 } },
    theoremLabel: { characters: { min: 4, ideal: 11, max: 12 } },
    title: { characters: { min: 4, ideal: 32, max: 42 } },
    statement: { characters: { min: 10, ideal: 110, max: 155 } },
    proofSteps: { items: { min: 1, ideal: 3, max: 5 }, characters: { min: 10, ideal: 57, max: 57 } },
    marginNotes: { items: { min: 1, ideal: 2, max: 2 }, characters: { min: 10, ideal: 39, max: 39 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và cỡ chữ; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'statement', reasonVi: 'Phát biểu định lý nằm trong khối có vạch nhấn.' },
  layout: 'focus',
  samples,
  docs: {
    mdx: buildSlideTheoremProofMdx(samples.typical),
    jsx: buildSlideTheoremProofJsx(samples.typical),
  },
};
