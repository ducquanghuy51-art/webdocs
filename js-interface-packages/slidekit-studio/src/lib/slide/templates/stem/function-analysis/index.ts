import { createElement } from 'react';
import {
  SlideFunctionAnalysisTemplate,
  slideFunctionAnalysisSampleProps,
  buildSlideFunctionAnalysisMdx,
  buildSlideFunctionAnalysisJsx,
  type SlideFunctionAnalysisTemplateProps,
} from './SlideFunctionAnalysisTemplate';

export { functionAnalysisMeta } from './meta';
export {
  SlideFunctionAnalysisTemplate,
  slideFunctionAnalysisSampleProps,
  buildSlideFunctionAnalysisMdx,
  buildSlideFunctionAnalysisJsx,
  type SlideFunctionAnalysisTemplateProps,
} from './SlideFunctionAnalysisTemplate';

export type FunctionAnalysisEditorialProps = SlideFunctionAnalysisTemplateProps;
export type FunctionAnalysisKineticProps = SlideFunctionAnalysisTemplateProps;
export type FunctionAnalysisBlueprintProps = SlideFunctionAnalysisTemplateProps;

export const functionAnalysisEditorialSampleProps = slideFunctionAnalysisSampleProps;
export const functionAnalysisKineticSampleProps = slideFunctionAnalysisSampleProps;
export const functionAnalysisBlueprintSampleProps = slideFunctionAnalysisSampleProps;

export const buildFunctionAnalysisEditorialMdx = buildSlideFunctionAnalysisMdx;
export const buildFunctionAnalysisEditorialJsx = buildSlideFunctionAnalysisJsx;
export const buildFunctionAnalysisKineticMdx = buildSlideFunctionAnalysisMdx;
export const buildFunctionAnalysisKineticJsx = buildSlideFunctionAnalysisJsx;
export const buildFunctionAnalysisBlueprintMdx = buildSlideFunctionAnalysisMdx;
export const buildFunctionAnalysisBlueprintJsx = buildSlideFunctionAnalysisJsx;

export function FunctionAnalysisEditorial(props: FunctionAnalysisEditorialProps) {
  return createElement(SlideFunctionAnalysisTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function FunctionAnalysisKinetic(props: FunctionAnalysisKineticProps) {
  return createElement(SlideFunctionAnalysisTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function FunctionAnalysisBlueprint(props: FunctionAnalysisBlueprintProps) {
  return createElement(SlideFunctionAnalysisTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
