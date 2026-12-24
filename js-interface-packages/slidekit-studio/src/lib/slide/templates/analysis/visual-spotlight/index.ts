import { createElement } from 'react';
import {
  SlideVisualSpotlightTemplate,
  slideVisualSpotlightSampleProps,
  buildSlideVisualSpotlightMdx,
  buildSlideVisualSpotlightJsx,
  type SlideVisualSpotlightTemplateProps,
} from './SlideVisualSpotlightTemplate';

export { visualSpotlightMeta } from './meta';
export { SpotlightDiagramSvg, type DiagramPalette, type VisualDiagramPreset } from './diagrams';
export {
  SlideVisualSpotlightTemplate,
  slideVisualSpotlightSampleProps,
  buildSlideVisualSpotlightMdx,
  buildSlideVisualSpotlightJsx,
  type SlideVisualSpotlightTemplateProps,
} from './SlideVisualSpotlightTemplate';

export type VisualSpotlightEditorialProps = SlideVisualSpotlightTemplateProps;
export type VisualSpotlightKineticProps = SlideVisualSpotlightTemplateProps;
export type VisualSpotlightBlueprintProps = SlideVisualSpotlightTemplateProps;

export const visualSpotlightEditorialSampleProps = slideVisualSpotlightSampleProps;
export const visualSpotlightKineticSampleProps = slideVisualSpotlightSampleProps;
export const visualSpotlightBlueprintSampleProps = slideVisualSpotlightSampleProps;

export const buildVisualSpotlightEditorialMdx = buildSlideVisualSpotlightMdx;
export const buildVisualSpotlightEditorialJsx = buildSlideVisualSpotlightJsx;
export const buildVisualSpotlightKineticMdx = buildSlideVisualSpotlightMdx;
export const buildVisualSpotlightKineticJsx = buildSlideVisualSpotlightJsx;
export const buildVisualSpotlightBlueprintMdx = buildSlideVisualSpotlightMdx;
export const buildVisualSpotlightBlueprintJsx = buildSlideVisualSpotlightJsx;

export function VisualSpotlightEditorial(props: VisualSpotlightEditorialProps) {
  return createElement(SlideVisualSpotlightTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function VisualSpotlightKinetic(props: VisualSpotlightKineticProps) {
  return createElement(SlideVisualSpotlightTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function VisualSpotlightBlueprint(props: VisualSpotlightBlueprintProps) {
  return createElement(SlideVisualSpotlightTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
