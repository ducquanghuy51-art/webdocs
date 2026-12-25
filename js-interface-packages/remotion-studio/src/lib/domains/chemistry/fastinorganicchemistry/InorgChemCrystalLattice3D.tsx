import React, {useMemo} from 'react';
import {
  Point3D,
  projectOrbit3D,
  toRgba,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type LatticeType = 'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond';

export interface InorgChemCrystalLattice3DProps {
  latticeType?: LatticeType;
  yawDeg?: number | ((t: number) => number);
  pitchDeg?: number;
  highlightUnitSlice?: boolean;
  showPackingInfo?: boolean;
  atomRadiiMode?: 'ball-and-stick' | 'space-filling';
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface LatticeAtom {
  id: string;
  pos: Point3D;
  species: 'primary' | 'secondary';
  radiusStick: number;
  radiusSpace: number;
}

interface LatticeBond {
  a: number;
  b: number;
  kind: 'cell' | 'bond' | 'slice';
}

interface LatticeMeta {
  titleLatex: string;
  exampleLatex: string;
  zCount: string;
  coordination: string;
  packingPct: string;
  relationLatex: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

const CUBE_CORNERS: Point3D[] = [];
for (const x of [-0.5, 0.5]) {
  for (const y of [-0.5, 0.5]) {
    for (const z of [-0.5, 0.5]) {
      CUBE_CORNERS.push({x, y, z});
    }
  }
}

const CUBE_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 4],
  [3, 1], [3, 2], [3, 7],
  [5, 1], [5, 4], [5, 7],
  [6, 2], [6, 4], [6, 7],
];

const FACE_CENTERS: Point3D[] = [
  {x: 0.5, y: 0, z: 0}, {x: -0.5, y: 0, z: 0},
  {x: 0, y: 0.5, z: 0}, {x: 0, y: -0.5, z: 0},
  {x: 0, y: 0, z: 0.5}, {x: 0, y: 0, z: -0.5},
];

const buildLatticeData = (
  type: LatticeType
): {
  atoms: LatticeAtom[];
  bonds: LatticeBond[];
  slicePolygons: Point3D[][];
  meta: LatticeMeta;
} => {
  const atoms: LatticeAtom[] = [];
  const bonds: LatticeBond[] = [];
  const slicePolygons: Point3D[][] = [];

  // Push cube corners first (indices 0..7)
  CUBE_CORNERS.forEach((pos, idx) => {
    const rSpace =
      type === 'sc'
        ? 0.5
        : type === 'bcc'
          ? Math.sqrt(3) / 4
          : type === 'fcc'
            ? Math.SQRT2 / 4
            : type === 'nacl'
              ? 0.3
              : Math.sqrt(3) / 8;
    atoms.push({
      id: `c-${idx}`,
      pos,
      species: 'primary',
      radiusStick: type === 'nacl' ? 19 : 17,
      radiusSpace: rSpace,
    });
  });

  // Cube wireframe edges
  CUBE_EDGES.forEach(([a, b]) => {
    bonds.push({a, b, kind: type === 'sc' ? 'bond' : 'cell'});
  });

  if (type === 'sc') {
    slicePolygons.push([
      {x: 0.5, y: -0.5, z: -0.5},
      {x: 0.5, y: 0.5, z: -0.5},
      {x: 0.5, y: 0.5, z: 0.5},
      {x: 0.5, y: -0.5, z: 0.5},
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: '\\text{Mạng lập phương đơn giản (SC)}',
        exampleLatex: '\\text{VD: Polonium (Po)}',
        zCount: 'Z = 8 \\times \\tfrac{1}{8} = 1',
        coordination: '\\text{Số phối trí} = 6',
        packingPct: '\\text{Độ đặc khít} = 52.4\\%',
        relationLatex: 'a = 2R',
      },
    };
  }

  if (type === 'bcc') {
    const centerIdx = atoms.length;
    atoms.push({
      id: 'bcc-center',
      pos: {x: 0, y: 0, z: 0},
      species: 'secondary',
      radiusStick: 20,
      radiusSpace: Math.sqrt(3) / 4,
    });
    for (let i = 0; i < 8; i++) {
      bonds.push({a: centerIdx, b: i, kind: 'bond'});
    }
    // (110) diagonal plane slice
    slicePolygons.push([
      {x: -0.5, y: -0.5, z: -0.5},
      {x: 0.5, y: 0.5, z: -0.5},
      {x: 0.5, y: 0.5, z: 0.5},
      {x: -0.5, y: -0.5, z: 0.5},
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: '\\text{Mạng lập phương tâm khối (BCC)}',
        exampleLatex: '\\text{VD: Fe-}\\alpha,\\;\\text{Na},\\;\\text{Cr}',
        zCount: 'Z = 8 \\times \\tfrac{1}{8} + 1 = 2',
        coordination: '\\text{Số phối trí} = 8',
        packingPct: '\\text{Độ đặc khít} = 68.0\\%',
        relationLatex: 'a\\sqrt{3} = 4R',
      },
    };
  }

  if (type === 'fcc') {
    FACE_CENTERS.forEach((pos, idx) => {
      atoms.push({
        id: `fc-${idx}`,
        pos,
        species: 'secondary',
        radiusStick: 17,
        radiusSpace: Math.SQRT2 / 4,
      });
    });
    // Connect each face center to the 4 corners on its face
    for (let f = 0; f < FACE_CENTERS.length; f++) {
      const fIdx = 8 + f;
      const fp = FACE_CENTERS[f];
      for (let c = 0; c < 8; c++) {
        const cp = CUBE_CORNERS[c];
        const dist = Math.hypot(cp.x - fp.x, cp.y - fp.y, cp.z - fp.z);
        if (Math.abs(dist - Math.SQRT1_2) < 0.05) {
          bonds.push({a: fIdx, b: c, kind: 'bond'});
        }
      }
    }
    // (111) close-packed triangle slice
    slicePolygons.push([
      {x: 0.5, y: -0.5, z: -0.5},
      {x: -0.5, y: 0.5, z: -0.5},
      {x: -0.5, y: -0.5, z: 0.5},
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: '\\text{Mạng lập phương tâm diện (FCC)}',
        exampleLatex: '\\text{VD: Cu, Al, Au, Ag}',
        zCount: 'Z = 8 \\times \\tfrac{1}{8} + 6 \\times \\tfrac{1}{2} = 4',
        coordination: '\\text{Số phối trí} = 12',
        packingPct: '\\text{Độ đặc khít} = 74.0\\%',
        relationLatex: 'a\\sqrt{2} = 4R',
      },
    };
  }

  if (type === 'nacl') {
    // Cl- at corners (0..7) + face centers (8..13)
    FACE_CENTERS.forEach((pos, idx) => {
      atoms.push({
        id: `cl-fc-${idx}`,
        pos,
        species: 'primary',
        radiusStick: 19,
        radiusSpace: 0.29,
      });
    });

    // Na+ at 12 edge midpoints + 1 body center
    const edgeMids: Point3D[] = [
      {x: 0, y: -0.5, z: -0.5}, {x: 0, y: 0.5, z: -0.5},
      {x: 0, y: -0.5, z: 0.5}, {x: 0, y: 0.5, z: 0.5},
      {x: -0.5, y: 0, z: -0.5}, {x: 0.5, y: 0, z: -0.5},
      {x: -0.5, y: 0, z: 0.5}, {x: 0.5, y: 0, z: 0.5},
      {x: -0.5, y: -0.5, z: 0}, {x: 0.5, y: -0.5, z: 0},
      {x: -0.5, y: 0.5, z: 0}, {x: 0.5, y: 0.5, z: 0},
      {x: 0, y: 0, z: 0},
    ];
    edgeMids.forEach((pos, idx) => {
      atoms.push({
        id: `na-${idx}`,
        pos,
        species: 'secondary',
        radiusStick: 12,
        radiusSpace: 0.19,
      });
    });

    // Nearest-neighbor Na-Cl bonds (distance = 0.5)
    for (let i = 0; i < 14; i++) {
      for (let j = 14; j < atoms.length; j++) {
        const p1 = atoms[i].pos;
        const p2 = atoms[j].pos;
        const d = Math.hypot(p1.x - p2.x, p1.y - p2.y, p1.z - p2.z);
        if (Math.abs(d - 0.5) < 0.05) {
          bonds.push({a: i, b: j, kind: 'bond'});
        }
      }
    }

    // Highlight central octahedral coordination polygon around (0,0,0)
    slicePolygons.push([
      {x: 0.5, y: 0, z: 0},
      {x: 0, y: 0.5, z: 0},
      {x: -0.5, y: 0, z: 0},
      {x: 0, y: -0.5, z: 0},
    ]);

    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: '\\text{Mạng tinh thể ion } \\text{NaCl}',
        exampleLatex: '\\text{Halite (2 mạng FCC lồng nhau)}',
        zCount: 'Z = 4\\text{ đơn vị }\\text{NaCl}/\\text{ô}',
        coordination: '\\text{Phối trí } 6:6\\;(\\text{Bát diện})',
        packingPct: 'r_{\\text{Na}^+} + r_{\\text{Cl}^-} = \\tfrac{a}{2}',
        relationLatex: '\\rho = \\frac{4\\,M_{\\text{NaCl}}}{N_A\\,a^3}',
        primaryLabel: '\\text{Cl}^-',
        secondaryLabel: '\\text{Na}^+',
      },
    };
  }

  // Diamond cubic: FCC (corners + face centers) + 4 tetrahedral interior atoms
  FACE_CENTERS.forEach((pos, idx) => {
    atoms.push({
      id: `d-fc-${idx}`,
      pos,
      species: 'primary',
      radiusStick: 14,
      radiusSpace: Math.sqrt(3) / 8,
    });
  });

  const tetraSites: Point3D[] = [
    {x: -0.25, y: -0.25, z: -0.25},
    {x: 0.25, y: 0.25, z: -0.25},
    {x: 0.25, y: -0.25, z: 0.25},
    {x: -0.25, y: 0.25, z: 0.25},
  ];
  tetraSites.forEach((pos, idx) => {
    const tIdx = atoms.length;
    atoms.push({
      id: `d-tet-${idx}`,
      pos,
      species: 'secondary',
      radiusStick: 14,
      radiusSpace: Math.sqrt(3) / 8,
    });
    for (let i = 0; i < 14; i++) {
      const p = atoms[i].pos;
      const dist = Math.hypot(p.x - pos.x, p.y - pos.y, p.z - pos.z);
      if (Math.abs(dist - Math.sqrt(3) / 4) < 0.05) {
        bonds.push({a: tIdx, b: i, kind: 'bond'});
      }
    }
  });

  // Highlight first tetrahedral coordination face
  slicePolygons.push([
    {x: -0.5, y: -0.5, z: -0.5},
    {x: 0, y: 0, z: -0.5},
    {x: 0, y: -0.5, z: 0},
  ]);

  return {
    atoms,
    bonds,
    slicePolygons,
    meta: {
      titleLatex: '\\text{Mạng tinh thể Kim cương (C)}',
      exampleLatex: '\\text{Cấu trúc tứ diện } sp^3\\;(109.5^\\circ)',
      zCount: 'Z = 4 + 4 = 8\\text{ nguyên tử/ô}',
      coordination: '\\text{Số phối trí} = 4',
      packingPct: '\\text{Độ đặc khít} = 34.0\\%',
      relationLatex: 'd_{\\text{C-C}} = \\frac{a\\sqrt{3}}{4}',
      primaryLabel: '\\text{C (FCC)}',
      secondaryLabel: '\\text{C (Tứ diện)}',
    },
  };
};

