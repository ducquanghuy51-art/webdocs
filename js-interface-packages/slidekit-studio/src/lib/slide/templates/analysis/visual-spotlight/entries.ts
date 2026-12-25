import type { SlideRegistryEntry } from '../../../../core/types';
import {
  VisualSpotlightEditorial,
  visualSpotlightEditorialSampleProps,
  buildVisualSpotlightEditorialMdx,
  buildVisualSpotlightEditorialJsx,
  VisualSpotlightKinetic,
  visualSpotlightKineticSampleProps,
  buildVisualSpotlightKineticMdx,
  buildVisualSpotlightKineticJsx,
  VisualSpotlightBlueprint,
  visualSpotlightBlueprintSampleProps,
  buildVisualSpotlightBlueprintMdx,
  buildVisualSpotlightBlueprintJsx,
  type VisualSpotlightEditorialProps,
  type VisualSpotlightKineticProps,
  type VisualSpotlightBlueprintProps,
} from './index';
import {
  visualSpotlightEditorialEntryMeta,
  visualSpotlightKineticEntryMeta,
  visualSpotlightBlueprintEntryMeta,
} from './meta';

export const visualSpotlightEntries: SlideRegistryEntry<any>[] = [
  {
    ...visualSpotlightEditorialEntryMeta,
    component: VisualSpotlightEditorial,
    defaultProps: visualSpotlightEditorialSampleProps,
    buildMdxSnippet: buildVisualSpotlightEditorialMdx,
    buildJsxSnippet: buildVisualSpotlightEditorialJsx,
  } satisfies SlideRegistryEntry<VisualSpotlightEditorialProps>,
  {
    ...visualSpotlightKineticEntryMeta,
    component: VisualSpotlightKinetic,
    defaultProps: visualSpotlightKineticSampleProps,
    buildMdxSnippet: buildVisualSpotlightKineticMdx,
    buildJsxSnippet: buildVisualSpotlightKineticJsx,
  } satisfies SlideRegistryEntry<VisualSpotlightKineticProps>,
  {
    ...visualSpotlightBlueprintEntryMeta,
    component: VisualSpotlightBlueprint,
    defaultProps: visualSpotlightBlueprintSampleProps,
    buildMdxSnippet: buildVisualSpotlightBlueprintMdx,
    buildJsxSnippet: buildVisualSpotlightBlueprintJsx,
  } satisfies SlideRegistryEntry<VisualSpotlightBlueprintProps>,
];
