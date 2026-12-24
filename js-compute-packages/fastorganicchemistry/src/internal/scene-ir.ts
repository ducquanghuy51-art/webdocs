import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from './utils/freeze.js';
import type { SceneIR, SceneLayer, SceneMetadataValue, SceneViewport, InternalViewport } from '../types/index.js';

const TOP_LEVEL_KEYS = ['kind', 'schemaVersion', 'packageId', 'width', 'height', 'themeId', 'viewport', 'layers', 'title', 'metadata'] as const;
const PACKAGE_ID = 'fastorganicchemistry' as const;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}

function isJsonValue(value: unknown, seen = new WeakSet<object>()): value is SceneMetadataValue {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value !== 'object' || seen.has(value)) return false;
  if (!Array.isArray(value) && !isPlainRecord(value)) return false;
  seen.add(value);
  const valid = Object.values(value).every((item) => isJsonValue(item, seen));
  seen.delete(value);
  return valid;
}

function normalizeViewport(viewport: unknown, width: number, height: number): SceneViewport {
  if (!isPlainRecord(viewport)) throw new FastOrganicChemistryError('INVALID_INPUT', 'buildScene', 'Viewport must be a plain object.');
  const bounds = isPlainRecord(viewport.bounds) ? viewport.bounds : viewport;
  const x = bounds.x;
  const y = bounds.y;
  const rawPadding = viewport.padding;
  const padding = Array.isArray(rawPadding)
    ? rawPadding
    : isPlainRecord(rawPadding)
      ? [rawPadding.top, rawPadding.right, rawPadding.bottom, rawPadding.left]
      : [0, 0, 0, 0];
  if (!Array.isArray(x) || x.length !== 2 || !Array.isArray(y) || y.length !== 2 || padding.length !== 4 ||
      ![...x, ...y, ...padding].every((n) => typeof n === 'number' && Number.isFinite(n)) ||
      x[0] >= x[1] || y[0] >= y[1] || padding.some((n) => (n as number) < 0)) {
    throw new FastOrganicChemistryError('INVALID_INPUT', 'buildScene', 'Viewport ranges and padding are invalid.');
  }
  return { x: [x[0] as number, x[1] as number], y: [y[0] as number, y[1] as number], padding: [padding[0] as number, padding[1] as number, padding[2] as number, padding[3] as number] };
}

/** Build the only public SceneIR envelope from package-local scene parts. */
export function createSceneIR(input: {
  readonly width: number;
  readonly height: number;
  readonly themeId: string;
  readonly viewport: unknown;
  readonly layers: readonly SceneLayer[];
  readonly title?: string | null;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly labels?: readonly unknown[];
}): SceneIR {
  if (!Number.isFinite(input.width) || input.width <= 0 || !Number.isFinite(input.height) || input.height <= 0 || typeof input.themeId !== 'string' || input.themeId.length === 0) {
    throw new FastOrganicChemistryError('INVALID_INPUT', 'buildScene', 'Scene dimensions and themeId must be valid.');
  }
  const metadata = input.metadata ?? {};
  if (!isPlainRecord(metadata) || !isJsonValue(metadata)) throw new FastOrganicChemistryError('INVALID_INPUT', 'buildScene', 'Scene metadata must be a JSON-safe object.');
  const layers = [...input.layers];
  if (input.labels && input.labels.length > 0) layers.push({ id: 'annotations', kind: 'latex-labels', visible: true, primitives: [], labels: input.labels } as never);
  return deepFreeze({
    kind: 'scene-ir',
    schemaVersion: 1,
    packageId: PACKAGE_ID,
    width: input.width,
    height: input.height,
    themeId: input.themeId,
    viewport: normalizeViewport(input.viewport, input.width, input.height),
    layers,
    title: input.title ?? null,
    metadata: metadata as Readonly<Record<string, SceneMetadataValue>>,
  }) as unknown as SceneIR;
}

