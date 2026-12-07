var e=`import React, {useContext, useMemo} from 'react';\r
import {spring} from 'remotion';\r
import {\r
  Point2D,\r
  SvgLatex,\r
  traceStreamline2D,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {PhysicsContext} from './PhysicsContext';\r
\r
export interface ElectricChargePoint {\r
  id?: string;\r
  x: number;\r
  y: number;\r
  q: number;\r
  label?: string;\r
}\r
\r
export interface MagneticParticleConfig {\r
  id?: string;\r
  x0: number;\r
  y0: number;\r
  vx0: number;\r
  vy0: number;\r
  q: number;\r
  m: number;\r
  label?: string;\r
  color?: string;\r
}\r
\r
export interface FieldLines2DProps {\r
  mode?: 'electrostatic' | 'magnetic-uniform';\r
  charges?: ElectricChargePoint[];\r
  linesPerCharge?: number;\r
  magneticDirection?: 'cross' | 'dot';\r
  magneticStrengthB?: number;\r
  magneticLabel?: string;\r
  particles?: MagneticParticleConfig[];\r
  showLorentzForces?: boolean;\r
  domainX?: [number, number];\r
  domainY?: [number, number];\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const FieldLines2D: React.FC<FieldLines2DProps> = ({\r
  mode = 'electrostatic',\r
  charges = [\r
    {id: 'q1', x: -1.6, y: 0, q: 1, label: '+q'},\r
    {id: 'q2', x: 1.6, y: 0, q: -1, label: '-q'},\r
  ],\r
  linesPerCharge = 12,\r
  magneticDirection = 'cross',\r
  magneticStrengthB = 1.5,\r
  magneticLabel = '\\\\vec{B}',\r
  particles = [\r
    {id: 'e1', x0: 0, y0: -1.4, vx0: 2.2, vy0: 0, q: 1, m: 1, label: 'q > 0'},\r
  ],\r
  showLorentzForces = true,\r
  domainX = [-4.2, 4.2],\r
  domainY = [-2.7, 2.7],\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1000,\r
  height = 640,\r
  ariaLabel = '2D electromagnetic field lines simulation',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const stageCtx = useContext(PhysicsContext);\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const clipId = useSvgId('fieldlines-clip');\r
\r
  const w = stageCtx ? stageCtx.width : width;\r
  const h = stageCtx ? stageCtx.height : height;\r
  const timeScale = stageCtx ? stageCtx.timeScale : 1;\r
\r
  const {toSvgX, toSvgY} = useMemo(() => {\r
    if (stageCtx) {\r
      return {toSvgX: stageCtx.toSvgX, toSvgY: stageCtx.toSvgY};\r
    }\r
    const padX = 48;\r
    const padY = 48;\r
    const spanX = Math.max(1e-3, domainX[1] - domainX[0]);\r
    const spanY = Math.max(1e-3, domainY[1] - domainY[0]);\r
    const scale = Math.min((w - padX * 2) / spanX, (h - padY * 2) / spanY);\r
    const midX = (domainX[0] + domainX[1]) / 2;\r
    const midY = (domainY[0] + domainY[1]) / 2;\r
    return {\r
      toSvgX: (mx: number) => w / 2 + (mx - midX) * scale,\r
      toSvgY: (my: number) => h / 2 - (my - midY) * scale,\r
    };\r
  }, [stageCtx, domainX, domainY, w, h]);\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const t = (localFrame / fps) * timeScale;\r
  const reveal = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 22, stiffness: 90},\r
  });\r
\r
  // Trace electrostatic field lines deterministically via RK2\r
  const streamlines = useMemo(() => {\r
    if (mode !== 'electrostatic' || charges.length === 0) {\r
      return [] as Array<{d: string; arrow: {x: number; y: number; angleDeg: number}}>;\r
    }\r
\r
    const fieldFn = (x: number, y: number): Point2D => {\r
      let ex = 0;\r
      let ey = 0;\r
      for (const c of charges) {\r
        const dx = x - c.x;\r
        const dy = y - c.y;\r
        const r2 = dx * dx + dy * dy + 0.008;\r
        const invR3 = 1 / (r2 * Math.sqrt(r2));\r
        ex += c.q * dx * invR3;\r
        ey += c.q * dy * invR3;\r
      }\r
      return {x: ex, y: ey};\r
    };\r
\r
    const bounds = {\r
      minX: domainX[0] - 0.1,\r
      maxX: domainX[1] + 0.1,\r
      minY: domainY[0] - 0.1,\r
      maxY: domainY[1] + 0.1,\r
    };\r
    const posCharges = charges.filter((c) => c.q > 0);\r
    const negCharges = charges.filter((c) => c.q < 0);\r
    const allStops = charges.map((c) => ({x: c.x, y: c.y}));\r
    const seedR = 0.22;\r
    const stopR = 0.19;\r
    const count = Math.max(4, linesPerCharge);\r
    const rawPaths: Point2D[][] = [];\r
\r
    // Trace outward from positive charges\r
    for (const c of posCharges) {\r
      for (let i = 0; i < count; i++) {\r
        const ang = (2 * Math.PI * i) / count + 0.001;\r
        const seed = {x: c.x + seedR * Math.cos(ang), y: c.y + seedR * Math.sin(ang)};\r
        const pts = traceStreamline2D(fieldFn, seed, 0.08, 180, bounds, allStops, stopR);\r
        if (pts.length >= 2) {\r
          rawPaths.push(pts);\r
        }\r
      }\r
    }\r
\r
    // Trace backward from negative charges (either when no + charges or when excess lines escape boundary)\r
    for (const c of negCharges) {\r
      for (let i = 0; i < count; i++) {\r
        const ang = (2 * Math.PI * i) / count + 0.001;\r
        const seed = {x: c.x + seedR * Math.cos(ang), y: c.y + seedR * Math.sin(ang)};\r
        const pts = traceStreamline2D(fieldFn, seed, -0.08, 180, bounds, allStops, stopR);\r
        const endPt = pts[pts.length - 1];\r
        const endedAtPos = posCharges.some((p) => Math.hypot(endPt.x - p.x, endPt.y - p.y) <= stopR + 0.08);\r
        if (pts.length >= 2 && (!endedAtPos || posCharges.length === 0)) {\r
          // Reverse so points run in physical E-field direction (+ -> -)\r
          rawPaths.push([...pts].reverse());\r
        }\r
      }\r
    }\r
\r
    return rawPaths.map((pts) => {\r
      const svgPts = pts.map((pt) => ({x: toSvgX(pt.x), y: toSvgY(pt.y)}));\r
      const d = svgPts\r
        .map((pt, idx) => \`\${idx === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
        .join(' ');\r
      const midIdx = Math.min(svgPts.length - 2, Math.max(0, Math.floor(svgPts.length * 0.48)));\r
      const pA = svgPts[midIdx];\r
      const pB = svgPts[midIdx + 1];\r
      const angleDeg = (Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180) / Math.PI;\r
      return {d, arrow: {x: (pA.x + pB.x) / 2, y: (pA.y + pB.y) / 2, angleDeg}};\r
    });\r
  }, [mode, charges, linesPerCharge, domainX, domainY, toSvgX, toSvgY]);\r
\r
  // Magnetic grid coordinates\r
  const magSymbols = useMemo(() => {\r
    if (mode !== 'magnetic-uniform') return [];\r
    const cols = 9;\r
    const rows = 6;\r
    const out: Array<{x: number; y: number}> = [];\r
    for (let r = 0; r < rows; r++) {\r
      for (let c = 0; c < cols; c++) {\r
        const mx = domainX[0] + ((domainX[1] - domainX[0]) * (c + 0.5)) / cols;\r
        const my = domainY[0] + ((domainY[1] - domainY[0]) * (r + 0.5)) / rows;\r
        out.push({x: toSvgX(mx), y: toSvgY(my)});\r
      }\r
    }\r
    return out;\r
  }, [mode, domainX, domainY, toSvgX, toSvgY]);\r
\r
  const boxLeft = toSvgX(domainX[0]);\r
  const boxRight = toSvgX(domainX[1]);\r
  const boxTop = toSvgY(domainY[1]);\r
  const boxBottom = toSvgY(domainY[0]);\r
  const boxW = Math.max(40, boxRight - boxLeft);\r
  const boxH = Math.max(40, boxBottom - boxTop);\r
\r
  const bz = (magneticDirection === 'dot' ? 1 : -1) * magneticStrengthB;\r
\r
  const innerContent = (\r
    <g style={stageCtx ? style : undefined}>\r
      <defs>\r
        <clipPath id={clipId}>\r
          <rect x={boxLeft} y={boxTop} width={boxW} height={boxH} rx={12} />\r
        </clipPath>\r
      </defs>\r
\r
      {/* Field stage frame */}\r
      <rect\r
        x={boxLeft}\r
        y={boxTop}\r
        width={boxW}\r
        height={boxH}\r
        rx={12}\r
        fill={theme.colors.surface}\r
        fillOpacity={0.38}\r
        stroke={theme.colors.border}\r
        strokeWidth={2}\r
      />\r
\r
      {mode === 'electrostatic' && (\r
        <g clipPath={\`url(#\${clipId})\`} opacity={0.25 + 0.75 * reveal}>\r
          {streamlines.map((s, idx) => (\r
            <g key={\`ef-\${idx}\`}>\r
              <path\r
                d={s.d}\r
                fill="none"\r
                stroke={theme.colors.accent}\r
                strokeOpacity={0.78}\r
                strokeWidth={2.2}\r
                strokeLinecap="round"\r
              />\r
              <polygon\r
                points="8,0 -6,-4.8 -6,4.8"\r
                fill={theme.colors.accent}\r
                transform={\`translate(\${s.arrow.x.toFixed(1)}, \${s.arrow.y.toFixed(1)}) rotate(\${s.arrow.angleDeg.toFixed(1)})\`}\r
              />\r
            </g>\r
          ))}\r
\r
          {charges.map((c, idx) => {\r
            const cx = toSvgX(c.x);\r
            const cy = toSvgY(c.y);\r
            const isPos = c.q >= 0;\r
            const cColor = isPos ? theme.colors.danger : theme.colors.accent;\r
            return (\r
              <g key={\`chg-\${c.id ?? idx}\`}>\r
                <circle\r
                  cx={cx}\r
                  cy={cy}\r
                  r={18}\r
                  fill={cColor}\r
                  stroke={theme.colors.background}\r
                  strokeWidth={2.5}\r
                />\r
                <text\r
                  x={cx}\r
                  y={cy + 7}\r
                  textAnchor="middle"\r
                  fill={theme.colors.textOnAccent}\r
                  fontSize={22}\r
                  fontWeight={700}\r
                >\r
                  {isPos ? '+' : '−'}\r
                </text>\r
                {c.label && (\r
                  <SvgLatex\r
                    latex={c.label}\r
                    x={cx}\r
                    y={cy - 32}\r
                    fontSize={21}\r
                    color={cColor}\r
                    halo={halo}\r
                  />\r
                )}\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {mode === 'magnetic-uniform' && (\r
        <g clipPath={\`url(#\${clipId})\`}>\r
          {/* Uniform B-field symbols: cross (into page) or dot (out of page) */}\r
          {magSymbols.map((pt, idx) => (\r
            <g key={\`b-\${idx}\`} opacity={0.42}>\r
              <circle\r
                cx={pt.x}\r
                cy={pt.y}\r
                r={10}\r
                fill="none"\r
                stroke={theme.colors.textMuted}\r
                strokeWidth={1.6}\r
              />\r
              {magneticDirection === 'dot' ? (\r
                <circle cx={pt.x} cy={pt.y} r={3.2} fill={theme.colors.textMuted} />\r
              ) : (\r
                <>\r
                  <line\r
                    x1={pt.x - 5.5}\r
                    y1={pt.y - 5.5}\r
                    x2={pt.x + 5.5}\r
                    y2={pt.y + 5.5}\r
                    stroke={theme.colors.textMuted}\r
                    strokeWidth={1.6}\r
                  />\r
                  <line\r
                    x1={pt.x + 5.5}\r
                    y1={pt.y - 5.5}\r
                    x2={pt.x - 5.5}\r
                    y2={pt.y + 5.5}\r
                    stroke={theme.colors.textMuted}\r
                    strokeWidth={1.6}\r
                  />\r
                </>\r
              )}\r
            </g>\r
          ))}\r
\r
          {magneticLabel && (\r
            <SvgLatex\r
              latex={magneticLabel}\r
              x={boxRight - 36}\r
              y={boxTop + 32}\r
              fontSize={24}\r
              color={theme.colors.textPrimary}\r
              halo={halo}\r
            />\r
          )}\r
\r
          {/* Charged particles executing cyclotron circular motion under Lorentz force */}\r
          {particles.map((p, idx) => {\r
            const pColor = p.color ?? (p.q >= 0 ? theme.colors.warning : theme.colors.accent);\r
            const omegaC = (p.q * bz) / Math.max(1e-4, p.m);\r
            const speed = Math.hypot(p.vx0, p.vy0);\r
            if (Math.abs(omegaC) < 1e-4 || speed < 1e-4) {\r
              const px = toSvgX(p.x0 + p.vx0 * t);\r
              const py = toSvgY(p.y0 + p.vy0 * t);\r
              return <circle key={\`part-\${idx}\`} cx={px} cy={py} r={9} fill={pColor} />;\r
            }\r
\r
            const posAt = (tau: number): [number, number] => {\r
              const th = omegaC * tau;\r
              return [\r
                p.x0 + (p.vy0 * (1 - Math.cos(th)) + p.vx0 * Math.sin(th)) / omegaC,\r
                p.y0 + (p.vy0 * Math.sin(th) - p.vx0 * (1 - Math.cos(th))) / omegaC,\r
              ];\r
            };\r
\r
            const centerM: [number, number] = [p.x0 + p.vy0 / omegaC, p.y0 - p.vx0 / omegaC];\r
            const radiusM = speed / Math.abs(omegaC);\r
            const centerSvg = {x: toSvgX(centerM[0]), y: toSvgY(centerM[1])};\r
            const radiusPx = Math.abs(toSvgX(centerM[0] + radiusM) - centerSvg.x);\r
\r
            const [curX, curY] = posAt(t);\r
            const curSvg = {x: toSvgX(curX), y: toSvgY(curY)};\r
            const th = omegaC * t;\r
            const vx = p.vx0 * Math.cos(th) + p.vy0 * Math.sin(th);\r
            const vy = p.vy0 * Math.cos(th) - p.vx0 * Math.sin(th);\r
\r
            // Centripetal direction toward cyclotron center\r
            const dxCenter = centerSvg.x - curSvg.x;\r
            const dyCenter = centerSvg.y - curSvg.y;\r
            const dLen = Math.max(1e-4, Math.hypot(dxCenter, dyCenter));\r
            const fxEnd = {\r
              x: curSvg.x + (dxCenter / dLen) * 58,\r
              y: curSvg.y + (dyCenter / dLen) * 58,\r
            };\r
\r
            const vSvgLen = Math.hypot(toSvgX(curX + vx * 0.45) - curSvg.x, toSvgY(curY + vy * 0.45) - curSvg.y);\r
            const vEnd = {\r
              x: toSvgX(curX + vx * (64 / Math.max(24, vSvgLen)) * 0.45),\r
              y: toSvgY(curY + vy * (64 / Math.max(24, vSvgLen)) * 0.45),\r
            };\r
            const vAng = Math.atan2(vEnd.y - curSvg.y, vEnd.x - curSvg.x);\r
            const fAng = Math.atan2(fxEnd.y - curSvg.y, fxEnd.x - curSvg.x);\r
\r
            // Trail over past steps\r
            const trailSteps = 36;\r
            const maxSpan = Math.min(t, (2 * Math.PI) / Math.abs(omegaC));\r
            const trailPts: string[] = [];\r
            for (let s = 0; s <= trailSteps; s++) {\r
              const tau = t - maxSpan * (1 - s / trailSteps);\r
              const [tx, ty] = posAt(Math.max(0, tau));\r
              trailPts.push(\`\${s === 0 ? 'M' : 'L'} \${toSvgX(tx).toFixed(2)} \${toSvgY(ty).toFixed(2)}\`);\r
            }\r
\r
            return (\r
              <g key={\`mp-\${p.id ?? idx}\`}>\r
                {/* Full reference cyclotron orbit */}\r
                <circle\r
                  cx={centerSvg.x}\r
                  cy={centerSvg.y}\r
                  r={radiusPx}\r
                  fill="none"\r
                  stroke={pColor}\r
                  strokeOpacity={0.28}\r
                  strokeWidth={2}\r
                  strokeDasharray="6 6"\r
                />\r
                {/* Live trail */}\r
                {t > 0.01 && (\r
                  <path\r
                    d={trailPts.join(' ')}\r
                    fill="none"\r
                    stroke={pColor}\r
                    strokeWidth={3.2}\r
                    strokeLinecap="round"\r
                  />\r
                )}\r
                {/* Velocity vector v */}\r
                <line\r
                  x1={curSvg.x}\r
                  y1={curSvg.y}\r
                  x2={vEnd.x}\r
                  y2={vEnd.y}\r
                  stroke={theme.colors.success}\r
                  strokeWidth={3.2}\r
                  strokeLinecap="round"\r
                />\r
                <polygon\r
                  points={\`\${vEnd.x},\${vEnd.y} \${vEnd.x - 10 * Math.cos(vAng - Math.PI / 6)},\${vEnd.y - 10 * Math.sin(vAng - Math.PI / 6)} \${vEnd.x - 10 * Math.cos(vAng + Math.PI / 6)},\${vEnd.y - 10 * Math.sin(vAng + Math.PI / 6)}\`}\r
                  fill={theme.colors.success}\r
                />\r
                <SvgLatex\r
                  latex="\\vec{v}"\r
                  x={vEnd.x + Math.cos(vAng) * 16}\r
                  y={vEnd.y + Math.sin(vAng) * 16}\r
                  fontSize={20}\r
                  color={theme.colors.success}\r
                  halo={halo}\r
                />\r
\r
                {/* Lorentz force vector F_L toward center */}\r
                {showLorentzForces && (\r
                  <>\r
                    <line\r
                      x1={curSvg.x}\r
                      y1={curSvg.y}\r
                      x2={fxEnd.x}\r
                      y2={fxEnd.y}\r
                      stroke={theme.colors.danger}\r
                      strokeWidth={3.2}\r
                      strokeLinecap="round"\r
                    />\r
                    <polygon\r
                      points={\`\${fxEnd.x},\${fxEnd.y} \${fxEnd.x - 10 * Math.cos(fAng - Math.PI / 6)},\${fxEnd.y - 10 * Math.sin(fAng - Math.PI / 6)} \${fxEnd.x - 10 * Math.cos(fAng + Math.PI / 6)},\${fxEnd.y - 10 * Math.sin(fAng + Math.PI / 6)}\`}\r
                      fill={theme.colors.danger}\r
                    />\r
                    <SvgLatex\r
                      latex="\\vec{F}_L"\r
                      x={fxEnd.x + Math.cos(fAng) * 20}\r
                      y={fxEnd.y + Math.sin(fAng) * 20}\r
                      fontSize={20}\r
                      color={theme.colors.danger}\r
                      halo={halo}\r
                    />\r
                  </>\r
                )}\r
\r
                {/* Particle body */}\r
                <circle\r
                  cx={curSvg.x}\r
                  cy={curSvg.y}\r
                  r={10}\r
                  fill={pColor}\r
                  stroke={theme.colors.background}\r
                  strokeWidth={2.5}\r
                />\r
                {p.label && (\r
                  <SvgLatex\r
                    latex={p.label}\r
                    x={curSvg.x}\r
                    y={curSvg.y - 24}\r
                    fontSize={20}\r
                    color={pColor}\r
                    halo={halo}\r
                  />\r
                )}\r
              </g>\r
            );\r
          })}\r
        </g>\r
      )}\r
    </g>\r
  );\r
\r
  if (stageCtx) {\r
    return innerContent;\r
  }\r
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
      {innerContent}\r
    </svg>\r
  );\r
};\r
`;export{e as default};