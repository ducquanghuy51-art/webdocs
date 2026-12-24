import { createElement } from 'react';
import {
  SlideTimelineEvolutionTemplate,
  slideTimelineEvolutionSampleProps,
  buildSlideTimelineEvolutionMdx,
  buildSlideTimelineEvolutionJsx,
  type SlideTimelineEvolutionTemplateProps,
} from './SlideTimelineEvolutionTemplate';

export { timelineEvolutionMeta } from './meta';
export {
  SlideTimelineEvolutionTemplate,
  slideTimelineEvolutionSampleProps,
  buildSlideTimelineEvolutionMdx,
  buildSlideTimelineEvolutionJsx,
  type SlideTimelineEvolutionTemplateProps,
} from './SlideTimelineEvolutionTemplate';

export type TimelineEvolutionEditorialProps = SlideTimelineEvolutionTemplateProps;
export type TimelineEvolutionKineticProps = SlideTimelineEvolutionTemplateProps;
export type TimelineEvolutionBlueprintProps = SlideTimelineEvolutionTemplateProps;

export const timelineEvolutionEditorialSampleProps = slideTimelineEvolutionSampleProps;
export const timelineEvolutionKineticSampleProps = slideTimelineEvolutionSampleProps;
export const timelineEvolutionBlueprintSampleProps = slideTimelineEvolutionSampleProps;

export const buildTimelineEvolutionEditorialMdx = buildSlideTimelineEvolutionMdx;
export const buildTimelineEvolutionEditorialJsx = buildSlideTimelineEvolutionJsx;
export const buildTimelineEvolutionKineticMdx = buildSlideTimelineEvolutionMdx;
export const buildTimelineEvolutionKineticJsx = buildSlideTimelineEvolutionJsx;
export const buildTimelineEvolutionBlueprintMdx = buildSlideTimelineEvolutionMdx;
export const buildTimelineEvolutionBlueprintJsx = buildSlideTimelineEvolutionJsx;

export function TimelineEvolutionEditorial(props: TimelineEvolutionEditorialProps) {
  return createElement(SlideTimelineEvolutionTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function TimelineEvolutionKinetic(props: TimelineEvolutionKineticProps) {
  return createElement(SlideTimelineEvolutionTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function TimelineEvolutionBlueprint(props: TimelineEvolutionBlueprintProps) {
  return createElement(SlideTimelineEvolutionTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
