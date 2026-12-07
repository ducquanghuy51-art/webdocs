var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {generatePolygonVertices, Point2D, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export interface OrganicSubstituent {\r
  /** 1-based vertex index on ring or chain */\r
  position: number;\r
  groupLatex: string;\r
  bondOrder?: 1 | 2 | 3;\r
  stereo?: 'none' | 'wedge' | 'dash';\r
  highlight?: boolean;\r
  color?: string;\r
}\r
\r
export interface OrganicStructureBuilderProps {\r
  template?: 'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain';\r
  chainLength?: number;\r
  substituents?: OrganicSubstituent[];\r
  /** 1-based bond indices along backbone to draw as double bonds */\r
  doubleBonds?: number[];\r
  /** 1-based bond indices along backbone to draw as triple bonds */\r
  tripleBonds?: number[];\r
  showNumbering?: boolean;\r
  skeletal?: boolean;\r
  bondLength?: number;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface BackboneGraph {\r
  vertices: Point2D[];\r
  edges: Array<[number, number]>;\r
  ringCenters: Array<{x: number; y: number; r: number}>;\r
}\r
\r
export const OrganicStructureBuilder: React.FC<OrganicStructureBuilderProps> = ({\r
  template = 'benzene',\r
  chainLength = 5,\r
  substituents = [],\r
  doubleBonds = [],\r
  tripleBonds = [],\r
  showNumbering = false,\r
  skeletal = true,\r
  bondLength = 96,\r
  delayFrames = 0,\r
  width = 860,\r
  height = 560,\r
  ariaLabel = 'Automated organic molecular structure diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
\r
  const graph = useMemo<BackboneGraph>(() => {\r
    const cx = width * 0.5;\r
    const cy = height * 0.5;\r
\r
    if (template === 'benzene' || template === 'cyclohexane' || template === 'cyclopentane') {\r
      const sides = template === 'cyclopentane' ? 5 : 6;\r
      // For regular n-gon, side length = 2*R*sin(pi/n) => R = bondLength / (2*sin(pi/n))\r
      const radius = bondLength / (2 * Math.sin(Math.PI / sides));\r
      const vertices = generatePolygonVertices(cx, cy, sides, radius, -90);\r
      const edges: Array<[number, number]> = [];\r
      for (let i = 0; i < sides; i++) {\r
        edges.push([i, (i + 1) % sides]);\r
      }\r
      const ringCenters =\r
        template === 'benzene' ? [{x: cx, y: cy, r: radius * 0.58}] : [];\r
      return {vertices, edges, ringCenters};\r
    }\r
\r
    if (template === 'naphthalene') {\r
      const r = bondLength;\r
      const dx = (Math.sqrt(3) / 2) * r;\r
      const leftRing = generatePolygonVertices(cx - dx, cy, 6, r, -90);\r
      const rightRing = generatePolygonVertices(cx + dx, cy, 6, r, -90);\r
      // Merge shared central bond vertices (left indices 1,2 == right indices 5,4)\r
      const vertices: Point2D[] = [\r
        leftRing[0], // 1 (idx 0)\r
        leftRing[1], // 2 (idx 1 - top bridge)\r
        rightRing[0], // 3 (idx 2)\r
        rightRing[1], // 4 (idx 3)\r
        rightRing[2], // 5 (idx 4)\r
        rightRing[3], // 6 (idx 5)\r
        rightRing[4], // 7 (idx 6 - bottom bridge)\r
        leftRing[3], // 8 (idx 7)\r
        leftRing[4], // 9 (idx 8)\r
        leftRing[5], // 10 (idx 9)\r
      ];\r
      const edges: Array<[number, number]> = [\r
        [0, 1],\r
        [1, 2],\r
        [2, 3],\r
        [3, 4],\r
        [4, 5],\r
        [5, 6],\r
        [6, 7],\r
        [7, 8],\r
        [8, 9],\r
        [9, 0],\r
        [1, 6], // bridge bond\r
      ];\r
      return {\r
        vertices,\r
        edges,\r
        ringCenters: [\r
          {x: cx - dx, y: cy, r: r * 0.56},\r
          {x: cx + dx, y: cy, r: r * 0.56},\r
        ],\r
      };\r
    }\r
\r
    // 'zigzag-chain': standard 120-deg sp2/sp3 skeletal carbon chain\r
    const safeLen = Math.max(2, Math.min(12, Math.round(chainLength)));\r
    const stepX = bondLength * Math.cos(Math.PI / 6);\r
    const stepY = bondLength * Math.sin(Math.PI / 6);\r
    const totalW = (safeLen - 1) * stepX;\r
    const startX = cx - totalW / 2;\r
    const vertices: Point2D[] = [];\r
    const edges: Array<[number, number]> = [];\r
    for (let i = 0; i < safeLen; i++) {\r
      const yOff = i % 2 === 0 ? stepY * 0.5 : -stepY * 0.5;\r
      vertices.push({x: startX + i * stepX, y: cy + yOff});\r
      if (i > 0) {\r
        edges.push([i - 1, i]);\r
      }\r
    }\r
    return {vertices, edges, ringCenters: []};\r
  }, [template, chainLength, bondLength, width, height]);\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const drawProg = interpolate(localFrame, [0, 22], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  // Compute centroid for outward substituent vectors\r
  const centroid = useMemo(() => {\r
    const n = graph.vertices.length || 1;\r
    return {\r
      x: graph.vertices.reduce((s, p) => s + p.x, 0) / n,\r
      y: graph.vertices.reduce((s, p) => s + p.y, 0) / n,\r
    };\r
  }, [graph.vertices]);\r
\r
  const getOutwardDir = (vIdx: number): Point2D => {\r
    const v = graph.vertices[vIdx];\r
    if (template === 'zigzag-chain') {\r
      // Top vertices point upward (-y), bottom vertices point downward (+y)\r
      if (vIdx === 0) return {x: -Math.cos(Math.PI / 6), y: 0.5};\r
      if (vIdx === graph.vertices.length - 1) {\r
        return {x: Math.cos(Math.PI / 6), y: vIdx % 2 === 0 ? 0.5 : -0.5};\r
      }\r
      return vIdx % 2 === 0 ? {x: 0, y: 1} : {x: 0, y: -1};\r
    }\r
    const dx = v.x - centroid.x;\r
    const dy = v.y - centroid.y;\r
    const d = Math.hypot(dx, dy) || 1;\r
    return {x: dx / d, y: dy / d};\r
  };\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Aromatic rings */}\r
      {graph.ringCenters.map((rc, idx) => (\r
        <circle\r
          key={\`ring-\${idx}\`}\r
          cx={rc.x}\r
          cy={rc.y}\r
          r={rc.r}\r
          fill="none"\r
          stroke={theme.colors.accent}\r
          strokeWidth={2.8}\r
          strokeDasharray="6 4"\r
          opacity={drawProg}\r
        />\r
      ))}\r
\r
      {/* Backbone bonds */}\r
      {graph.edges.map(([iA, iB], eIdx) => {\r
        const a = graph.vertices[iA];\r
        const b = graph.vertices[iB];\r
        const bondNum = eIdx + 1;\r
        const order = tripleBonds.includes(bondNum)\r
          ? 3\r
          : doubleBonds.includes(bondNum)\r
            ? 2\r
            : 1;\r
        const dx = b.x - a.x;\r
        const dy = b.y - a.y;\r
        const len = Math.hypot(dx, dy) || 1;\r
        const nx = -dy / len;\r
        const ny = dx / len;\r
        const offsets = order === 1 ? [0] : order === 2 ? [-5.5, 5.5] : [-8.5, 0, 8.5];\r
        const ex = a.x + dx * drawProg;\r
        const ey = a.y + dy * drawProg;\r
        return (\r
          <g key={\`eb-\${eIdx}\`}>\r
            {offsets.map((off, oIdx) => (\r
              <line\r
                key={\`ebl-\${oIdx}\`}\r
                x1={a.x + nx * off}\r
                y1={a.y + ny * off}\r
                x2={ex + nx * off}\r
                y2={ey + ny * off}\r
                stroke={theme.colors.textSecondary}\r
                strokeWidth={3.6}\r
                strokeLinecap="round"\r
              />\r
            ))}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Substituents automatically radiating outward */}\r
      {substituents.map((sub, sIdx) => {\r
        const vIdx = sub.position - 1;\r
        const v = graph.vertices[vIdx];\r
        if (!v) return null;\r
        const dir = getOutwardDir(vIdx);\r
        const subLen = bondLength * 0.85;\r
        const sx = v.x + dir.x * subLen * drawProg;\r
        const sy = v.y + dir.y * subLen * drawProg;\r
        const nx = -dir.y;\r
        const ny = dir.x;\r
        const col = sub.color ?? (sub.highlight ? theme.colors.accent : theme.colors.textPrimary);\r
        const order = sub.bondOrder ?? 1;\r
        const offsets = order === 1 ? [0] : order === 2 ? [-5, 5] : [-8, 0, 8];\r
\r
        const labelX = v.x + dir.x * (subLen + 28);\r
        const labelY = v.y + dir.y * (subLen + 26);\r
\r
        return (\r
          <g key={\`sub-\${sIdx}-\${sub.position}\`}>\r
            {sub.stereo === 'wedge' ? (\r
              <polygon\r
                points={\`\${v.x},\${v.y} \${sx + nx * 7},\${sy + ny * 7} \${sx - nx * 7},\${sy - ny * 7}\`}\r
                fill={col}\r
              />\r
            ) : sub.stereo === 'dash' ? (\r
              Array.from({length: 5}, (_, rIdx) => {\r
                const f = (rIdx + 1) / 6;\r
                const rx = v.x + (sx - v.x) * f;\r
                const ry = v.y + (sy - v.y) * f;\r
                const w = 2 + f * 6;\r
                return (\r
                  <line\r
                    key={\`sd-\${rIdx}\`}\r
                    x1={rx - nx * w}\r
                    y1={ry - ny * w}\r
                    x2={rx + nx * w}\r
                    y2={ry + ny * w}\r
                    stroke={col}\r
                    strokeWidth={2.4}\r
                  />\r
                );\r
              })\r
            ) : (\r
              offsets.map((off, oIdx) => (\r
                <line\r
                  key={\`sl-\${oIdx}\`}\r
                  x1={v.x + nx * off}\r
                  y1={v.y + ny * off}\r
                  x2={sx + nx * off}\r
                  y2={sy + ny * off}\r
                  stroke={sub.highlight ? theme.colors.accent : theme.colors.textSecondary}\r
                  strokeWidth={3.2}\r
                  strokeLinecap="round"\r
                />\r
              ))\r
            )}\r
\r
            {sub.highlight && (\r
              <circle\r
                cx={labelX}\r
                cy={labelY}\r
                r={26}\r
                fill={theme.colors.accentSoft}\r
                stroke={theme.colors.accent}\r
                strokeWidth={2}\r
              />\r
            )}\r
            <SvgLatex\r
              latex={sub.groupLatex}\r
              x={labelX}\r
              y={labelY}\r
              fontSize={24}\r
              color={col}\r
              halo\r
            />\r
          </g>\r
        );\r
      })}\r
\r
      {/* Vertex nodes (explicit C or skeletal joints) + optional IUPAC numbering */}\r
      {graph.vertices.map((v, idx) => (\r
        <g key={\`vx-\${idx}\`}>\r
          {!skeletal ? (\r
            <>\r
              <circle cx={v.x} cy={v.y} r={18} fill={theme.colors.background} />\r
              <SvgLatex\r
                latex="\\text{C}"\r
                x={v.x}\r
                y={v.y}\r
                fontSize={22}\r
                color={theme.colors.textPrimary}\r
              />\r
            </>\r
          ) : (\r
            <circle cx={v.x} cy={v.y} r={4.2} fill={theme.colors.textSecondary} />\r
          )}\r
\r
          {showNumbering && (\r
            <SvgLatex\r
              latex={\`\${idx + 1}\`}\r
              x={v.x + (v.x - centroid.x) * 0.16}\r
              y={v.y + (v.y - centroid.y) * 0.16 - (template === 'zigzag-chain' ? 18 : 0)}\r
              fontSize={16}\r
              color={theme.colors.warning}\r
              halo\r
            />\r
          )}\r
        </g>\r
      ))}\r
    </svg>\r
  );\r
};\r
`;export{e as default};