import { createElement } from 'react';
import {
  SlideIntuitionAnalogyTemplate,
  slideIntuitionAnalogySampleProps,
  buildSlideIntuitionAnalogyMdx,
  buildSlideIntuitionAnalogyJsx,
  type SlideIntuitionAnalogyTemplateProps,
} from './SlideIntuitionAnalogyTemplate';

export { intuitionAnalogyMeta } from './meta';
export {
  SlideIntuitionAnalogyTemplate,
  slideIntuitionAnalogySampleProps,
  buildSlideIntuitionAnalogyMdx,
  buildSlideIntuitionAnalogyJsx,
  type SlideIntuitionAnalogyTemplateProps,
} from './SlideIntuitionAnalogyTemplate';

export type IntuitionAnalogyEditorialProps = SlideIntuitionAnalogyTemplateProps;
export type IntuitionAnalogyKineticProps = SlideIntuitionAnalogyTemplateProps;
export type IntuitionAnalogyBlueprintProps = SlideIntuitionAnalogyTemplateProps;

export const intuitionAnalogyEditorialSampleProps = slideIntuitionAnalogySampleProps;
export const intuitionAnalogyKineticSampleProps = slideIntuitionAnalogySampleProps;
export const intuitionAnalogyBlueprintSampleProps = slideIntuitionAnalogySampleProps;

export const buildIntuitionAnalogyEditorialMdx = buildSlideIntuitionAnalogyMdx;
export const buildIntuitionAnalogyEditorialJsx = buildSlideIntuitionAnalogyJsx;
export const buildIntuitionAnalogyKineticMdx = buildSlideIntuitionAnalogyMdx;
export const buildIntuitionAnalogyKineticJsx = buildSlideIntuitionAnalogyJsx;
export const buildIntuitionAnalogyBlueprintMdx = buildSlideIntuitionAnalogyMdx;
export const buildIntuitionAnalogyBlueprintJsx = buildSlideIntuitionAnalogyJsx;

export function IntuitionAnalogyEditorial(props: IntuitionAnalogyEditorialProps) {
  return createElement(SlideIntuitionAnalogyTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function IntuitionAnalogyKinetic(props: IntuitionAnalogyKineticProps) {
  return createElement(SlideIntuitionAnalogyTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function IntuitionAnalogyBlueprint(props: IntuitionAnalogyBlueprintProps) {
  return createElement(SlideIntuitionAnalogyTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
