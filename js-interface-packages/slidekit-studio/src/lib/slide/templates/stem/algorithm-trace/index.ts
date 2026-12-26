import { createElement } from 'react';
import { SlideAlgorithmTraceTemplate, type SlideAlgorithmTraceTemplateProps } from './SlideAlgorithmTraceTemplate';

export { algorithmTraceMeta } from './meta';
export { algorithmTraceProfile, buildSlideAlgorithmTraceMdx, buildSlideAlgorithmTraceJsx } from './profile';
export { algorithmTraceSamples } from './samples';
export { SlideAlgorithmTraceTemplate, type SlideAlgorithmTraceTemplateProps } from './SlideAlgorithmTraceTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function AlgorithmTraceEditorial(props: SlideAlgorithmTraceTemplateProps) {
  return createElement(SlideAlgorithmTraceTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function AlgorithmTraceKinetic(props: SlideAlgorithmTraceTemplateProps) {
  return createElement(SlideAlgorithmTraceTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function AlgorithmTraceBlueprint(props: SlideAlgorithmTraceTemplateProps) {
  return createElement(SlideAlgorithmTraceTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
