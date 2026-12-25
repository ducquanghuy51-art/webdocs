import type { SlideRegistryEntry } from '../../../../core/types';
import {
  PillarGridEditorial,
  pillarGridEditorialSampleProps,
  buildPillarGridEditorialMdx,
  buildPillarGridEditorialJsx,
  PillarGridKinetic,
  pillarGridKineticSampleProps,
  buildPillarGridKineticMdx,
  buildPillarGridKineticJsx,
  PillarGridBlueprint,
  pillarGridBlueprintSampleProps,
  buildPillarGridBlueprintMdx,
  buildPillarGridBlueprintJsx,
  type PillarGridEditorialProps,
  type PillarGridKineticProps,
  type PillarGridBlueprintProps,
} from './index';
import {
  pillarGridEditorialEntryMeta,
  pillarGridKineticEntryMeta,
  pillarGridBlueprintEntryMeta,
} from './meta';

export const pillarGridEntries: SlideRegistryEntry<any>[] = [
  {
    ...pillarGridEditorialEntryMeta,
    component: PillarGridEditorial,
    defaultProps: pillarGridEditorialSampleProps,
    buildMdxSnippet: buildPillarGridEditorialMdx,
    buildJsxSnippet: buildPillarGridEditorialJsx,
  } satisfies SlideRegistryEntry<PillarGridEditorialProps>,
  {
    ...pillarGridKineticEntryMeta,
    component: PillarGridKinetic,
    defaultProps: pillarGridKineticSampleProps,
    buildMdxSnippet: buildPillarGridKineticMdx,
    buildJsxSnippet: buildPillarGridKineticJsx,
  } satisfies SlideRegistryEntry<PillarGridKineticProps>,
  {
    ...pillarGridBlueprintEntryMeta,
    component: PillarGridBlueprint,
    defaultProps: pillarGridBlueprintSampleProps,
    buildMdxSnippet: buildPillarGridBlueprintMdx,
    buildJsxSnippet: buildPillarGridBlueprintJsx,
  } satisfies SlideRegistryEntry<PillarGridBlueprintProps>,
];
