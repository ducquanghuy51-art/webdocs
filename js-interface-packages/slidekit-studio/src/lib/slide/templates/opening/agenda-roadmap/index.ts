import { createElement } from 'react';
import { SlideAgendaRoadmapTemplate, type SlideAgendaRoadmapTemplateProps } from './SlideAgendaRoadmapTemplate';

export { agendaRoadmapMeta } from './meta';
export { agendaRoadmapProfile, buildSlideAgendaRoadmapMdx, buildSlideAgendaRoadmapJsx } from './profile';
export { agendaRoadmapSamples } from './samples';
export { SlideAgendaRoadmapTemplate, type SlideAgendaRoadmapTemplateProps } from './SlideAgendaRoadmapTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function AgendaRoadmapEditorial(props: SlideAgendaRoadmapTemplateProps) {
  return createElement(SlideAgendaRoadmapTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function AgendaRoadmapKinetic(props: SlideAgendaRoadmapTemplateProps) {
  return createElement(SlideAgendaRoadmapTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function AgendaRoadmapBlueprint(props: SlideAgendaRoadmapTemplateProps) {
  return createElement(SlideAgendaRoadmapTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
