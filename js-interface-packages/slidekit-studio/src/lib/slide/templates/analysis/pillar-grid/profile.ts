import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { pillarGridSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'pillar-grid'>;

export const buildSlidePillarGridMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlidePillarGridTemplate', props.title, { ...props });

export const buildSlidePillarGridJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlidePillarGridTemplate', 'PillarGridSlide', { ...props });

export const pillarGridProfile: TemplateProfile<'slide', 'pillar-grid'> = {
  id: 'pillar-grid',
  medium: 'slide',
  purposeVi: 'Người học kể được các trụ cột ngang hàng và ý chính của từng cột.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Đủ mọi trụ cột.',
    lastStepVi: 'Đủ mọi trụ cột.',
    reducedMotion: 'all-steps',
  },
  fields: {
    pillars: 'Mỗi cột: title, detail, badge, metric; hoặc một câu ngắn.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 32, max: 50 } },
    subtitle: { characters: { min: 10, ideal: 56, max: 68 } },
    pillars: { items: { min: 2, ideal: 3, max: 4 }, characters: { min: 3, ideal: 60, max: 82 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và co nội dung; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'pillars', reasonVi: 'Các cột là nội dung chính; cột có emphasis giữ vạch nhấn một mình.' },
  layout: 'grid',
  samples,
  docs: {
    mdx: buildSlidePillarGridMdx(samples.typical),
    jsx: buildSlidePillarGridJsx(samples.typical),
  },
};
