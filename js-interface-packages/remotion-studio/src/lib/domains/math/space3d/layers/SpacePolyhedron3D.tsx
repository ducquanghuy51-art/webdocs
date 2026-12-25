import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  Point3D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useSpace3D} from '../../contexts/Space3DContext';

export type PolyhedronPreset = 'pyramid-quad' | 'pyramid-tri' | 'prism-tri' | 'box';

export interface PolyhedronParams {
  a?: number;
  b?: number;
  h?: number;
  apexAt?: 'center' | 'A';
}

export interface SpacePolyhedron3DProps extends MotionTimingProps {
  preset?: PolyhedronPreset;
  params?: PolyhedronParams;
  vertices?: Record<string, Point3D>;
  faces?: string[][];
  labels?: Record<string, string>;
  hiddenEdges?: Array<[string, string]>;
  showVertices?: boolean;
  showLabels?: boolean;
  faceFill?: string;
  stroke?: string;
  strokeWidth?: number;
}

interface PresetGeometry {
  vertices: Record<string, Point3D>;
  faces: string[][];
  defaultLabels: Record<string, string>;
}

const buildPreset = (preset: PolyhedronPreset, params?: PolyhedronParams): PresetGeometry => {
  const a = params?.a ?? 2.8;
  const b = params?.b ?? 3.4;
  const h = params?.h ?? 3.4;
  const apexAt = params?.apexAt ?? 'center';

  if (preset === 'pyramid-tri') {
    const vertices: Record<string, Point3D> = {
      A: {x: a / 2, y: -b / 2, z: 0},
      B: {x: a / 2, y: b / 2, z: 0},
      C: {x: -a / 2, y: 0, z: 0},
      S: apexAt === 'A' ? {x: a / 2, y: -b / 2, z: h} : {x: 0, y: 0, z: h},
    };
    const faces = [
      ['A', 'C', 'B'],
      ['A', 'B', 'S'],
      ['B', 'C', 'S'],
      ['C', 'A', 'S'],
    ];
    return {vertices, faces, defaultLabels: {A: 'A', B: 'B', C: 'C', S: 'S'}};
  }

  if (preset === 'prism-tri') {
    const vertices: Record<string, Point3D> = {
      A: {x: a / 2, y: -b / 2, z: 0},
      B: {x: a / 2, y: b / 2, z: 0},
      C: {x: -a / 2, y: 0, z: 0},
      A1: {x: a / 2, y: -b / 2, z: h},
      B1: {x: a / 2, y: b / 2, z: h},
      C1: {x: -a / 2, y: 0, z: h},
    };
    const faces = [
      ['A', 'C', 'B'],
      ['A1', 'B1', 'C1'],
      ['A', 'B', 'B1', 'A1'],
      ['B', 'C', 'C1', 'B1'],
      ['C', 'A', 'A1', 'C1'],
    ];
    return {
      vertices,
      faces,
      defaultLabels: {A: 'A', B: 'B', C: 'C', A1: "A'", B1: "B'", C1: "C'"},
    };
  }

  if (preset === 'box') {
    const vertices: Record<string, Point3D> = {
      A: {x: a / 2, y: -b / 2, z: 0},
      B: {x: a / 2, y: b / 2, z: 0},
      C: {x: -a / 2, y: b / 2, z: 0},
      D: {x: -a / 2, y: -b / 2, z: 0},
      A1: {x: a / 2, y: -b / 2, z: h},
      B1: {x: a / 2, y: b / 2, z: h},
      C1: {x: -a / 2, y: b / 2, z: h},
      D1: {x: -a / 2, y: -b / 2, z: h},
    };
    const faces = [
      ['A', 'D', 'C', 'B'],
      ['A1', 'B1', 'C1', 'D1'],
      ['A', 'B', 'B1', 'A1'],
      ['B', 'C', 'C1', 'B1'],
      ['C', 'D', 'D1', 'C1'],
      ['D', 'A', 'A1', 'D1'],
    ];
    return {
      vertices,
      faces,
      defaultLabels: {
        A: 'A',
        B: 'B',
        C: 'C',
        D: 'D',
        A1: "A'",
        B1: "B'",
        C1: "C'",
        D1: "D'",
      },
    };
  }

  // Default: pyramid-quad S.ABCD
  const vertices: Record<string, Point3D> = {
    A: {x: a / 2, y: -b / 2, z: 0},
    B: {x: a / 2, y: b / 2, z: 0},
    C: {x: -a / 2, y: b / 2, z: 0},
    D: {x: -a / 2, y: -b / 2, z: 0},
    S: apexAt === 'A' ? {x: a / 2, y: -b / 2, z: h} : {x: 0, y: 0, z: h},
  };
  const faces = [
    ['A', 'D', 'C', 'B'],
    ['A', 'B', 'S'],
    ['B', 'C', 'S'],
    ['C', 'D', 'S'],
    ['D', 'A', 'S'],
  ];
  return {vertices, faces, defaultLabels: {A: 'A', B: 'B', C: 'C', D: 'D', S: 'S'}};
};

