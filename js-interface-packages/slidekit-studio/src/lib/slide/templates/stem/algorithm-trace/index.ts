import { createElement } from 'react';
import {
  SlideAlgorithmTraceTemplate,
  slideAlgorithmTraceSampleProps,
  buildSlideAlgorithmTraceMdx,
  buildSlideAlgorithmTraceJsx,
  type SlideAlgorithmTraceTemplateProps,
} from './SlideAlgorithmTraceTemplate';

export { algorithmTraceMeta } from './meta';
export {
  SlideAlgorithmTraceTemplate,
  slideAlgorithmTraceSampleProps,
  buildSlideAlgorithmTraceMdx,
  buildSlideAlgorithmTraceJsx,
  type SlideAlgorithmTraceTemplateProps,
} from './SlideAlgorithmTraceTemplate';

export type AlgorithmTraceEditorialProps = SlideAlgorithmTraceTemplateProps;
export type AlgorithmTraceKineticProps = SlideAlgorithmTraceTemplateProps;
export type AlgorithmTraceBlueprintProps = SlideAlgorithmTraceTemplateProps;

export const algorithmTraceEditorialSampleProps = slideAlgorithmTraceSampleProps;
export const algorithmTraceKineticSampleProps = slideAlgorithmTraceSampleProps;
export const algorithmTraceBlueprintSampleProps = slideAlgorithmTraceSampleProps;

export const buildAlgorithmTraceEditorialMdx = buildSlideAlgorithmTraceMdx;
export const buildAlgorithmTraceEditorialJsx = buildSlideAlgorithmTraceJsx;
export const buildAlgorithmTraceKineticMdx = buildSlideAlgorithmTraceMdx;
export const buildAlgorithmTraceKineticJsx = buildSlideAlgorithmTraceJsx;
export const buildAlgorithmTraceBlueprintMdx = buildSlideAlgorithmTraceMdx;
export const buildAlgorithmTraceBlueprintJsx = buildSlideAlgorithmTraceJsx;

export function AlgorithmTraceEditorial(props: AlgorithmTraceEditorialProps) {
  return createElement(SlideAlgorithmTraceTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function AlgorithmTraceKinetic(props: AlgorithmTraceKineticProps) {
  return createElement(SlideAlgorithmTraceTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function AlgorithmTraceBlueprint(props: AlgorithmTraceBlueprintProps) {
  return createElement(SlideAlgorithmTraceTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
