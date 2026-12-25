import type { SlideRegistryEntry } from '../../../../core/types';
import {
  IntuitionAnalogyEditorial,
  intuitionAnalogyEditorialSampleProps,
  buildIntuitionAnalogyEditorialMdx,
  buildIntuitionAnalogyEditorialJsx,
  IntuitionAnalogyKinetic,
  intuitionAnalogyKineticSampleProps,
  buildIntuitionAnalogyKineticMdx,
  buildIntuitionAnalogyKineticJsx,
  IntuitionAnalogyBlueprint,
  intuitionAnalogyBlueprintSampleProps,
  buildIntuitionAnalogyBlueprintMdx,
  buildIntuitionAnalogyBlueprintJsx,
  type IntuitionAnalogyEditorialProps,
  type IntuitionAnalogyKineticProps,
  type IntuitionAnalogyBlueprintProps,
} from './index';
import {
  intuitionAnalogyEditorialEntryMeta,
  intuitionAnalogyKineticEntryMeta,
  intuitionAnalogyBlueprintEntryMeta,
} from './meta';

export const intuitionAnalogyEntries: SlideRegistryEntry<any>[] = [
  {
    ...intuitionAnalogyEditorialEntryMeta,
    component: IntuitionAnalogyEditorial,
    defaultProps: intuitionAnalogyEditorialSampleProps,
    buildMdxSnippet: buildIntuitionAnalogyEditorialMdx,
    buildJsxSnippet: buildIntuitionAnalogyEditorialJsx,
  } satisfies SlideRegistryEntry<IntuitionAnalogyEditorialProps>,
  {
    ...intuitionAnalogyKineticEntryMeta,
    component: IntuitionAnalogyKinetic,
    defaultProps: intuitionAnalogyKineticSampleProps,
    buildMdxSnippet: buildIntuitionAnalogyKineticMdx,
    buildJsxSnippet: buildIntuitionAnalogyKineticJsx,
  } satisfies SlideRegistryEntry<IntuitionAnalogyKineticProps>,
  {
    ...intuitionAnalogyBlueprintEntryMeta,
    component: IntuitionAnalogyBlueprint,
    defaultProps: intuitionAnalogyBlueprintSampleProps,
    buildMdxSnippet: buildIntuitionAnalogyBlueprintMdx,
    buildJsxSnippet: buildIntuitionAnalogyBlueprintJsx,
  } satisfies SlideRegistryEntry<IntuitionAnalogyBlueprintProps>,
];