export const SpacePolyhedron3D: React.FC<SpacePolyhedron3DProps> = ({
  preset = 'pyramid-quad',
  params,
  vertices: customVertices,
  faces: customFaces,
  labels: customLabels,
  hiddenEdges,
  showVertices = true,
  showLabels = true,
  faceFill,
  stroke,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 36,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.textPrimary;
  const resolvedFill = faceFill ?? theme.colors.accentSoft;
  const frame = useSafeFrame();
  const {project, isFaceVisible} = useSpace3D();

  const {verts, faceList, labelMap} = useMemo(() => {
    if (customVertices && customFaces) {
      const defLabels = Object.fromEntries(Object.keys(customVertices).map((k) => [k, k]));
      return {
        verts: customVertices,
        faceList: customFaces,
        labelMap: {...defLabels, ...customLabels},
      };
    }
    const p = buildPreset(preset, params);
    return {
      verts: p.vertices,
      faceList: p.faces,
      labelMap: {...p.defaultLabels, ...customLabels},
    };
  }, [preset, params, customVertices, customFaces, customLabels]);

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  if (progress <= 0.01) {
    return null;
  }

  // Project all vertices + compute centroid for radial label offset
  const projectedVerts: Record<string, {x: number; y: number; depth: number}> = {};
  let sumX = 0;
  let sumY = 0;
  const keys = Object.keys(verts);
  for (const k of keys) {
    const p = project(verts[k]);
    projectedVerts[k] = p;
    sumX += p.x;
    sumY += p.y;
  }
  const centroidX = keys.length > 0 ? sumX / keys.length : 0;
  const centroidY = keys.length > 0 ? sumY / keys.length : 0;

  // Determine face visibility and edge visibility
  const faceVisible = faceList.map((f) => isFaceVisible(f.map((id) => verts[id])));

  const edgeMap = new Map<
    string,
    {a: string; b: string; visibleCount: number; totalFaces: number}
  >();

  faceList.forEach((face, fIdx) => {
    for (let i = 0; i < face.length; i++) {
      const u = face[i];
      const v = face[(i + 1) % face.length];
      const key = u < v ? `${u}::${v}` : `${v}::${u}`;
      const existing = edgeMap.get(key);
      const visInc = faceVisible[fIdx] ? 1 : 0;
      if (existing) {
        existing.visibleCount += visInc;
        existing.totalFaces += 1;
      } else {
        edgeMap.set(key, {
          a: u < v ? u : v,
          b: u < v ? v : u,
          visibleCount: visInc,
          totalFaces: 1,
        });
      }
    }
  });

  const manualHiddenSet = new Set<string>(
    (hiddenEdges ?? []).map(([u, v]) => (u < v ? `${u}::${v}` : `${v}::${u}`))
  );

  const edges = Array.from(edgeMap.entries()).map(([key, info]) => {
    const isHidden = manualHiddenSet.size > 0 ? manualHiddenSet.has(key) : info.visibleCount === 0;
    return {...info, key, isHidden};
  });

  // Sort visible faces softly for translucent fill
  const fillOpacity = interpolate(progress, [0.4, 1], [0, 0.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <g>
      {faceList.map((face, fIdx) => {
        if (!faceVisible[fIdx]) {
          return null;
        }
        const d =
          face
            .map((id, i) => {
              const p = projectedVerts[id];
              return `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
            })
            .join(' ') + ' Z';
        return (
          <path key={`face-${fIdx}`} d={d} fill={resolvedFill} opacity={fillOpacity} stroke="none" />
        );
      })}

      {/* Hidden dashed edges first, then visible solid edges */}
      {edges
        .filter((e) => e.isHidden)
        .map((e) => {
          const p1 = projectedVerts[e.a];
          const p2 = projectedVerts[e.b];
          const cx = p1.x + (p2.x - p1.x) * progress;
          const cy = p1.y + (p2.y - p1.y) * progress;
          return (
            <line
              key={e.key}
              x1={p1.x}
              y1={p1.y}
              x2={cx}
              y2={cy}
              stroke={theme.colors.textSecondary}
              strokeWidth={Math.max(1.8, strokeWidth - 0.8)}
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
          );
        })}

      {edges
        .filter((e) => !e.isHidden)
        .map((e) => {
          const p1 = projectedVerts[e.a];
          const p2 = projectedVerts[e.b];
          const cx = p1.x + (p2.x - p1.x) * progress;
          const cy = p1.y + (p2.y - p1.y) * progress;
          return (
            <line
              key={e.key}
              x1={p1.x}
              y1={p1.y}
              x2={cx}
              y2={cy}
              stroke={resolvedStroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          );
        })}

      {showVertices &&
        keys.map((k) => {
          const p = projectedVerts[k];
          const dx = p.x - centroidX;
          const dy = p.y - centroidY;
          const len = Math.hypot(dx, dy) || 1;
          const lx = p.x + (dx / len) * 24;
          const ly = p.y + (dy / len) * 24;
          return (
            <g key={`v-${k}`} opacity={progress}>
              <circle cx={p.x} cy={p.y} r={4.5} fill={resolvedStroke} />
              {showLabels && labelMap[k] && (
                <SvgLatex
                  latex={labelMap[k]}
                  x={lx}
                  y={ly}
                  fontSize={23}
                  color={resolvedStroke}
                  halo
                />
              )}
            </g>
          );
        })}
    </g>
  );
};
