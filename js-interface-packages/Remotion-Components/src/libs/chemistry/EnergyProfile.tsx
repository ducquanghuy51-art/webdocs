import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  computePolylineLength,
  mapDomainToSvg,
  MotionTimingProps,
  Point2D,
  SvgLatex,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface EnergyIntermediateStep {
  energy: number;
  peakBefore: number;
  label?: string;
}

export interface EnergyProfileProps extends MotionTimingProps {
  reactantEnergy: number;
  activationPeak: number;
  productEnergy: number;
  /** Optional catalyzed activation peak rendered as dashed comparison curve */
  catalystActivationPeak?: number;
  catalystLabel?: string;
  /** Optional intermediate valleys creating multi-step reaction coordinate profile */
  intermediates?: EnergyIntermediateStep[];
  unit?: string;
  width?: number;
  height?: number;
  /** @deprecated Use `durationFrames` instead. */
  drawDuration?: number;
  showLabels?: boolean;
  labels?: {
    yAxis?: string;
    xAxis?: string;
    reactants?: string;
    products?: string;
  };
  curveColor?: string;
  style?: React.CSSProperties;
}

const buildMultiNodeCurve = (
  nodes: Array<{u: number; e: number}>,
  toX: (u: number) => number,
  toY: (e: number) => number
): {pathData: string; length: number} => {
  const samples = 120;
  const pts: Point2D[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    // Piecewise cosine-eased interpolation between stationary points & transition peaks
    let segIdx = 0;
    while (segIdx < nodes.length - 2 && u > nodes[segIdx + 1].u) {
      segIdx++;
    }
    const n0 = nodes[segIdx];
    const n1 = nodes[segIdx + 1];
    const localU =
      n1.u > n0.u ? Math.max(0, Math.min(1, (u - n0.u) / (n1.u - n0.u))) : 0;
    const ease = 0.5 - 0.5 * Math.cos(Math.PI * localU);
    const e = n0.e + (n1.e - n0.e) * ease;
    pts.push({x: toX(u), y: toY(e)});
  }
  const pathData = pts
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
    .join(' ');
  return {pathData, length: computePolylineLength(pts)};
};

