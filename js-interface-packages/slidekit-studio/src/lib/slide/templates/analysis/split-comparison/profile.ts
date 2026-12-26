import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { splitComparisonSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'split-comparison'>;

export const buildSlideSplitComparisonMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideSplitComparisonTemplate', props.title, { ...props });

export const buildSlideSplitComparisonJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideSplitComparisonTemplate', 'SplitComparisonSlide', { ...props });

export const splitComparisonProfile: TemplateProfile<'slide', 'split-comparison'> = {
  id: 'split-comparison',
  medium: 'slide',
  purposeVi: 'Người học đối chiếu được hai phương án theo từng tiêu chí và nêu được khi nào chọn bên nào.',
  rules: {
    steps: ({ verdict }) => (verdict ? 2 : 1),
    firstStepVi: 'Hai phương án và toàn bộ bảng đối chiếu.',
    lastStepVi: 'Thêm kết luận.',
    reducedMotion: 'all-steps',
  },
  fields: {
    left: 'Phương án trái: title, detail.',
    right: 'Phương án phải: title, detail.',
    rows: 'Mỗi hàng: criterion, left, right.',
    verdict: 'Kết luận rút ra từ bảng.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 34, max: 56 } },
    subtitle: { characters: { min: 10, ideal: 44, max: 72 } },
    left: { characters: { min: 3, ideal: 30, max: 44 } },
    right: { characters: { min: 3, ideal: 30, max: 42 } },
    rows: { items: { min: 2, ideal: 3, max: 5 }, characters: { min: 4, ideal: 36, max: 44 } },
    verdict: { characters: { min: 20, ideal: 70, max: 90 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và co nội dung; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'rows', reasonVi: 'Bảng đối chiếu là khối duy nhất có vạch nhấn.' },
  layout: 'split',
  samples,
  docs: {
    mdx: buildSlideSplitComparisonMdx(samples.typical),
    jsx: buildSlideSplitComparisonJsx(samples.typical),
  },
};
