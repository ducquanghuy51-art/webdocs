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
  GeoCircle,
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
} from '@lib/math';
import {
  createCircleFromPoints,
  createLine,
  createMiquelPoint,
  createPoint,
  intersectLines,
  isConcyclic,
} from 'fastgeo';

export const MIQUEL_POINT_DURATION_FRAMES = 240;

const MiquelScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const A = createPoint('A', -2.5, -1.1);
    const B = createPoint('B', 2.4, -1.6);
    const C = createPoint('C', 1.4, 2.1);
    const D = createPoint('D', -1.8, 1.7);
    const l1 = createLine('AB', A, B);
    const l2 = createLine('BC', B, C);
    const l3 = createLine('CD', C, D);
    const l4 = createLine('DA', D, A);
    const X = intersectLines('X', l1, l3);
    const Y = intersectLines('Y', l2, l4);
    const M = createMiquelPoint('M', l1, l2, l3, l4);
    const circles = [
      createCircleFromPoints('circle123', B, C, X),
      createCircleFromPoints('circle124', B, A, Y),
      createCircleFromPoints('circle134', X, A, D),
      createCircleFromPoints('circle234', C, D, Y),
    ];
    return {
      points: [
        {label: 'A', entity: A},
        {label: 'B', entity: B},
        {label: 'C', entity: C},
        {label: 'D', entity: D},
        {label: 'X', entity: X},
        {label: 'Y', entity: Y},
        {label: 'M', entity: M},
      ],
      lines: [l1, l2, l3, l4],
      circles,
      entities: [A, B, C, D, X, Y, M, ...circles],
      circleChecks: [
        isConcyclic([B, C, X, M]),
        isConcyclic([A, B, Y, M]),
        isConcyclic([X, A, D, M]),
        isConcyclic([C, D, Y, M]),
      ],
    };
  }, []);

  const steps: DerivationStep[] = [
    {id: 'lines', left: 'AB, BC, CD, DA', relation: '\\longrightarrow', right: '4 đường thẳng', note: 'Bốn đường thẳng tạo thành tứ giác toàn phần', delayFrames: 8},
    {id: 'vertices', left: 'X = AB \\cap CD,\\quad Y = BC \\cap DA', relation: '', right: '', note: 'FastGeo tìm hai giao điểm đường chéo của cấu hình', delayFrames: 34},
    {id: 'circles', left: '(BCX), (ABY), (XAD), (CDY)', relation: '\\ni', right: 'M', note: 'Bốn đường tròn ngoại tiếp các tam giác tạo bởi ba đường thẳng', accent: 'highlight', delayFrames: 60},
    {id: 'result', left: 'M', relation: '=', right: '\\text{điểm Miquel}', note: 'createMiquelPoint tính trực tiếp và kiểm tra M đồng viên trên cả bốn đường tròn', accent: 'result', delayFrames: 84},
  ];
  const colors = theme.colors.series;

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={data.entities}
            paddingRatio={0.12}
            width={920}
            height={720}
            ariaLabel="Điểm Miquel của tứ giác toàn phần tính bằng fastgeo-ver-2"
          >
            {data.circles.map((circle, i) => (
              <GeoCircle
                key={i}
                circle={circle}
                stroke={colors[i]}
                strokeWidth={1.7}
                dashed
                label={`\\omega_${i + 1}`}
                delayFrames={24 + i * 8}
                durationFrames={30}
              />
            ))}
            {data.lines.map((line, i) => (
              <GeoLine
                key={i}
                line={line}
                color={theme.colors.textSecondary}
                strokeWidth={2}
                delayFrames={4 + i * 8}
                durationFrames={22}
              />
            ))}
            {data.points.map(({label, entity}) => (
              <GeoPoint
                key={label}
                at={entity}
                label={label}
                color={
                  label === 'M'
                    ? theme.colors.tones.warning.ink
                    : label === 'X' || label === 'Y'
                      ? theme.colors.tones.success.ink
                      : theme.colors.accent
                }
                radius={label === 'M' ? 8 : 5.5}
                delayFrames={label === 'M' ? 88 : 30}
              />
            ))}
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={100} inFrames={16}>
            <div
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                border: `1px solid ${theme.colors.border}`,
                backgroundColor: theme.colors.surface,
                color: theme.colors.textSecondary,
                fontFamily: theme.fonts.body,
                fontSize: 18,
                lineHeight: 1.6,
              }}
            >
              fastgeo-ver-2 · createMiquelPoint(l₁,l₂,l₃,l₄)
              <br />
              <strong style={{color: theme.colors.tones.success.ink}}>
                M thuộc bốn đường tròn: {String(data.circleChecks.every(Boolean))}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const MiquelPoint: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={55}>
      <VideoTitleCard
        title="Điểm Miquel"
        subtitle="Bốn đường tròn của tứ giác toàn phần đồng quy tại một điểm"
        fadeInFrames={16}
        outFrames={10}
        totalFrames={55}
      />
    </Sequence>
    <Sequence from={55} durationInFrames={185}>
      <MiquelScene />
    </Sequence>
  </VideoStageLayout>
);
