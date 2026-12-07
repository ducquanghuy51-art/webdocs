var e=`import React from 'react';\r
import {interpolate, spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface MoleculeAtom {\r
  id: string;\r
  symbol: string;\r
  x: number;\r
  y: number;\r
  color?: string;\r
  highlight?: boolean;\r
  /** Render \`symbol\` directly as KaTeX LaTeX without \`\\text{...}\` wrapping (e.g. \`CH_3\`, \`NH_4^+\`). */\r
  rawLatex?: boolean;\r
  /** Number of lone electron pairs (0..3) rendered around the outer side of the atom */\r
  lonePairs?: number;\r
  /** Formal or partial charge badge rendered near atom (e.g. "\\\\delta^+", "\\\\delta^-", "+") */\r
  formalCharge?: string;\r
  /** Hide explicit C label at vertex for skeletal organic formulas */\r
  skeletalCarbon?: boolean;\r
}\r
\r
export interface MoleculeBond {\r
  from: string;\r
  to: string;\r
  order?: 1 | 2 | 3;\r
  stereo?: 'none' | 'wedge' | 'dash';\r
  kind?: 'covalent' | 'coordinate' | 'hbond';\r
  state?: 'intact' | 'breaking' | 'forming';\r
}\r
\r
export interface MoleculeCurvedArrow {\r
  id?: string;\r
  from: [number, number] | string;\r
  to: [number, number] | string;\r
  electrons?: 1 | 2;\r
  bendPx?: number;\r
  color?: string;\r
  delayFrames?: number;\r
}\r
\r
export interface MoleculeAromaticRing {\r
  atomIds: string[];\r
  radius?: number;\r
}\r
\r
export interface MoleculeDiagramProps {\r
  atoms: MoleculeAtom[];\r
  bonds: MoleculeBond[];\r
  aromaticRings?: MoleculeAromaticRing[];\r
  curvedArrows?: MoleculeCurvedArrow[];\r
  width?: number;\r
  height?: number;\r
  atomRadius?: number;\r
  bondColor?: string;\r
  backgroundColor?: string;\r
  delayFrames?: number;\r
  staggerFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const MoleculeDiagram: React.FC<MoleculeDiagramProps> = ({\r
  atoms,\r
  bonds,\r
  aromaticRings,\r
  curvedArrows,\r
  width = 900,\r
  height = 600,\r
  atomRadius = 30,\r
  bondColor,\r
  backgroundColor,\r
  delayFrames = 0,\r
  staggerFrames = 4,\r
  ariaLabel = '2D molecular structure diagram',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedBondColor = bondColor ?? theme.colors.textSecondary;\r
  const resolvedBgColor = backgroundColor ?? theme.colors.background;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const atomMap = new Map<string, MoleculeAtom>();\r
  let cxSum = 0;\r
  let cySum = 0;\r
  for (const atom of atoms) {\r
    atomMap.set(atom.id, atom);\r
    cxSum += atom.x;\r
    cySum += atom.y;\r
  }\r
  const molCx = atoms.length > 0 ? cxSum / atoms.length : width / 2;\r
  const molCy = atoms.length > 0 ? cySum / atoms.length : height / 2;\r
\r
  const resolveEndpoint = (ep: [number, number] | string): [number, number] | null => {\r
    if (Array.isArray(ep)) return ep;\r
    const found = atomMap.get(ep);\r
    return found ? [found.x, found.y] : null;\r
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
      {/* Aromatic conjugated rings */}\r
      {aromaticRings?.map((ring, rIdx) => {\r
        const pts = ring.atomIds\r
          .map((id) => atomMap.get(id))\r
          .filter((a): a is MoleculeAtom => Boolean(a));\r
        if (pts.length < 3) return null;\r
        const rcx = pts.reduce((acc, p) => acc + p.x, 0) / pts.length;\r
        const rcy = pts.reduce((acc, p) => acc + p.y, 0) / pts.length;\r
        const avgR =\r
          pts.reduce((acc, p) => acc + Math.hypot(p.x - rcx, p.y - rcy), 0) / pts.length;\r
        const circleR = ring.radius ?? avgR * 0.56;\r
        const ringProg = interpolate(frame - (delayFrames + rIdx * 6), [0, 18], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        return (\r
          <circle\r
            key={\`arom-\${rIdx}\`}\r
            cx={rcx}\r
            cy={rcy}\r
            r={circleR}\r
            fill="none"\r
            stroke={resolvedBondColor}\r
            strokeWidth={2.8}\r
            strokeDasharray="6 4"\r
            opacity={ringProg}\r
          />\r
        );\r
      })}\r
\r
      {/* Render bonds below atoms */}\r
      {bonds.map((bond, idx) => {\r
        const a = atomMap.get(bond.from);\r
        const b = atomMap.get(bond.to);\r
        if (!a || !b) {\r
          return null;\r
        }\r
        const dx = b.x - a.x;\r
        const dy = b.y - a.y;\r
        const len = Math.hypot(dx, dy) || 1;\r
        const ux = dx / len;\r
        const uy = dy / len;\r
        const nx = -dy / len;\r
        const ny = dx / len;\r
\r
        const order = bond.order ?? 1;\r
        const stereo = bond.stereo ?? 'none';\r
        const kind = bond.kind ?? 'covalent';\r
        const bondState = bond.state ?? 'intact';\r
\r
        const bondProgress = interpolate(\r
          frame - (delayFrames + idx * staggerFrames),\r
          [0, 14],\r
          [0, 1],\r
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}\r
        );\r
\r
        const ex = a.x + dx * bondProgress;\r
        const ey = a.y + dy * bondProgress;\r
\r
        const strokeCol =\r
          bondState === 'breaking'\r
            ? theme.colors.danger\r
            : bondState === 'forming'\r
              ? theme.colors.success\r
              : kind === 'hbond'\r
                ? theme.colors.accent\r
                : resolvedBondColor;\r
\r
        if (stereo === 'wedge') {\r
          const halfBase = 9 * bondProgress;\r
          return (\r
            <polygon\r
              key={\`bond-\${bond.from}-\${bond.to}-\${idx}\`}\r
              points={\`\${a.x.toFixed(1)},\${a.y.toFixed(1)} \${(ex + nx * halfBase).toFixed(1)},\${(ey + ny * halfBase).toFixed(1)} \${(ex - nx * halfBase).toFixed(1)},\${(ey - ny * halfBase).toFixed(1)}\`}\r
              fill={strokeCol}\r
              opacity={bondProgress > 0 ? 0.92 : 0}\r
            />\r
          );\r
        }\r
\r
        if (stereo === 'dash') {\r
          const rungs = 6;\r
          return (\r
            <g key={\`bond-\${bond.from}-\${bond.to}-\${idx}\`} opacity={bondProgress > 0 ? 1 : 0}>\r
              {Array.from({length: rungs}, (_, rIdx) => {\r
                const frac = (rIdx + 1) / (rungs + 1);\r
                if (frac > bondProgress) return null;\r
                const px = a.x + dx * frac;\r
                const py = a.y + dy * frac;\r
                const halfRung = 2 + frac * 7.5;\r
                return (\r
                  <line\r
                    key={\`rung-\${rIdx}\`}\r
                    x1={px - nx * halfRung}\r
                    y1={py - ny * halfRung}\r
                    x2={px + nx * halfRung}\r
                    y2={py + ny * halfRung}\r
                    stroke={strokeCol}\r
                    strokeWidth={2.8}\r
                    strokeLinecap="round"\r
                  />\r
                );\r
              })}\r
            </g>\r
          );\r
        }\r
\r
        if (kind === 'coordinate') {\r
          const trimEnd = b.skeletalCarbon ? 4 : Math.min(len * 0.35, atomRadius + 6);\r
          const ax2 = a.x + (dx - ux * trimEnd) * bondProgress;\r
          const ay2 = a.y + (dy - uy * trimEnd) * bondProgress;\r
          const ang = Math.atan2(dy, dx);\r
          const head = 11;\r
          return (\r
            <g key={\`bond-\${bond.from}-\${bond.to}-\${idx}\`} opacity={bondProgress > 0 ? 1 : 0}>\r
              <line\r
                x1={a.x}\r
                y1={a.y}\r
                x2={ax2}\r
                y2={ay2}\r
                stroke={strokeCol}\r
                strokeWidth={3.2}\r
                strokeLinecap="round"\r
              />\r
              {bondProgress > 0.6 && (\r
                <polygon\r
                  points={\`\${ax2},\${ay2} \${ax2 - head * Math.cos(ang - Math.PI / 6)},\${ay2 - head * Math.sin(ang - Math.PI / 6)} \${ax2 - head * Math.cos(ang + Math.PI / 6)},\${ay2 - head * Math.sin(ang + Math.PI / 6)}\`}\r
                  fill={strokeCol}\r
                />\r
              )}\r
            </g>\r
          );\r
        }\r
\r
        const offsets = order === 1 ? [0] : order === 2 ? [-6, 6] : [-9, 0, 9];\r
        const dashArr =\r
          kind === 'hbond' ? '4 6' : bondState !== 'intact' ? '7 5' : undefined;\r
\r
        return (\r
          <g key={\`bond-\${bond.from}-\${bond.to}-\${idx}\`} opacity={bondProgress > 0 ? 1 : 0}>\r
            {offsets.map((off, oIdx) => (\r
              <line\r
                key={\`bline-\${oIdx}\`}\r
                x1={a.x + nx * off}\r
                y1={a.y + ny * off}\r
                x2={ex + nx * off}\r
                y2={ey + ny * off}\r
                stroke={strokeCol}\r
                strokeWidth={kind === 'hbond' ? 2.6 : 3.5}\r
                strokeDasharray={dashArr}\r
                strokeLinecap="round"\r
              />\r
            ))}\r
            {bondState === 'breaking' && bondProgress > 0.5 && (\r
              <g transform={\`translate(\${(a.x + b.x) / 2}, \${(a.y + b.y) / 2})\`}>\r
                <line x1={-7} y1={-7} x2={7} y2={7} stroke={theme.colors.danger} strokeWidth={2.5} />\r
                <line x1={7} y1={-7} x2={-7} y2={7} stroke={theme.colors.danger} strokeWidth={2.5} />\r
              </g>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Render atoms on top with mask circles, lone pairs & formal charges */}\r
      {atoms.map((atom, idx) => {\r
        const localFrame = Math.max(0, frame - (delayFrames + idx * staggerFrames));\r
        const scale = spring({\r
          frame: localFrame,\r
          fps,\r
          config: {damping: 16, stiffness: 150},\r
        });\r
        const highlightPulse = atom.highlight\r
          ? 1 + 0.08 * Math.sin((localFrame / fps) * 4)\r
          : 1;\r
        const atomColor = atom.color ?? theme.colors.textPrimary;\r
\r
        // Outward direction from molecule centroid for lone pairs / charge placement\r
        const odx = atom.x - molCx;\r
        const ody = atom.y - molCy;\r
        const olen = Math.hypot(odx, ody);\r
        const outAngle = olen > 2 ? Math.atan2(ody, odx) : -Math.PI / 2;\r
\r
        return (\r
          <g\r
            key={atom.id}\r
            transform={\`translate(\${atom.x}, \${atom.y}) scale(\${(scale * highlightPulse).toFixed(3)})\`}\r
          >\r
            {atom.highlight && (\r
              <circle\r
                cx={0}\r
                cy={0}\r
                r={atom.skeletalCarbon ? 14 : atomRadius + 10}\r
                fill={theme.colors.accentSoft}\r
                stroke={theme.colors.accent}\r
                strokeWidth={2.5}\r
              />\r
            )}\r
\r
            {!atom.skeletalCarbon ? (\r
              <>\r
                <circle cx={0} cy={0} r={atomRadius} fill={resolvedBgColor} />\r
                <SvgLatex\r
                  latex={atom.rawLatex ? atom.symbol : \`\\\\text{\${atom.symbol}}\`}\r
                  x={0}\r
                  y={0}\r
                  fontSize={28}\r
                  color={atomColor}\r
                  anchor="center"\r
                  boxWidth={atomRadius * 2.4}\r
                  boxHeight={atomRadius * 2}\r
                />\r
              </>\r
            ) : (\r
              <circle cx={0} cy={0} r={4} fill={resolvedBondColor} />\r
            )}\r
\r
            {/* Lone electron pairs */}\r
            {atom.lonePairs &&\r
              atom.lonePairs > 0 &&\r
              Array.from({length: Math.min(3, atom.lonePairs)}, (_, lpIdx) => {\r
                const spread = atom.lonePairs === 1 ? 0 : (lpIdx - (atom.lonePairs! - 1) / 2) * 0.9;\r
                const ang = outAngle + spread;\r
                const pr = (atom.skeletalCarbon ? 10 : atomRadius) + 8;\r
                const pcx = pr * Math.cos(ang);\r
                const pcy = pr * Math.sin(ang);\r
                const tx = -Math.sin(ang) * 4.5;\r
                const ty = Math.cos(ang) * 4.5;\r
                return (\r
                  <g key={\`lp-\${lpIdx}\`}>\r
                    <circle cx={pcx - tx} cy={pcy - ty} r={2.8} fill={theme.colors.warning} />\r
                    <circle cx={pcx + tx} cy={pcy + ty} r={2.8} fill={theme.colors.warning} />\r
                  </g>\r
                );\r
              })}\r
\r
            {/* Formal or partial charge badge */}\r
            {atom.formalCharge && (\r
              <SvgLatex\r
                latex={atom.formalCharge}\r
                x={Math.cos(outAngle - 0.55) * (atomRadius + 14)}\r
                y={Math.sin(outAngle - 0.55) * (atomRadius + 14)}\r
                fontSize={18}\r
                color={\r
                  atom.formalCharge.includes('-') ? theme.colors.danger : theme.colors.accent\r
                }\r
                halo\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Electron-pushing curved arrows for reaction mechanisms */}\r
      {curvedArrows?.map((ca, idx) => {\r
        const p1 = resolveEndpoint(ca.from);\r
        const p2 = resolveEndpoint(ca.to);\r
        if (!p1 || !p2) return null;\r
\r
        const caDelay = ca.delayFrames ?? delayFrames + atoms.length * staggerFrames + idx * 10;\r
        const prog = interpolate(frame - caDelay, [0, 18], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (prog <= 0.02) return null;\r
\r
        const mx = (p1[0] + p2[0]) / 2;\r
        const my = (p1[1] + p2[1]) / 2;\r
        const dx = p2[0] - p1[0];\r
        const dy = p2[1] - p1[1];\r
        const len = Math.hypot(dx, dy) || 1;\r
        const nx = -dy / len;\r
        const ny = dx / len;\r
        const bend = ca.bendPx ?? -48;\r
        const cpx = mx + nx * bend;\r
        const cpy = my + ny * bend;\r
\r
        // Evaluate quadratic Bezier point at t = prog and tangent\r
        const u = prog;\r
        const tipX = (1 - u) * (1 - u) * p1[0] + 2 * (1 - u) * u * cpx + u * u * p2[0];\r
        const tipY = (1 - u) * (1 - u) * p1[1] + 2 * (1 - u) * u * cpy + u * u * p2[1];\r
        const dtx = 2 * (1 - u) * (cpx - p1[0]) + 2 * u * (p2[0] - cpx);\r
        const dty = 2 * (1 - u) * (cpy - p1[1]) + 2 * u * (p2[1] - cpy);\r
        const ang = Math.atan2(dty, dtx);\r
        const col = ca.color ?? theme.colors.warning;\r
        const head = 11;\r
\r
        // Subdivided polyline up to u = prog for crisp deterministic reveal\r
        const segs = 20;\r
        const pts: string[] = [];\r
        for (let s = 0; s <= segs; s++) {\r
          const ts = (u * s) / segs;\r
          const sx = (1 - ts) * (1 - ts) * p1[0] + 2 * (1 - ts) * ts * cpx + ts * ts * p2[0];\r
          const sy = (1 - ts) * (1 - ts) * p1[1] + 2 * (1 - ts) * ts * cpy + ts * ts * p2[1];\r
          pts.push(\`\${sx.toFixed(1)},\${sy.toFixed(1)}\`);\r
        }\r
\r
        const isRadical = ca.electrons === 1;\r
\r
        return (\r
          <g key={ca.id ?? \`ca-\${idx}\`}>\r
            <polyline\r
              points={pts.join(' ')}\r
              fill="none"\r
              stroke={col}\r
              strokeWidth={3}\r
              strokeLinecap="round"\r
            />\r
            {isRadical ? (\r
              <polygon\r
                points={\`\${tipX},\${tipY} \${tipX - head * Math.cos(ang - Math.PI / 5)},\${tipY - head * Math.sin(ang - Math.PI / 5)} \${tipX - head * 0.45 * Math.cos(ang)},\${tipY - head * 0.45 * Math.sin(ang)}\`}\r
                fill={col}\r
              />\r
            ) : (\r
              <polygon\r
                points={\`\${tipX},\${tipY} \${tipX - head * Math.cos(ang - Math.PI / 6)},\${tipY - head * Math.sin(ang - Math.PI / 6)} \${tipX - head * Math.cos(ang + Math.PI / 6)},\${tipY - head * Math.sin(ang + Math.PI / 6)}\`}\r
                fill={col}\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};