import type { SlideRegistryEntry } from '../../../../core/types';
import { PropertyAxiomsBlueprint, PropertyAxiomsEditorial, PropertyAxiomsKinetic } from './index';
import { propertyAxiomsEntryMetas } from './meta';
import { buildSlidePropertyAxiomsJsx, buildSlidePropertyAxiomsMdx } from './profile';
import { propertyAxiomsSamples } from './samples';

export const propertyAxiomsEntries: SlideRegistryEntry<any>[] = [PropertyAxiomsEditorial, PropertyAxiomsKinetic, PropertyAxiomsBlueprint].map(
  (component, index) => ({
    ...propertyAxiomsEntryMetas[index],
    component,
    defaultProps: propertyAxiomsSamples.typical,
    buildMdxSnippet: buildSlidePropertyAxiomsMdx,
    buildJsxSnippet: buildSlidePropertyAxiomsJsx,
  }),
);
