var e=`import React from 'react';\r
import {random} from 'remotion';\r
import {\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
  useSvgId,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export type LabModuleType =\r
  | 'round-flask'\r
  | 'condenser'\r
  | 'separatory-funnel'\r
  | 'delivery-tube'\r
  | 'gas-jar';\r
\r
export type GasCollectionMethod =\r
  | 'water-displacement'\r
  | 'upward-air'\r
  | 'downward-air';\r
\r
export interface LabModuleSpec {\r
  id: string;\r
  type: LabModuleType;\r
  x: number;\r
  y: number;\r
  /** End point for 'delivery-tube' */\r
  to?: Point2D;\r
  labelLatex?: string;\r
  liquidColor?: string;\r
  upperLiquidColor?: string;\r
  upperLayerLabel?: string;\r
  lowerLayerLabel?: string;\r
  heating?: boolean;\r
  boiling?: boolean;\r
  hasSideArm?: boolean;\r
  condenserAngleDeg?: number;\r
  collectionMethod?: GasCollectionMethod;\r
  gasColor?: string;\r
  stopcockOpen?: boolean;\r
}\r
\r
export interface LabApparatusProps {\r
  preset?: 'distillation' | 'gas-collection' | 'separatory-extraction' | 'custom';\r
  titleLatex?: string;\r
  collectionMethod?: GasCollectionMethod;\r
  modules?: LabModuleSpec[];\r
  showFlowArrows?: boolean;\r
  halo?: boolean;\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export interface LabModulePorts {\r
  top: Point2D;\r
  sideArm: Point2D;\r
  bottom: Point2D;\r
  inlet: Point2D;\r
  outlet: Point2D;\r
}\r
\r
export const getLabModulePorts = (mod: LabModuleSpec): LabModulePorts => {\r
  if (mod.type === 'condenser') {\r
    const angle = ((mod.condenserAngleDeg ?? 20) * Math.PI) / 180;\r
    const halfLen = 150;\r
    const dx = Math.cos(angle) * halfLen;\r
    const dy = Math.sin(angle) * halfLen;\r
    return {\r
      top: {x: mod.x, y: mod.y - 30},\r
      sideArm: {x: mod.x + dx, y: mod.y + dy},\r
      bottom: {x: mod.x, y: mod.y + 30},\r
      inlet: {x: mod.x - dx, y: mod.y - dy},\r
      outlet: {x: mod.x + dx, y: mod.y + dy},\r
    };\r
  }\r
  if (mod.type === 'separatory-funnel') {\r
    return {\r
      top: {x: mod.x, y: mod.y - 125},\r
      sideArm: {x: mod.x + 56, y: mod.y - 40},\r
      bottom: {x: mod.x, y: mod.y + 135},\r
      inlet: {x: mod.x, y: mod.y - 125},\r
      outlet: {x: mod.x, y: mod.y + 135},\r
    };\r
  }\r
  if (mod.type === 'gas-jar') {\r
    const isUpward = mod.collectionMethod === 'upward-air';\r
    return {\r
      top: {x: mod.x, y: mod.y - 95},\r
      sideArm: {x: mod.x, y: mod.y},\r
      bottom: {x: mod.x, y: mod.y + 95},\r
      inlet: isUpward ? {x: mod.x, y: mod.y + 62} : {x: mod.x, y: mod.y - 48},\r
      outlet: {x: mod.x, y: mod.y - 95},\r
    };\r
  }\r
  // round-flask default\r
  return {\r
    top: {x: mod.x, y: mod.y - 118},\r
    sideArm: {x: mod.x + 74, y: mod.y - 82},\r
    bottom: {x: mod.x, y: mod.y + 72},\r
    inlet: {x: mod.x, y: mod.y - 118},\r
    outlet: {x: mod.x + 74, y: mod.y - 82},\r
  };\r
};\r
\r
const sampleCubicBezier = (\r
  p0: Point2D,\r
  p1: Point2D,\r
  p2: Point2D,\r
  p3: Point2D,\r
  u: number\r
): Point2D => {\r
  const m = 1 - u;\r
  return {\r
    x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,\r
    y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y,\r
  };\r
};\r
\r
export const LabApparatus: React.FC<LabApparatusProps> = ({\r
  preset = 'distillation',\r
  titleLatex,\r
  collectionMethod = 'water-displacement',\r
  modules,\r
  showFlowArrows = true,\r
  halo = true,\r
  delayFrames = 0,\r
  width = 1080,\r
  height = 640,\r
  ariaLabel = 'Modular laboratory chemistry apparatus',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
  const safeId = useSvgId('lab');\r
\r
  const t = Math.max(0, frame - delayFrames) / fps;\r
\r
  const resolvedPresetModules = (): {mods: LabModuleSpec[]; title: string} => {\r
    if (preset === 'custom' && modules) {\r
      return {\r
        mods: modules,\r
        title: titleLatex ?? '\\\\text{Hệ thí nghiệm hóa học lắp ghép}',\r
      };\r
    }\r
    if (preset === 'separatory-extraction') {\r
      return {\r
        title:\r
          titleLatex ??\r
          '\\\\text{Chiết lỏng–lỏng tách lớp bằng phễu chiết}',\r
        mods: [\r
          {\r
            id: 'sep-1',\r
            type: 'separatory-funnel',\r
            x: 540,\r
            y: 230,\r
            upperLiquidColor: '#f59e0b',\r
            liquidColor: '#0284c7',\r
            upperLayerLabel: '\\\\text{Hữu cơ (nhẹ hơn)}',\r
            lowerLayerLabel: '\\\\text{Nước (nặng hơn)}',\r
            stopcockOpen: true,\r
          },\r
        ],\r
      };\r
    }\r
    if (preset === 'gas-collection') {\r
      const methodLabel =\r
        collectionMethod === 'water-displacement'\r
          ? '\\\\text{Thu khí đẩy nước (H}_2,\\\\text{ O}_2,\\\\text{ CH}_4\\\\text{)}'\r
          : collectionMethod === 'upward-air'\r
            ? '\\\\text{Thu khí đẩy không khí — Ngửa bình (Cl}_2,\\\\text{ CO}_2\\\\text{)}'\r
            : '\\\\text{Thu khí đẩy không khí — Úp bình (NH}_3,\\\\text{ H}_2\\\\text{)}';\r
      const flask: LabModuleSpec = {\r
        id: 'gen-flask',\r
        type: 'round-flask',\r
        x: 240,\r
        y: 356,\r
        hasSideArm: true,\r
        boiling: true,\r
        heating: collectionMethod !== 'upward-air',\r
        labelLatex: '\\\\text{Bình sinh khí}',\r
      };\r
      const jar: LabModuleSpec = {\r
        id: 'col-jar',\r
        type: 'gas-jar',\r
        x: 760,\r
        y: 320,\r
        collectionMethod,\r
        labelLatex: '\\\\text{Bình thu khí}',\r
      };\r
      const fp = getLabModulePorts(flask);\r
      const jp = getLabModulePorts(jar);\r
      const tube: LabModuleSpec = {\r
        id: 'tube-1',\r
        type: 'delivery-tube',\r
        x: fp.sideArm.x,\r
        y: fp.sideArm.y,\r
        to: collectionMethod === 'water-displacement' ? {x: jar.x - 10, y: jar.y + 72} : jp.inlet,\r
      };\r
      return {\r
        title: titleLatex ?? methodLabel,\r
        mods: [flask, tube, jar],\r
      };\r
    }\r
\r
    // Default: 'distillation'\r
    const flask: LabModuleSpec = {\r
      id: 'dist-flask',\r
      type: 'round-flask',\r
      x: 215,\r
      y: 356,\r
      hasSideArm: true,\r
      heating: true,\r
      boiling: true,\r
      labelLatex: '\\\\text{Hỗn hợp chưng cất}',\r
    };\r
    const condenser: LabModuleSpec = {\r
      id: 'dist-cond',\r
      type: 'condenser',\r
      x: 545,\r
      y: 288,\r
      condenserAngleDeg: 18,\r
      labelLatex: '\\\\text{Ống sinh hàn}',\r
    };\r
    const fp = getLabModulePorts(flask);\r
    const cp = getLabModulePorts(condenser);\r
    const tube: LabModuleSpec = {\r
      id: 'dist-tube',\r
      type: 'delivery-tube',\r
      x: fp.sideArm.x,\r
      y: fp.sideArm.y,\r
      to: cp.inlet,\r
    };\r
    return {\r
      title:\r
        titleLatex ??\r
        '\\\\text{Hệ chưng cất — Làm lạnh ngưng tụ hơi}',\r
      mods: [flask, tube, condenser],\r
    };\r
  };\r
\r
  const {mods, title} = resolvedPresetModules();\r
\r
  const renderRoundFlask = (mod: LabModuleSpec) => {\r
    const cx = mod.x;\r
    const cy = mod.y;\r
    const clipId = \`rf-clip-\${safeId}-\${mod.id}\`;\r
    const liqCol = mod.liquidColor ?? theme.colors.accent;\r
    const flameFlicker = 1 + 0.08 * Math.sin(t * 11);\r
\r
    return (\r
      <g key={mod.id}>\r
        <defs>\r
          <clipPath id={clipId}>\r
            <circle cx={cx} cy={cy} r={66} />\r
          </clipPath>\r
        </defs>\r
\r
        {/* Retort Stand */}\r
        <rect\r
          x={cx - 122}\r
          y={116}\r
          width={10}\r
          height={416}\r
          rx={4}\r
          fill={theme.colors.surfaceElevated}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.5}\r
        />\r
        <rect\r
          x={cx - 144}\r
          y={526}\r
          width={230}\r
          height={14}\r
          rx={4}\r
          fill={theme.colors.surfaceElevated}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.5}\r
        />\r
        <line\r
          x1={cx - 112}\r
          y1={cy - 86}\r
          x2={cx - 22}\r
          y2={cy - 86}\r
          stroke={theme.colors.textMuted}\r
          strokeWidth={5}\r
        />\r
\r
        {/* Liquid inside round-bottom flask */}\r
        <g clipPath={\`url(#\${clipId})\`}>\r
          <rect\r
            x={cx - 72}\r
            y={cy - 6}\r
            width={144}\r
            height={80}\r
            fill={liqCol}\r
            fillOpacity={0.45}\r
          />\r
          {mod.boiling &&\r
            [0, 1, 2, 3, 4, 5, 6].map((bIdx) => {\r
              const phase = ((t * (0.7 + random(\`\${mod.id}-rb-\${bIdx}\`) * 0.6) + random(\`\${mod.id}-ro-\${bIdx}\`)) % 1 + 1) % 1;\r
              const bx = cx - 34 + random(\`\${mod.id}-rx-\${bIdx}\`) * 68;\r
              const by = cy + 48 - phase * 52;\r
              return (\r
                <circle\r
                  key={\`b-\${bIdx}\`}\r
                  cx={bx}\r
                  cy={by}\r
                  r={2.5 + random(\`\${mod.id}-rr-\${bIdx}\`) * 2.5}\r
                  fill={theme.colors.textPrimary}\r
                  fillOpacity={0.65 * (1 - phase * 0.5)}\r
                />\r
              );\r
            })}\r
        </g>\r
\r
        {/* Glass flask contour + neck + stopper + optional side-arm */}\r
        <path\r
          d={\`M \${cx - 20} \${cy - 118} L \${cx - 20} \${cy - 62} A 68 68 0 1 0 \${cx + 20} \${cy - 62} L \${cx + 20} \${cy - 118}\`}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={3.4}\r
          strokeLinejoin="round"\r
        />\r
        <rect\r
          x={cx - 18}\r
          y={cy - 130}\r
          width={36}\r
          height={18}\r
          rx={4}\r
          fill={theme.colors.warning}\r
          fillOpacity={0.75}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.4}\r
        />\r
        {mod.hasSideArm && (\r
          <path\r
            d={\`M \${cx + 20} \${cy - 92} L \${cx + 74} \${cy - 82}\`}\r
            fill="none"\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={7}\r
            strokeLinecap="round"\r
          />\r
        )}\r
\r
        {/* Alcohol burner / Bunsen flame underneath */}\r
        {mod.heating && (\r
          <g transform={\`translate(\${cx}, \${cy + 104})\`}>\r
            <rect\r
              x={-34}\r
              y={32}\r
              width={68}\r
              height={32}\r
              rx={8}\r
              fill={theme.colors.surfaceElevated}\r
              stroke={theme.colors.border}\r
              strokeWidth={1.6}\r
            />\r
            <rect x={-6} y={20} width={12} height={14} rx={2} fill={theme.colors.textMuted} />\r
            <g transform={\`scale(1, \${flameFlicker.toFixed(3)})\`}>\r
              <path\r
                d="M 0 22 C -14 14, -12 -6, 0 -22 C 12 -6, 14 14, 0 22 Z"\r
                fill={theme.colors.warning}\r
                fillOpacity={0.9}\r
              />\r
              <path\r
                d="M 0 20 C -7 14, -6 2, 0 -8 C 6 2, 7 14, 0 20 Z"\r
                fill={theme.colors.accent}\r
                fillOpacity={0.9}\r
              />\r
            </g>\r
          </g>\r
        )}\r
\r
        {mod.labelLatex && (\r
          <SvgLatex\r
            latex={mod.labelLatex}\r
            x={cx}\r
            y={cy + (mod.heating ? 194 : 102)}\r
            fontSize={18}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
        )}\r
      </g>\r
    );\r
  };\r
\r
  const renderCondenser = (mod: LabModuleSpec) => {\r
    const angle = mod.condenserAngleDeg ?? 18;\r
    const len = 300;\r
    const jacketLen = 220;\r
    const dropPhase = (t * 1.4) % 1;\r
    const endPort = getLabModulePorts(mod).outlet;\r
\r
    return (\r
      <g key={mod.id}>\r
        <g transform={\`translate(\${mod.x}, \${mod.y}) rotate(\${angle})\`}>\r
          {/* Outer cooling water jacket */}\r
          <rect\r
            x={-jacketLen / 2}\r
            y={-22}\r
            width={jacketLen}\r
            height={44}\r
            rx={10}\r
            fill={theme.colors.accent}\r
            fillOpacity={0.18}\r
            stroke={theme.colors.accent}\r
            strokeWidth={2.4}\r
          />\r
          {/* Inner vapor condensation tube */}\r
          <line\r
            x1={-len / 2}\r
            y1={0}\r
            x2={len / 2}\r
            y2={0}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={8}\r
            strokeLinecap="round"\r
          />\r
          <line\r
            x1={-len / 2}\r
            y1={0}\r
            x2={len / 2}\r
            y2={0}\r
            stroke={theme.colors.background}\r
            strokeWidth={3.5}\r
            strokeLinecap="round"\r
          />\r
\r
          {/* Lower water inlet nozzle (Nước vào) & upper water outlet nozzle (Nước ra) */}\r
          <line\r
            x1={jacketLen / 2 - 22}\r
            y1={22}\r
            x2={jacketLen / 2 - 22}\r
            y2={48}\r
            stroke={theme.colors.accent}\r
            strokeWidth={4}\r
          />\r
          <line\r
            x1={-jacketLen / 2 + 22}\r
            y1={-22}\r
            x2={-jacketLen / 2 + 22}\r
            y2={-48}\r
            stroke={theme.colors.accent}\r
            strokeWidth={4}\r
          />\r
\r
          {showFlowArrows && (\r
            <g>\r
              {/* Water flow counter-current arrows */}\r
              <polygon\r
                points="0,-8 -5,4 5,4"\r
                fill={theme.colors.accent}\r
                transform={\`translate(\${jacketLen / 2 - 22}, 54)\`}\r
              />\r
              <polygon\r
                points="0,-8 -5,4 5,4"\r
                fill={theme.colors.accent}\r
                transform={\`translate(\${-jacketLen / 2 + 22}, -54)\`}\r
              />\r
            </g>\r
          )}\r
        </g>\r
\r
        {/* Water labels */}\r
        <SvgLatex\r
          latex="\\text{Nước vào (dưới)}"\r
          x={mod.x + 86}\r
          y={mod.y + 108}\r
          fontSize={16}\r
          color={theme.colors.accent}\r
          halo={halo}\r
        />\r
        <SvgLatex\r
          latex="\\text{Nước ra (trên)}"\r
          x={mod.x - 86}\r
          y={mod.y - 98}\r
          fontSize={16}\r
          color={theme.colors.accent}\r
          halo={halo}\r
        />\r
\r
        {mod.labelLatex && (\r
          <SvgLatex\r
            latex={mod.labelLatex}\r
            x={mod.x}\r
            y={mod.y - 54}\r
            fontSize={18}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
        )}\r
\r
        {/* Receiving Erlenmeyer flask & distillate drops (in distillation preset) */}\r
        {preset === 'distillation' && (\r
          <g>\r
            <circle\r
              cx={endPort.x + 18}\r
              cy={endPort.y + 16 + dropPhase * 62}\r
              r={4.2}\r
              fill={theme.colors.warning}\r
            />\r
            <path\r
              d={\`M \${endPort.x - 4} \${endPort.y + 62} L \${endPort.x - 4} \${endPort.y + 92} L \${endPort.x - 44} \${endPort.y + 168} Q \${endPort.x - 48} \${endPort.y + 180} \${endPort.x - 32} \${endPort.y + 180} L \${endPort.x + 68} \${endPort.y + 180} Q \${endPort.x + 84} \${endPort.y + 180} \${endPort.x + 80} \${endPort.y + 168} L \${endPort.x + 40} \${endPort.y + 92} L \${endPort.x + 40} \${endPort.y + 62}\`}\r
              fill="none"\r
              stroke={theme.colors.textSecondary}\r
              strokeWidth={3.2}\r
              strokeLinejoin="round"\r
            />\r
            <polygon\r
              points={\`\${endPort.x - 28},\${endPort.y + 140} \${endPort.x + 64},\${endPort.y + 140} \${endPort.x + 76},\${endPort.y + 174} \${endPort.x - 40},\${endPort.y + 174}\`}\r
              fill={theme.colors.warning}\r
              fillOpacity={0.42}\r
            />\r
            <SvgLatex\r
              latex="\\text{Sản phẩm ngưng tụ}"\r
              x={endPort.x + 18}\r
              y={endPort.y + 204}\r
              fontSize={17}\r
              color={theme.colors.warning}\r
              halo={halo}\r
            />\r
          </g>\r
        )}\r
      </g>\r
    );\r
  };\r
\r
  const renderSeparatoryFunnel = (mod: LabModuleSpec) => {\r
    const cx = mod.x;\r
    const cy = mod.y;\r
    const clipId = \`sf-clip-\${safeId}-\${mod.id}\`;\r
    const upperCol = mod.upperLiquidColor ?? theme.colors.warning;\r
    const lowerCol = mod.liquidColor ?? theme.colors.accent;\r
    const dropPhase = (t * 1.8) % 1;\r
\r
    return (\r
      <g key={mod.id}>\r
        <defs>\r
          <clipPath id={clipId}>\r
            <path\r
              d={\`M \${cx - 22} \${cy - 102} L \${cx + 22} \${cy - 102} L \${cx + 68} \${cy - 26} Q \${cx + 70} \${cy + 20} \${cx + 12} \${cy + 78} L \${cx - 12} \${cy + 78} Q \${cx - 70} \${cy + 20} \${cx - 68} \${cy - 26} Z\`}\r
            />\r
          </clipPath>\r
        </defs>\r
\r
        {/* Ring Stand */}\r
        <rect\r
          x={cx - 180}\r
          y={94}\r
          width={12}\r
          height={460}\r
          rx={4}\r
          fill={theme.colors.surfaceElevated}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.6}\r
        />\r
        <rect\r
          x={cx - 204}\r
          y={546}\r
          width={290}\r
          height={15}\r
          rx={5}\r
          fill={theme.colors.surfaceElevated}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.6}\r
        />\r
        <line\r
          x1={cx - 168}\r
          y1={cy + 8}\r
          x2={cx - 56}\r
          y2={cy + 8}\r
          stroke={theme.colors.textMuted}\r
          strokeWidth={6}\r
        />\r
\r
        {/* Two immiscible liquid layers */}\r
        <g clipPath={\`url(#\${clipId})\`}>\r
          {/* Upper lighter organic layer */}\r
          <rect\r
            x={cx - 80}\r
            y={cy - 54}\r
            width={160}\r
            height={56}\r
            fill={upperCol}\r
            fillOpacity={0.55}\r
          />\r
          {/* Lower denser aqueous layer */}\r
          <rect\r
            x={cx - 80}\r
            y={cy + 2}\r
            width={160}\r
            height={88}\r
            fill={lowerCol}\r
            fillOpacity={0.62}\r
          />\r
          <line\r
            x1={cx - 75}\r
            y1={cy + 2}\r
            x2={cx + 75}\r
            y2={cy + 2}\r
            stroke={theme.colors.textPrimary}\r
            strokeWidth={2}\r
          />\r
        </g>\r
\r
        {/* Funnel glass body + stem + stopcock */}\r
        <path\r
          d={\`M \${cx - 24} \${cy - 110} L \${cx - 20} \${cy - 98} L \${cx - 68} \${cy - 26} Q \${cx - 70} \${cy + 20} \${cx - 10} \${cy + 78} L \${cx - 7} \${cy + 140} L \${cx + 7} \${cy + 140} L \${cx + 10} \${cy + 78} Q \${cx + 70} \${cy + 20} \${cx + 68} \${cy - 26} L \${cx + 20} \${cy - 98} L \${cx + 24} \${cy - 110}\`}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={3.4}\r
          strokeLinejoin="round"\r
        />\r
        {/* Stopper */}\r
        <rect\r
          x={cx - 18}\r
          y={cy - 126}\r
          width={36}\r
          height={18}\r
          rx={5}\r
          fill={theme.colors.border}\r
        />\r
        {/* Stopcock valve */}\r
        <rect\r
          x={cx - 24}\r
          y={cy + 98}\r
          width={48}\r
          height={11}\r
          rx={3}\r
          fill={mod.stopcockOpen ? theme.colors.success : theme.colors.danger}\r
        />\r
\r
        {/* Dripping liquid into Erlenmeyer flask */}\r
        {mod.stopcockOpen && (\r
          <circle\r
            cx={cx}\r
            cy={cy + 146 + dropPhase * 60}\r
            r={4.5}\r
            fill={lowerCol}\r
          />\r
        )}\r
        <path\r
          d={\`M \${cx - 22} \${cy + 196} L \${cx - 22} \${cy + 228} L \${cx - 72} \${cy + 306} Q \${cx - 76} \${cy + 318} \${cx - 58} \${cy + 318} L \${cx + 58} \${cy + 318} Q \${cx + 76} \${cy + 318} \${cx + 72} \${cy + 306} L \${cx + 22} \${cy + 228} L \${cx + 22} \${cy + 196}\`}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={3.2}\r
          strokeLinejoin="round"\r
        />\r
        <polygon\r
          points={\`\${cx - 52},\${cy + 276} \${cx + 52},\${cy + 276} \${cx + 68},\${cy + 312} \${cx - 68},\${cy + 312}\`}\r
          fill={lowerCol}\r
          fillOpacity={0.58}\r
        />\r
\r
        {/* Layer annotations */}\r
        {mod.upperLayerLabel && (\r
          <g>\r
            <line\r
              x1={cx + 54}\r
              y1={cy - 26}\r
              x2={cx + 128}\r
              y2={cy - 26}\r
              stroke={upperCol}\r
              strokeWidth={1.8}\r
              strokeDasharray="4 3"\r
            />\r
            <SvgLatex\r
              latex={mod.upperLayerLabel}\r
              x={cx + 136}\r
              y={cy - 26}\r
              fontSize={18}\r
              color={upperCol}\r
              anchor="start"\r
              boxWidth={230}\r
            />\r
          </g>\r
        )}\r
        {mod.lowerLayerLabel && (\r
          <g>\r
            <line\r
              x1={cx + 38}\r
              y1={cy + 34}\r
              x2={cx + 128}\r
              y2={cy + 34}\r
              stroke={lowerCol}\r
              strokeWidth={1.8}\r
              strokeDasharray="4 3"\r
            />\r
            <SvgLatex\r
              latex={mod.lowerLayerLabel}\r
              x={cx + 136}\r
              y={cy + 34}\r
              fontSize={18}\r
              color={lowerCol}\r
              anchor="start"\r
              boxWidth={230}\r
            />\r
          </g>\r
        )}\r
      </g>\r
    );\r
  };\r
\r
  const renderDeliveryTube = (mod: LabModuleSpec) => {\r
    const p0: Point2D = {x: mod.x, y: mod.y};\r
    const p3: Point2D = mod.to ?? {x: mod.x + 220, y: mod.y};\r
    const midX = 0.5 * (p0.x + p3.x);\r
    const p1: Point2D = {x: midX, y: Math.min(p0.y, p3.y) - 48};\r
    const p2: Point2D = {x: midX, y: Math.min(p0.y, p3.y) - 18};\r
    const d = \`M \${p0.x.toFixed(1)} \${p0.y.toFixed(1)} C \${p1.x.toFixed(1)} \${p1.y.toFixed(1)}, \${p2.x.toFixed(1)} \${p2.y.toFixed(1)}, \${p3.x.toFixed(1)} \${p3.y.toFixed(1)}\`;\r
    const beadColor = mod.gasColor ?? theme.colors.warning;\r
\r
    return (\r
      <g key={mod.id}>\r
        <path\r
          d={d}\r
          fill="none"\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={8}\r
          strokeLinecap="round"\r
        />\r
        <path\r
          d={d}\r
          fill="none"\r
          stroke={theme.colors.background}\r
          strokeWidth={3.6}\r
          strokeLinecap="round"\r
        />\r
        {showFlowArrows &&\r
          [0, 0.25, 0.5, 0.75].map((offset, idx) => {\r
            const u = ((t * 0.65 + offset) % 1 + 1) % 1;\r
            const pt = sampleCubicBezier(p0, p1, p2, p3, u);\r
            return (\r
              <circle\r
                key={\`gdot-\${idx}\`}\r
                cx={pt.x}\r
                cy={pt.y}\r
                r={4}\r
                fill={beadColor}\r
              />\r
            );\r
          })}\r
      </g>\r
    );\r
  };\r
\r
  const renderGasJar = (mod: LabModuleSpec) => {\r
    const cx = mod.x;\r
    const cy = mod.y;\r
    const method = mod.collectionMethod ?? 'water-displacement';\r
    const gasCol = mod.gasColor ?? theme.colors.success;\r
\r
    if (method === 'water-displacement') {\r
      return (\r
        <g key={mod.id}>\r
          {/* Water trough */}\r
          <rect\r
            x={cx - 125}\r
            y={cy + 36}\r
            width={250}\r
            height={110}\r
            rx={6}\r
            fill={theme.colors.accent}\r
            fillOpacity={0.22}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={2.6}\r
          />\r
          {/* Inverted gas collection jar */}\r
          <rect\r
            x={cx - 46}\r
            y={cy - 105}\r
            width={92}\r
            height={186}\r
            rx={12}\r
            fill={gasCol}\r
            fillOpacity={0.28}\r
            stroke={theme.colors.textSecondary}\r
            strokeWidth={3.2}\r
          />\r
          {/* Remaining water column inside jar */}\r
          <rect\r
            x={cx - 44}\r
            y={cy + 14}\r
            width={88}\r
            height={66}\r
            fill={theme.colors.accent}\r
            fillOpacity={0.42}\r
          />\r
          {/* Rising gas bubbles */}\r
          {[0, 1, 2, 3, 4].map((idx) => {\r
            const ph = ((t * 0.9 + idx * 0.2) % 1 + 1) % 1;\r
            return (\r
              <circle\r
                key={\`jb-\${idx}\`}\r
                cx={cx - 10 + (idx % 3) * 8}\r
                cy={cy + 74 - ph * 64}\r
                r={4.2}\r
                fill={gasCol}\r
              />\r
            );\r
          })}\r
          {mod.labelLatex && (\r
            <SvgLatex\r
              latex={mod.labelLatex}\r
              x={cx}\r
              y={cy + 174}\r
              fontSize={18}\r
              color={theme.colors.textPrimary}\r
              halo={halo}\r
            />\r
          )}\r
        </g>\r
      );\r
    }\r
\r
    const isInverted = method === 'downward-air';\r
    return (\r
      <g key={mod.id}>\r
        <rect\r
          x={cx - 48}\r
          y={cy - 92}\r
          width={96}\r
          height={188}\r
          rx={12}\r
          fill={gasCol}\r
          fillOpacity={0.24}\r
          stroke={theme.colors.textSecondary}\r
          strokeWidth={3.2}\r
        />\r
        {/* Open mouth highlight */}\r
        <line\r
          x1={cx - 48}\r
          y1={isInverted ? cy + 96 : cy - 92}\r
          x2={cx + 48}\r
          y2={isInverted ? cy + 96 : cy - 92}\r
          stroke={theme.colors.background}\r
          strokeWidth={4}\r
        />\r
        <text\r
          x={cx}\r
          y={cy + 6}\r
          textAnchor="middle"\r
          fontSize={16}\r
          fontWeight={700}\r
          fill={gasCol}\r
        >\r
          {isInverted ? 'Khí nhẹ ↑' : 'Khí nặng ↓'}\r
        </text>\r
        {mod.labelLatex && (\r
          <SvgLatex\r
            latex={mod.labelLatex}\r
            x={cx}\r
            y={cy + 128}\r
            fontSize={18}\r
            color={theme.colors.textPrimary}\r
            halo={halo}\r
          />\r
        )}\r
      </g>\r
    );\r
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
      {/* Top Banner */}\r
      <g transform="translate(52, 20)">\r
        <rect\r
          x={0}\r
          y={0}\r
          width={width - 104}\r
          height={46}\r
          rx={11}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.border}\r
          strokeWidth={1.6}\r
        />\r
        <SvgLatex\r
          latex={title}\r
          x={(width - 104) / 2}\r
          y={23}\r
          fontSize={21}\r
          color={theme.colors.textPrimary}\r
          boxWidth={width - 140}\r
        />\r
      </g>\r
\r
      {/* Render Lab Modules */}\r
      {mods.map((mod) => {\r
        if (mod.type === 'round-flask') return renderRoundFlask(mod);\r
        if (mod.type === 'condenser') return renderCondenser(mod);\r
        if (mod.type === 'separatory-funnel') return renderSeparatoryFunnel(mod);\r
        if (mod.type === 'delivery-tube') return renderDeliveryTube(mod);\r
        return renderGasJar(mod);\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};