export const InorgChemCrystalLattice3D: React.FC<InorgChemCrystalLattice3DProps> = ({
  latticeType = 'fcc',
  yawDeg,
  pitchDeg = 21,
  highlightUnitSlice = false,
  showPackingInfo = true,
  atomRadiiMode = 'ball-and-stick',
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = '3D crystal unit cell lattice visualization',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const gradPrimary = useSvgId('lat-prim');
  const gradSecondary = useSvgId('lat-sec');

  const t = Math.max(0, frame - delayFrames) / fps;
  const activeYaw =
    typeof yawDeg === 'function' ? yawDeg(t) : (yawDeg ?? 32 + t * 22);

  const lattice = useMemo(() => buildLatticeData(latticeType), [latticeType]);

  const stageCx = showPackingInfo ? width * 0.34 : width * 0.5;
  const stageCy = height * 0.52;
  const scale = 250;

  const projectedAtoms = useMemo(
    () =>
      lattice.atoms.map((atom) => ({
        ...atom,
        proj: projectOrbit3D(atom.pos, {
          yawDeg: activeYaw,
          pitchDeg,
          focalLength: 6.5,
          scale,
          origin: {x: stageCx, y: stageCy},
        }),
      })),
    [lattice.atoms, activeYaw, pitchDeg, stageCx, stageCy]
  );

  // Unified Painter's Algorithm draw list: larger depth = closer to camera -> draw last
  type DrawOp =
    | {type: 'bond'; depth: number; x1: number; y1: number; x2: number; y2: number; kind: LatticeBond['kind']}
    | {type: 'atom'; depth: number; x: number; y: number; r: number; species: 'primary' | 'secondary'};

  const drawOps: DrawOp[] = [];
  for (const b of lattice.bonds) {
    const pA = projectedAtoms[b.a].proj;
    const pB = projectedAtoms[b.b].proj;
    drawOps.push({
      type: 'bond',
      depth: 0.5 * (pA.depth + pB.depth),
      x1: pA.x,
      y1: pA.y,
      x2: pB.x,
      y2: pB.y,
      kind: b.kind,
    });
  }
  for (const a of projectedAtoms) {
    const persp = 6.5 / Math.max(1, 6.5 - a.proj.depth);
    const r =
      atomRadiiMode === 'space-filling'
        ? a.radiusSpace * scale * persp * 0.92
        : a.radiusStick * persp;
    drawOps.push({
      type: 'atom',
      depth: a.proj.depth,
      x: a.proj.x,
      y: a.proj.y,
      r,
      species: a.species,
    });
  }
  drawOps.sort((op1, op2) => op1.depth - op2.depth);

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
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <defs>
        <radialGradient id={gradPrimary} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor={toRgba(theme.colors.accent, 0.35)} />
          <stop offset="48%" stopColor={theme.colors.accent} />
          <stop offset="100%" stopColor={theme.colors.accent} />
        </radialGradient>
        <radialGradient id={gradSecondary} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor={toRgba(theme.colors.tones.warning.ink, 0.35)} />
          <stop offset="50%" stopColor={theme.colors.tones.warning.ink} />
          <stop offset="100%" stopColor={theme.colors.tones.warning.ink} />
        </radialGradient>
      </defs>

      {/* Highlight crystallographic slice if enabled */}
      {highlightUnitSlice &&
        lattice.slicePolygons.map((poly, idx) => {
          const pts = poly.map((pt) =>
            projectOrbit3D(pt, {
              yawDeg: activeYaw,
              pitchDeg,
              focalLength: 6.5,
              scale,
              origin: {x: stageCx, y: stageCy},
            })
          );
          const d =
            pts
              .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
              .join(' ') + ' Z';
          return (
            <path
              key={`slice-${idx}`}
              d={d}
              fill={theme.colors.tones.success.ink}
              fillOpacity={0.22}
              stroke={theme.colors.tones.success.ink}
              strokeWidth={2.2}
              strokeDasharray="6 4"
            />
          );
        })}

      {/* Depth-sorted bonds & atoms (Painter's Algorithm) */}
      {drawOps.map((op, idx) => {
        if (op.type === 'bond') {
          const isCell = op.kind === 'cell';
          return (
            <line
              key={`op-${idx}`}
              x1={op.x1}
              y1={op.y1}
              x2={op.x2}
              y2={op.y2}
              stroke={isCell ? theme.colors.border : theme.colors.textSecondary}
              strokeWidth={isCell ? 1.8 : 3.2}
              strokeDasharray={isCell ? '5 4' : undefined}
              strokeLinecap="round"
            />
          );
        }
        return (
          <circle
            key={`op-${idx}`}
            cx={op.x}
            cy={op.y}
            r={op.r}
            fill={`url(#${op.species === 'primary' ? gradPrimary : gradSecondary})`}
            stroke={theme.colors.background}
            strokeWidth={1.6}
          />
        );
      })}

      {/* Right Crystallographic Data Card */}
      {showPackingInfo && (
        <g transform={`translate(${width * 0.64}, 66)`}>
          <rect
            x={0}
            y={0}
            width={width * 0.32}
            height={height - 132}
            rx={16}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.8}
          />
          <SvgLatex
            latex={lattice.meta.titleLatex}
            x={width * 0.16}
            y={42}
            fontSize={21}
            color={theme.colors.accent}
            boxWidth={width * 0.29}
          />
          <SvgLatex
            latex={lattice.meta.exampleLatex}
            x={width * 0.16}
            y={82}
            fontSize={17}
            color={theme.colors.textSecondary}
            boxWidth={width * 0.29}
          />

          <line
            x1={22}
            y1={114}
            x2={width * 0.32 - 22}
            y2={114}
            stroke={theme.colors.borderSubtle}
            strokeWidth={1.5}
          />

          <SvgLatex
            latex={lattice.meta.zCount}
            x={width * 0.16}
            y={156}
            fontSize={20}
            color={theme.colors.textPrimary}
            boxWidth={width * 0.29}
          />
          <SvgLatex
            latex={lattice.meta.coordination}
            x={width * 0.16}
            y={214}
            fontSize={20}
            color={theme.colors.textPrimary}
            boxWidth={width * 0.29}
          />
          <SvgLatex
            latex={lattice.meta.packingPct}
            x={width * 0.16}
            y={272}
            fontSize={20}
            color={theme.colors.tones.success.ink}
            boxWidth={width * 0.29}
          />
          <SvgLatex
            latex={lattice.meta.relationLatex}
            x={width * 0.16}
            y={334}
            fontSize={22}
            color={theme.colors.tones.warning.ink}
            boxWidth={width * 0.29}
          />

          {(lattice.meta.primaryLabel || lattice.meta.secondaryLabel) && (
            <g transform={`translate(28, ${height - 208})`}>
              <circle cx={14} cy={14} r={10} fill={`url(#${gradPrimary})`} />
              <SvgLatex
                latex={lattice.meta.primaryLabel ?? ''}
                x={32}
                y={14}
                fontSize={17}
                color={theme.colors.textPrimary}
                anchor="start"
                boxWidth={120}
              />
              <circle cx={154} cy={14} r={8.5} fill={`url(#${gradSecondary})`} />
              <SvgLatex
                latex={lattice.meta.secondaryLabel ?? ''}
                x={170}
                y={14}
                fontSize={17}
                color={theme.colors.tones.warning.ink}
                anchor="start"
                boxWidth={120}
              />
            </g>
          )}
        </g>
      )}
    </svg>
  );
};
