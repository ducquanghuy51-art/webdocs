import { createElement } from 'react';
import { SlideTimelineEvolutionTemplate, type SlideTimelineEvolutionTemplateProps } from './SlideTimelineEvolutionTemplate';

export { timelineEvolutionMeta } from './meta';
export { timelineEvolutionProfile, buildSlideTimelineEvolutionMdx, buildSlideTimelineEvolutionJsx } from './profile';
export { timelineEvolutionSamples } from './samples';
export { SlideTimelineEvolutionTemplate, type SlideTimelineEvolutionTemplateProps } from './SlideTimelineEvolutionTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function TimelineEvolutionEditorial(props: SlideTimelineEvolutionTemplateProps) {
  return createElement(SlideTimelineEvolutionTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function TimelineEvolutionKinetic(props: SlideTimelineEvolutionTemplateProps) {
  return createElement(SlideTimelineEvolutionTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function TimelineEvolutionBlueprint(props: SlideTimelineEvolutionTemplateProps) {
  return createElement(SlideTimelineEvolutionTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
