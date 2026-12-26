import type { SlideRegistryEntry } from '../../../../core/types';
import { SectionDividerBlueprint, SectionDividerEditorial, SectionDividerKinetic } from './index';
import { sectionDividerEntryMetas } from './meta';
import { buildSlideSectionDividerJsx, buildSlideSectionDividerMdx } from './profile';
import { sectionDividerSamples } from './samples';

export const sectionDividerEntries: SlideRegistryEntry<any>[] = [SectionDividerEditorial, SectionDividerKinetic, SectionDividerBlueprint].map(
  (component, index) => ({
    ...sectionDividerEntryMetas[index],
    component,
    defaultProps: sectionDividerSamples.typical,
    buildMdxSnippet: buildSlideSectionDividerMdx,
    buildJsxSnippet: buildSlideSectionDividerJsx,
  }),
);
