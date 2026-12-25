import React from 'react';
import {
  random} from 'remotion';
import {
  Point2D,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type LabModuleType =
  | 'round-flask'
  | 'condenser'
  | 'separatory-funnel'
  | 'delivery-tube'
  | 'gas-jar';

export type GasCollectionMethod =
  | 'water-displacement'
  | 'upward-air'
  | 'downward-air';

export interface LabModuleSpec {
  id: string;
  type: LabModuleType;
  x: number;
  y: number;
  /** End point for 'delivery-tube' */
  to?: Point2D;
  labelLatex?: string;
  liquidColor?: string;
  upperLiquidColor?: string;
  upperLayerLabel?: string;
  lowerLayerLabel?: string;
  heating?: boolean;
  boiling?: boolean;
  hasSideArm?: boolean;
  condenserAngleDeg?: number;
  collectionMethod?: GasCollectionMethod;
  gasColor?: string;
  stopcockOpen?: boolean;
}

export interface ChemLabApparatusProps {
  preset?: 'distillation' | 'gas-collection' | 'separatory-extraction' | 'custom';
  titleLatex?: string;
  collectionMethod?: GasCollectionMethod;
  modules?: LabModuleSpec[];
  showFlowArrows?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export interface LabModulePorts {
  top: Point2D;
  sideArm: Point2D;
  bottom: Point2D;
  inlet: Point2D;
  outlet: Point2D;
}

export const getLabModulePorts = (mod: LabModuleSpec): LabModulePorts => {
  if (mod.type === 'condenser') {
    const angle = ((mod.condenserAngleDeg ?? 20) * Math.PI) / 180;
    const halfLen = 150;
    const dx = Math.cos(angle) * halfLen;
    const dy = Math.sin(angle) * halfLen;
    return {
      top: {x: mod.x, y: mod.y - 30},
      sideArm: {x: mod.x + dx, y: mod.y + dy},
      bottom: {x: mod.x, y: mod.y + 30},
      inlet: {x: mod.x - dx, y: mod.y - dy},
      outlet: {x: mod.x + dx, y: mod.y + dy},
    };
  }
  if (mod.type === 'separatory-funnel') {
    return {
      top: {x: mod.x, y: mod.y - 125},
      sideArm: {x: mod.x + 56, y: mod.y - 40},
      bottom: {x: mod.x, y: mod.y + 135},
      inlet: {x: mod.x, y: mod.y - 125},
      outlet: {x: mod.x, y: mod.y + 135},
    };
  }
  if (mod.type === 'gas-jar') {
    const isUpward = mod.collectionMethod === 'upward-air';
    return {
      top: {x: mod.x, y: mod.y - 95},
      sideArm: {x: mod.x, y: mod.y},
      bottom: {x: mod.x, y: mod.y + 95},
      inlet: isUpward ? {x: mod.x, y: mod.y + 62} : {x: mod.x, y: mod.y - 48},
      outlet: {x: mod.x, y: mod.y - 95},
    };
  }
  // round-flask default
  return {
    top: {x: mod.x, y: mod.y - 118},
    sideArm: {x: mod.x + 74, y: mod.y - 82},
    bottom: {x: mod.x, y: mod.y + 72},
    inlet: {x: mod.x, y: mod.y - 118},
    outlet: {x: mod.x + 74, y: mod.y - 82},
  };
};

const sampleCubicBezier = (
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  u: number
): Point2D => {
  const m = 1 - u;
  return {
    x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,
    y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y,
  };
};

export const ChemLabApparatus: React.FC<ChemLabApparatusProps> = ({
  preset = 'distillation',
  titleLatex,
  collectionMethod = 'water-displacement',
  modules,
  showFlowArrows = true,
  halo = true,
  delayFrames = 0,
  width = 1080,
  height = 640,
  ariaLabel = 'Modular laboratory chemistry apparatus',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const safeId = useSvgId('lab');

  const t = Math.max(0, frame - delayFrames) / fps;

  const resolvedPresetModules = (): {mods: LabModuleSpec[]; title: string} => {
    if (preset === 'custom' && modules) {
      return {
        mods: modules,
        title: titleLatex ?? '\\text{Hệ thí nghiệm hóa học lắp ghép}',
      };
    }
    if (preset === 'separatory-extraction') {
      return {
        title:
          titleLatex ??
          '\\text{Chiết lỏng–lỏng tách lớp bằng phễu chiết}',
        mods: [
          {
            id: 'sep-1',
            type: 'separatory-funnel',
            x: 540,
            y: 230,
            upperLayerLabel: '\\text{Hữu cơ (nhẹ hơn)}',
            lowerLayerLabel: '\\text{Nước (nặng hơn)}',
            stopcockOpen: true,
          },
        ],
      };
    }
    if (preset === 'gas-collection') {
      const methodLabel =
        collectionMethod === 'water-displacement'
          ? '\\text{Thu khí đẩy nước (H}_2,\\text{ O}_2,\\text{ CH}_4\\text{)}'
          : collectionMethod === 'upward-air'
            ? '\\text{Thu khí đẩy không khí — Ngửa bình (Cl}_2,\\text{ CO}_2\\text{)}'
            : '\\text{Thu khí đẩy không khí — Úp bình (NH}_3,\\text{ H}_2\\text{)}';
      const flask: LabModuleSpec = {
        id: 'gen-flask',
        type: 'round-flask',
        x: 240,
        y: 356,
        hasSideArm: true,
        boiling: true,
        heating: collectionMethod !== 'upward-air',
        labelLatex: '\\text{Bình sinh khí}',
      };
      const jar: LabModuleSpec = {
        id: 'col-jar',
        type: 'gas-jar',
        x: 760,
        y: 320,
        collectionMethod,
        labelLatex: '\\text{Bình thu khí}',
      };
      const fp = getLabModulePorts(flask);
      const jp = getLabModulePorts(jar);
      const tube: LabModuleSpec = {
        id: 'tube-1',
        type: 'delivery-tube',
        x: fp.sideArm.x,
        y: fp.sideArm.y,
        to: collectionMethod === 'water-displacement' ? {x: jar.x - 10, y: jar.y + 72} : jp.inlet,
      };
      return {
        title: titleLatex ?? methodLabel,
        mods: [flask, tube, jar],
      };
    }

    // Default: 'distillation'
    const flask: LabModuleSpec = {
      id: 'dist-flask',
      type: 'round-flask',
      x: 215,
      y: 356,
      hasSideArm: true,
      heating: true,
      boiling: true,
      labelLatex: '\\text{Hỗn hợp chưng cất}',
    };
    const condenser: LabModuleSpec = {
      id: 'dist-cond',
      type: 'condenser',
      x: 545,
      y: 288,
      condenserAngleDeg: 18,
      labelLatex: '\\text{Ống sinh hàn}',
    };
    const fp = getLabModulePorts(flask);
    const cp = getLabModulePorts(condenser);
    const tube: LabModuleSpec = {
      id: 'dist-tube',
      type: 'delivery-tube',
      x: fp.sideArm.x,
      y: fp.sideArm.y,
      to: cp.inlet,
    };
    return {
      title:
        titleLatex ??
        '\\text{Hệ chưng cất — Làm lạnh ngưng tụ hơi}',
      mods: [flask, tube, condenser],
    };
  };

  const {mods, title} = resolvedPresetModules();

  const renderRoundFlask = (mod: LabModuleSpec) => {
    const cx = mod.x;
    const cy = mod.y;
    const clipId = `rf-clip-${safeId}-${mod.id}`;
    const liqCol = mod.liquidColor ?? theme.colors.accent;
    const flameFlicker = 1 + 0.08 * Math.sin(t * 11);

    return (
      <g key={mod.id}>
        <defs>
          <clipPath id={clipId}>
            <circle cx={cx} cy={cy} r={66} />
          </clipPath>
        </defs>

        {/* Retort Stand */}
        <rect
          x={cx - 122}
          y={116}
          width={10}
          height={416}
          rx={4}
          fill={theme.colors.surfaceElevated}
          stroke={theme.colors.border}
          strokeWidth={1.5}
        />
        <rect
          x={cx - 144}
          y={526}
          width={230}
          height={14}
          rx={4}
          fill={theme.colors.surfaceElevated}
          stroke={theme.colors.border}
          strokeWidth={1.5}
        />
        <line
          x1={cx - 112}
          y1={cy - 86}
          x2={cx - 22}
          y2={cy - 86}
          stroke={theme.colors.textSecondary}
          strokeWidth={5}
        />

        {/* Liquid inside round-bottom flask */}
        <g clipPath={`url(#${clipId})`}>
          <rect
            x={cx - 72}
            y={cy - 6}
            width={144}
            height={80}
            fill={liqCol}
            fillOpacity={0.45}
          />
          {mod.boiling &&
            [0, 1, 2, 3, 4, 5, 6].map((bIdx) => {
              const phase = ((t * (0.7 + random(`${mod.id}-rb-${bIdx}`) * 0.6) + random(`${mod.id}-ro-${bIdx}`)) % 1 + 1) % 1;
              const bx = cx - 34 + random(`${mod.id}-rx-${bIdx}`) * 68;
              const by = cy + 48 - phase * 52;
              return (
                <circle
                  key={`b-${bIdx}`}
                  cx={bx}
                  cy={by}
                  r={2.5 + random(`${mod.id}-rr-${bIdx}`) * 2.5}
                  fill={theme.colors.textPrimary}
                  fillOpacity={0.65 * (1 - phase * 0.5)}
                />
              );
            })}
        </g>

        {/* Glass flask contour + neck + stopper + optional side-arm */}
        <path
          d={`M ${cx - 20} ${cy - 118} L ${cx - 20} ${cy - 62} A 68 68 0 1 0 ${cx + 20} ${cy - 62} L ${cx + 20} ${cy - 118}`}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <rect
          x={cx - 18}
          y={cy - 130}
          width={36}
          height={18}
          rx={4}
          fill={theme.colors.tones.warning.ink}
          fillOpacity={0.75}
          stroke={theme.colors.border}
          strokeWidth={1.4}
        />
        {mod.hasSideArm && (
          <path
            d={`M ${cx + 20} ${cy - 92} L ${cx + 74} ${cy - 82}`}
            fill="none"
            stroke={theme.colors.textSecondary}
            strokeWidth={7}
            strokeLinecap="round"
          />
        )}

        {/* Alcohol burner / Bunsen flame underneath */}
        {mod.heating && (
          <g transform={`translate(${cx}, ${cy + 104})`}>
            <rect
              x={-34}
              y={32}
              width={68}
              height={32}
              rx={8}
              fill={theme.colors.surfaceElevated}
              stroke={theme.colors.border}
              strokeWidth={1.6}
            />
            <rect x={-6} y={20} width={12} height={14} rx={2} fill={theme.colors.textSecondary} />
            <g transform={`scale(1, ${flameFlicker.toFixed(3)})`}>
              <path
                d="M 0 22 C -14 14, -12 -6, 0 -22 C 12 -6, 14 14, 0 22 Z"
                fill={theme.colors.tones.warning.ink}
                fillOpacity={0.9}
              />
              <path
                d="M 0 20 C -7 14, -6 2, 0 -8 C 6 2, 7 14, 0 20 Z"
                fill={theme.colors.accent}
                fillOpacity={0.9}
              />
            </g>
          </g>
        )}

        {mod.labelLatex && (
          <SvgLatex
            latex={mod.labelLatex}
            x={cx}
            y={cy + (mod.heating ? 194 : 102)}
            fontSize={18}
            color={theme.colors.textPrimary}
            halo={halo}
          />
        )}
      </g>
    );
  };

  const renderCondenser = (mod: LabModuleSpec) => {
    const angle = mod.condenserAngleDeg ?? 18;
    const len = 300;
    const jacketLen = 220;
    const dropPhase = (t * 1.4) % 1;
    const endPort = getLabModulePorts(mod).outlet;

    return (
      <g key={mod.id}>
        <g transform={`translate(${mod.x}, ${mod.y}) rotate(${angle})`}>
          {/* Outer cooling water jacket */}
          <rect
            x={-jacketLen / 2}
            y={-22}
            width={jacketLen}
            height={44}
            rx={10}
            fill={theme.colors.accent}
            fillOpacity={0.18}
            stroke={theme.colors.accent}
            strokeWidth={2.4}
          />
          {/* Inner vapor condensation tube */}
          <line
            x1={-len / 2}
            y1={0}
            x2={len / 2}
            y2={0}
            stroke={theme.colors.textSecondary}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <line
            x1={-len / 2}
            y1={0}
            x2={len / 2}
            y2={0}
            stroke={theme.colors.background}
            strokeWidth={3.5}
            strokeLinecap="round"
          />

          {/* Lower water inlet nozzle (Nước vào) & upper water outlet nozzle (Nước ra) */}
          <line
            x1={jacketLen / 2 - 22}
            y1={22}
            x2={jacketLen / 2 - 22}
            y2={48}
            stroke={theme.colors.accent}
            strokeWidth={4}
          />
          <line
            x1={-jacketLen / 2 + 22}
            y1={-22}
            x2={-jacketLen / 2 + 22}
            y2={-48}
            stroke={theme.colors.accent}
            strokeWidth={4}
          />

          {showFlowArrows && (
            <g>
              {/* Water flow counter-current arrows */}
              <polygon
                points="0,-8 -5,4 5,4"
                fill={theme.colors.accent}
                transform={`translate(${jacketLen / 2 - 22}, 54)`}
              />
              <polygon
                points="0,-8 -5,4 5,4"
                fill={theme.colors.accent}
                transform={`translate(${-jacketLen / 2 + 22}, -54)`}
              />
            </g>
          )}
        </g>

        {/* Water labels */}
        <SvgLatex
          latex="\text{Nước vào (dưới)}"
          x={mod.x + 86}
          y={mod.y + 108}
          fontSize={16}
          color={theme.colors.accent}
          halo={halo}
        />
        <SvgLatex
          latex="\text{Nước ra (trên)}"
          x={mod.x - 86}
          y={mod.y - 98}
          fontSize={16}
          color={theme.colors.accent}
          halo={halo}
        />

        {mod.labelLatex && (
          <SvgLatex
            latex={mod.labelLatex}
            x={mod.x}
            y={mod.y - 54}
            fontSize={18}
            color={theme.colors.textPrimary}
            halo={halo}
          />
        )}

        {/* Receiving Erlenmeyer flask & distillate drops (in distillation preset) */}
        {preset === 'distillation' && (
          <g>
            <circle
              cx={endPort.x + 18}
              cy={endPort.y + 16 + dropPhase * 62}
              r={4.2}
              fill={theme.colors.tones.warning.ink}
            />
            <path
              d={`M ${endPort.x - 4} ${endPort.y + 62} L ${endPort.x - 4} ${endPort.y + 92} L ${endPort.x - 44} ${endPort.y + 168} Q ${endPort.x - 48} ${endPort.y + 180} ${endPort.x - 32} ${endPort.y + 180} L ${endPort.x + 68} ${endPort.y + 180} Q ${endPort.x + 84} ${endPort.y + 180} ${endPort.x + 80} ${endPort.y + 168} L ${endPort.x + 40} ${endPort.y + 92} L ${endPort.x + 40} ${endPort.y + 62}`}
              fill="none"
              stroke={theme.colors.textSecondary}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            <polygon
              points={`${endPort.x - 28},${endPort.y + 140} ${endPort.x + 64},${endPort.y + 140} ${endPort.x + 76},${endPort.y + 174} ${endPort.x - 40},${endPort.y + 174}`}
              fill={theme.colors.tones.warning.ink}
              fillOpacity={0.42}
            />
            <SvgLatex
              latex="\text{Sản phẩm ngưng tụ}"
              x={endPort.x + 18}
              y={endPort.y + 204}
              fontSize={17}
              color={theme.colors.tones.warning.ink}
              halo={halo}
            />
          </g>
        )}
      </g>
    );
  };

  const renderSeparatoryFunnel = (mod: LabModuleSpec) => {
    const cx = mod.x;
    const cy = mod.y;
    const clipId = `sf-clip-${safeId}-${mod.id}`;
    const upperCol = mod.upperLiquidColor ?? theme.colors.tones.warning.ink;
    const lowerCol = mod.liquidColor ?? theme.colors.accent;
    const dropPhase = (t * 1.8) % 1;

    return (
      <g key={mod.id}>
        <defs>
          <clipPath id={clipId}>
            <path
              d={`M ${cx - 22} ${cy - 102} L ${cx + 22} ${cy - 102} L ${cx + 68} ${cy - 26} Q ${cx + 70} ${cy + 20} ${cx + 12} ${cy + 78} L ${cx - 12} ${cy + 78} Q ${cx - 70} ${cy + 20} ${cx - 68} ${cy - 26} Z`}
            />
          </clipPath>
        </defs>

        {/* Ring Stand */}
        <rect
          x={cx - 180}
          y={94}
          width={12}
          height={460}
          rx={4}
          fill={theme.colors.surfaceElevated}
          stroke={theme.colors.border}
          strokeWidth={1.6}
        />
        <rect
          x={cx - 204}
          y={546}
          width={290}
          height={15}
          rx={5}
          fill={theme.colors.surfaceElevated}
          stroke={theme.colors.border}
          strokeWidth={1.6}
        />
        <line
          x1={cx - 168}
          y1={cy + 8}
          x2={cx - 56}
          y2={cy + 8}
          stroke={theme.colors.textSecondary}
          strokeWidth={6}
        />

        {/* Two immiscible liquid layers */}
        <g clipPath={`url(#${clipId})`}>
          {/* Upper lighter organic layer */}
          <rect
            x={cx - 80}
            y={cy - 54}
            width={160}
            height={56}
            fill={upperCol}
            fillOpacity={0.55}
          />
          {/* Lower denser aqueous layer */}
          <rect
            x={cx - 80}
            y={cy + 2}
            width={160}
            height={88}
            fill={lowerCol}
            fillOpacity={0.62}
          />
          <line
            x1={cx - 75}
            y1={cy + 2}
            x2={cx + 75}
            y2={cy + 2}
            stroke={theme.colors.textPrimary}
            strokeWidth={2}
          />
        </g>

        {/* Funnel glass body + stem + stopcock */}
        <path
          d={`M ${cx - 24} ${cy - 110} L ${cx - 20} ${cy - 98} L ${cx - 68} ${cy - 26} Q ${cx - 70} ${cy + 20} ${cx - 10} ${cy + 78} L ${cx - 7} ${cy + 140} L ${cx + 7} ${cy + 140} L ${cx + 10} ${cy + 78} Q ${cx + 70} ${cy + 20} ${cx + 68} ${cy - 26} L ${cx + 20} ${cy - 98} L ${cx + 24} ${cy - 110}`}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        {/* Stopper */}
        <rect
          x={cx - 18}
          y={cy - 126}
          width={36}
          height={18}
          rx={5}
          fill={theme.colors.border}
        />
        {/* Stopcock valve */}
        <rect
          x={cx - 24}
          y={cy + 98}
          width={48}
          height={11}
          rx={3}
          fill={mod.stopcockOpen ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink}
        />

        {/* Dripping liquid into Erlenmeyer flask */}
        {mod.stopcockOpen && (
          <circle
            cx={cx}
            cy={cy + 146 + dropPhase * 60}
            r={4.5}
            fill={lowerCol}
          />
        )}
        <path
          d={`M ${cx - 22} ${cy + 196} L ${cx - 22} ${cy + 228} L ${cx - 72} ${cy + 306} Q ${cx - 76} ${cy + 318} ${cx - 58} ${cy + 318} L ${cx + 58} ${cy + 318} Q ${cx + 76} ${cy + 318} ${cx + 72} ${cy + 306} L ${cx + 22} ${cy + 228} L ${cx + 22} ${cy + 196}`}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${cx - 52},${cy + 276} ${cx + 52},${cy + 276} ${cx + 68},${cy + 312} ${cx - 68},${cy + 312}`}
          fill={lowerCol}
          fillOpacity={0.58}
        />

        {/* Layer annotations */}
        {mod.upperLayerLabel && (
          <g>
            <line
              x1={cx + 54}
              y1={cy - 26}
              x2={cx + 128}
              y2={cy - 26}
              stroke={upperCol}
              strokeWidth={1.8}
              strokeDasharray="4 3"
            />
            <SvgLatex
              latex={mod.upperLayerLabel}
              x={cx + 136}
              y={cy - 26}
              fontSize={18}
              color={upperCol}
              anchor="start"
              boxWidth={230}
            />
          </g>
        )}
        {mod.lowerLayerLabel && (
          <g>
            <line
              x1={cx + 38}
              y1={cy + 34}
              x2={cx + 128}
              y2={cy + 34}
              stroke={lowerCol}
              strokeWidth={1.8}
              strokeDasharray="4 3"
            />
            <SvgLatex
              latex={mod.lowerLayerLabel}
              x={cx + 136}
              y={cy + 34}
              fontSize={18}
              color={lowerCol}
              anchor="start"
              boxWidth={230}
            />
          </g>
        )}
      </g>
    );
  };

  const renderDeliveryTube = (mod: LabModuleSpec) => {
    const p0: Point2D = {x: mod.x, y: mod.y};
    const p3: Point2D = mod.to ?? {x: mod.x + 220, y: mod.y};
    const midX = 0.5 * (p0.x + p3.x);
    const p1: Point2D = {x: midX, y: Math.min(p0.y, p3.y) - 48};
    const p2: Point2D = {x: midX, y: Math.min(p0.y, p3.y) - 18};
    const d = `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} C ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;
    const beadColor = mod.gasColor ?? theme.colors.tones.warning.ink;

    return (
      <g key={mod.id}>
        <path
          d={d}
          fill="none"
          stroke={theme.colors.textSecondary}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d={d}
          fill="none"
          stroke={theme.colors.background}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        {showFlowArrows &&
          [0, 0.25, 0.5, 0.75].map((offset, idx) => {
            const u = ((t * 0.65 + offset) % 1 + 1) % 1;
            const pt = sampleCubicBezier(p0, p1, p2, p3, u);
            return (
              <circle
                key={`gdot-${idx}`}
                cx={pt.x}
                cy={pt.y}
                r={4}
                fill={beadColor}
              />
            );
          })}
      </g>
    );
  };

  const renderGasJar = (mod: LabModuleSpec) => {
    const cx = mod.x;
    const cy = mod.y;
    const method = mod.collectionMethod ?? 'water-displacement';
    const gasCol = mod.gasColor ?? theme.colors.tones.success.ink;

    if (method === 'water-displacement') {
      return (
        <g key={mod.id}>
          {/* Water trough */}
          <rect
            x={cx - 125}
            y={cy + 36}
            width={250}
            height={110}
            rx={6}
            fill={theme.colors.accent}
            fillOpacity={0.22}
            stroke={theme.colors.textSecondary}
            strokeWidth={2.6}
          />
          {/* Inverted gas collection jar */}
          <rect
            x={cx - 46}
            y={cy - 105}
            width={92}
            height={186}
            rx={12}
            fill={gasCol}
            fillOpacity={0.28}
            stroke={theme.colors.textSecondary}
            strokeWidth={3.2}
          />
          {/* Remaining water column inside jar */}
          <rect
            x={cx - 44}
            y={cy + 14}
            width={88}
            height={66}
            fill={theme.colors.accent}
            fillOpacity={0.42}
          />
          {/* Rising gas bubbles */}
          {[0, 1, 2, 3, 4].map((idx) => {
            const ph = ((t * 0.9 + idx * 0.2) % 1 + 1) % 1;
            return (
              <circle
                key={`jb-${idx}`}
                cx={cx - 10 + (idx % 3) * 8}
                cy={cy + 74 - ph * 64}
                r={4.2}
                fill={gasCol}
              />
            );
          })}
          {mod.labelLatex && (
            <SvgLatex
              latex={mod.labelLatex}
              x={cx}
              y={cy + 174}
              fontSize={18}
              color={theme.colors.textPrimary}
              halo={halo}
            />
          )}
        </g>
      );
    }

    const isInverted = method === 'downward-air';
    return (
      <g key={mod.id}>
        <rect
          x={cx - 48}
          y={cy - 92}
          width={96}
          height={188}
          rx={12}
          fill={gasCol}
          fillOpacity={0.24}
          stroke={theme.colors.textSecondary}
          strokeWidth={3.2}
        />
        {/* Open mouth highlight */}
        <line
          x1={cx - 48}
          y1={isInverted ? cy + 96 : cy - 92}
          x2={cx + 48}
          y2={isInverted ? cy + 96 : cy - 92}
          stroke={theme.colors.background}
          strokeWidth={4}
        />
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          fontSize={16}
          fontWeight={600}
          fill={gasCol}
        >
          {isInverted ? 'Khí nhẹ ↑' : 'Khí nặng ↓'}
        </text>
        {mod.labelLatex && (
          <SvgLatex
            latex={mod.labelLatex}
            x={cx}
            y={cy + 128}
            fontSize={18}
            color={theme.colors.textPrimary}
            halo={halo}
          />
        )}
      </g>
    );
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
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Top Banner */}
      <g transform="translate(52, 20)">
        <rect
          x={0}
          y={0}
          width={width - 104}
          height={46}
          rx={11}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.6}
        />
        <SvgLatex
          latex={title}
          x={(width - 104) / 2}
          y={23}
          fontSize={21}
          color={theme.colors.textPrimary}
          boxWidth={width - 140}
        />
      </g>

      {/* Render Lab Modules */}
      {mods.map((mod) => {
        if (mod.type === 'round-flask') return renderRoundFlask(mod);
        if (mod.type === 'condenser') return renderCondenser(mod);
        if (mod.type === 'separatory-funnel') return renderSeparatoryFunnel(mod);
        if (mod.type === 'delivery-tube') return renderDeliveryTube(mod);
        return renderGasJar(mod);
      })}
    </svg>
  );
};
