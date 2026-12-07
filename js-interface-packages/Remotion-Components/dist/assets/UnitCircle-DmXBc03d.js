var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {MotionTimingProps, SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export interface UnitCircleProps extends MotionTimingProps {\r
  fromAngle?: number;\r
  toAngle: number;\r
  width?: number;\r
  height?: number;\r
  showSpecialAngles?: boolean;\r
  showProjections?: boolean;\r
  showTanAxis?: boolean;\r
  showCotAxis?: boolean;\r
  angleLabel?: string;\r
  pointLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const SPECIAL_ANGLES: Array<{rad: number; latex: string}> = [\r
  {rad: Math.PI / 6, latex: '\\\\frac{\\\\pi}{6}'},\r
  {rad: Math.PI / 4, latex: '\\\\frac{\\\\pi}{4}'},\r
  {rad: Math.PI / 3, latex: '\\\\frac{\\\\pi}{3}'},\r
  {rad: Math.PI / 2, latex: '\\\\frac{\\\\pi}{2}'},\r
  {rad: (2 * Math.PI) / 3, latex: '\\\\frac{2\\\\pi}{3}'},\r
  {rad: Math.PI, latex: '\\\\pi'},\r
  {rad: (3 * Math.PI) / 2, latex: '\\\\frac{3\\\\pi}{2}'},\r
];\r
\r
export const UnitCircle: React.FC<UnitCircleProps> = ({\r
  fromAngle = 0,\r
  toAngle,\r
  width = 760,\r
  height = 700,\r
  showSpecialAngles = true,\r
  showProjections = true,\r
  showTanAxis = false,\r
  showCotAxis = false,\r
  angleLabel = '\\\\alpha',\r
  pointLabel = 'M',\r
  delayFrames = 0,\r
  durationFrames = 48,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
\r
  const cx = width / 2;\r
  const cy = height / 2;\r
  const radius = Math.min(width, height) * 0.31;\r
  const axisExtend = radius * 1.42;\r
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
  const currentAngle = fromAngle + (toAngle - fromAngle) * progress;\r
  const cosVal = Math.cos(currentAngle);\r
  const sinVal = Math.sin(currentAngle);\r
  const mx = cx + radius * cosVal;\r
  const my = cy - radius * sinVal;\r
\r
  // Build sweep spiral arc from fromAngle -> currentAngle (supports multi-turn > 2*pi)\r
  const sweepArcPath = useMemo(() => {\r
    const span = currentAngle - fromAngle;\r
    if (Math.abs(span) < 1e-4) {\r
      return '';\r
    }\r
    const steps = Math.max(24, Math.ceil((Math.abs(span) / Math.PI) * 32));\r
    const baseArcR = radius * 0.24;\r
    const pts: string[] = [];\r
    for (let i = 0; i <= steps; i++) {\r
      const t = i / steps;\r
      const a = fromAngle + span * t;\r
      const spiralR = baseArcR + (Math.abs(span * t) / (2 * Math.PI)) * 14;\r
      const px = cx + spiralR * Math.cos(a);\r
      const py = cy - spiralR * Math.sin(a);\r
      pts.push(\`\${i === 0 ? 'M' : 'L'} \${px.toFixed(2)} \${py.toFixed(2)}\`);\r
    }\r
    return pts.join(' ');\r
  }, [cx, cy, radius, fromAngle, currentAngle]);\r
\r
  const tanFinite = Math.abs(cosVal) > 0.12;\r
  const tanY = tanFinite ? cy - radius * Math.tan(currentAngle) : cy;\r
  const tanClampedY = Math.max(cy - axisExtend, Math.min(cy + axisExtend, tanY));\r
\r
  const cotFinite = Math.abs(sinVal) > 0.12;\r
  const cotX = cotFinite ? cx + radius * (cosVal / sinVal) : cx;\r
  const cotClampedX = Math.max(cx - axisExtend, Math.min(cx + axisExtend, cotX));\r
\r
  const midAngle = (fromAngle + currentAngle) / 2;\r
  const labelArcR = radius * 0.36;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label="Trigonometric unit circle"\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Subtle reference circle & axes */}\r
      <circle\r
        cx={cx}\r
        cy={cy}\r
        r={radius}\r
        fill="none"\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.5}\r
      />\r
\r
      {/* cos (Ox) and sin (Oy) axes */}\r
      <line\r
        x1={cx - axisExtend}\r
        y1={cy}\r
        x2={cx + axisExtend}\r
        y2={cy}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.2}\r
      />\r
      <polygon\r
        points={\`\${cx + axisExtend + 5},\${cy} \${cx + axisExtend - 8},\${cy - 5} \${cx + axisExtend - 8},\${cy + 5}\`}\r
        fill={theme.colors.axis}\r
      />\r
      <line\r
        x1={cx}\r
        y1={cy + axisExtend}\r
        x2={cx}\r
        y2={cy - axisExtend}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2.2}\r
      />\r
      <polygon\r
        points={\`\${cx},\${cy - axisExtend - 5} \${cx - 5},\${cy - axisExtend + 8} \${cx + 5},\${cy - axisExtend + 8}\`}\r
        fill={theme.colors.axis}\r
      />\r
\r
      <SvgLatex latex="\\cos" x={cx + axisExtend + 16} y={cy} fontSize={22} color={theme.colors.textMuted} anchor="start" />\r
      <SvgLatex latex="\\sin" x={cx} y={cy - axisExtend - 22} fontSize={22} color={theme.colors.textMuted} anchor="center" />\r
      <SvgLatex latex="O" x={cx - 16} y={cy + 20} fontSize={20} color={theme.colors.textMuted} anchor="end" halo />\r
\r
      {/* Optional tan & cot tangent axes */}\r
      {showTanAxis && (\r
        <g>\r
          <line\r
            x1={cx + radius}\r
            y1={cy + axisExtend * 0.9}\r
            x2={cx + radius}\r
            y2={cy - axisExtend * 0.9}\r
            stroke={theme.colors.success}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
          <SvgLatex latex="\\tan" x={cx + radius + 14} y={cy - axisExtend * 0.88} fontSize={20} color={theme.colors.success} anchor="start" halo />\r
        </g>\r
      )}\r
      {showCotAxis && (\r
        <g>\r
          <line\r
            x1={cx - axisExtend * 0.9}\r
            y1={cy - radius}\r
            x2={cx + axisExtend * 0.9}\r
            y2={cy - radius}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2}\r
            strokeDasharray="6 5"\r
          />\r
          <SvgLatex latex="\\cot" x={cx + axisExtend * 0.88} y={cy - radius - 20} fontSize={20} color={theme.colors.warning} anchor="center" halo />\r
        </g>\r
      )}\r
\r
      {/* Special angle ticks */}\r
      {showSpecialAngles &&\r
        SPECIAL_ANGLES.map((ang) => {\r
          const px = cx + radius * Math.cos(ang.rad);\r
          const py = cy - radius * Math.sin(ang.rad);\r
          const lx = cx + (radius + 28) * Math.cos(ang.rad);\r
          const ly = cy - (radius + 28) * Math.sin(ang.rad);\r
          return (\r
            <g key={ang.latex}>\r
              <circle cx={px} cy={py} r={3.5} fill={theme.colors.textMuted} />\r
              <SvgLatex\r
                latex={ang.latex}\r
                x={lx}\r
                y={ly}\r
                fontSize={18}\r
                color={theme.colors.textMuted}\r
                anchor="center"\r
                halo\r
              />\r
            </g>\r
          );\r
        })}\r
\r
      {/* Sweep arc */}\r
      {sweepArcPath && (\r
        <path\r
          d={sweepArcPath}\r
          fill="none"\r
          stroke={theme.colors.accent}\r
          strokeWidth={3}\r
          strokeLinecap="round"\r
        />\r
      )}\r
\r
      {angleLabel && progress > 0.1 && (\r
        <SvgLatex\r
          latex={angleLabel}\r
          x={cx + labelArcR * Math.cos(midAngle)}\r
          y={cy - labelArcR * Math.sin(midAngle)}\r
          fontSize={22}\r
          color={theme.colors.accent}\r
          halo\r
        />\r
      )}\r
\r
      {/* Orthogonal projections onto cos & sin axes */}\r
      {showProjections && (\r
        <>\r
          <line\r
            x1={mx}\r
            y1={my}\r
            x2={mx}\r
            y2={cy}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2.2}\r
            strokeDasharray="7 6"\r
          />\r
          <line\r
            x1={mx}\r
            y1={my}\r
            x2={cx}\r
            y2={my}\r
            stroke={theme.colors.success}\r
            strokeWidth={2.2}\r
            strokeDasharray="7 6"\r
          />\r
          <line x1={cx} y1={cy} x2={mx} y2={cy} stroke={theme.colors.warning} strokeWidth={5} strokeLinecap="round" />\r
          <line x1={cx} y1={cy} x2={cx} y2={my} stroke={theme.colors.success} strokeWidth={5} strokeLinecap="round" />\r
\r
          {Math.abs(cosVal) > 0.15 && (\r
            <SvgLatex\r
              latex={\`\\\\cos \${angleLabel}\`}\r
              x={mx}\r
              y={cy + (sinVal >= 0 ? 28 : -28)}\r
              fontSize={19}\r
              color={theme.colors.warning}\r
              halo\r
            />\r
          )}\r
          {Math.abs(sinVal) > 0.15 && (\r
            <SvgLatex\r
              latex={\`\\\\sin \${angleLabel}\`}\r
              x={cx + (cosVal >= 0 ? -18 : 18)}\r
              y={my}\r
              fontSize={19}\r
              color={theme.colors.success}\r
              anchor={cosVal >= 0 ? 'end' : 'start'}\r
              halo\r
            />\r
          )}\r
        </>\r
      )}\r
\r
      {/* Optional tan & cot extension rays */}\r
      {showTanAxis && tanFinite && Math.abs(tanY - cy) <= axisExtend && (\r
        <>\r
          <line x1={cx} y1={cy} x2={cx + radius} y2={tanClampedY} stroke={theme.colors.success} strokeWidth={1.8} strokeDasharray="5 5" />\r
          <circle cx={cx + radius} cy={tanClampedY} r={5} fill={theme.colors.success} />\r
        </>\r
      )}\r
      {showCotAxis && cotFinite && Math.abs(cotX - cx) <= axisExtend && (\r
        <>\r
          <line x1={cx} y1={cy} x2={cotClampedX} y2={cy - radius} stroke={theme.colors.warning} strokeWidth={1.8} strokeDasharray="5 5" />\r
          <circle cx={cotClampedX} cy={cy - radius} r={5} fill={theme.colors.warning} />\r
        </>\r
      )}\r
\r
      {/* Radius vector OM and point M */}\r
      <line\r
        x1={cx}\r
        y1={cy}\r
        x2={mx}\r
        y2={my}\r
        stroke={theme.colors.accent}\r
        strokeWidth={3.5}\r
        strokeLinecap="round"\r
      />\r
      <circle\r
        cx={mx}\r
        cy={my}\r
        r={7.5}\r
        fill={theme.colors.accent}\r
        stroke={theme.colors.background}\r
        strokeWidth={2.5}\r
      />\r
      <SvgLatex\r
        latex={pointLabel}\r
        x={mx + 24 * Math.cos(currentAngle)}\r
        y={my - 24 * Math.sin(currentAngle)}\r
        fontSize={24}\r
        color={theme.colors.accent}\r
        halo\r
      />\r
    </svg>\r
  );\r
};\r
`;export{e as default};