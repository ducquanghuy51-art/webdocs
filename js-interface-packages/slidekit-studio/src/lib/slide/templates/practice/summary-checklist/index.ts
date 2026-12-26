import { createElement } from 'react';
import { SlideSummaryChecklistTemplate, type SlideSummaryChecklistTemplateProps } from './SlideSummaryChecklistTemplate';

export { summaryChecklistMeta } from './meta';
export { summaryChecklistProfile, buildSlideSummaryChecklistMdx, buildSlideSummaryChecklistJsx } from './profile';
export { summaryChecklistSamples } from './samples';
export { SlideSummaryChecklistTemplate, type SlideSummaryChecklistTemplateProps } from './SlideSummaryChecklistTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function SummaryChecklistEditorial(props: SlideSummaryChecklistTemplateProps) {
  return createElement(SlideSummaryChecklistTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function SummaryChecklistKinetic(props: SlideSummaryChecklistTemplateProps) {
  return createElement(SlideSummaryChecklistTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function SummaryChecklistBlueprint(props: SlideSummaryChecklistTemplateProps) {
  return createElement(SlideSummaryChecklistTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
