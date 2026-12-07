var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {mapDomainToSvg, SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';\r
import type {IntervalSetInput} from './fastcalcTypes';\r
\r
export type BracketEndpoint = '(' | '[' | ')' | ']' | 'open' | 'closed';\r
\r
export interface NumberInterval {\r
  from: number | '-inf';\r
  to: number | '+inf';\r
  leftBracket?: '(' | '[' | 'open' | 'closed';\r
  rightBracket?: ')' | ']' | 'open' | 'closed';\r
  color?: string;\r
  mode?: 'keep' | 'exclude';\r
  label?: string;\r
}\r
\r
export interface NumberLineTick {\r
  value: number;\r
  latex: string;\r
}\r
\r
export interface NumberLineProps {\r
  domain?: [number, number];\r
  ticks?: NumberLineTick[];\r
  intervals?: NumberInterval[];\r
  intervalSet?: IntervalSetInput;\r
  bracketStyle?: 'vn' | 'dot';\r
  axisLabel?: string;\r
  width?: number;\r
  height?: number;\r
  delayFrames?: number;\r
  staggerFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
const isClosedBracket = (b: BracketEndpoint | undefined): boolean => {\r
  return b === '[' || b === ']' || b === 'closed';\r
};\r
\r
const renderVnBracketPath = (\r
  x: number,\r
  y: number,\r
  side: 'left' | 'right',\r
  closed: boolean,\r
  color: string\r
) => {\r
  const halfH = 17;\r
  const arm = 8;\r
  if (closed) {\r
    const dir = side === 'left' ? 1 : -1;\r
    const d = \`M \${x + dir * arm} \${y - halfH} L \${x} \${y - halfH} L \${x} \${y + halfH} L \${x + dir * arm} \${y + halfH}\`;\r
    return <path d={d} fill="none" stroke={color} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />;\r
  }\r
  const curveCtrl = side === 'left' ? -10 : 10;\r
  const endOffset = side === 'left' ? 5 : -5;\r
  const d = \`M \${x + endOffset} \${y - halfH} Q \${x + curveCtrl} \${y} \${x + endOffset} \${y + halfH}\`;\r
  return <path d={d} fill="none" stroke={color} strokeWidth={3.5} strokeLinecap="round" />;\r
};\r
\r
export const NumberLine: React.FC<NumberLineProps> = ({\r
  domain: domainProp,\r
  ticks: ticksProp,\r
  intervals: intervalsProp,\r
  intervalSet,\r
  bracketStyle = 'vn',\r
  axisLabel,\r
  width = 960,\r
  height = 200,\r
  delayFrames = 0,\r
  staggerFrames = 14,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const hatchId = useSvgId('numline-exclude');\r
\r
  const intervals: NumberInterval[] =\r
    intervalsProp ??\r
    (intervalSet\r
      ? intervalSet.intervals.map((iv) => ({\r
          from: iv.start === -Infinity ? '-inf' : iv.start,\r
          to: iv.end === Infinity ? '+inf' : iv.end,\r
          leftBracket:\r
            iv.leftClosed !== undefined\r
              ? iv.leftClosed\r
                ? '['\r
                : '('\r
              : iv.startOpen\r
                ? '('\r
                : '[',\r
          rightBracket:\r
            iv.rightClosed !== undefined\r
              ? iv.rightClosed\r
                ? ']'\r
                : ')'\r
              : iv.endOpen\r
                ? ')'\r
                : ']',\r
        }))\r
      : []);\r
\r
  const finitePoints = Array.from(\r
    new Set(\r
      intervals\r
        .flatMap((iv) => [iv.from, iv.to])\r
        .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))\r
    )\r
  ).sort((a, b) => a - b);\r
\r
  const ticks: NumberLineTick[] =\r
    ticksProp ??\r
    finitePoints.map((v) => ({\r
      value: v,\r
      latex: String(Object.is(Number(v.toFixed(3)), -0) ? 0 : Number(v.toFixed(3))),\r
    }));\r
\r
  const domain: [number, number] =\r
    domainProp ??\r
    (finitePoints.length >= 2\r
      ? [\r
          finitePoints[0] - Math.max(1, (finitePoints[finitePoints.length - 1] - finitePoints[0]) * 0.25),\r
          finitePoints[finitePoints.length - 1] + Math.max(1, (finitePoints[finitePoints.length - 1] - finitePoints[0]) * 0.25),\r
        ]\r
      : finitePoints.length === 1\r
        ? [finitePoints[0] - 4, finitePoints[0] + 4]\r
        : [-5, 5]);\r
\r
  const padLeft = 56;\r
  const padRight = 72;\r
  const axisLeft = padLeft;\r
  const axisRight = width - padRight;\r
  const axisY = Math.round(height * 0.52);\r
\r
  const toSvgX = (val: number) => mapDomainToSvg(val, domain, [axisLeft, axisRight]);\r
\r
  const baseProgress = interpolate(frame - delayFrames, [0, 16], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const currentAxisEnd = axisLeft + (axisRight - axisLeft) * baseProgress;\r
  const arrowLen = 12;\r
  const arrowHalf = 5.5;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label="Number line"\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      <defs>\r
        <pattern\r
          id={hatchId}\r
          width={12}\r
          height={12}\r
          patternUnits="userSpaceOnUse"\r
          patternTransform="rotate(28)"\r
        >\r
          <line\r
            x1={0}\r
            y1={0}\r
            x2={0}\r
            y2={12}\r
            stroke={theme.colors.danger}\r
            strokeWidth={2.5}\r
            strokeOpacity={0.65}\r
          />\r
        </pattern>\r
      </defs>\r
\r
      {/* Main horizontal axis */}\r
      <line\r
        x1={axisLeft}\r
        y1={axisY}\r
        x2={currentAxisEnd}\r
        y2={axisY}\r
        stroke={theme.colors.axis}\r
        strokeWidth={3}\r
        strokeLinecap="round"\r
      />\r
      {baseProgress > 0.85 && (\r
        <polygon\r
          points={\`\${axisRight + 5},\${axisY} \${axisRight - arrowLen + 2},\${axisY - arrowHalf} \${axisRight - arrowLen + 2},\${axisY + arrowHalf}\`}\r
          fill={theme.colors.axis}\r
          opacity={interpolate(baseProgress, [0.85, 1], [0, 1], {\r
            extrapolateLeft: 'clamp',\r
            extrapolateRight: 'clamp',\r
          })}\r
        />\r
      )}\r
\r
      {axisLabel && (\r
        <SvgLatex\r
          latex={axisLabel}\r
          x={axisRight + 22}\r
          y={axisY}\r
          fontSize={24}\r
          color={theme.colors.textMuted}\r
          anchor="start"\r
          opacity={baseProgress}\r
          boxWidth={64}\r
          boxHeight={36}\r
        />\r
      )}\r
\r
      {/* Intervals */}\r
      {intervals.map((iv, idx) => {\r
        const ivLocal = frame - (delayFrames + 8 + idx * staggerFrames);\r
        const p = interpolate(ivLocal, [0, 18], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (p <= 0.01) {\r
          return null;\r
        }\r
\r
        const x1 = iv.from === '-inf' ? axisLeft : toSvgX(iv.from);\r
        const x2 = iv.to === '+inf' ? axisRight - 8 : toSvgX(iv.to);\r
        const spanStart = Math.min(x1, x2);\r
        const spanEnd = Math.max(x1, x2);\r
        const curEnd = spanStart + (spanEnd - spanStart) * p;\r
        const color = iv.color ?? theme.colors.accent;\r
        const isExclude = iv.mode === 'exclude';\r
\r
        const leftClosed = isClosedBracket(iv.leftBracket ?? '(');\r
        const rightClosed = isClosedBracket(iv.rightBracket ?? ')');\r
\r
        return (\r
          <g key={\`iv-\${idx}\`} opacity={Math.min(1, p * 2)}>\r
            {isExclude ? (\r
              <rect\r
                x={spanStart}\r
                y={axisY - 12}\r
                width={Math.max(0, curEnd - spanStart)}\r
                height={24}\r
                fill={\`url(#\${hatchId})\`}\r
              />\r
            ) : (\r
              <>\r
                <rect\r
                  x={spanStart}\r
                  y={axisY - 8}\r
                  width={Math.max(0, curEnd - spanStart)}\r
                  height={16}\r
                  rx={4}\r
                  fill={color}\r
                  opacity={0.22}\r
                />\r
                <line\r
                  x1={spanStart}\r
                  y1={axisY}\r
                  x2={curEnd}\r
                  y2={axisY}\r
                  stroke={color}\r
                  strokeWidth={6}\r
                  strokeLinecap="round"\r
                />\r
              </>\r
            )}\r
\r
            {/* Left endpoint */}\r
            {iv.from !== '-inf' && (\r
              bracketStyle === 'vn' ? (\r
                renderVnBracketPath(x1, axisY, 'left', leftClosed, isExclude ? theme.colors.axis : color)\r
              ) : (\r
                <circle\r
                  cx={x1}\r
                  cy={axisY}\r
                  r={7}\r
                  fill={leftClosed ? color : theme.colors.background}\r
                  stroke={color}\r
                  strokeWidth={3}\r
                />\r
              )\r
            )}\r
\r
            {/* Right endpoint */}\r
            {iv.to !== '+inf' && p > 0.9 && (\r
              bracketStyle === 'vn' ? (\r
                renderVnBracketPath(x2, axisY, 'right', rightClosed, isExclude ? theme.colors.axis : color)\r
              ) : (\r
                <circle\r
                  cx={x2}\r
                  cy={axisY}\r
                  r={7}\r
                  fill={rightClosed ? color : theme.colors.background}\r
                  stroke={color}\r
                  strokeWidth={3}\r
                />\r
              )\r
            )}\r
\r
            {iv.label && (\r
              <SvgLatex\r
                latex={iv.label}\r
                x={(spanStart + spanEnd) / 2}\r
                y={axisY - 40}\r
                fontSize={22}\r
                color={isExclude ? theme.colors.danger : color}\r
                opacity={p}\r
                boxWidth={160}\r
                boxHeight={40}\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Ticks & LaTeX values */}\r
      {ticks.map((tick, idx) => {\r
        const tx = toSvgX(tick.value);\r
        return (\r
          <g key={\`nt-\${idx}\`} opacity={baseProgress}>\r
            <line\r
              x1={tx}\r
              y1={axisY - 9}\r
              x2={tx}\r
              y2={axisY + 9}\r
              stroke={theme.colors.axis}\r
              strokeWidth={2.5}\r
            />\r
            <SvgLatex\r
              latex={tick.latex}\r
              x={tx}\r
              y={axisY + 38}\r
              fontSize={23}\r
              color={theme.colors.textPrimary}\r
              anchor="center"\r
              boxWidth={90}\r
              boxHeight={40}\r
              halo\r
            />\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};