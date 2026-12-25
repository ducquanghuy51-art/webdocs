import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  generatePolygonVertices,
  Point2D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface OrganicSubstituent {
  /** 1-based vertex index on ring or chain */
  position: number;
  groupLatex: string;
  bondOrder?: 1 | 2 | 3;
  stereo?: 'none' | 'wedge' | 'dash';
  highlight?: boolean;
  color?: string;
}

export interface OrgChemStructureBuilderProps {
  template?: 'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain';
  chainLength?: number;
  substituents?: OrganicSubstituent[];
  /** 1-based bond indices along backbone to draw as double bonds */
  doubleBonds?: number[];
  /** 1-based bond indices along backbone to draw as triple bonds */
  tripleBonds?: number[];
  showNumbering?: boolean;
  skeletal?: boolean;
  bondLength?: number;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface BackboneGraph {
  vertices: Point2D[];
  edges: Array<[number, number]>;
  ringCenters: Array<{x: number; y: number; r: number}>;
}

export const OrgChemStructureBuilder: React.FC<OrgChemStructureBuilderProps> = ({
  template = 'benzene',
  chainLength = 5,
  substituents = [],
  doubleBonds = [],
  tripleBonds = [],
  showNumbering = false,
  skeletal = true,
  bondLength = 96,
  delayFrames = 0,
  width = 860,
  height = 560,
  ariaLabel = 'Automated organic molecular structure diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const graph = useMemo<BackboneGraph>(() => {
    const cx = width * 0.5;
    const cy = height * 0.5;

    if (template === 'benzene' || template === 'cyclohexane' || template === 'cyclopentane') {
      const sides = template === 'cyclopentane' ? 5 : 6;
      // For regular n-gon, side length = 2*R*sin(pi/n) => R = bondLength / (2*sin(pi/n))
      const radius = bondLength / (2 * Math.sin(Math.PI / sides));
      const vertices = generatePolygonVertices(cx, cy, sides, radius, -90);
      const edges: Array<[number, number]> = [];
      for (let i = 0; i < sides; i++) {
        edges.push([i, (i + 1) % sides]);
      }
      const ringCenters =
        template === 'benzene' ? [{x: cx, y: cy, r: radius * 0.58}] : [];
      return {vertices, edges, ringCenters};
    }

    if (template === 'naphthalene') {
      const r = bondLength;
      const dx = (Math.sqrt(3) / 2) * r;
      const leftRing = generatePolygonVertices(cx - dx, cy, 6, r, -90);
      const rightRing = generatePolygonVertices(cx + dx, cy, 6, r, -90);
      // Merge shared central bond vertices (left indices 1,2 == right indices 5,4)
      const vertices: Point2D[] = [
        leftRing[0], // 1 (idx 0)
        leftRing[1], // 2 (idx 1 - top bridge)
        rightRing[0], // 3 (idx 2)
        rightRing[1], // 4 (idx 3)
        rightRing[2], // 5 (idx 4)
        rightRing[3], // 6 (idx 5)
        rightRing[4], // 7 (idx 6 - bottom bridge)
        leftRing[3], // 8 (idx 7)
        leftRing[4], // 9 (idx 8)
        leftRing[5], // 10 (idx 9)
      ];
      const edges: Array<[number, number]> = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 0],
        [1, 6], // bridge bond
      ];
      return {
        vertices,
        edges,
        ringCenters: [
          {x: cx - dx, y: cy, r: r * 0.56},
          {x: cx + dx, y: cy, r: r * 0.56},
        ],
      };
    }

