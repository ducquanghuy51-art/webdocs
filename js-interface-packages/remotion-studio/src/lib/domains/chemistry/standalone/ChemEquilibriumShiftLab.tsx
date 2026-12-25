import React, {useMemo} from 'react';
import {
  mapDomainToSvg,
  niceTickValues,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type EquilibriumDisturbance =
  | 'add-reactant'
  | 'remove-product'
  | 'increase-pressure'
  | 'increase-temp'
  | 'decrease-temp'
  | 'catalyst';

export interface EquilibriumSpeciesConfig {
  labelLatex: string;
  coeff: number;
  initialConc: number;
  color?: string;
}

export interface ChemEquilibriumShiftLabProps {
  reactants?: EquilibriumSpeciesConfig[];
  products?: EquilibriumSpeciesConfig[];
  enthalpySign?: 'exothermic' | 'endothermic';
  disturbance?: EquilibriumDisturbance;
  disturbanceTimeSec?: number;
  maxTimeSec?: number;
  showMoleBars?: boolean;
  showLeChatelierBanner?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface InternalSpecies {
  id: string;
  side: 'reactant' | 'product';
  labelLatex: string;
  coeff: number;
  c0: number;
  cEq1: number;
  cJump: number;
  cEq2: number;
  color: string;
}

const DEFAULT_REACTANTS: EquilibriumSpeciesConfig[] = [
  {labelLatex: '\\text{N}_2', coeff: 1, initialConc: 1.6},
  {labelLatex: '\\text{H}_2', coeff: 3, initialConc: 2.8},
];

const DEFAULT_PRODUCTS: EquilibriumSpeciesConfig[] = [
  {labelLatex: '\\text{NH}_3', coeff: 2, initialConc: 0.2},
];

export const ChemEquilibriumShiftLab: React.FC<ChemEquilibriumShiftLabProps> = ({
  reactants = DEFAULT_REACTANTS,
  products = DEFAULT_PRODUCTS,
  enthalpySign = 'exothermic',
  disturbance = 'add-reactant',
  disturbanceTimeSec = 2.0,
  maxTimeSec = 5.0,
  showMoleBars = true,
  showLeChatelierBanner = true,
  halo = true,
  delayFrames = 0,
  width = 1120,
  height = 640,
  ariaLabel = 'Le Chatelier chemical equilibrium shift concentration lab',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const tNow = Math.min(maxTimeSec, Math.max(0, frame - delayFrames) / fps);
  const t1 = Math.max(0.5, Math.min(maxTimeSec - 0.8, disturbanceTimeSec));

  const palette = [
    theme.colors.accent,
    theme.colors.tones.warning.ink,
    theme.colors.tones.success.ink,
    theme.colors.series[1] ?? theme.colors.accent,
    theme.colors.tones.danger.ink,
  ];

  const {speciesList, maxConc, shiftSummary} = useMemo(() => {
    const reactMoles = reactants.reduce((acc, r) => acc + r.coeff, 0);
    const prodMoles = products.reduce((acc, p) => acc + p.coeff, 0);

    // Phase 1 reaction extent xi1 so reactants drop & products rise smoothly
    const maxForwardXi = Math.min(
      ...reactants.map((r) => (r.initialConc * 0.72) / Math.max(1, r.coeff))
    );
    const xi1 = Math.max(0.1, maxForwardXi * 0.6);

    const list: InternalSpecies[] = [
      ...reactants.map((r, idx) => ({
        id: `r-${idx}`,
        side: 'reactant' as const,
        labelLatex: r.labelLatex,
        coeff: r.coeff,
        c0: r.initialConc,
        cEq1: Math.max(0.12, r.initialConc - r.coeff * xi1),
        cJump: Math.max(0.12, r.initialConc - r.coeff * xi1),
        cEq2: Math.max(0.12, r.initialConc - r.coeff * xi1),
        color: r.color ?? palette[idx % palette.length],
      })),
      ...products.map((p, idx) => ({
        id: `p-${idx}`,
        side: 'product' as const,
        labelLatex: p.labelLatex,
        coeff: p.coeff,
        c0: p.initialConc,
        cEq1: p.initialConc + p.coeff * xi1,
        cJump: p.initialConc + p.coeff * xi1,
        cEq2: p.initialConc + p.coeff * xi1,
        color: p.color ?? palette[(reactants.length + idx) % palette.length],
      })),
    ];

    let summary = '';
    let xi2 = 0; // positive => shifts forward (right), negative => shifts reverse (left)

    if (disturbance === 'add-reactant') {
      const jump = 0.85;
      list[0].cJump = list[0].cEq1 + jump;
      const maxXi = Math.min(
        ...list
          .filter((s) => s.side === 'reactant')
          .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))
      );
      xi2 = Math.min(0.32, Math.max(0.12, maxXi * 0.7));
      summary = 'Thêm chất tham gia → Cân bằng chuyển dịch theo chiều thuận';
    } else if (disturbance === 'remove-product') {
      const firstProd = list.find((s) => s.side === 'product');
      if (firstProd) {
        firstProd.cJump = Math.max(0.08, firstProd.cEq1 * 0.35);
      }
      const maxXi = Math.min(
        ...list
          .filter((s) => s.side === 'reactant')
          .map((s) => (s.cJump * 0.55) / Math.max(1, s.coeff))
      );
      xi2 = Math.min(0.28, Math.max(0.1, maxXi * 0.65));
      summary = 'Giảm nồng độ sản phẩm → Cân bằng chuyển dịch theo chiều thuận';
    } else if (disturbance === 'increase-pressure') {
      for (const s of list) {
        s.cJump = s.cEq1 * 1.42;
      }
      if (prodMoles < reactMoles) {
        const maxXi = Math.min(
          ...list
            .filter((s) => s.side === 'reactant')
            .map((s) => (s.cJump * 0.45) / Math.max(1, s.coeff))
        );
        xi2 = Math.min(0.24, maxXi * 0.55);
        summary = 'Tăng áp suất → Chuyển dịch về phía ít mol khí hơn (chiều thuận)';
      } else if (prodMoles > reactMoles) {
        const maxBack = Math.min(
          ...list
            .filter((s) => s.side === 'product')
            .map((s) => (s.cJump * 0.45) / Math.max(1, s.coeff))
        );
        xi2 = -Math.min(0.24, maxBack * 0.55);
        summary = 'Tăng áp suất → Chuyển dịch về phía ít mol khí hơn (chiều nghịch)';
      } else {
        xi2 = 0;
        summary = 'Tăng áp suất (Δn = 0) → Cân bằng không chuyển dịch';
      }
    } else if (disturbance === 'increase-temp') {
      if (enthalpySign === 'exothermic') {
        const maxBack = Math.min(
          ...list
            .filter((s) => s.side === 'product')
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))
        );
        xi2 = -Math.min(0.28, maxBack * 0.65);
        summary = 'Tăng nhiệt độ (ΔH < 0) → Chuyển dịch theo chiều thu nhiệt (nghịch)';
      } else {
        const maxFwd = Math.min(
          ...list
            .filter((s) => s.side === 'reactant')
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))
        );
        xi2 = Math.min(0.28, maxFwd * 0.65);
        summary = 'Tăng nhiệt độ (ΔH > 0) → Chuyển dịch theo chiều thu nhiệt (thuận)';
      }
    } else if (disturbance === 'decrease-temp') {
      if (enthalpySign === 'exothermic') {
        const maxFwd = Math.min(
          ...list
            .filter((s) => s.side === 'reactant')
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))
        );
        xi2 = Math.min(0.28, maxFwd * 0.65);
        summary = 'Giảm nhiệt độ (ΔH < 0) → Chuyển dịch theo chiều tỏa nhiệt (thuận)';
      } else {
        const maxBack = Math.min(
          ...list
            .filter((s) => s.side === 'product')
            .map((s) => (s.cJump * 0.6) / Math.max(1, s.coeff))
        );
        xi2 = -Math.min(0.28, maxBack * 0.65);
        summary = 'Giảm nhiệt độ (ΔH > 0) → Chuyển dịch theo chiều tỏa nhiệt (nghịch)';
      }
    } else {
      xi2 = 0;
      summary = 'Thêm chất xúc tác → Tăng đều v_t, v_n; không làm chuyển dịch cân bằng';
    }

    for (const s of list) {
      s.cEq2 =
        s.side === 'reactant'
          ? Math.max(0.05, s.cJump - s.coeff * xi2)
          : Math.max(0.05, s.cJump + s.coeff * xi2);
    }

    const peak = Math.max(
      2.0,
      ...list.flatMap((s) => [s.c0, s.cEq1, s.cJump, s.cEq2])
    );

    return {
      speciesList: list,
      maxConc: Math.ceil(peak * 1.15 * 2) / 2,
      shiftSummary: summary,
    };
  }, [reactants, products, enthalpySign, disturbance, theme.colors]);

  const evalConc = (s: InternalSpecies, t: number): number => {
    const k1 = 2.6;
    const k2 = 2.1;
    if (t < t1) {
      return s.cEq1 + (s.c0 - s.cEq1) * Math.exp(-k1 * t);
    }
    return s.cEq2 + (s.cJump - s.cEq2) * Math.exp(-k2 * (t - t1));
  };

  // Reaction Latex string
  const formatSide = (items: EquilibriumSpeciesConfig[]) =>
    items
      .map((item) => `${item.coeff > 1 ? item.coeff : ''}${item.labelLatex}`)
      .join(' + ');
  const eqLatex = `${formatSide(reactants)} \\rightleftharpoons ${formatSide(products)}\\quad (\\Delta_r H ${enthalpySign === 'exothermic' ? '< 0' : '> 0'})`;

  // Layout coordinates
  const barsBox = {x: 42, y: 108, w: 300, h: height - 196};
  const plotLeft = showMoleBars ? 426 : 106;
  const plotRight = width - 48;
  const plotTop = 112;
  const plotBottom = height - 86;
  const plotW = plotRight - plotLeft;

  const toX = (t: number) => mapDomainToSvg(t, [0, maxTimeSec], [plotLeft, plotRight]);
  const toY = (c: number) => mapDomainToSvg(c, [0, maxConc], [plotBottom, plotTop]);

  const curves = useMemo(() => {
    const preSamples = 48;
    const postSamples = 64;
    return speciesList.map((s) => {
      const pts: string[] = [];
      for (let i = 0; i <= preSamples; i++) {
        const t = ((t1 - 1e-4) * i) / preSamples;
        pts.push(`${toX(t).toFixed(1)},${toY(evalConc(s, t)).toFixed(1)}`);
      }
      for (let i = 0; i <= postSamples; i++) {
        const t = t1 + ((maxTimeSec - t1) * i) / postSamples;
        pts.push(`${toX(t).toFixed(1)},${toY(evalConc(s, t)).toFixed(1)}`);
      }
      return {species: s, polyline: pts.join(' ')};
    });
  }, [speciesList, t1, maxTimeSec, plotLeft, plotRight, plotTop, plotBottom, maxConc]);

  const cTicks = useMemo(() => niceTickValues([0, maxConc], 5), [maxConc]);
  const tTicks = useMemo(() => niceTickValues([0, maxTimeSec], 5), [maxTimeSec]);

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
      {/* Top Reaction + Le Chatelier Banner */}
      <g transform="translate(42, 18)">
        <rect
          x={0}
          y={0}
          width={width - 84}
          height={showLeChatelierBanner ? 72 : 44}
          rx={12}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.6}
        />
        <SvgLatex
          latex={eqLatex}
          x={(width - 84) / 2}
          y={22}
          fontSize={22}
          color={theme.colors.textPrimary}
          boxWidth={width - 140}
        />
        {showLeChatelierBanner && (
          <text
            x={(width - 84) / 2}
            y={56}
            textAnchor="middle"
            fontSize={16}
            fontWeight={600}
            fill={theme.colors.accent}
            fontFamily={theme.fonts.body}
          >
            {shiftSummary}
          </text>
        )}
      </g>

      {/* Left Panel: Live Concentration / Mole Bars */}
      {showMoleBars && (
        <g>
          <rect
            x={barsBox.x}
            y={barsBox.y}
            width={barsBox.w}
            height={barsBox.h}
            rx={14}
            fill={theme.colors.surface}
            stroke={theme.colors.border}
            strokeWidth={1.8}
          />
          <text
            x={barsBox.x + barsBox.w / 2}
            y={barsBox.y + 30}
            textAnchor="middle"
            fontSize={16}
            fontWeight={600}
            fill={theme.colors.textSecondary}
          >
            Nồng độ tức thời (M)
          </text>

          {speciesList.map((s, idx) => {
            const conc = evalConc(s, tNow);
            const barAreaLeft = barsBox.x + 28;
            const barAreaW = barsBox.w - 56;
            const colW = barAreaW / speciesList.length;
            const barW = Math.min(54, colW * 0.58);
            const bx = barAreaLeft + colW * (idx + 0.5) - barW / 2;
            const baseBottom = barsBox.y + barsBox.h - 58;
            const maxBarH = barsBox.h - 126;
            const bh = Math.max(4, (conc / maxConc) * maxBarH);
            return (
              <g key={`bar-${s.id}`}>
                <rect
                  x={bx}
                  y={baseBottom - bh}
                  width={barW}
                  height={bh}
                  rx={6}
                  fill={s.color}
                  fillOpacity={0.85}
                />
                <text
                  x={bx + barW / 2}
                  y={baseBottom - bh - 10}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={600}
                  fill={theme.colors.textPrimary}
                >
                  {conc.toFixed(2)}
                </text>
                <SvgLatex
                  latex={s.labelLatex}
                  x={bx + barW / 2}
                  y={baseBottom + 24}
                  fontSize={18}
                  color={s.color}
                />
              </g>
            );
          })}

          <line
            x1={barsBox.x + 22}
            y1={barsBox.y + barsBox.h - 58}
            x2={barsBox.x + barsBox.w - 22}
            y2={barsBox.y + barsBox.h - 58}
            stroke={theme.colors.axis}
            strokeWidth={2}
          />
        </g>
      )}

      {/* Right Panel: C_M(t) Plot */}
      <g>
        {cTicks.map((cv) => (
          <g key={`cg-${cv}`}>
            <line
              x1={plotLeft}
              y1={toY(cv)}
              x2={plotRight}
              y2={toY(cv)}
              stroke={theme.colors.grid}
              strokeWidth={1.2}
            />
            <SvgLatex
              latex={cv.toFixed(1)}
              x={plotLeft - 14}
              y={toY(cv)}
              fontSize={16}
              color={theme.colors.textSecondary}
              anchor="end"
            />
          </g>
        ))}

        {tTicks.map((tv) => (
          <g key={`tg-${tv}`}>
            <line
              x1={toX(tv)}
              y1={plotTop}
              x2={toX(tv)}
              y2={plotBottom}
              stroke={theme.colors.grid}
              strokeWidth={1.2}
            />
            <SvgLatex
              latex={String(tv)}
              x={toX(tv)}
              y={plotBottom + 23}
              fontSize={16}
              color={theme.colors.textSecondary}
            />
          </g>
        ))}

        {/* Disturbance vertical marker t1 */}
        <line
          x1={toX(t1)}
          y1={plotTop}
          x2={toX(t1)}
          y2={plotBottom}
          stroke={theme.colors.tones.danger.ink}
          strokeWidth={2.2}
          strokeDasharray="6 5"
        />
        <SvgLatex
          latex="t_1\,(\text{Nhiễu loạn})"
          x={toX(t1) + 8}
          y={plotTop + 16}
          fontSize={15}
          color={theme.colors.tones.danger.ink}
          anchor="start"
          boxWidth={170}
          halo={halo}
        />

        {/* Equilibrium Phase Shading */}
        <text
          x={(plotLeft + toX(t1)) / 2}
          y={plotTop + 16}
          textAnchor="middle"
          fontSize={14}
          fontWeight={600}
          fill={theme.colors.textSecondary}
        >
          Cân bằng 1 (v_t = v_n)
        </text>
        <text
          x={(toX(t1) + plotRight) / 2}
          y={plotTop + 16}
          textAnchor="middle"
          fontSize={14}
          fontWeight={600}
          fill={theme.colors.textSecondary}
        >
          Chuyển dịch → Cân bằng 2
        </text>

        {/* Concentration curves */}
        {curves.map(({species, polyline}) => (
          <g key={`curve-${species.id}`}>
            <polyline
              points={polyline}
              fill="none"
              stroke={species.color}
              strokeWidth={3.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <SvgLatex
              latex={`[${species.labelLatex}]`}
              x={plotRight - 8}
              y={toY(species.cEq2) - 14}
              fontSize={16}
              color={species.color}
              anchor="end"
              halo={halo}
            />
          </g>
        ))}

        {/* Live time cursor & synced dots */}
        <line
          x1={toX(tNow)}
          y1={plotTop + 26}
          x2={toX(tNow)}
          y2={plotBottom}
          stroke={theme.colors.textSecondary}
          strokeWidth={1.6}
          strokeDasharray="3 3"
        />
        {speciesList.map((s) => (
          <circle
            key={`dot-${s.id}`}
            cx={toX(tNow)}
            cy={toY(evalConc(s, tNow))}
            r={6.5}
            fill={s.color}
            stroke={theme.colors.background}
            strokeWidth={2}
          />
        ))}

        {/* Axes */}
        <line
          x1={plotLeft}
          y1={plotBottom}
          x2={plotRight + 14}
          y2={plotBottom}
          stroke={theme.colors.axis}
          strokeWidth={2.5}
        />
        <polygon
          points={`${plotRight + 22},${plotBottom} ${plotRight + 9},${plotBottom - 5.5} ${plotRight + 9},${plotBottom + 5.5}`}
          fill={theme.colors.axis}
        />
        <line
          x1={plotLeft}
          y1={plotBottom}
          x2={plotLeft}
          y2={plotTop - 12}
          stroke={theme.colors.axis}
          strokeWidth={2.5}
        />
        <polygon
          points={`${plotLeft},${plotTop - 20} ${plotLeft - 5.5},${plotTop - 7} ${plotLeft + 5.5},${plotTop - 7}`}
          fill={theme.colors.axis}
        />

        <SvgLatex
          latex="t\,(\text{s})"
          x={(plotLeft + plotRight) / 2}
          y={plotBottom + 52}
          fontSize={19}
          color={theme.colors.textPrimary}
        />
        <SvgLatex
          latex="C_M\,(\text{mol/L})"
          x={plotLeft - 12}
          y={plotTop - 18}
          fontSize={18}
          color={theme.colors.textPrimary}
          anchor="end"
        />
      </g>
    </svg>
  );
};
