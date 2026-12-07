var e=`import React, {createContext, useContext} from 'react';\r
\r
/**\r
 * 2D point input compatible with both plain tuples \`[x, y]\` / \`readonly [x, y]\`\r
 * and object entities such as \`fastgeo\` \`PointEntity\` (\`{ x, y }\`).\r
 */\r
export type GeoPointInput = readonly [number, number] | {readonly x: number; readonly y: number};\r
\r
/**\r
 * Line or segment entity shape compatible with \`fastgeo\` \`LineEntity\`.\r
 */\r
export interface GeoLineInput {\r
  readonly p1: GeoPointInput;\r
  readonly p2: GeoPointInput;\r
  readonly segment?: boolean | undefined;\r
}\r
\r
/**\r
 * Circle or arc entity shape compatible with \`fastgeo\` \`CircleEntity\` / \`ArcEntity\`.\r
 */\r
export interface GeoCircleInput {\r
  readonly center: GeoPointInput;\r
  readonly radius: number;\r
  readonly startAngle?: number | undefined;\r
  readonly endAngle?: number | undefined;\r
  readonly anticlockwise?: boolean | undefined;\r
}\r
\r
/**\r
 * Triangle/polygon entity shape compatible with \`fastgeo\` \`TriangleEntity\`.\r
 */\r
export interface GeoTriangleInput {\r
  readonly vertices: readonly GeoPointInput[];\r
}\r
\r
/**\r
 * Vector entity shape compatible with \`fastgeo\` \`VectorEntity\`.\r
 */\r
export interface GeoVectorInput {\r
  readonly dx: number;\r
  readonly dy: number;\r
  readonly origin?: GeoPointInput | undefined;\r
}\r
\r
export function normalizeGeoPoint(pt: GeoPointInput): [number, number] {\r
  if (Array.isArray(pt)) {\r
    return [pt[0], pt[1]];\r
  }\r
  const obj = pt as {readonly x: number; readonly y: number};\r
  return [obj.x, obj.y];\r
}\r
\r
export interface GeoConicInput {\r
  readonly center: GeoPointInput;\r
  readonly a: number;\r
  readonly b?: number | undefined;\r
}\r
\r
export type GeoBoundableInput =\r
  | GeoPointInput\r
  | GeoLineInput\r
  | GeoCircleInput\r
  | GeoConicInput\r
  | GeoTriangleInput\r
  | GeoVectorInput\r
  | ReadonlyArray<GeoBoundableInput>\r
  | null\r
  | undefined;\r
\r
export interface ComputeGeoDomainsOptions {\r
  /** Extra margin ratio around detected bounding box on each side (default: 0.15). */\r
  paddingRatio?: number;\r
  /** Minimum span for degenerate/single-point inputs (default: 2). */\r
  minSpan?: number;\r
}\r
\r
/**\r
 * Pure deterministic bounding-box solver for \`GeometryCanvas\`.\r
 * Supports points, lines, circles (\`center ± radius\`), triangles, and nested arrays\r
 * (for computing a static Union Bounding Box across animation frames).\r
 */\r
export function computeGeoDomains(\r
  entities: ReadonlyArray<GeoBoundableInput>,\r
  options: ComputeGeoDomainsOptions = {},\r
): {xDomain: [number, number]; yDomain: [number, number]} {\r
  const paddingRatio = options.paddingRatio ?? 0.15;\r
  const minSpan = options.minSpan ?? 2;\r
\r
  let minX = Infinity;\r
  let maxX = -Infinity;\r
  let minY = Infinity;\r
  let maxY = -Infinity;\r
\r
  const expandPoint = (x: number, y: number) => {\r
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;\r
    if (x < minX) minX = x;\r
    if (x > maxX) maxX = x;\r
    if (y < minY) minY = y;\r
    if (y > maxY) maxY = y;\r
  };\r
\r
  const visit = (item: GeoBoundableInput): void => {\r
    if (item == null) return;\r
    if (Array.isArray(item)) {\r
      if (item.length >= 2 && typeof item[0] === 'number' && typeof item[1] === 'number') {\r
        expandPoint(item[0], item[1]);\r
      } else {\r
        for (const sub of item) {\r
          visit(sub as GeoBoundableInput);\r
        }\r
      }\r
      return;\r
    }\r
    if (typeof item === 'object') {\r
      if ('center' in item && 'radius' in item && typeof item.radius === 'number') {\r
        const [cx, cy] = normalizeGeoPoint(item.center);\r
        const r = Math.abs(item.radius);\r
        expandPoint(cx - r, cy - r);\r
        expandPoint(cx + r, cy + r);\r
        return;\r
      }\r
      if ('center' in item && 'a' in item && typeof item.a === 'number') {\r
        const [cx, cy] = normalizeGeoPoint(item.center);\r
        const rx = Math.abs(item.a);\r
        const ry = Math.abs(item.b ?? item.a);\r
        expandPoint(cx - rx, cy - ry);\r
        expandPoint(cx + rx, cy + ry);\r
        return;\r
      }\r
      if ('vertices' in item && Array.isArray(item.vertices)) {\r
        for (const v of item.vertices) {\r
          const [vx, vy] = normalizeGeoPoint(v);\r
          expandPoint(vx, vy);\r
        }\r
        return;\r
      }\r
      if ('p1' in item && 'p2' in item) {\r
        const [x1, y1] = normalizeGeoPoint(item.p1);\r
        const [x2, y2] = normalizeGeoPoint(item.p2);\r
        expandPoint(x1, y1);\r
        expandPoint(x2, y2);\r
        return;\r
      }\r
      if ('dx' in item && 'dy' in item && typeof item.dx === 'number' && typeof item.dy === 'number') {\r
        const [ox, oy] = item.origin ? normalizeGeoPoint(item.origin) : [0, 0];\r
        expandPoint(ox, oy);\r
        expandPoint(ox + item.dx, oy + item.dy);\r
        return;\r
      }\r
      if ('x' in item && 'y' in item) {\r
        expandPoint(item.x, item.y);\r
      }\r
    }\r
  };\r
\r
  for (const entity of entities) {\r
    visit(entity);\r
  }\r
\r
  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {\r
    return {xDomain: [-5, 5], yDomain: [-4, 4]};\r
  }\r
\r
  const rawSpanX = maxX - minX;\r
  const rawSpanY = maxY - minY;\r
  const cx = (minX + maxX) / 2;\r
  const cy = (minY + maxY) / 2;\r
  const spanX = Math.max(minSpan, rawSpanX);\r
  const spanY = Math.max(minSpan, rawSpanY);\r
  const padX = spanX * paddingRatio;\r
  const padY = spanY * paddingRatio;\r
\r
  return {\r
    xDomain: [cx - spanX / 2 - padX, cx + spanX / 2 + padX],\r
    yDomain: [cy - spanY / 2 - padY, cy + spanY / 2 + padY],\r
  };\r
}\r
\r
export interface GeometryContextValue {\r
  xDomain: [number, number];\r
  yDomain: [number, number];\r
  viewBoxWidth: number;\r
  viewBoxHeight: number;\r
  pxPerUnit: number;\r
  plotBounds: {\r
    left: number;\r
    right: number;\r
    top: number;\r
    bottom: number;\r
  };\r
  toSvgX: (x: number) => number;\r
  toSvgY: (y: number) => number;\r
}\r
\r
export const GeometryContext = createContext<GeometryContextValue | null>(null);\r
\r
export const useGeometryCanvas = (): GeometryContextValue => {\r
  const ctx = useContext(GeometryContext);\r
  if (!ctx) {\r
    throw new Error('useGeometryCanvas must be used inside <GeometryCanvas>.');\r
  }\r
  return ctx;\r
};\r
`;export{e as default};