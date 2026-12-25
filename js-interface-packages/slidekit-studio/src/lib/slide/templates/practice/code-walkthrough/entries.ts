import type { SlideRegistryEntry } from '../../../../core/types';
import {
  CodeWalkthroughEditorial,
  codeWalkthroughEditorialSampleProps,
  buildCodeWalkthroughEditorialMdx,
  buildCodeWalkthroughEditorialJsx,
  CodeWalkthroughKinetic,
  codeWalkthroughKineticSampleProps,
  buildCodeWalkthroughKineticMdx,
  buildCodeWalkthroughKineticJsx,
  CodeWalkthroughBlueprint,
  codeWalkthroughBlueprintSampleProps,
  buildCodeWalkthroughBlueprintMdx,
  buildCodeWalkthroughBlueprintJsx,
  type CodeWalkthroughEditorialProps,
  type CodeWalkthroughKineticProps,
  type CodeWalkthroughBlueprintProps,
} from './index';
import {
  codeWalkthroughEditorialEntryMeta,
  codeWalkthroughKineticEntryMeta,
  codeWalkthroughBlueprintEntryMeta,
} from './meta';

export const codeWalkthroughEntries: SlideRegistryEntry<any>[] = [
  {
    ...codeWalkthroughEditorialEntryMeta,
    component: CodeWalkthroughEditorial,
    defaultProps: codeWalkthroughEditorialSampleProps,
    buildMdxSnippet: buildCodeWalkthroughEditorialMdx,
    buildJsxSnippet: buildCodeWalkthroughEditorialJsx,
  } satisfies SlideRegistryEntry<CodeWalkthroughEditorialProps>,
  {
    ...codeWalkthroughKineticEntryMeta,
    component: CodeWalkthroughKinetic,
    defaultProps: codeWalkthroughKineticSampleProps,
    buildMdxSnippet: buildCodeWalkthroughKineticMdx,
    buildJsxSnippet: buildCodeWalkthroughKineticJsx,
  } satisfies SlideRegistryEntry<CodeWalkthroughKineticProps>,
  {
    ...codeWalkthroughBlueprintEntryMeta,
    component: CodeWalkthroughBlueprint,
    defaultProps: codeWalkthroughBlueprintSampleProps,
    buildMdxSnippet: buildCodeWalkthroughBlueprintMdx,
    buildJsxSnippet: buildCodeWalkthroughBlueprintJsx,
  } satisfies SlideRegistryEntry<CodeWalkthroughBlueprintProps>,
];
