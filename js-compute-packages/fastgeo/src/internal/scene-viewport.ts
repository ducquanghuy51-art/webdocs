import type { CirclePrimitive } from '../types/index.js';
import { FastGeoError } from '../errors/index.js';
import type { SceneIR, Viewport } from '../types/index.js';

const TOP_LEVEL_KEYS = ['kind', 'schemaVersion', 'packageId', 'width', 'height', 'themeId', 'viewport', 'layers', 'title', 'metadata'] as const;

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

/** Strictly check the public SceneIR v1 envelope for this package. */
export function isCanonicalSceneIR(value: unknown): value is SceneIR {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const scene = value as Record<string, unknown>;
  if (Object.keys(scene).length !== TOP_LEVEL_KEYS.length || !TOP_LEVEL_KEYS.every((key) => Object.hasOwn(scene, key))) return false;
  if (scene.kind !== 'scene-ir' || scene.schemaVersion !== 1 || scene.packageId !== 'fastgeo') return false;
  if (typeof scene.width !== 'number' || !Number.isFinite(scene.width) || scene.width <= 0) return false;
  if (typeof scene.height !== 'number' || !Number.isFinite(scene.height) || scene.height <= 0) return false;
  if (typeof scene.themeId !== 'string' || scene.themeId.length === 0) return false;
  if (scene.title !== null && typeof scene.title !== 'string') return false;
  if (scene.metadata === null || typeof scene.metadata !== 'object' || Array.isArray(scene.metadata) || !isJsonValue(scene.metadata)) return false;
  const viewport = scene.viewport as Record<string, unknown> | null;
  if (viewport === null || typeof viewport !== 'object' || Array.isArray(viewport)) return false;
  if (Object.keys(viewport).length !== 3 || !['x', 'y', 'padding'].every((key) => Object.hasOwn(viewport, key))) return false;
  const x = viewport.x;
  const y = viewport.y;
  const padding = viewport.padding;
  if (!Array.isArray(x) || x.length !== 2 || !x.every((n) => typeof n === 'number' && Number.isFinite(n)) || x[0] >= x[1]) return false;
  if (!Array.isArray(y) || y.length !== 2 || !y.every((n) => typeof n === 'number' && Number.isFinite(n)) || y[0] >= y[1]) return false;
  if (!Array.isArray(padding) || padding.length !== 4 || !padding.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0)) return false;
  if (!Array.isArray(scene.layers)) return false;
  return scene.layers.every((layer) => layer !== null && typeof layer === 'object' && !Array.isArray(layer) &&
    typeof (layer as Record<string, unknown>).id === 'string' && typeof (layer as Record<string, unknown>).kind === 'string' &&
    typeof (layer as Record<string, unknown>).visible === 'boolean' && Array.isArray((layer as Record<string, unknown>).primitives));
}

/** Convert canonical SceneIR viewport data to the internal projection helper shape. */
export function toInternalViewport(scene: SceneIR): Viewport {
  const [top, right, bottom, left] = scene.viewport.padding;
  const xSpan = scene.viewport.x[1] - scene.viewport.x[0];
  const ySpan = scene.viewport.y[1] - scene.viewport.y[0];
  return {
    width: scene.width,
    height: scene.height,
    padding: { top, right, bottom, left } as unknown as number,
    bounds: { x: scene.viewport.x, y: scene.viewport.y },
    grid: true,
    xTicks: { step: xSpan, values: [] },
    yTicks: { step: ySpan, values: [] },
  };
}


/** Validate the public render envelope before accessing scene data. */
export function assertSceneIR(value: unknown, operation: string): asserts value is SceneIR {
  const record = isRenderRecord(value) ? value : undefined;
  if (record?.schemaVersion !== undefined && record.schemaVersion !== 1) throw new FastGeoError('SCHEMA_VERSION_UNSUPPORTED', operation, 'Unsupported SceneIR schema version.');
  if (record?.packageId !== undefined && record.packageId !== 'fastgeo') throw new FastGeoError('PACKAGE_ID_MISMATCH', operation, 'SceneIR belongs to a different package.');
  if (!isCanonicalSceneIR(value)) throw new FastGeoError('INVALID_SCENE', operation, 'Expected a valid SceneIR v1 envelope.');
  if (value.layers.some((layer) => !(['layer'] as readonly string[]).includes(layer.kind))) throw new FastGeoError('UNSUPPORTED_LAYER', operation, 'SceneIR contains an unsupported layer kind.');
}

function isRenderRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}

/** Reject unknown and incorrectly typed render options. */
export function assertRenderOptions(value: unknown, medium: 'svg' | 'canvas', operation: string): void {
  if (value === undefined) return;
  const fail = (): never => { throw new FastGeoError('INVALID_OPTION', operation, 'Invalid render options.'); };
  if (!isRenderRecord(value)) return fail();
  const allowed = medium === 'svg' ? ['themeId', 'background', 'scale', 'title', 'description'] : ['themeId', 'background', 'scale', 'clear'];
  if (Object.keys(value).some((key) => !allowed.includes(key))) return fail();
  if (value.themeId !== undefined && (typeof value.themeId !== 'string' || value.themeId.length === 0)) return fail();
  if (value.scale !== undefined && (typeof value.scale !== 'number' || !Number.isFinite(value.scale) || value.scale <= 0)) return fail();
  if (value.background !== undefined && value.background !== null && typeof value.background !== 'string') return fail();
  if (medium === 'svg' && ((value.title !== undefined && value.title !== null && typeof value.title !== 'string') || (value.description !== undefined && value.description !== null && typeof value.description !== 'string'))) return fail();
  if (medium === 'canvas' && value.clear !== undefined && typeof value.clear !== 'boolean') return fail();
}

/** Bán kính vẽ ra: `radius` tính theo đơn vị toán, `radiusPx` là cỡ cố định của điểm đánh dấu. */
export function circleRadiusPx(viewport: Viewport, circle: CirclePrimitive): number {
  if (circle.radius === undefined) return circle.radiusPx ?? 4;
  // `fitViewport` giữ tỉ lệ 1:1 nên chỉ cần tỉ lệ theo trục x.
  const padding = viewport.padding as unknown as number | { left: number; right: number };
  const sides = typeof padding === 'number' ? 2 * padding : padding.left + padding.right;
  return Number(((circle.radius * Math.max(1, viewport.width - sides)) / (viewport.bounds.x[1] - viewport.bounds.x[0])).toFixed(3));
}
