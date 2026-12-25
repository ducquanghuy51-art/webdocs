import type { SlideRegistryEntry } from '../../../../core/types';
import {
  PropertyAxiomsEditorial,
  propertyAxiomsEditorialSampleProps,
  buildPropertyAxiomsEditorialMdx,
  buildPropertyAxiomsEditorialJsx,
  PropertyAxiomsKinetic,
  propertyAxiomsKineticSampleProps,
  buildPropertyAxiomsKineticMdx,
  buildPropertyAxiomsKineticJsx,
  PropertyAxiomsBlueprint,
  propertyAxiomsBlueprintSampleProps,
  buildPropertyAxiomsBlueprintMdx,
  buildPropertyAxiomsBlueprintJsx,
  type PropertyAxiomsEditorialProps,
  type PropertyAxiomsKineticProps,
  type PropertyAxiomsBlueprintProps,
} from './index';
import {
  propertyAxiomsEditorialEntryMeta,
  propertyAxiomsKineticEntryMeta,
  propertyAxiomsBlueprintEntryMeta,
} from './meta';

export const propertyAxiomsEntries: SlideRegistryEntry<any>[] = [
  {
    ...propertyAxiomsEditorialEntryMeta,
    component: PropertyAxiomsEditorial,
    defaultProps: propertyAxiomsEditorialSampleProps,
    buildMdxSnippet: buildPropertyAxiomsEditorialMdx,
    buildJsxSnippet: buildPropertyAxiomsEditorialJsx,
  } satisfies SlideRegistryEntry<PropertyAxiomsEditorialProps>,
  {
    ...propertyAxiomsKineticEntryMeta,
    component: PropertyAxiomsKinetic,
    defaultProps: propertyAxiomsKineticSampleProps,
    buildMdxSnippet: buildPropertyAxiomsKineticMdx,
    buildJsxSnippet: buildPropertyAxiomsKineticJsx,
  } satisfies SlideRegistryEntry<PropertyAxiomsKineticProps>,
  {
    ...propertyAxiomsBlueprintEntryMeta,
    component: PropertyAxiomsBlueprint,
    defaultProps: propertyAxiomsBlueprintSampleProps,
    buildMdxSnippet: buildPropertyAxiomsBlueprintMdx,
    buildJsxSnippet: buildPropertyAxiomsBlueprintJsx,
  } satisfies SlideRegistryEntry<PropertyAxiomsBlueprintProps>,
];
