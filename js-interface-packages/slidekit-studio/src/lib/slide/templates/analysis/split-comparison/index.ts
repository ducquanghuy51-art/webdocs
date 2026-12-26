import { createElement } from 'react';
import { SlideSplitComparisonTemplate, type SlideSplitComparisonTemplateProps } from './SlideSplitComparisonTemplate';

export { splitComparisonMeta } from './meta';
export { splitComparisonProfile, buildSlideSplitComparisonMdx, buildSlideSplitComparisonJsx } from './profile';
export { splitComparisonSamples } from './samples';
export { SlideSplitComparisonTemplate, type SlideSplitComparisonTemplateProps } from './SlideSplitComparisonTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function SplitComparisonEditorial(props: SlideSplitComparisonTemplateProps) {
  return createElement(SlideSplitComparisonTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SplitComparisonKinetic(props: SlideSplitComparisonTemplateProps) {
  return createElement(SlideSplitComparisonTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SplitComparisonBlueprint(props: SlideSplitComparisonTemplateProps) {
  return createElement(SlideSplitComparisonTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
