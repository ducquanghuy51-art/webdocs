import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { theoremCorollarySamples as samples } from './samples';

type Props = TemplateProps<'slide', 'theorem-corollary-edge'>;

export const buildSlideTheoremCorollaryMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideTheoremCorollaryTemplate', props.title, { ...props });

export const buildSlideTheoremCorollaryJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideTheoremCorollaryTemplate', 'TheoremCorollarySlide', { ...props });

export const theoremCorollaryProfile: TemplateProfile<'slide', 'theorem-corollary-edge'> = {
  id: 'theorem-corollary-edge',
  medium: 'slide',
  purposeVi: 'Người học dùng được hệ quả của định lý và biết khi nào định lý không còn đúng.',
  rules: {
    steps: ({ counterexample }) => (counterexample ? 3 : 2),
    firstStepVi: 'Định lý và điều kiện.',
    lastStepVi: 'Đủ hệ quả và phản ví dụ.',
    reducedMotion: 'all-steps',
  },
  fields: {
    statement: 'Định lý gốc.',
    conditions: 'Giả thiết bắt buộc.',
    corollaries: 'Hệ quả: title và detail, hoặc một câu.',
    counterexample: 'Trường hợp vi phạm giả thiết.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 39 } },
    subtitle: { characters: { min: 10, ideal: 45, max: 45 } },
    statement: { characters: { min: 10, ideal: 110, max: 115 } },
    conditions: { items: { min: 1, ideal: 2, max: 3 }, characters: { min: 8, ideal: 40, max: 48 } },
    corollaries: { items: { min: 1, ideal: 2, max: 4 }, characters: { min: 31, ideal: 35, max: 36 } },
    counterexample: { characters: { min: 8, ideal: 56, max: 56 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và cỡ chữ; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'statement', reasonVi: 'Định lý gốc nằm trong khối có vạch nhấn.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideTheoremCorollaryMdx(samples.typical),
    jsx: buildSlideTheoremCorollaryJsx(samples.typical),
  },
};
