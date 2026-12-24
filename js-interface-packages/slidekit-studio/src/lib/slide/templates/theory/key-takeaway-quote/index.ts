import { createElement } from 'react';
import {
  SlideKeyTakeawayQuoteTemplate,
  slideKeyTakeawayQuoteSampleProps,
  buildSlideKeyTakeawayQuoteMdx,
  buildSlideKeyTakeawayQuoteJsx,
  type SlideKeyTakeawayQuoteTemplateProps,
} from './SlideKeyTakeawayQuoteTemplate';

export { keyTakeawayQuoteMeta } from './meta';
export {
  SlideKeyTakeawayQuoteTemplate,
  slideKeyTakeawayQuoteSampleProps,
  buildSlideKeyTakeawayQuoteMdx,
  buildSlideKeyTakeawayQuoteJsx,
  type SlideKeyTakeawayQuoteTemplateProps,
} from './SlideKeyTakeawayQuoteTemplate';

export type KeyTakeawayQuoteEditorialProps = SlideKeyTakeawayQuoteTemplateProps;
export type KeyTakeawayQuoteKineticProps = SlideKeyTakeawayQuoteTemplateProps;
export type KeyTakeawayQuoteBlueprintProps = SlideKeyTakeawayQuoteTemplateProps;

export const keyTakeawayQuoteEditorialSampleProps = slideKeyTakeawayQuoteSampleProps;
export const keyTakeawayQuoteKineticSampleProps = slideKeyTakeawayQuoteSampleProps;
export const keyTakeawayQuoteBlueprintSampleProps = slideKeyTakeawayQuoteSampleProps;

export const buildKeyTakeawayQuoteEditorialMdx = buildSlideKeyTakeawayQuoteMdx;
export const buildKeyTakeawayQuoteEditorialJsx = buildSlideKeyTakeawayQuoteJsx;
export const buildKeyTakeawayQuoteKineticMdx = buildSlideKeyTakeawayQuoteMdx;
export const buildKeyTakeawayQuoteKineticJsx = buildSlideKeyTakeawayQuoteJsx;
export const buildKeyTakeawayQuoteBlueprintMdx = buildSlideKeyTakeawayQuoteMdx;
export const buildKeyTakeawayQuoteBlueprintJsx = buildSlideKeyTakeawayQuoteJsx;

export function KeyTakeawayQuoteEditorial(props: KeyTakeawayQuoteEditorialProps) {
  return createElement(SlideKeyTakeawayQuoteTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function KeyTakeawayQuoteKinetic(props: KeyTakeawayQuoteKineticProps) {
  return createElement(SlideKeyTakeawayQuoteTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function KeyTakeawayQuoteBlueprint(props: KeyTakeawayQuoteBlueprintProps) {
  return createElement(SlideKeyTakeawayQuoteTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
