import { createElement } from 'react';
import {
  SlideCodeWalkthroughTemplate,
  slideCodeWalkthroughSampleProps,
  buildSlideCodeWalkthroughMdx,
  buildSlideCodeWalkthroughJsx,
  type SlideCodeWalkthroughTemplateProps,
} from './SlideCodeWalkthroughTemplate';

export { codeWalkthroughMeta } from './meta';
export {
  SlideCodeWalkthroughTemplate,
  slideCodeWalkthroughSampleProps,
  buildSlideCodeWalkthroughMdx,
  buildSlideCodeWalkthroughJsx,
  type SlideCodeWalkthroughTemplateProps,
} from './SlideCodeWalkthroughTemplate';

export type CodeWalkthroughEditorialProps = SlideCodeWalkthroughTemplateProps;
export type CodeWalkthroughKineticProps = SlideCodeWalkthroughTemplateProps;
export type CodeWalkthroughBlueprintProps = SlideCodeWalkthroughTemplateProps;

export const codeWalkthroughEditorialSampleProps = slideCodeWalkthroughSampleProps;
export const codeWalkthroughKineticSampleProps = slideCodeWalkthroughSampleProps;
export const codeWalkthroughBlueprintSampleProps = slideCodeWalkthroughSampleProps;

export const buildCodeWalkthroughEditorialMdx = buildSlideCodeWalkthroughMdx;
export const buildCodeWalkthroughEditorialJsx = buildSlideCodeWalkthroughJsx;
export const buildCodeWalkthroughKineticMdx = buildSlideCodeWalkthroughMdx;
export const buildCodeWalkthroughKineticJsx = buildSlideCodeWalkthroughJsx;
export const buildCodeWalkthroughBlueprintMdx = buildSlideCodeWalkthroughMdx;
export const buildCodeWalkthroughBlueprintJsx = buildSlideCodeWalkthroughJsx;

export function CodeWalkthroughEditorial(props: CodeWalkthroughEditorialProps) {
  return createElement(SlideCodeWalkthroughTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function CodeWalkthroughKinetic(props: CodeWalkthroughKineticProps) {
  return createElement(SlideCodeWalkthroughTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function CodeWalkthroughBlueprint(props: CodeWalkthroughBlueprintProps) {
  return createElement(SlideCodeWalkthroughTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