export const EnergyProfile: React.FC<EnergyProfileProps> = ({
  reactantEnergy,
  activationPeak,
  productEnergy,
  catalystActivationPeak,
  catalystLabel = 'E_a\'',
  intermediates,
  unit = 'kJ/mol',
  width = 960,
  height = 640,
  durationFrames,
  drawDuration = 45,
  showLabels = true,
  labels,
  delayFrames = 0,
  curveColor,
  style,
}) => {
  const resolvedDuration = durationFrames ?? drawDuration;
  const theme = useVideoTheme();
  const resolvedCurveColor = curveColor ?? theme.colors.accent;
  const resolvedLabels = {
    yAxis: labels?.yAxis ?? 'Potential Energy',
    xAxis: labels?.xAxis ?? 'Reaction Coordinate',
    reactants: labels?.reactants ?? 'Reactants',
    products: labels?.products ?? 'Products',
  };
  const labelFontSize = Math.round(theme.typography.bodySize * 0.786);
  const frame = useSafeFrame();

  const padLeft = 120;
  const padRight = 70;
  const padTop = 76;
  const padBottom = 90;

  const extraEnergies = [
    reactantEnergy,
    activationPeak,
    productEnergy,
    ...(catalystActivationPeak !== undefined ? [catalystActivationPeak] : []),
    ...(intermediates?.flatMap((s) => [s.energy, s.peakBefore]) ?? []),
  ];
  const minE = Math.min(...extraEnergies) - 20;
  const maxE = Math.max(...extraEnergies) + 22;

  const toX = (u: number) => mapDomainToSvg(u, [0, 1], [padLeft, width - padRight]);
  const toY = (e: number) => mapDomainToSvg(e, [minE, maxE], [height - padBottom, padTop]);

  const {pathData, length, peakX, peakY, catPath, intermediateMarkers} = useMemo(() => {
    const hasIntermediates = Boolean(intermediates && intermediates.length > 0);
    if (!hasIntermediates) {
      const pts: Point2D[] = [];
      const samples = 100;
      const peakCenter = 0.48;
      const sigma = 0.14;

      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));
        const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;
        const baseAtPeak = reactantEnergy + (productEnergy - reactantEnergy) * 0.5;
        const bumpHeight = activationPeak - baseAtPeak;
        const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));
        pts.push({x: toX(u), y: toY(base + bump)});
      }

      const d = pts
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
        .join(' ');

      let catD: string | null = null;
      if (catalystActivationPeak !== undefined) {
        const cPts: Point2D[] = [];
        for (let i = 0; i <= samples; i++) {
          const u = i / samples;
          const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));
          const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;
          const baseAtPeak = reactantEnergy + (productEnergy - reactantEnergy) * 0.5;
          const bumpHeight = catalystActivationPeak - baseAtPeak;
          const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));
          cPts.push({x: toX(u), y: toY(base + bump)});
        }
        catD = cPts
          .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
          .join(' ');
      }

      return {
        pathData: d,
        length: computePolylineLength(pts),
        peakX: toX(peakCenter),
        peakY: toY(activationPeak),
        catPath: catD,
        intermediateMarkers: [] as Array<{x: number; y: number; label: string}>,
      };
    }

    // Build multi-step reaction path nodes
    const stepCount = intermediates!.length + 1;
    const nodes: Array<{u: number; e: number}> = [{u: 0, e: reactantEnergy}, {u: 0.12, e: reactantEnergy}];
    const markers: Array<{x: number; y: number; label: string}> = [];
    const spanU = 0.76;
    const segSpan = spanU / stepCount;

    intermediates!.forEach((item, idx) => {
      const peakU = 0.12 + idx * segSpan + segSpan * 0.45;
      const valleyU = 0.12 + (idx + 1) * segSpan;
      nodes.push({u: peakU, e: item.peakBefore});
      nodes.push({u: valleyU, e: item.energy});
      markers.push({
        x: toX(valleyU),
        y: toY(item.energy),
        label: item.label ?? `I_${idx + 1}`,
      });
    });

    const lastPeakU = 0.12 + (stepCount - 1) * segSpan + segSpan * 0.45;
    nodes.push({u: lastPeakU, e: activationPeak});
    nodes.push({u: 0.88, e: productEnergy});
    nodes.push({u: 1.0, e: productEnergy});

    const built = buildMultiNodeCurve(nodes, toX, toY);
    let catBuiltPath: string | null = null;
    if (catalystActivationPeak !== undefined) {
      const catNodes = nodes.map((nd, nIdx) =>
        nIdx === nodes.length - 3 ? {...nd, e: catalystActivationPeak} : nd
      );
      catBuiltPath = buildMultiNodeCurve(catNodes, toX, toY).pathData;
    }

    return {
      pathData: built.pathData,
      length: built.length,
      peakX: toX(lastPeakU),
      peakY: toY(activationPeak),
      catPath: catBuiltPath,
      intermediateMarkers: markers,
    };
  }, [
    reactantEnergy,
    activationPeak,
    productEnergy,
    catalystActivationPeak,
    intermediates,
    width,
    height,
    minE,
    maxE,
  ]);

  const localFrame = frame - delayFrames;
  const curveProgress =
    resolvedDuration > 0
      ? interpolate(localFrame, [0, resolvedDuration], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const labelOpacity = interpolate(localFrame, [resolvedDuration, resolvedDuration + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const yR = toY(reactantEnergy);
  const yP = toY(productEnergy);
  const xStart = toX(0);
  const xEnd = toX(1);
  const deltaH = productEnergy - reactantEnergy;
  const eaVal = activationPeak - reactantEnergy;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Reaction energy profile diagram"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Axes */}
      <line
        x1={padLeft}
        y1={padTop - 20}
        x2={padLeft}
        y2={height - padBottom}
        stroke={theme.colors.axis}
        strokeWidth={3}
      />
      <line
        x1={padLeft}
        y1={height - padBottom}
        x2={width - padRight + 20}
        y2={height - padBottom}
        stroke={theme.colors.axis}
        strokeWidth={3}
      />

      <text
        x={padLeft - 14}
        y={padTop - 32}
        fontSize={labelFontSize}
        fontWeight={600}
        fontFamily={theme.typography.fontFamily}
        fill={theme.colors.textMuted}
        textAnchor="start"
      >
        {resolvedLabels.yAxis}
      </text>
      <text
        x={(xStart + xEnd) / 2}
        y={height - padBottom + 46}
        fontSize={labelFontSize}
        fontWeight={600}
        fontFamily={theme.typography.fontFamily}
        fill={theme.colors.textMuted}
        textAnchor="middle"
      >
        {resolvedLabels.xAxis}
      </text>

      {/* Reference horizontal energy levels */}
      <line
        x1={xStart}
        y1={yR}
        x2={peakX + 60}
        y2={yR}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={labelOpacity}
      />
      <line
        x1={peakX - 40}
        y1={peakY}
        x2={peakX + 60}
        y2={peakY}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={labelOpacity}
      />
      <line
        x1={xStart + (xEnd - xStart) * 0.56}
        y1={yP}
        x2={xEnd}
        y2={yP}
        stroke={theme.colors.textMuted}
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={labelOpacity}
      />

      {/* Catalyzed comparison pathway */}
      {catPath && (
        <path
          d={catPath}
          fill="none"
          stroke={theme.colors.success}
          strokeWidth={3.5}
          strokeDasharray="9 7"
          opacity={labelOpacity * 0.92}
        />
      )}

      {/* Main Energy curve */}
      <path
        d={pathData}
        fill="none"
        stroke={resolvedCurveColor}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - curveProgress)}
      />

      {/* Intermediate markers */}
      {intermediateMarkers.map((im, iIdx) => (
        <g key={`im-${iIdx}`} opacity={labelOpacity}>
          <circle cx={im.x} cy={im.y} r={5.5} fill={theme.colors.warning} />
          <SvgLatex
            latex={im.label}
            x={im.x}
            y={im.y + 24}
            fontSize={20}
            color={theme.colors.warning}
            halo
          />
        </g>
      ))}

      {/* Ea and Delta H annotations */}
      {showLabels && (
        <g opacity={labelOpacity}>
          {/* Ea vertical indicator */}
          <line
            x1={peakX + 36}
            y1={peakY}
            x2={peakX + 36}
            y2={yR}
            stroke={theme.colors.warning}
            strokeWidth={2.5}
          />
          <SvgLatex
            latex={`E_a = ${eaVal.toFixed(0)}\\;\\text{${unit}}`}
            x={peakX + 48}
            y={(peakY + yR) / 2}
            fontSize={21}
            color={theme.colors.warning}
            anchor="start"
            halo
          />

          {catalystActivationPeak !== undefined && (
            <g>
              <line
                x1={peakX - 32}
                y1={toY(catalystActivationPeak)}
                x2={peakX - 32}
                y2={yR}
                stroke={theme.colors.success}
                strokeWidth={2.4}
              />
              <SvgLatex
                latex={`${catalystLabel} = ${(catalystActivationPeak - reactantEnergy).toFixed(0)}`}
                x={peakX - 42}
                y={(toY(catalystActivationPeak) + yR) / 2}
                fontSize={20}
                color={theme.colors.success}
                anchor="end"
                halo
              />
            </g>
          )}

          {/* Delta H vertical indicator */}
          <line
            x1={xEnd - 44}
            y1={yR}
            x2={xEnd - 44}
            y2={yP}
            stroke={deltaH < 0 ? theme.colors.danger : theme.colors.accent}
            strokeWidth={2.5}
          />
          <SvgLatex
            latex={`\\Delta H = ${deltaH >= 0 ? '+' : ''}${deltaH.toFixed(0)}\\;\\text{${unit}}`}
            x={xEnd - 58}
            y={(yR + yP) / 2}
            fontSize={21}
            color={deltaH < 0 ? theme.colors.danger : theme.colors.accent}
            anchor="end"
            halo
          />

          <text
            x={xStart + 20}
            y={yR - 18}
            fontSize={labelFontSize}
            fontWeight={600}
            fontFamily={theme.typography.fontFamily}
            fill={theme.colors.textPrimary}
            textAnchor="start"
          >
            {resolvedLabels.reactants}
          </text>
          <text
            x={xEnd - 16}
            y={yP - 18}
            fontSize={labelFontSize}
            fontWeight={600}
            fontFamily={theme.typography.fontFamily}
            fill={theme.colors.textPrimary}
            textAnchor="end"
          >
            {resolvedLabels.products}
          </text>
        </g>
      )}
    </svg>
  );
};
