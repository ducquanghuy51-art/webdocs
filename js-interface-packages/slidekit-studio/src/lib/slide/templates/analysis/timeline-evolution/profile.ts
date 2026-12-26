import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { timelineEvolutionSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'timeline-evolution'>;

export const buildSlideTimelineEvolutionMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideTimelineEvolutionTemplate', props.title, { ...props });

export const buildSlideTimelineEvolutionJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideTimelineEvolutionTemplate', 'TimelineEvolutionSlide', { ...props });

export const timelineEvolutionProfile: TemplateProfile<'slide', 'timeline-evolution'> = {
  id: 'timeline-evolution',
  medium: 'slide',
  purposeVi: 'Người học sắp được các mốc theo thời gian và nói được mỗi mốc thay đổi điều gì.',
  rules: {
    steps: ({ milestones }) => milestones.length + 1,
    firstStepVi: 'Trục thời gian với các mốc mờ.',
    lastStepVi: 'Mọi mốc đã hiện.',
    reducedMotion: 'all-steps',
  },
  fields: {
    milestones: 'Mỗi mốc: time, title, detail.',
  },
  capacity: {
    title: { characters: { min: 6, ideal: 34, max: 54 } },
    subtitle: { characters: { min: 10, ideal: 56, max: 72 } },
    milestones: { items: { min: 2, ideal: 4, max: 6 }, characters: { min: 4, ideal: 40, max: 52 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu khoảng cách và co nội dung; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'milestones', reasonVi: 'Mốc đang nói mang màu nhấn.' },
  layout: 'shell',
  samples,
  docs: {
    mdx: buildSlideTimelineEvolutionMdx(samples.typical),
    jsx: buildSlideTimelineEvolutionJsx(samples.typical),
  },
};
