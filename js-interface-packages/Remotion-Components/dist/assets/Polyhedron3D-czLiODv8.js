var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, Point3D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useSpace3D} from './Space3DContext';\r
\r
export type PolyhedronPreset = 'pyramid-quad' | 'pyramid-tri' | 'prism-tri' | 'box';\r
\r
export interface PolyhedronParams {\r
  a?: number;\r
  b?: number;\r
  h?: number;\r
  apexAt?: 'center' | 'A';\r
}\r
\r
export interface Polyhedron3DProps extends MotionTimingProps {\r
  preset?: PolyhedronPreset;\r
  params?: PolyhedronParams;\r
  vertices?: Record<string, Point3D>;\r
  faces?: string[][];\r
  labels?: Record<string, string>;\r
  hiddenEdges?: Array<[string, string]>;\r
  showVertices?: boolean;\r
  showLabels?: boolean;\r
  faceFill?: string;\r
  stroke?: string;\r
  strokeWidth?: number;\r
}\r
\r
interface PresetGeometry {\r
  vertices: Record<string, Point3D>;\r
  faces: string[][];\r
  defaultLabels: Record<string, string>;\r
}\r
\r
const buildPreset = (preset: PolyhedronPreset, params?: PolyhedronParams): PresetGeometry => {\r
  const a = params?.a ?? 2.8;\r
  const b = params?.b ?? 3.4;\r
  const h = params?.h ?? 3.4;\r
  const apexAt = params?.apexAt ?? 'center';\r
\r
  if (preset === 'pyramid-tri') {\r
    const vertices: Record<string, Point3D> = {\r
      A: {x: a / 2, y: -b / 2, z: 0},\r
      B: {x: a / 2, y: b / 2, z: 0},\r
      C: {x: -a / 2, y: 0, z: 0},\r
      S: apexAt === 'A' ? {x: a / 2, y: -b / 2, z: h} : {x: 0, y: 0, z: h},\r
    };\r
    const faces = [\r
      ['A', 'C', 'B'],\r
      ['A', 'B', 'S'],\r
      ['B', 'C', 'S'],\r
      ['C', 'A', 'S'],\r
    ];\r
    return {vertices, faces, defaultLabels: {A: 'A', B: 'B', C: 'C', S: 'S'}};\r
  }\r
\r
  if (preset === 'prism-tri') {\r
    const vertices: Record<string, Point3D> = {\r
      A: {x: a / 2, y: -b / 2, z: 0},\r
      B: {x: a / 2, y: b / 2, z: 0},\r
      C: {x: -a / 2, y: 0, z: 0},\r
      A1: {x: a / 2, y: -b / 2, z: h},\r
      B1: {x: a / 2, y: b / 2, z: h},\r
      C1: {x: -a / 2, y: 0, z: h},\r
    };\r
    const faces = [\r
      ['A', 'C', 'B'],\r
      ['A1', 'B1', 'C1'],\r
      ['A', 'B', 'B1', 'A1'],\r
      ['B', 'C', 'C1', 'B1'],\r
      ['C', 'A', 'A1', 'C1'],\r
    ];\r
    return {\r
      vertices,\r
      faces,\r
      defaultLabels: {A: 'A', B: 'B', C: 'C', A1: "A'", B1: "B'", C1: "C'"},\r
    };\r
  }\r
\r
  if (preset === 'box') {\r
    const vertices: Record<string, Point3D> = {\r
      A: {x: a / 2, y: -b / 2, z: 0},\r
      B: {x: a / 2, y: b / 2, z: 0},\r
      C: {x: -a / 2, y: b / 2, z: 0},\r
      D: {x: -a / 2, y: -b / 2, z: 0},\r
      A1: {x: a / 2, y: -b / 2, z: h},\r
      B1: {x: a / 2, y: b / 2, z: h},\r
      C1: {x: -a / 2, y: b / 2, z: h},\r
      D1: {x: -a / 2, y: -b / 2, z: h},\r
    };\r
    const faces = [\r
      ['A', 'D', 'C', 'B'],\r
      ['A1', 'B1', 'C1', 'D1'],\r
      ['A', 'B', 'B1', 'A1'],\r
      ['B', 'C', 'C1', 'B1'],\r
      ['C', 'D', 'D1', 'C1'],\r
      ['D', 'A', 'A1', 'D1'],\r
    ];\r
    return {\r
      vertices,\r
      faces,\r
      defaultLabels: {\r
        A: 'A',\r
        B: 'B',\r
        C: 'C',\r
        D: 'D',\r
        A1: "A'",\r
        B1: "B'",\r
        C1: "C'",\r
        D1: "D'",\r
      },\r
    };\r
  }\r
\r
  // Default: pyramid-quad S.ABCD\r
  const vertices: Record<string, Point3D> = {\r
    A: {x: a / 2, y: -b / 2, z: 0},\r
    B: {x: a / 2, y: b / 2, z: 0},\r
    C: {x: -a / 2, y: b / 2, z: 0},\r
    D: {x: -a / 2, y: -b / 2, z: 0},\r
    S: apexAt === 'A' ? {x: a / 2, y: -b / 2, z: h} : {x: 0, y: 0, z: h},\r
  };\r
  const faces = [\r
    ['A', 'D', 'C', 'B'],\r
    ['A', 'B', 'S'],\r
    ['B', 'C', 'S'],\r
    ['C', 'D', 'S'],\r
    ['D', 'A', 'S'],\r
  ];\r
  return {vertices, faces, defaultLabels: {A: 'A', B: 'B', C: 'C', D: 'D', S: 'S'}};\r
};\r
\r
export const Polyhedron3D: React.FC<Polyhedron3DProps> = ({\r
  preset = 'pyramid-quad',\r
  params,\r
  vertices: customVertices,\r
  faces: customFaces,\r
  labels: customLabels,\r
  hiddenEdges,\r
  showVertices = true,\r
  showLabels = true,\r
  faceFill,\r
  stroke,\r
  strokeWidth = 3,\r
  delayFrames = 0,\r
  durationFrames = 36,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStroke = stroke ?? theme.colors.textPrimary;\r
  const resolvedFill = faceFill ?? theme.colors.accentSoft;\r
  const frame = useSafeFrame();\r
  const {project, isFaceVisible} = useSpace3D();\r
\r
  const {verts, faceList, labelMap} = useMemo(() => {\r
    if (customVertices && customFaces) {\r
      const defLabels = Object.fromEntries(Object.keys(customVertices).map((k) => [k, k]));\r
      return {\r
        verts: customVertices,\r
        faceList: customFaces,\r
        labelMap: {...defLabels, ...customLabels},\r
      };\r
    }\r
    const p = buildPreset(preset, params);\r
    return {\r
      verts: p.vertices,\r
      faceList: p.faces,\r
      labelMap: {...p.defaultLabels, ...customLabels},\r
    };\r
  }, [preset, params, customVertices, customFaces, customLabels]);\r
\r
  const localFrame = frame - delayFrames;\r
  const progress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  if (progress <= 0.01) {\r
    return null;\r
  }\r
\r
  // Project all vertices + compute centroid for radial label offset\r
  const projectedVerts: Record<string, {x: number; y: number; depth: number}> = {};\r
  let sumX = 0;\r
  let sumY = 0;\r
  const keys = Object.keys(verts);\r
  for (const k of keys) {\r
    const p = project(verts[k]);\r
    projectedVerts[k] = p;\r
    sumX += p.x;\r
    sumY += p.y;\r
  }\r
  const centroidX = keys.length > 0 ? sumX / keys.length : 0;\r
  const centroidY = keys.length > 0 ? sumY / keys.length : 0;\r
\r
  // Determine face visibility and edge visibility\r
  const faceVisible = faceList.map((f) => isFaceVisible(f.map((id) => verts[id])));\r
\r
  const edgeMap = new Map<\r
    string,\r
    {a: string; b: string; visibleCount: number; totalFaces: number}\r
  >();\r
\r
  faceList.forEach((face, fIdx) => {\r
    for (let i = 0; i < face.length; i++) {\r
      const u = face[i];\r
      const v = face[(i + 1) % face.length];\r
      const key = u < v ? \`\${u}::\${v}\` : \`\${v}::\${u}\`;\r
      const existing = edgeMap.get(key);\r
      const visInc = faceVisible[fIdx] ? 1 : 0;\r
      if (existing) {\r
        existing.visibleCount += visInc;\r
        existing.totalFaces += 1;\r
      } else {\r
        edgeMap.set(key, {\r
          a: u < v ? u : v,\r
          b: u < v ? v : u,\r
          visibleCount: visInc,\r
          totalFaces: 1,\r
        });\r
      }\r
    }\r
  });\r
\r
  const manualHiddenSet = new Set<string>(\r
    (hiddenEdges ?? []).map(([u, v]) => (u < v ? \`\${u}::\${v}\` : \`\${v}::\${u}\`))\r
  );\r
\r
  const edges = Array.from(edgeMap.entries()).map(([key, info]) => {\r
    const isHidden = manualHiddenSet.size > 0 ? manualHiddenSet.has(key) : info.visibleCount === 0;\r
    return {...info, key, isHidden};\r
  });\r
\r
  // Sort visible faces softly for translucent fill\r
  const fillOpacity = interpolate(progress, [0.4, 1], [0, 0.25], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  return (\r
    <g>\r
      {faceList.map((face, fIdx) => {\r
        if (!faceVisible[fIdx]) {\r
          return null;\r
        }\r
        const d =\r
          face\r
            .map((id, i) => {\r
              const p = projectedVerts[id];\r
              return \`\${i === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`;\r
            })\r
            .join(' ') + ' Z';\r
        return (\r
          <path key={\`face-\${fIdx}\`} d={d} fill={resolvedFill} opacity={fillOpacity} stroke="none" />\r
        );\r
      })}\r
\r
      {/* Hidden dashed edges first, then visible solid edges */}\r
      {edges\r
        .filter((e) => e.isHidden)\r
        .map((e) => {\r
          const p1 = projectedVerts[e.a];\r
          const p2 = projectedVerts[e.b];\r
          const cx = p1.x + (p2.x - p1.x) * progress;\r
          const cy = p1.y + (p2.y - p1.y) * progress;\r
          return (\r
            <line\r
              key={e.key}\r
              x1={p1.x}\r
              y1={p1.y}\r
              x2={cx}\r
              y2={cy}\r
              stroke={theme.colors.textMuted}\r
              strokeWidth={Math.max(1.8, strokeWidth - 0.8)}\r
              strokeDasharray="8 6"\r
              strokeLinecap="round"\r
            />\r
          );\r
        })}\r
\r
      {edges\r
        .filter((e) => !e.isHidden)\r
        .map((e) => {\r
          const p1 = projectedVerts[e.a];\r
          const p2 = projectedVerts[e.b];\r
          const cx = p1.x + (p2.x - p1.x) * progress;\r
          const cy = p1.y + (p2.y - p1.y) * progress;\r
          return (\r
            <line\r
              key={e.key}\r
              x1={p1.x}\r
              y1={p1.y}\r
              x2={cx}\r
              y2={cy}\r
              stroke={resolvedStroke}\r
              strokeWidth={strokeWidth}\r
              strokeLinecap="round"\r
            />\r
          );\r
        })}\r
\r
      {showVertices &&\r
        keys.map((k) => {\r
          const p = projectedVerts[k];\r
          const dx = p.x - centroidX;\r
          const dy = p.y - centroidY;\r
          const len = Math.hypot(dx, dy) || 1;\r
          const lx = p.x + (dx / len) * 24;\r
          const ly = p.y + (dy / len) * 24;\r
          return (\r
            <g key={\`v-\${k}\`} opacity={progress}>\r
              <circle cx={p.x} cy={p.y} r={4.5} fill={resolvedStroke} />\r
              {showLabels && labelMap[k] && (\r
                <SvgLatex\r
                  latex={labelMap[k]}\r
                  x={lx}\r
                  y={ly}\r
                  fontSize={23}\r
                  color={resolvedStroke}\r
                  halo\r
                />\r
              )}\r
            </g>\r
          );\r
        })}\r
    </g>\r
  );\r
};\r
`;export{e as default};