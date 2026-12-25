import type { ReactNode } from 'react';

export type PrimitiveCategory =
  | 'core'
  | 'data'
  | 'diagrams'
  | 'media'
  | 'signature';

export type PrimitiveOrigin =
  | 'powerpoint'
  | 'keynote'
  | 'both'
  | 'signature'
  | 'academic';

export type PrimitiveSurface = 'editorial' | 'kinetic' | 'blueprint' | 'inherit';

export type ResolvedPrimitiveSurface = Exclude<PrimitiveSurface, 'inherit'>;

export interface PrimitiveSyntaxPalette {
  plain: string;
  keyword: string;
  string: string;
  number: string;
  comment: string;
  type: string;
  function: string;
  operator: string;
  punctuation: string;
}

export interface PrimitiveSurfaceTokens {
  surface: ResolvedPrimitiveSurface;
  label: string;
  isDark: boolean;
  canvasBg: string;
  panelBg: string;
  panelElevatedBg: string;
  codeBg: string;
  codeHeaderBg: string;
  border: string;
  borderStrong: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentSoft: string;
  accentInk: string;
  positive: string;
  positiveSoft: string;
  negative: string;
  negativeSoft: string;
  warning: string;
  warningSoft: string;
  gridLine: string;
  seriesPalette: readonly [string, string, string, string, string];
  syntax: PrimitiveSyntaxPalette;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  radiusPx: number;
}

export interface PrimitiveDatasetPreset<TProps = Record<string, unknown>> {
  id: string;
  label: string;
  props: Partial<TProps>;
}

export interface PrimitiveCategoryMeta {
  id: PrimitiveCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PrimitiveRegistryEntry<TProps = Record<string, unknown>> {
  id: string;
  componentName: string;
  title: string;
  category: PrimitiveCategory;
  origin: PrimitiveOrigin;
  recommendedSurfaces: ResolvedPrimitiveSurface[];
  supportsStepSync: boolean;
  supportsMotionLineDraw: boolean;
  supportsMagicMove: boolean;
  summary: string;
  tags: string[];
  defaultProps: TProps;
  datasetPresets?: PrimitiveDatasetPreset<TProps>[];
  buildJsxSnippet: (props: TProps) => string;
  buildMdxSnippet: (props: TProps) => string;
  /** Optional extra hint for catalog previews. */
  previewNote?: ReactNode;
}
