import { createElement } from 'react';
import {
  SlideAgendaRoadmapTemplate,
  slideAgendaRoadmapSampleProps,
  buildSlideAgendaRoadmapMdx,
  buildSlideAgendaRoadmapJsx,
  type SlideAgendaRoadmapTemplateProps,
} from './SlideAgendaRoadmapTemplate';

export { agendaRoadmapMeta } from './meta';
export {
  SlideAgendaRoadmapTemplate,
  slideAgendaRoadmapSampleProps,
  buildSlideAgendaRoadmapMdx,
  buildSlideAgendaRoadmapJsx,
  type SlideAgendaRoadmapTemplateProps,
} from './SlideAgendaRoadmapTemplate';

export type AgendaRoadmapEditorialProps = SlideAgendaRoadmapTemplateProps;
export type AgendaRoadmapKineticProps = SlideAgendaRoadmapTemplateProps;
export type AgendaRoadmapBlueprintProps = SlideAgendaRoadmapTemplateProps;

export const agendaRoadmapEditorialSampleProps = slideAgendaRoadmapSampleProps;
export const agendaRoadmapKineticSampleProps = slideAgendaRoadmapSampleProps;
export const agendaRoadmapBlueprintSampleProps = slideAgendaRoadmapSampleProps;

export const buildAgendaRoadmapEditorialMdx = buildSlideAgendaRoadmapMdx;
export const buildAgendaRoadmapEditorialJsx = buildSlideAgendaRoadmapJsx;
export const buildAgendaRoadmapKineticMdx = buildSlideAgendaRoadmapMdx;
export const buildAgendaRoadmapKineticJsx = buildSlideAgendaRoadmapJsx;
export const buildAgendaRoadmapBlueprintMdx = buildSlideAgendaRoadmapMdx;
export const buildAgendaRoadmapBlueprintJsx = buildSlideAgendaRoadmapJsx;

export function AgendaRoadmapEditorial(props: AgendaRoadmapEditorialProps) {
  return createElement(SlideAgendaRoadmapTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function AgendaRoadmapKinetic(props: AgendaRoadmapKineticProps) {
  return createElement(SlideAgendaRoadmapTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function AgendaRoadmapBlueprint(props: AgendaRoadmapBlueprintProps) {
  return createElement(SlideAgendaRoadmapTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
