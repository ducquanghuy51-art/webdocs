import type { SlideRegistryEntry } from '../../../../core/types';
import { IntuitionAnalogyBlueprint, IntuitionAnalogyEditorial, IntuitionAnalogyKinetic } from './index';
import { intuitionAnalogyEntryMetas } from './meta';
import { buildSlideIntuitionAnalogyJsx, buildSlideIntuitionAnalogyMdx } from './profile';
import { intuitionAnalogySamples } from './samples';

export const intuitionAnalogyEntries: SlideRegistryEntry<any>[] = [IntuitionAnalogyEditorial, IntuitionAnalogyKinetic, IntuitionAnalogyBlueprint].map(
  (component, index) => ({
    ...intuitionAnalogyEntryMetas[index],
    component,
    defaultProps: intuitionAnalogySamples.typical,
    buildMdxSnippet: buildSlideIntuitionAnalogyMdx,
    buildJsxSnippet: buildSlideIntuitionAnalogyJsx,
  }),
);
