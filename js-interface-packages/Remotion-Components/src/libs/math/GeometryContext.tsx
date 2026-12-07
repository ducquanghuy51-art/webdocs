import React, {createContext, useContext} from 'react';

/**
 * 2D point input compatible with both plain tuples `[x, y]` / `readonly [x, y]`
 * and object entities such as `fastgeo` `PointEntity` (`{ x, y }`).
 */
export type GeoPointInput = readonly [number, number] | {readonly x: number; readonly y: number};

/**
 * Line or segment entity shape compatible with `fastgeo` `LineEntity`.
 */
export interface GeoLineInput {
  readonly p1: GeoPointInput;
  readonly p2: GeoPointInput;
  readonly segment?: boolean | undefined;
}

/**
 * Circle or arc entity shape compatible with `fastgeo` `CircleEntity` / `ArcEntity`.
 */
export interface GeoCircleInput {
  readonly center: GeoPointInput;
  readonly radius: number;
  readonly startAngle?: number | undefined;
  readonly endAngle?: number | undefined;
  readonly anticlockwise?: boolean | undefined;
}

/**
 * Triangle/polygon entity shape compatible with `fastgeo` `TriangleEntity`.
 */
export interface GeoTriangleInput {
  readonly vertices: readonly GeoPointInput[];
}

/**
 * Vector entity shape compatible with `fastgeo` `VectorEntity`.
 */
export interface GeoVectorInput {
  readonly dx: number;
  readonly dy: number;
  readonly origin?: GeoPointInput | undefined;
}

export function normalizeGeoPoint(pt: GeoPointInput): [number, number] {
  if (Array.isArray(pt)) {
    return [pt[0], pt[1]];
  }
  const obj = pt as {readonly x: number; readonly y: number};
  return [obj.x, obj.y];
}

export interface GeoConicInput {
  readonly center: GeoPointInput;
  readonly a: number;
  readonly b?: number | undefined;
}

export type GeoBoundableInput =
  | GeoPointInput
  | GeoLineInput
  | GeoCircleInput
  | GeoConicInput
  | GeoTriangleInput
  | GeoVectorInput
  | ReadonlyArray<GeoBoundableInput>
  | null
  | undefined;

export interface ComputeGeoDomainsOptions {
  /** Extra margin ratio around detected bounding box on each side (default: 0.15). */
  paddingRatio?: number;
  /** Minimum span for degenerate/single-point inputs (default: 2). */
  minSpan?: number;
}

/**
 * Pure deterministic bounding-box solver for `GeometryCanvas`.
 * Supports points, lines, circles (`center ± radius`), triangles, and nested arrays
 * (for computing a static Union Bounding Box across animation frames).
 */
export function computeGeoDomains(
  entities: ReadonlyArray<GeoBoundableInput>,
  options: ComputeGeoDomainsOptions = {},
): {xDomain: [number, number]; yDomain: [number, number]} {
  const paddingRatio = options.paddingRatio ?? 0.15;
  const minSpan = options.minSpan ?? 2;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  const expandPoint = (x: number, y: number) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  };

  const visit = (item: GeoBoundableInput): void => {
    if (item == null) return;
    if (Array.isArray(item)) {
      if (item.length >= 2 && typeof item[0] === 'number' && typeof item[1] === 'number') {
        expandPoint(item[0], item[1]);
      } else {
        for (const sub of item) {
          visit(sub as GeoBoundableInput);
        }
      }
      return;
    }
    if (typeof item === 'object') {
      if ('center' in item && 'radius' in item && typeof item.radius === 'number') {
        const [cx, cy] = normalizeGeoPoint(item.center);
        const r = Math.abs(item.radius);
        expandPoint(cx - r, cy - r);
        expandPoint(cx + r, cy + r);
        return;
      }
      if ('center' in item && 'a' in item && typeof item.a === 'number') {
        const [cx, cy] = normalizeGeoPoint(item.center);
        const rx = Math.abs(item.a);
        const ry = Math.abs(item.b ?? item.a);
        expandPoint(cx - rx, cy - ry);
        expandPoint(cx + rx, cy + ry);
        return;
      }
      if ('vertices' in item && Array.isArray(item.vertices)) {
        for (const v of item.vertices) {
          const [vx, vy] = normalizeGeoPoint(v);
          expandPoint(vx, vy);
        }
        return;
      }
      if ('p1' in item && 'p2' in item) {
        const [x1, y1] = normalizeGeoPoint(item.p1);
        const [x2, y2] = normalizeGeoPoint(item.p2);
        expandPoint(x1, y1);
        expandPoint(x2, y2);
        return;
      }
      if ('dx' in item && 'dy' in item && typeof item.dx === 'number' && typeof item.dy === 'number') {
        const [ox, oy] = item.origin ? normalizeGeoPoint(item.origin) : [0, 0];
        expandPoint(ox, oy);
        expandPoint(ox + item.dx, oy + item.dy);
        return;
      }
      if ('x' in item && 'y' in item) {
        expandPoint(item.x, item.y);
      }
    }
  };

  for (const entity of entities) {
    visit(entity);
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return {xDomain: [-5, 5], yDomain: [-4, 4]};
  }

  const rawSpanX = maxX - minX;
  const rawSpanY = maxY - minY;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const spanX = Math.max(minSpan, rawSpanX);
  const spanY = Math.max(minSpan, rawSpanY);
  const padX = spanX * paddingRatio;
  const padY = spanY * paddingRatio;

  return {
    xDomain: [cx - spanX / 2 - padX, cx + spanX / 2 + padX],
    yDomain: [cy - spanY / 2 - padY, cy + spanY / 2 + padY],
  };
}

export interface GeometryContextValue {
  xDomain: [number, number];
  yDomain: [number, number];
  viewBoxWidth: number;
  viewBoxHeight: number;
  pxPerUnit: number;
  plotBounds: {
    left: number;
    right: number;
    top: number;
    bottom: number;
  };
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
}

export const GeometryContext = createContext<GeometryContextValue | null>(null);

export const useGeometryCanvas = (): GeometryContextValue => {
  const ctx = useContext(GeometryContext);
  if (!ctx) {
    throw new Error('useGeometryCanvas must be used inside <GeometryCanvas>.');
  }
  return ctx;
};
