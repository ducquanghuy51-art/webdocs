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
