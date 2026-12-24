import { createElement } from 'react';
import {
  SlideDataStoryChartTemplate,
  slideDataStoryChartSampleProps,
  buildSlideDataStoryChartMdx,
  buildSlideDataStoryChartJsx,
  type SlideDataStoryChartTemplateProps,
} from './SlideDataStoryChartTemplate';

export { dataStoryChartMeta } from './meta';
export {
  SlideDataStoryChartTemplate,
  slideDataStoryChartSampleProps,
  buildSlideDataStoryChartMdx,
  buildSlideDataStoryChartJsx,
  type SlideDataStoryChartTemplateProps,
} from './SlideDataStoryChartTemplate';

export type DataStoryChartEditorialProps = SlideDataStoryChartTemplateProps;
export type DataStoryChartKineticProps = SlideDataStoryChartTemplateProps;
export type DataStoryChartBlueprintProps = SlideDataStoryChartTemplateProps;

export const dataStoryChartEditorialSampleProps = slideDataStoryChartSampleProps;
export const dataStoryChartKineticSampleProps = slideDataStoryChartSampleProps;
export const dataStoryChartBlueprintSampleProps = slideDataStoryChartSampleProps;

export const buildDataStoryChartEditorialMdx = buildSlideDataStoryChartMdx;
export const buildDataStoryChartEditorialJsx = buildSlideDataStoryChartJsx;
export const buildDataStoryChartKineticMdx = buildSlideDataStoryChartMdx;
export const buildDataStoryChartKineticJsx = buildSlideDataStoryChartJsx;
export const buildDataStoryChartBlueprintMdx = buildSlideDataStoryChartMdx;
export const buildDataStoryChartBlueprintJsx = buildSlideDataStoryChartJsx;

export function DataStoryChartEditorial(props: DataStoryChartEditorialProps) {
  return createElement(SlideDataStoryChartTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function DataStoryChartKinetic(props: DataStoryChartKineticProps) {
  return createElement(SlideDataStoryChartTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function DataStoryChartBlueprint(props: DataStoryChartBlueprintProps) {
  return createElement(SlideDataStoryChartTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
