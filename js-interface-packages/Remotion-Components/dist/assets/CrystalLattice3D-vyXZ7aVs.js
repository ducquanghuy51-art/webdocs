var e=`import React, {useMemo} from 'react';\r
import {\r
  Point3D,\r
  projectOrbit3D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type LatticeType = 'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond';\r
\r
export interface CrystalLattice3DProps {\r
  latticeType?: LatticeType;\r
  yawDeg?: number | ((t: number) => number);\r
  pitchDeg?: number;\r
  highlightUnitSlice?: boolean;\r
  showPackingInfo?: boolean;\r
  atomRadiiMode?: 'ball-and-stick' | 'space-filling';\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface LatticeAtom {\r
  id: string;\r
  pos: Point3D;\r
  species: 'primary' | 'secondary';\r
  radiusStick: number;\r
  radiusSpace: number;\r
}\r
\r
interface LatticeBond {\r
  a: number;\r
  b: number;\r
  kind: 'cell' | 'bond' | 'slice';\r
}\r
\r
interface LatticeMeta {\r
  titleLatex: string;\r
  exampleLatex: string;\r
  zCount: string;\r
  coordination: string;\r
  packingPct: string;\r
  relationLatex: string;\r
  primaryLabel?: string;\r
  secondaryLabel?: string;\r
}\r
\r
const CUBE_CORNERS: Point3D[] = [];\r
for (const x of [-0.5, 0.5]) {\r
  for (const y of [-0.5, 0.5]) {\r
    for (const z of [-0.5, 0.5]) {\r
      CUBE_CORNERS.push({x, y, z});\r
    }\r
  }\r
}\r
\r
const CUBE_EDGES: Array<[number, number]> = [\r
  [0, 1], [0, 2], [0, 4],\r
  [3, 1], [3, 2], [3, 7],\r
  [5, 1], [5, 4], [5, 7],\r
  [6, 2], [6, 4], [6, 7],\r
];\r
\r
const FACE_CENTERS: Point3D[] = [\r
  {x: 0.5, y: 0, z: 0}, {x: -0.5, y: 0, z: 0},\r
  {x: 0, y: 0.5, z: 0}, {x: 0, y: -0.5, z: 0},\r
  {x: 0, y: 0, z: 0.5}, {x: 0, y: 0, z: -0.5},\r
];\r
\r
const buildLatticeData = (\r
  type: LatticeType\r
): {\r
  atoms: LatticeAtom[];\r
  bonds: LatticeBond[];\r
  slicePolygons: Point3D[][];\r
  meta: LatticeMeta;\r
} => {\r
  const atoms: LatticeAtom[] = [];\r
  const bonds: LatticeBond[] = [];\r
  const slicePolygons: Point3D[][] = [];\r
\r
  // Push cube corners first (indices 0..7)\r
  CUBE_CORNERS.forEach((pos, idx) => {\r
    const rSpace =\r
      type === 'sc'\r
        ? 0.5\r
        : type === 'bcc'\r
          ? Math.sqrt(3) / 4\r
          : type === 'fcc'\r
            ? Math.SQRT2 / 4\r
            : type === 'nacl'\r
              ? 0.3\r
              : Math.sqrt(3) / 8;\r
    atoms.push({\r
      id: \`c-\${idx}\`,\r
      pos,\r
      species: 'primary',\r
      radiusStick: type === 'nacl' ? 19 : 17,\r
      radiusSpace: rSpace,\r
    });\r
  });\r
\r
  // Cube wireframe edges\r
  CUBE_EDGES.forEach(([a, b]) => {\r
    bonds.push({a, b, kind: type === 'sc' ? 'bond' : 'cell'});\r
  });\r
\r
  if (type === 'sc') {\r
    slicePolygons.push([\r
      {x: 0.5, y: -0.5, z: -0.5},\r
      {x: 0.5, y: 0.5, z: -0.5},\r
      {x: 0.5, y: 0.5, z: 0.5},\r
      {x: 0.5, y: -0.5, z: 0.5},\r
    ]);\r
    return {\r
      atoms,\r
      bonds,\r
      slicePolygons,\r
      meta: {\r
        titleLatex: '\\\\text{Mạng lập phương đơn giản (SC)}',\r
        exampleLatex: '\\\\text{VD: Polonium (Po)}',\r
        zCount: 'Z = 8 \\\\times \\\\tfrac{1}{8} = 1',\r
        coordination: '\\\\text{Số phối trí} = 6',\r
        packingPct: '\\\\text{Độ đặc khít} = 52.4\\\\%',\r
        relationLatex: 'a = 2R',\r
      },\r
    };\r
  }\r
\r
  if (type === 'bcc') {\r
    const centerIdx = atoms.length;\r
    atoms.push({\r
      id: 'bcc-center',\r
      pos: {x: 0, y: 0, z: 0},\r
      species: 'secondary',\r
      radiusStick: 20,\r
      radiusSpace: Math.sqrt(3) / 4,\r
    });\r
    for (let i = 0; i < 8; i++) {\r
      bonds.push({a: centerIdx, b: i, kind: 'bond'});\r
    }\r
    // (110) diagonal plane slice\r
    slicePolygons.push([\r
      {x: -0.5, y: -0.5, z: -0.5},\r
      {x: 0.5, y: 0.5, z: -0.5},\r
      {x: 0.5, y: 0.5, z: 0.5},\r
      {x: -0.5, y: -0.5, z: 0.5},\r
    ]);\r
    return {\r
      atoms,\r
      bonds,\r
      slicePolygons,\r
      meta: {\r
        titleLatex: '\\\\text{Mạng lập phương tâm khối (BCC)}',\r
        exampleLatex: '\\\\text{VD: Fe-}\\\\alpha,\\\\;\\\\text{Na},\\\\;\\\\text{Cr}',\r
        zCount: 'Z = 8 \\\\times \\\\tfrac{1}{8} + 1 = 2',\r
        coordination: '\\\\text{Số phối trí} = 8',\r
        packingPct: '\\\\text{Độ đặc khít} = 68.0\\\\%',\r
        relationLatex: 'a\\\\sqrt{3} = 4R',\r
      },\r
    };\r
  }\r
\r
  if (type === 'fcc') {\r
    FACE_CENTERS.forEach((pos, idx) => {\r
      atoms.push({\r
        id: \`fc-\${idx}\`,\r
        pos,\r
        species: 'secondary',\r
        radiusStick: 17,\r
        radiusSpace: Math.SQRT2 / 4,\r
      });\r
    });\r
    // Connect each face center to the 4 corners on its face\r
    for (let f = 0; f < FACE_CENTERS.length; f++) {\r
      const fIdx = 8 + f;\r
      const fp = FACE_CENTERS[f];\r
      for (let c = 0; c < 8; c++) {\r
        const cp = CUBE_CORNERS[c];\r
        const dist = Math.hypot(cp.x - fp.x, cp.y - fp.y, cp.z - fp.z);\r
        if (Math.abs(dist - Math.SQRT1_2) < 0.05) {\r
          bonds.push({a: fIdx, b: c, kind: 'bond'});\r
        }\r
      }\r
    }\r
    // (111) close-packed triangle slice\r
    slicePolygons.push([\r
      {x: 0.5, y: -0.5, z: -0.5},\r
      {x: -0.5, y: 0.5, z: -0.5},\r
      {x: -0.5, y: -0.5, z: 0.5},\r
    ]);\r
    return {\r
      atoms,\r
      bonds,\r
      slicePolygons,\r
      meta: {\r
        titleLatex: '\\\\text{Mạng lập phương tâm diện (FCC)}',\r
        exampleLatex: '\\\\text{VD: Cu, Al, Au, Ag}',\r
        zCount: 'Z = 8 \\\\times \\\\tfrac{1}{8} + 6 \\\\times \\\\tfrac{1}{2} = 4',\r
        coordination: '\\\\text{Số phối trí} = 12',\r
        packingPct: '\\\\text{Độ đặc khít} = 74.0\\\\%',\r
        relationLatex: 'a\\\\sqrt{2} = 4R',\r
      },\r
    };\r
  }\r
\r
  if (type === 'nacl') {\r
    // Cl- at corners (0..7) + face centers (8..13)\r
    FACE_CENTERS.forEach((pos, idx) => {\r
      atoms.push({\r
        id: \`cl-fc-\${idx}\`,\r
        pos,\r
        species: 'primary',\r
        radiusStick: 19,\r
        radiusSpace: 0.29,\r
      });\r
    });\r
\r
    // Na+ at 12 edge midpoints + 1 body center\r
    const edgeMids: Point3D[] = [\r
      {x: 0, y: -0.5, z: -0.5}, {x: 0, y: 0.5, z: -0.5},\r
      {x: 0, y: -0.5, z: 0.5}, {x: 0, y: 0.5, z: 0.5},\r
      {x: -0.5, y: 0, z: -0.5}, {x: 0.5, y: 0, z: -0.5},\r
      {x: -0.5, y: 0, z: 0.5}, {x: 0.5, y: 0, z: 0.5},\r
      {x: -0.5, y: -0.5, z: 0}, {x: 0.5, y: -0.5, z: 0},\r
      {x: -0.5, y: 0.5, z: 0}, {x: 0.5, y: 0.5, z: 0},\r
      {x: 0, y: 0, z: 0},\r
    ];\r
    edgeMids.forEach((pos, idx) => {\r
      atoms.push({\r
        id: \`na-\${idx}\`,\r
        pos,\r
        species: 'secondary',\r
        radiusStick: 12,\r
        radiusSpace: 0.19,\r
      });\r
    });\r
\r
    // Nearest-neighbor Na-Cl bonds (distance = 0.5)\r
    for (let i = 0; i < 14; i++) {\r
      for (let j = 14; j < atoms.length; j++) {\r
        const p1 = atoms[i].pos;\r
        const p2 = atoms[j].pos;\r
        const d = Math.hypot(p1.x - p2.x, p1.y - p2.y, p1.z - p2.z);\r
        if (Math.abs(d - 0.5) < 0.05) {\r
          bonds.push({a: i, b: j, kind: 'bond'});\r
        }\r
      }\r
    }\r
\r
    // Highlight central octahedral coordination polygon around (0,0,0)\r
    slicePolygons.push([\r
      {x: 0.5, y: 0, z: 0},\r
      {x: 0, y: 0.5, z: 0},\r
      {x: -0.5, y: 0, z: 0},\r
      {x: 0, y: -0.5, z: 0},\r
    ]);\r
\r
    return {\r
      atoms,\r
      bonds,\r
      slicePolygons,\r
      meta: {\r
        titleLatex: '\\\\text{Mạng tinh thể ion } \\\\text{NaCl}',\r
        exampleLatex: '\\\\text{Halite (2 mạng FCC lồng nhau)}',\r
        zCount: 'Z = 4\\\\text{ đơn vị }\\\\text{NaCl}/\\\\text{ô}',\r
        coordination: '\\\\text{Phối trí } 6:6\\\\;(\\\\text{Bát diện})',\r
        packingPct: 'r_{\\\\text{Na}^+} + r_{\\\\text{Cl}^-} = \\\\tfrac{a}{2}',\r
        relationLatex: '\\\\rho = \\\\frac{4\\\\,M_{\\\\text{NaCl}}}{N_A\\\\,a^3}',\r
        primaryLabel: '\\\\text{Cl}^-',\r
        secondaryLabel: '\\\\text{Na}^+',\r
      },\r
    };\r
  }\r
\r
  // Diamond cubic: FCC (corners + face centers) + 4 tetrahedral interior atoms\r
  FACE_CENTERS.forEach((pos, idx) => {\r
    atoms.push({\r
      id: \`d-fc-\${idx}\`,\r
      pos,\r
      species: 'primary',\r
      radiusStick: 14,\r
      radiusSpace: Math.sqrt(3) / 8,\r
    });\r
  });\r
\r
  const tetraSites: Point3D[] = [\r
    {x: -0.25, y: -0.25, z: -0.25},\r
    {x: 0.25, y: 0.25, z: -0.25},\r
    {x: 0.25, y: -0.25, z: 0.25},\r
    {x: -0.25, y: 0.25, z: 0.25},\r
  ];\r
  tetraSites.forEach((pos, idx) => {\r
    const tIdx = atoms.length;\r
    atoms.push({\r
      id: \`d-tet-\${idx}\`,\r
      pos,\r
      species: 'secondary',\r
      radiusStick: 14,\r
      radiusSpace: Math.sqrt(3) / 8,\r
    });\r
    for (let i = 0; i < 14; i++) {\r
      const p = atoms[i].pos;\r
      const dist = Math.hypot(p.x - pos.x, p.y - pos.y, p.z - pos.z);\r
      if (Math.abs(dist - Math.sqrt(3) / 4) < 0.05) {\r
        bonds.push({a: tIdx, b: i, kind: 'bond'});\r
      }\r
    }\r
  });\r
\r
  // Highlight first tetrahedral coordination face\r
  slicePolygons.push([\r
    {x: -0.5, y: -0.5, z: -0.5},\r
    {x: 0, y: 0, z: -0.5},\r
    {x: 0, y: -0.5, z: 0},\r
  ]);\r
\r
  return {\r
    atoms,\r
    bonds,\r
    slicePolygons,\r
    meta: {\r
      titleLatex: '\\\\text{Mạng tinh thể Kim cương (C)}',\r
      exampleLatex: '\\\\text{Cấu trúc tứ diện } sp^3\\\\;(109.5^\\\\circ)',\r
      zCount: 'Z = 4 + 4 = 8\\\\text{ nguyên tử/ô}',\r
      coordination: '\\\\text{Số phối trí} = 4',\r
      packingPct: '\\\\text{Độ đặc khít} = 34.0\\\\%',\r
      relationLatex: 'd_{\\\\text{C-C}} = \\\\frac{a\\\\sqrt{3}}{4}',\r
      primaryLabel: '\\\\text{C (FCC)}',\r
      secondaryLabel: '\\\\text{C (Tứ diện)}',\r
    },\r
  };\r
};\r
\r
export const CrystalLattice3D: React.FC<CrystalLattice3DProps> = ({\r
  latticeType = 'fcc',\r
  yawDeg,\r
  pitchDeg = 21,\r
  highlightUnitSlice = false,\r
  showPackingInfo = true,\r
  atomRadiiMode = 'ball-and-stick',\r
  delayFrames = 0,\r
  width = 1040,\r
  height = 640,\r
  ariaLabel = '3D crystal unit cell lattice visualization',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const gradPrimary = useSvgId('lat-prim');\r
  const gradSecondary = useSvgId('lat-sec');\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
  const activeYaw =\r
    typeof yawDeg === 'function' ? yawDeg(t) : (yawDeg ?? 32 + t * 22);\r
\r
  const lattice = useMemo(() => buildLatticeData(latticeType), [latticeType]);\r
\r
  const stageCx = showPackingInfo ? width * 0.34 : width * 0.5;\r
  const stageCy = height * 0.52;\r
  const scale = 250;\r
\r
  const projectedAtoms = useMemo(\r
    () =>\r
      lattice.atoms.map((atom) => ({\r
        ...atom,\r
        proj: projectOrbit3D(atom.pos, {\r
          yawDeg: activeYaw,\r
          pitchDeg,\r
          focalLength: 6.5,\r
          scale,\r
          origin: {x: stageCx, y: stageCy},\r
        }),\r
      })),\r
    [lattice.atoms, activeYaw, pitchDeg, stageCx, stageCy]\r
  );\r
\r
  // Unified Painter's Algorithm draw list: larger depth = closer to camera -> draw last\r
  type DrawOp =\r
    | {type: 'bond'; depth: number; x1: number; y1: number; x2: number; y2: number; kind: LatticeBond['kind']}\r
    | {type: 'atom'; depth: number; x: number; y: number; r: number; species: 'primary' | 'secondary'};\r
\r
  const drawOps: DrawOp[] = [];\r
  for (const b of lattice.bonds) {\r
    const pA = projectedAtoms[b.a].proj;\r
    const pB = projectedAtoms[b.b].proj;\r
    drawOps.push({\r
      type: 'bond',\r
      depth: 0.5 * (pA.depth + pB.depth),\r
      x1: pA.x,\r
      y1: pA.y,\r
      x2: pB.x,\r
      y2: pB.y,\r
      kind: b.kind,\r
    });\r
  }\r
  for (const a of projectedAtoms) {\r
    const persp = 6.5 / Math.max(1, 6.5 - a.proj.depth);\r
    const r =\r
      atomRadiiMode === 'space-filling'\r
        ? a.radiusSpace * scale * persp * 0.92\r
        : a.radiusStick * persp;\r
    drawOps.push({\r
      type: 'atom',\r
      depth: a.proj.depth,\r
      x: a.proj.x,\r
      y: a.proj.y,\r
      r,\r
      species: a.species,\r
    });\r
  }\r
  drawOps.sort((op1, op2) => op1.depth - op2.depth);\r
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
      <defs>\r
        <radialGradient id={gradPrimary} cx="32%" cy="28%" r="70%">\r
          <stop offset="0%" stopColor="#bae6fd" />\r
          <stop offset="48%" stopColor={theme.colors.accent} />\r
          <stop offset="100%" stopColor="#0369a1" />\r
        </radialGradient>\r
        <radialGradient id={gradSecondary} cx="32%" cy="28%" r="70%">\r
          <stop offset="0%" stopColor="#fef08a" />\r
          <stop offset="50%" stopColor={theme.colors.warning} />\r
          <stop offset="100%" stopColor="#b45309" />\r
        </radialGradient>\r
      </defs>\r
\r
      {/* Highlight crystallographic slice if enabled */}\r
      {highlightUnitSlice &&\r
        lattice.slicePolygons.map((poly, idx) => {\r
          const pts = poly.map((pt) =>\r
            projectOrbit3D(pt, {\r
              yawDeg: activeYaw,\r
              pitchDeg,\r
              focalLength: 6.5,\r
              scale,\r
              origin: {x: stageCx, y: stageCy},\r
            })\r
          );\r
          const d =\r
            pts\r
              .map((p, i) => \`\${i === 0 ? 'M' : 'L'} \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`)\r
              .join(' ') + ' Z';\r
          return (\r
            <path\r
              key={\`slice-\${idx}\`}\r
              d={d}\r
              fill={theme.colors.success}\r
              fillOpacity={0.22}\r
              stroke={theme.colors.success}\r
              strokeWidth={2.2}\r
              strokeDasharray="6 4"\r
            />\r
          );\r
        })}\r
\r
      {/* Depth-sorted bonds & atoms (Painter's Algorithm) */}\r
      {drawOps.map((op, idx) => {\r
        if (op.type === 'bond') {\r
          const isCell = op.kind === 'cell';\r
          return (\r
            <line\r
              key={\`op-\${idx}\`}\r
              x1={op.x1}\r
              y1={op.y1}\r
              x2={op.x2}\r
              y2={op.y2}\r
              stroke={isCell ? theme.colors.border : theme.colors.textSecondary}\r
              strokeWidth={isCell ? 1.8 : 3.2}\r
              strokeDasharray={isCell ? '5 4' : undefined}\r
              strokeLinecap="round"\r
            />\r
          );\r
        }\r
        return (\r
          <circle\r
            key={\`op-\${idx}\`}\r
            cx={op.x}\r
            cy={op.y}\r
            r={op.r}\r
            fill={\`url(#\${op.species === 'primary' ? gradPrimary : gradSecondary})\`}\r
            stroke={theme.colors.background}\r
            strokeWidth={1.6}\r
          />\r
        );\r
      })}\r
\r
      {/* Right Crystallographic Data Card */}\r
      {showPackingInfo && (\r
        <g transform={\`translate(\${width * 0.64}, 66)\`}>\r
          <rect\r
            x={0}\r
            y={0}\r
            width={width * 0.32}\r
            height={height - 132}\r
            rx={16}\r
            fill={theme.colors.surfaceOverlay}\r
            stroke={theme.colors.border}\r
            strokeWidth={1.8}\r
          />\r
          <SvgLatex\r
            latex={lattice.meta.titleLatex}\r
            x={width * 0.16}\r
            y={42}\r
            fontSize={21}\r
            color={theme.colors.accent}\r
            boxWidth={width * 0.29}\r
          />\r
          <SvgLatex\r
            latex={lattice.meta.exampleLatex}\r
            x={width * 0.16}\r
            y={82}\r
            fontSize={17}\r
            color={theme.colors.textSecondary}\r
            boxWidth={width * 0.29}\r
          />\r
\r
          <line\r
            x1={22}\r
            y1={114}\r
            x2={width * 0.32 - 22}\r
            y2={114}\r
            stroke={theme.colors.borderSubtle}\r
            strokeWidth={1.5}\r
          />\r
\r
          <SvgLatex\r
            latex={lattice.meta.zCount}\r
            x={width * 0.16}\r
            y={156}\r
            fontSize={20}\r
            color={theme.colors.textPrimary}\r
            boxWidth={width * 0.29}\r
          />\r
          <SvgLatex\r
            latex={lattice.meta.coordination}\r
            x={width * 0.16}\r
            y={214}\r
            fontSize={20}\r
            color={theme.colors.textPrimary}\r
            boxWidth={width * 0.29}\r
          />\r
          <SvgLatex\r
            latex={lattice.meta.packingPct}\r
            x={width * 0.16}\r
            y={272}\r
            fontSize={20}\r
            color={theme.colors.success}\r
            boxWidth={width * 0.29}\r
          />\r
          <SvgLatex\r
            latex={lattice.meta.relationLatex}\r
            x={width * 0.16}\r
            y={334}\r
            fontSize={22}\r
            color={theme.colors.warning}\r
            boxWidth={width * 0.29}\r
          />\r
\r
          {(lattice.meta.primaryLabel || lattice.meta.secondaryLabel) && (\r
            <g transform={\`translate(28, \${height - 208})\`}>\r
              <circle cx={14} cy={14} r={10} fill={\`url(#\${gradPrimary})\`} />\r
              <SvgLatex\r
                latex={lattice.meta.primaryLabel ?? ''}\r
                x={32}\r
                y={14}\r
                fontSize={17}\r
                color={theme.colors.textPrimary}\r
                anchor="start"\r
                boxWidth={120}\r
              />\r
              <circle cx={154} cy={14} r={8.5} fill={\`url(#\${gradSecondary})\`} />\r
              <SvgLatex\r
                latex={lattice.meta.secondaryLabel ?? ''}\r
                x={170}\r
                y={14}\r
                fontSize={17}\r
                color={theme.colors.warning}\r
                anchor="start"\r
                boxWidth={120}\r
              />\r
            </g>\r
          )}\r
        </g>\r
      )}\r
    </svg>\r
  );\r
};\r
`;export{e as default};