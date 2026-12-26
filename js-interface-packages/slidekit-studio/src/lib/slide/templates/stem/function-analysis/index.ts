import { createElement } from 'react';
import { SlideFunctionAnalysisTemplate, type SlideFunctionAnalysisTemplateProps } from './SlideFunctionAnalysisTemplate';

export { functionAnalysisMeta } from './meta';
export { functionAnalysisProfile, buildSlideFunctionAnalysisMdx, buildSlideFunctionAnalysisJsx } from './profile';
export { functionAnalysisSamples } from './samples';
export { SlideFunctionAnalysisTemplate, type SlideFunctionAnalysisTemplateProps } from './SlideFunctionAnalysisTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function FunctionAnalysisEditorial(props: SlideFunctionAnalysisTemplateProps) {
  return createElement(SlideFunctionAnalysisTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function FunctionAnalysisKinetic(props: SlideFunctionAnalysisTemplateProps) {
  return createElement(SlideFunctionAnalysisTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function FunctionAnalysisBlueprint(props: SlideFunctionAnalysisTemplateProps) {
  return createElement(SlideFunctionAnalysisTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
