import type { TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { buildStandardJsxSnippet, buildStandardMdxSnippet } from '../../shared/snippet-helpers';
import { agendaRoadmapSamples as samples } from './samples';

type Props = TemplateProps<'slide', 'agenda-roadmap'>;

export const buildSlideAgendaRoadmapMdx = (props: Props): string =>
  buildStandardMdxSnippet('SlideAgendaRoadmapTemplate', props.title, { ...props });

export const buildSlideAgendaRoadmapJsx = (props: Props): string =>
  buildStandardJsxSnippet('SlideAgendaRoadmapTemplate', 'AgendaRoadmapSlide', { ...props });

export const agendaRoadmapProfile: TemplateProfile<'slide', 'agenda-roadmap'> = {
  id: 'agenda-roadmap',
  medium: 'slide',
  purposeVi: 'Người học thấy bài gồm những chặng nào, theo thứ tự nào và kéo dài bao lâu.',
  rules: {
    steps: () => 1,
    firstStepVi: 'Toàn bộ lộ trình.',
    lastStepVi: 'Như bước đầu.',
    reducedMotion: 'all-steps',
  },
  fields: {
    agenda: 'Các chặng theo thứ tự dạy; nhiều nhất một chặng đặt emphasis.',
    durationLabel: 'Tổng thời lượng.',
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 10, ideal: 40, max: 44 } },
    agenda: { items: { min: 2, ideal: 4, max: 6 }, characters: { min: 4, ideal: 40, max: 52 } },
    durationLabel: { characters: { min: 2, ideal: 24, max: 26 } },
  },
  overflow: {
    strategy: 'condense',
    noteVi: 'Nội dung nhiều thì thu cỡ chữ và khoảng cách; vượt sức chứa thì báo lỗi để tách slide.',
  },
  focalPoint: { field: 'agenda', reasonVi: 'Chặng trọng tâm (nếu có) là chỗ duy nhất mang màu nhấn.' },
  layout: 'grid',
  samples,
  docs: {
    mdx: buildSlideAgendaRoadmapMdx(samples.typical),
    jsx: buildSlideAgendaRoadmapJsx(samples.typical),
  },
};
