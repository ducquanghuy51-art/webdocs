import { createElement } from 'react';
import {
  SlideNarrativeHookTemplate,
  slideNarrativeHookSampleProps,
  buildSlideNarrativeHookMdx,
  buildSlideNarrativeHookJsx,
  type SlideNarrativeHookTemplateProps,
} from './SlideNarrativeHookTemplate';

export { narrativeHookMeta } from './meta';
export {
  SlideNarrativeHookTemplate,
  slideNarrativeHookSampleProps,
  buildSlideNarrativeHookMdx,
  buildSlideNarrativeHookJsx,
  type SlideNarrativeHookTemplateProps,
} from './SlideNarrativeHookTemplate';

export type NarrativeHookEditorialProps = SlideNarrativeHookTemplateProps;
export type NarrativeHookKineticProps = SlideNarrativeHookTemplateProps;
export type NarrativeHookBlueprintProps = SlideNarrativeHookTemplateProps;

export const narrativeHookEditorialSampleProps = slideNarrativeHookSampleProps;
export const narrativeHookKineticSampleProps = slideNarrativeHookSampleProps;
export const narrativeHookBlueprintSampleProps = slideNarrativeHookSampleProps;

export const buildNarrativeHookEditorialMdx = buildSlideNarrativeHookMdx;
export const buildNarrativeHookEditorialJsx = buildSlideNarrativeHookJsx;
export const buildNarrativeHookKineticMdx = buildSlideNarrativeHookMdx;
export const buildNarrativeHookKineticJsx = buildSlideNarrativeHookJsx;
export const buildNarrativeHookBlueprintMdx = buildSlideNarrativeHookMdx;
export const buildNarrativeHookBlueprintJsx = buildSlideNarrativeHookJsx;

export function NarrativeHookEditorial(props: NarrativeHookEditorialProps) {
  return createElement(SlideNarrativeHookTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function NarrativeHookKinetic(props: NarrativeHookKineticProps) {
  return createElement(SlideNarrativeHookTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function NarrativeHookBlueprint(props: NarrativeHookBlueprintProps) {
  return createElement(SlideNarrativeHookTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
