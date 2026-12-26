import type { SlideRegistryEntry } from '../../../../core/types';
import { CodeWalkthroughBlueprint, CodeWalkthroughEditorial, CodeWalkthroughKinetic } from './index';
import { codeWalkthroughEntryMetas } from './meta';
import { buildSlideCodeWalkthroughJsx, buildSlideCodeWalkthroughMdx } from './profile';
import { codeWalkthroughSamples } from './samples';

export const codeWalkthroughEntries: SlideRegistryEntry<any>[] = [CodeWalkthroughEditorial, CodeWalkthroughKinetic, CodeWalkthroughBlueprint].map(
  (component, index) => ({
    ...codeWalkthroughEntryMetas[index],
    component,
    defaultProps: codeWalkthroughSamples.typical,
    buildMdxSnippet: buildSlideCodeWalkthroughMdx,
    buildJsxSnippet: buildSlideCodeWalkthroughJsx,
  }),
);
