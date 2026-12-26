import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoSegment,
  GeoVector,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeCrossProduct,
  computeTetrahedronVolume,
  computeTripleProduct,
  createPoint,
  createVector,
  type PointEntity,
} from 'fastgeo';

export const THPT_OXYZ_GEOMETRY_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang mặt phẳng 2D cho `GeometryCanvas`.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptOxyzScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0, 0);
    const A = createPoint('A', 2.2, 0.4, 0.2);
    const B = createPoint('B', 0.4, 2.1, 0.3);
    const C = createPoint('C', 0.5, 0.6, 2.4);

    const u = createVector('u', A.x, A.y, A.z ?? 0);
    const v = createVector('v', B.x, B.y, B.z ?? 0);
    const w = createVector('w', C.x, C.y, C.z ?? 0);

    const cross = computeCrossProduct(u, v);
    const N = createPoint('N', cross.dx * 0.55, cross.dy * 0.55, (cross.dz ?? 0) * 0.55);
    const triple = Math.abs(computeTripleProduct(u, v, w).value ?? 0);
    const vol = computeTetrahedronVolume(O, A, B, C).value ?? 0;

    const pO = projectIso(O);
    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pN = projectIso(N);

    const bounds: GeoBoundableInput[] = [pO, pA, pB, pC, pN];
    return {pO, pA, pB, pC, pN, bounds, cross, triple, vol, oneSixthTriple: triple / 6};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'cross',
      left: '[\\vec{u}, \\vec{v}]',
      relation: '=',
      right: `(${model.cross.dx.toFixed(1)},\\; ${model.cross.dy.toFixed(1)},\\; ${(model.cross.dz ?? 0).toFixed(1)})`,
      note: 'Tích có hướng vuông góc với mặt phẳng (OAB) (computeCrossProduct).',
      delayFrames: 8,
    },
    {
      id: 'triple',
      left: 'V_{O.ABC} = \\frac{1}{6}\\lvert[\\vec{u},\\vec{v}]\\cdot\\vec{w}\\rvert',
      relation: '=',
      right: `${model.vol.toFixed(3)}`,
      note: `Tích hỗn tạp = ${model.triple.toFixed(3)} → V = ${model.oneSixthTriple.toFixed(3)} (khớp computeTetrahedronVolume).`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={model.bounds}
            width={920}
            height={720}
            ariaLabel="Minh họa tích có hướng và tích hỗn tạp trong không gian Oxyz bằng fastgeo"
          >
            <GeoSegment from={model.pA} to={model.pB} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pC} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.pC} to={model.pA} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />

            <GeoVector from={model.pO} to={model.pA} color={palette[0]} strokeWidth={2.6} delayFrames={6} durationFrames={20} label="u" />
            <GeoVector from={model.pO} to={model.pB} color={palette[0]} strokeWidth={2.6} delayFrames={10} durationFrames={20} label="v" />
            <GeoVector from={model.pO} to={model.pC} color={palette[2]} strokeWidth={2.6} delayFrames={52} durationFrames={20} label="w" />
            <GeoVector from={model.pO} to={model.pN} color={palette[1]} strokeWidth={2.8} delayFrames={24} durationFrames={22} label="[u,v]" />

            <GeoPoint at={model.pO} label="O" color={theme.colors.textPrimary} radius={6} delayFrames={6} />
            <GeoPoint at={model.pA} label="A" color={palette[0]} radius={5} delayFrames={8} />
            <GeoPoint at={model.pB} label="B" color={palette[0]} radius={5} delayFrames={12} />
            <GeoPoint at={model.pC} label="C" color={palette[2]} radius={5} delayFrames={52} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.3 Giải tích không gian Oxyz (3D fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                |[u, v]·w| = {model.triple.toFixed(3)} · V(O.ABC) = {model.vol.toFixed(3)}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptOxyzGeometry: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Hình học giải tích Oxyz"
        subtitle="Tích có hướng [u, v] & Tích hỗn tạp tính thể tích tứ diện"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_OXYZ_GEOMETRY_DURATION_FRAMES - 50}>
      <ThptOxyzScene />
    </Sequence>
  </VideoStageLayout>
);
