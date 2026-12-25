import type { SlideRegistryEntry } from '../../../../core/types';
import {
  SectionDividerEditorial,
  sectionDividerEditorialSampleProps,
  buildSectionDividerEditorialMdx,
  buildSectionDividerEditorialJsx,
  SectionDividerKinetic,
  sectionDividerKineticSampleProps,
  buildSectionDividerKineticMdx,
  buildSectionDividerKineticJsx,
  SectionDividerBlueprint,
  sectionDividerBlueprintSampleProps,
  buildSectionDividerBlueprintMdx,
  buildSectionDividerBlueprintJsx,
  type SectionDividerEditorialProps,
  type SectionDividerKineticProps,
  type SectionDividerBlueprintProps,
} from './index';
import {
  sectionDividerEditorialEntryMeta,
  sectionDividerKineticEntryMeta,
  sectionDividerBlueprintEntryMeta,
} from './meta';

export const sectionDividerEntries: SlideRegistryEntry<any>[] = [
  {
    ...sectionDividerEditorialEntryMeta,
    component: SectionDividerEditorial,
    defaultProps: sectionDividerEditorialSampleProps,
    buildMdxSnippet: buildSectionDividerEditorialMdx,
    buildJsxSnippet: buildSectionDividerEditorialJsx,
  } satisfies SlideRegistryEntry<SectionDividerEditorialProps>,
  {
    ...sectionDividerKineticEntryMeta,
    component: SectionDividerKinetic,
    defaultProps: sectionDividerKineticSampleProps,
    buildMdxSnippet: buildSectionDividerKineticMdx,
    buildJsxSnippet: buildSectionDividerKineticJsx,
  } satisfies SlideRegistryEntry<SectionDividerKineticProps>,
  {
    ...sectionDividerBlueprintEntryMeta,
    component: SectionDividerBlueprint,
    defaultProps: sectionDividerBlueprintSampleProps,
    buildMdxSnippet: buildSectionDividerBlueprintMdx,
    buildJsxSnippet: buildSectionDividerBlueprintJsx,
  } satisfies SlideRegistryEntry<SectionDividerBlueprintProps>,
];
