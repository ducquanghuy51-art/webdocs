import { FastElectromagneticsError } from '../errors/index.js';
import type { SceneIR, Viewport } from '../types/index.js';

const KEYS = ['kind', 'schemaVersion', 'packageId', 'width', 'height', 'themeId', 'viewport', 'layers', 'title', 'metadata'] as const;

function isJsonValue(value: unknown, seen = new WeakSet<object>()): boolean {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value !== 'object' || seen.has(value)) return false;
  if (!Array.isArray(value) && Object.getPrototypeOf(value) !== Object.prototype) return false;
  seen.add(value);
  const valid = Object.values(value).every((item) => isJsonValue(item, seen));
  seen.delete(value);
  return valid;
}

export function isCanonicalSceneIR(value: unknown): value is SceneIR {
  if (value === null || typeof value !== 'object' || Array.isArray(value) || Object.getPrototypeOf(value) !== Object.prototype) return false;
  const scene = value as Record<string, unknown>;
  if (Object.keys(scene).length !== KEYS.length || !KEYS.every((key) => Object.hasOwn(scene, key))) return false;
  if (scene.kind !== 'scene-ir' || scene.schemaVersion !== 1 || scene.packageId !== 'fastelectromagnetics') return false;
  if (typeof scene.width !== 'number' || !Number.isFinite(scene.width) || scene.width <= 0 || typeof scene.height !== 'number' || !Number.isFinite(scene.height) || scene.height <= 0) return false;
  if (typeof scene.themeId !== 'string' || scene.themeId.length === 0 || (scene.title !== null && typeof scene.title !== 'string')) return false;
  if (scene.metadata === null || typeof scene.metadata !== 'object' || Array.isArray(scene.metadata) || !isJsonValue(scene.metadata)) return false;
  const viewport = scene.viewport as Record<string, unknown> | null;
  if (viewport === null || typeof viewport !== 'object' || Array.isArray(viewport) || Object.keys(viewport).length !== 3) return false;
  const x = viewport.x; const y = viewport.y; const padding = viewport.padding;
  if (!Array.isArray(x) || x.length !== 2 || !x.every((v) => typeof v === 'number' && Number.isFinite(v)) || x[0] >= x[1]) return false;
  if (!Array.isArray(y) || y.length !== 2 || !y.every((v) => typeof v === 'number' && Number.isFinite(v)) || y[0] >= y[1]) return false;
  if (!Array.isArray(padding) || padding.length !== 4 || !padding.every((v) => typeof v === 'number' && Number.isFinite(v) && v >= 0)) return false;
  if (!Array.isArray(scene.layers)) return false;
  return scene.layers.every((layer) => layer !== null && typeof layer === 'object' && !Array.isArray(layer) &&
    typeof (layer as Record<string, unknown>).id === 'string' && typeof (layer as Record<string, unknown>).kind === 'string' &&
    typeof (layer as Record<string, unknown>).visible === 'boolean' && Array.isArray((layer as Record<string, unknown>).primitives));
}

export function toInternalViewport(scene: SceneIR): Viewport {
  const [top, right, bottom, left] = scene.viewport.padding;
  return {
    width: scene.width,
    height: scene.height,
    bounds: { x: scene.viewport.x, y: scene.viewport.y },
    padding: { top, right, bottom, left },
  };
}

/** Validate the public render envelope before accessing scene data. */
export function assertSceneIR(value: unknown, operation: string): asserts value is SceneIR {
  const record = isRenderRecord(value) ? value : undefined;
  if (record?.schemaVersion !== undefined && record.schemaVersion !== 1) throw new FastElectromagneticsError('SCHEMA_VERSION_UNSUPPORTED', operation, 'Unsupported SceneIR schema version.');
  if (record?.packageId !== undefined && record.packageId !== 'fastelectromagnetics') throw new FastElectromagneticsError('PACKAGE_ID_MISMATCH', operation, 'SceneIR belongs to a different package.');
  if (!isCanonicalSceneIR(value)) throw new FastElectromagneticsError('INVALID_SCENE', operation, 'Expected a valid SceneIR v1 envelope.');
  if (value.layers.some((layer) => !(['primitives', 'latex-labels'] as readonly string[]).includes(layer.kind))) throw new FastElectromagneticsError('UNSUPPORTED_LAYER', operation, 'SceneIR contains an unsupported layer kind.');
}

function isRenderRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}

/** Reject unknown and incorrectly typed render options. */
export function assertRenderOptions(value: unknown, medium: 'svg' | 'canvas', operation: string): void {
  if (value === undefined) return;
  const fail = (): never => { throw new FastElectromagneticsError('INVALID_OPTION', operation, 'Invalid render options.'); };
  if (!isRenderRecord(value)) return fail();
  const allowed = medium === 'svg' ? ['themeId', 'background', 'scale', 'title', 'description'] : ['themeId', 'background', 'scale', 'clear'];
  if (Object.keys(value).some((key) => !allowed.includes(key))) return fail();
  if (value.themeId !== undefined && (typeof value.themeId !== 'string' || value.themeId.length === 0)) return fail();
  if (value.scale !== undefined && (typeof value.scale !== 'number' || !Number.isFinite(value.scale) || value.scale <= 0)) return fail();
  if (value.background !== undefined && value.background !== null && typeof value.background !== 'string') return fail();
  if (medium === 'svg' && ((value.title !== undefined && value.title !== null && typeof value.title !== 'string') || (value.description !== undefined && value.description !== null && typeof value.description !== 'string'))) return fail();
  if (medium === 'canvas' && value.clear !== undefined && typeof value.clear !== 'boolean') return fail();
}

/** Resolve a host canvas or a 2D context. */
export function resolveCanvasTarget(target: import('../types/index.js').CanvasLike | import('../types/index.js').Canvas2DContextLike, operation: string): import('../types/index.js').Canvas2DContextLike {
  const invalid = (): never => { throw new FastElectromagneticsError('INVALID_CANVAS_TARGET', operation, 'Expected a canvas or a 2D context.'); };
  if (target === null || typeof target !== 'object') return invalid();
  const context = 'getContext' in target && typeof target.getContext === 'function' ? target.getContext('2d') : target;
  const ctx = context as Partial<import('../types/index.js').Canvas2DContextLike> | null;
  if (!ctx || typeof ctx.save !== 'function' || typeof ctx.restore !== 'function' || typeof ctx.beginPath !== 'function') return invalid();
  return ctx as import('../types/index.js').Canvas2DContextLike;
}
