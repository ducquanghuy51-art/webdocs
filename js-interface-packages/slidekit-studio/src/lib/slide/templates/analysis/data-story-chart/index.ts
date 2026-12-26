import { createElement } from 'react';
import { SlideDataStoryChartTemplate, type SlideDataStoryChartTemplateProps } from './SlideDataStoryChartTemplate';

export { dataStoryChartMeta } from './meta';
export { dataStoryChartProfile, buildSlideDataStoryChartMdx, buildSlideDataStoryChartJsx } from './profile';
export { dataStoryChartSamples } from './samples';
export { SlideDataStoryChartTemplate, type SlideDataStoryChartTemplateProps } from './SlideDataStoryChartTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function DataStoryChartEditorial(props: SlideDataStoryChartTemplateProps) {
  return createElement(SlideDataStoryChartTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function DataStoryChartKinetic(props: SlideDataStoryChartTemplateProps) {
  return createElement(SlideDataStoryChartTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function DataStoryChartBlueprint(props: SlideDataStoryChartTemplateProps) {
  return createElement(SlideDataStoryChartTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