/** Strictly validate this package's exact public SceneIR envelope. */
export function isCanonicalSceneIR(value: unknown): value is SceneIR {
  if (!isPlainRecord(value) || Object.keys(value).length !== TOP_LEVEL_KEYS.length || !TOP_LEVEL_KEYS.every((key) => Object.hasOwn(value, key))) return false;
  if (value.kind !== 'scene-ir' || value.schemaVersion !== 1 || value.packageId !== PACKAGE_ID) return false;
  if (typeof value.width !== 'number' || !Number.isFinite(value.width) || value.width <= 0 || typeof value.height !== 'number' || !Number.isFinite(value.height) || value.height <= 0) return false;
  if (typeof value.themeId !== 'string' || value.themeId.length === 0 || (value.title !== null && typeof value.title !== 'string')) return false;
  if (!isPlainRecord(value.metadata) || !isJsonValue(value.metadata)) return false;
  const viewport = value.viewport;
  if (!isPlainRecord(viewport) || Object.keys(viewport).length !== 3 || !['x', 'y', 'padding'].every((key) => Object.hasOwn(viewport, key))) return false;
  const x = viewport.x; const y = viewport.y; const padding = viewport.padding;
  if (!Array.isArray(x) || x.length !== 2 || !x.every((n) => typeof n === 'number' && Number.isFinite(n)) || x[0] >= x[1]) return false;
  if (!Array.isArray(y) || y.length !== 2 || !y.every((n) => typeof n === 'number' && Number.isFinite(n)) || y[0] >= y[1]) return false;
  if (!Array.isArray(padding) || padding.length !== 4 || !padding.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0)) return false;
  if (!Array.isArray(value.layers)) return false;
  return value.layers.every((layer) => isPlainRecord(layer) && typeof layer.id === 'string' && typeof layer.kind === 'string' && typeof layer.visible === 'boolean' && Array.isArray(layer.primitives) && layer.primitives.every((primitive) =>
    isPlainRecord(primitive) && (typeof primitive.kind === 'string' || typeof primitive.type === 'string')));
}

/** Convert the public viewport to the package's private projection shape. */
export function toInternalViewport(scene: SceneIR): InternalViewport {
  const [top, right, bottom, left] = scene.viewport.padding;
  const bounds = { x: scene.viewport.x, y: scene.viewport.y };
  const scaleX = (scene.width - left - right) / (scene.viewport.x[1] - scene.viewport.x[0]);
  const scaleY = (scene.height - top - bottom) / (scene.viewport.y[1] - scene.viewport.y[0]);
  const internal = {
    width: scene.width,
    height: scene.height,
    bounds,
    padding: [top, right, bottom, left] as unknown as InternalViewport['padding'],
    scaleX,
    scaleY,
  };
  return internal as unknown as InternalViewport;
}

export function getSceneLabels(scene: SceneIR): readonly SceneMetadataValue[] {
  return scene.layers.flatMap((layer) => layer.labels ?? []);
}

/** Validate the public render envelope before accessing scene data. */
export function assertSceneIR(value: unknown, operation: string): asserts value is SceneIR {
  const record = isRenderRecord(value) ? value : undefined;
  if (record?.schemaVersion !== undefined && record.schemaVersion !== 1) throw new FastOrganicChemistryError('SCHEMA_VERSION_UNSUPPORTED', operation, 'Unsupported SceneIR schema version.');
  if (record?.packageId !== undefined && record.packageId !== 'fastorganicchemistry') throw new FastOrganicChemistryError('PACKAGE_ID_MISMATCH', operation, 'SceneIR belongs to a different package.');
  if (!isCanonicalSceneIR(value)) throw new FastOrganicChemistryError('INVALID_SCENE', operation, 'Expected a valid SceneIR v1 envelope.');
  if (value.layers.some((layer) => !(['primitives', 'latex-labels'] as readonly string[]).includes(layer.kind))) throw new FastOrganicChemistryError('UNSUPPORTED_LAYER', operation, 'SceneIR contains an unsupported layer kind.');
}

function isRenderRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}

/** Reject unknown and incorrectly typed render options. */
export function assertRenderOptions(value: unknown, medium: 'svg' | 'canvas', operation: string): void {
  if (value === undefined) return;
  const fail = (): never => { throw new FastOrganicChemistryError('INVALID_OPTION', operation, 'Invalid render options.'); };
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
  const invalid = (): never => { throw new FastOrganicChemistryError('INVALID_CANVAS_TARGET', operation, 'Expected a canvas or a 2D context.'); };
  if (target === null || typeof target !== 'object') return invalid();
  const context = 'getContext' in target && typeof target.getContext === 'function' ? target.getContext('2d') : target;
  const ctx = context as Partial<import('../types/index.js').Canvas2DContextLike> | null;
  if (!ctx || typeof ctx.save !== 'function' || typeof ctx.restore !== 'function' || typeof ctx.beginPath !== 'function') return invalid();
  return ctx as import('../types/index.js').Canvas2DContextLike;
}
