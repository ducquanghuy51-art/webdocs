import { createElement } from 'react';
import {
  SlidePillarGridTemplate,
  slidePillarGridSampleProps,
  buildSlidePillarGridMdx,
  buildSlidePillarGridJsx,
  type SlidePillarGridTemplateProps,
} from './SlidePillarGridTemplate';

export { pillarGridMeta } from './meta';
export {
  SlidePillarGridTemplate,
  slidePillarGridSampleProps,
  buildSlidePillarGridMdx,
  buildSlidePillarGridJsx,
  type SlidePillarGridTemplateProps,
} from './SlidePillarGridTemplate';

export type PillarGridEditorialProps = SlidePillarGridTemplateProps;
export type PillarGridKineticProps = SlidePillarGridTemplateProps;
export type PillarGridBlueprintProps = SlidePillarGridTemplateProps;

export const pillarGridEditorialSampleProps = slidePillarGridSampleProps;
export const pillarGridKineticSampleProps = slidePillarGridSampleProps;
export const pillarGridBlueprintSampleProps = slidePillarGridSampleProps;

export const buildPillarGridEditorialMdx = buildSlidePillarGridMdx;
export const buildPillarGridEditorialJsx = buildSlidePillarGridJsx;
export const buildPillarGridKineticMdx = buildSlidePillarGridMdx;
export const buildPillarGridKineticJsx = buildSlidePillarGridJsx;
export const buildPillarGridBlueprintMdx = buildSlidePillarGridMdx;
export const buildPillarGridBlueprintJsx = buildSlidePillarGridJsx;

export function PillarGridEditorial(props: PillarGridEditorialProps) {
  return createElement(SlidePillarGridTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function PillarGridKinetic(props: PillarGridKineticProps) {
  return createElement(SlidePillarGridTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function PillarGridBlueprint(props: PillarGridBlueprintProps) {
  return createElement(SlidePillarGridTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
