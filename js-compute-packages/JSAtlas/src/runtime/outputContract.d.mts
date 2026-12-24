export declare const SCENE_KEYS: readonly string[];
export declare const CANVAS_SUMMARY_KEYS: readonly string[];

export declare class ContractError extends Error {
  readonly code: string;
  readonly field: string;
  constructor(code: string, field: string, message: string);
}

export interface RuntimeShape {
  types: readonly string[];
  requiredKeys: readonly string[];
}

export declare function claimsToBeScene(value: unknown): boolean;
export declare function assertSceneIr(scene: unknown, expectedPackageId?: string, path?: string): void;
export declare function isSvgString(value: unknown): value is string;
export declare function assertSvgDocument(value: unknown, path?: string): void;
export declare function isCanvasSummary(value: unknown): boolean;
export declare function assertCanvasSummary(value: unknown, path?: string): void;
export declare function runtimeTypeOf(value: unknown): string;
export declare function assertShape(value: unknown, shape: RuntimeShape | null | undefined, path?: string): void;

export interface ResultPreview {
  kind: 'svg' | 'scene-ir' | 'canvas' | 'table' | 'data';
  svg?: string;
  scene?: unknown;
  summary?: unknown;
}
export declare function previewOfResult(result: unknown): ResultPreview;
