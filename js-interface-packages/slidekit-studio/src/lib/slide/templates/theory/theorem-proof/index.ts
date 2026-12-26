import { createElement } from 'react';
import { SlideTheoremProofTemplate, type SlideTheoremProofTemplateProps } from './SlideTheoremProofTemplate';

export { theoremProofMeta } from './meta';
export { theoremProofProfile, buildSlideTheoremProofMdx, buildSlideTheoremProofJsx } from './profile';
export { theoremProofSamples } from './samples';
export { SlideTheoremProofTemplate, type SlideTheoremProofTemplateProps } from './SlideTheoremProofTemplate';

/** Ba mục danh mục của cùng một component, mỗi mục mở sẵn một theme. */
export function TheoremProofEditorial(props: SlideTheoremProofTemplateProps) {
  return createElement(SlideTheoremProofTemplate, { ...props, theme: props.theme ?? 'editorial' });
}

export function TheoremProofKinetic(props: SlideTheoremProofTemplateProps) {
  return createElement(SlideTheoremProofTemplate, { ...props, theme: props.theme ?? 'modern' });
}

export function TheoremProofBlueprint(props: SlideTheoremProofTemplateProps) {
  return createElement(SlideTheoremProofTemplate, { ...props, theme: props.theme ?? 'blueprint' });
}