    // 'zigzag-chain': standard 120-deg sp2/sp3 skeletal carbon chain
    const safeLen = Math.max(2, Math.min(12, Math.round(chainLength)));
    const stepX = bondLength * Math.cos(Math.PI / 6);
    const stepY = bondLength * Math.sin(Math.PI / 6);
    const totalW = (safeLen - 1) * stepX;
    const startX = cx - totalW / 2;
    const vertices: Point2D[] = [];
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < safeLen; i++) {
      const yOff = i % 2 === 0 ? stepY * 0.5 : -stepY * 0.5;
      vertices.push({x: startX + i * stepX, y: cy + yOff});
      if (i > 0) {
        edges.push([i - 1, i]);
      }
    }
    return {vertices, edges, ringCenters: []};
  }, [template, chainLength, bondLength, width, height]);

  const localFrame = Math.max(0, frame - delayFrames);
  const drawProg = interpolate(localFrame, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Compute centroid for outward substituent vectors
  const centroid = useMemo(() => {
    const n = graph.vertices.length || 1;
    return {
      x: graph.vertices.reduce((s, p) => s + p.x, 0) / n,
      y: graph.vertices.reduce((s, p) => s + p.y, 0) / n,
    };
  }, [graph.vertices]);

  const getOutwardDir = (vIdx: number): Point2D => {
    const v = graph.vertices[vIdx];
    if (template === 'zigzag-chain') {
      // Top vertices point upward (-y), bottom vertices point downward (+y)
      if (vIdx === 0) return {x: -Math.cos(Math.PI / 6), y: 0.5};
      if (vIdx === graph.vertices.length - 1) {
        return {x: Math.cos(Math.PI / 6), y: vIdx % 2 === 0 ? 0.5 : -0.5};
      }
      return vIdx % 2 === 0 ? {x: 0, y: 1} : {x: 0, y: -1};
    }
    const dx = v.x - centroid.x;
    const dy = v.y - centroid.y;
    const d = Math.hypot(dx, dy) || 1;
    return {x: dx / d, y: dy / d};
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Aromatic rings */}
      {graph.ringCenters.map((rc, idx) => (
        <circle
          key={`ring-${idx}`}
          cx={rc.x}
          cy={rc.y}
          r={rc.r}
          fill="none"
          stroke={theme.colors.accent}
          strokeWidth={2.8}
          strokeDasharray="6 4"
          opacity={drawProg}
        />
      ))}

      {/* Backbone bonds */}
      {graph.edges.map(([iA, iB], eIdx) => {
        const a = graph.vertices[iA];
        const b = graph.vertices[iB];
        const bondNum = eIdx + 1;
        const order = tripleBonds.includes(bondNum)
          ? 3
          : doubleBonds.includes(bondNum)
            ? 2
            : 1;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const offsets = order === 1 ? [0] : order === 2 ? [-5.5, 5.5] : [-8.5, 0, 8.5];
        const ex = a.x + dx * drawProg;
        const ey = a.y + dy * drawProg;
        return (
          <g key={`eb-${eIdx}`}>
            {offsets.map((off, oIdx) => (
              <line
                key={`ebl-${oIdx}`}
                x1={a.x + nx * off}
                y1={a.y + ny * off}
                x2={ex + nx * off}
                y2={ey + ny * off}
                stroke={theme.colors.textSecondary}
                strokeWidth={3.6}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}

      {/* Substituents automatically radiating outward */}
      {substituents.map((sub, sIdx) => {
        const vIdx = sub.position - 1;
        const v = graph.vertices[vIdx];
        if (!v) return null;
        const dir = getOutwardDir(vIdx);
        const subLen = bondLength * 0.85;
        const sx = v.x + dir.x * subLen * drawProg;
        const sy = v.y + dir.y * subLen * drawProg;
        const nx = -dir.y;
        const ny = dir.x;
        const col = sub.color ?? (sub.highlight ? theme.colors.accent : theme.colors.textPrimary);
        const order = sub.bondOrder ?? 1;
        const offsets = order === 1 ? [0] : order === 2 ? [-5, 5] : [-8, 0, 8];

        const labelX = v.x + dir.x * (subLen + 28);
        const labelY = v.y + dir.y * (subLen + 26);

        return (
          <g key={`sub-${sIdx}-${sub.position}`}>
            {sub.stereo === 'wedge' ? (
              <polygon
                points={`${v.x},${v.y} ${sx + nx * 7},${sy + ny * 7} ${sx - nx * 7},${sy - ny * 7}`}
                fill={col}
              />
            ) : sub.stereo === 'dash' ? (
              Array.from({length: 5}, (_, rIdx) => {
                const f = (rIdx + 1) / 6;
                const rx = v.x + (sx - v.x) * f;
                const ry = v.y + (sy - v.y) * f;
                const w = 2 + f * 6;
                return (
                  <line
                    key={`sd-${rIdx}`}
                    x1={rx - nx * w}
                    y1={ry - ny * w}
                    x2={rx + nx * w}
                    y2={ry + ny * w}
                    stroke={col}
                    strokeWidth={2.4}
                  />
                );
              })
            ) : (
              offsets.map((off, oIdx) => (
                <line
                  key={`sl-${oIdx}`}
                  x1={v.x + nx * off}
                  y1={v.y + ny * off}
                  x2={sx + nx * off}
                  y2={sy + ny * off}
                  stroke={sub.highlight ? theme.colors.accent : theme.colors.textSecondary}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                />
              ))
            )}

            {sub.highlight && (
              <circle
                cx={labelX}
                cy={labelY}
                r={26}
                fill={theme.colors.accentSoft}
                stroke={theme.colors.accent}
                strokeWidth={2}
              />
            )}
            <SvgLatex
              latex={sub.groupLatex}
              x={labelX}
              y={labelY}
              fontSize={24}
              color={col}
              halo
            />
          </g>
        );
      })}

      {/* Vertex nodes (explicit C or skeletal joints) + optional IUPAC numbering */}
      {graph.vertices.map((v, idx) => (
        <g key={`vx-${idx}`}>
          {!skeletal ? (
            <>
              <circle cx={v.x} cy={v.y} r={18} fill={theme.colors.background} />
              <SvgLatex
                latex="\text{C}"
                x={v.x}
                y={v.y}
                fontSize={22}
                color={theme.colors.textPrimary}
              />
            </>
          ) : (
            <circle cx={v.x} cy={v.y} r={4.2} fill={theme.colors.textSecondary} />
          )}

          {showNumbering && (
            <SvgLatex
              latex={`${idx + 1}`}
              x={v.x + (v.x - centroid.x) * 0.16}
              y={v.y + (v.y - centroid.y) * 0.16 - (template === 'zigzag-chain' ? 18 : 0)}
              fontSize={16}
              color={theme.colors.warning}
              halo
            />
          )}
        </g>
      ))}
    </svg>
  );
};
