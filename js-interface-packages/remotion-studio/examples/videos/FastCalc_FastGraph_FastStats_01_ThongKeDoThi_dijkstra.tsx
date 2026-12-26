import React, {useMemo} from 'react';
import {Sequence, useVideoConfig} from 'remotion';
import {PhoneStage} from '../shared/PhoneStage';
import {VideoFrame} from '@lib/general';
import {VideoSectionHeader} from '@lib/primitives';
import {CalcVariationTable} from '@lib/math';
import {StatBoxPlot} from '@lib/charts';
import {buildVariationModel, createFunction} from 'fastcalc';
import {createRaw} from 'faststats';
import {createGraph, dijkstra} from 'fastgraph';
import {createSceneBuilder} from 'fastgraph/ir';
import {
  fromFastCalcVariation,
  fromFastStatsBoxGroup,
  FastSceneView,
} from '../../src/lib/compute';

/**
 * End-to-End Remotion presentation powered directly by `JS-Compute Packages` v2:
 * - `fastcalc-ver-2` computes the variation table for `x^3 - 3*x`
 * - `faststats-ver-2` computes summary & IQR outliers for StatBoxPlot
 * - `fastgraph-ver-2` computes Dijkstra shortest path & builds `SceneIR` for `FastSceneView`
 */
export const JsComputeShowcase: React.FC = () => {
  const variationProps = useMemo(() => {
    const fn = createFunction('x^3 - 3*x', {id: 'cubic'});
    const vt = buildVariationModel(fn, [-2.5, 2.5]);
    return fromFastCalcVariation(vt);
  }, []);

  const boxGroups = useMemo(() => {
    const g1 = createRaw([62, 68, 70, 72, 74, 76, 78, 95], {id: 'ClassA'});
    const g2 = createRaw([58, 64, 66, 69, 71, 75, 80, 84], {id: 'ClassB'});
    return [
      fromFastStatsBoxGroup('a', 'Lớp A', g1),
      fromFastStatsBoxGroup('b', 'Lớp B', g2),
    ];
  }, []);

  const graphScene = useMemo(() => {
    const g = createGraph('Net', {
      vertices: ['A', 'B', 'C', 'D'],
      edges: ['A--B/2', 'B--C/3', 'A--C/6', 'C--D/1'],
    });
    const sp = dijkstra(g, 'A', 'D');
    const at: Record<string, [number, number]> = {A: [0, 0], B: [2, 2], C: [4, 0], D: [6.5, 0]};
    const onPath = new Set((sp.path ?? []).slice(1).map((to, i) => [sp.path![i], to].sort().join('')));
    const builder = createSceneBuilder({
      title: `Đường đi ngắn nhất từ A đến D: ${sp.distance}`,
      width: 1100,
      height: 420,
      // Đồ thị trọng số không có hệ trục: tắt lưới và trục tọa độ.
      grid: false,
      showAxes: false,
      bounds: {x: [-0.6, 7.1], y: [-0.8, 2.6]},
    });
    for (const [from, to, weight] of [['A', 'B', 2], ['B', 'C', 3], ['A', 'C', 6], ['C', 'D', 1]] as const) {
      const used = onPath.has(from + to);
      const [p, q] = [at[from]!, at[to]!];
      builder.addLine({id: from + to, from: p, to: q, stroke: used ? '#1d4ed8' : '#94a3b8', width: used ? 8 : 3});
      builder.addText({id: `w-${from}${to}`, at: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 0.22], text: String(weight), fontSize: 34, align: 'middle'});
    }
    for (const [name, p] of Object.entries(at)) {
      builder.addCircle({id: name, center: p, radiusPx: 18, fill: '#dbeafe', stroke: '#1d4ed8'});
      builder.addText({id: `v-${name}`, at: [p[0], p[1] - 0.45], text: name, fontSize: 34, align: 'middle'});
    }
    return builder
      .build();
  }, []);

  const {durationInFrames} = useVideoConfig();
  const part = Math.floor(durationInFrames / 3);
  const screens = [
    {
      title: 'Bảng biến thiên của y = x³ − 3x',
      subtitle: 'Tính bằng fastcalc trên đoạn [−2,5; 2,5]',
      body: <CalcVariationTable nodes={variationProps.nodes} intervals={variationProps.intervals} width={1050} />,
    },
    {
      title: 'So sánh điểm hai lớp',
      subtitle: 'Biểu đồ hộp và điểm ngoại lai, tính bằng faststats',
      body: <StatBoxPlot groups={boxGroups} width={1050} height={460} title="Điểm hai lớp" />,
    },
    {
      title: 'Thuật toán Dijkstra',
      subtitle: 'Đường tô đậm là đường đi ngắn nhất, tính bằng fastgraph',
      body: <FastSceneView scene={graphScene} delayFrames={6} durationFrames={24} />,
    },
  ];

  return (
    <PhoneStage>
      {screens.map((screen, i) => (
        <Sequence key={screen.title} from={i * part} durationInFrames={part}>
          <VideoFrame header={<VideoSectionHeader title={screen.title} subtitle={screen.subtitle} />}>
            <div style={{display: 'flex', justifyContent: 'center'}}>{screen.body}</div>
          </VideoFrame>
        </Sequence>
      ))}
    </PhoneStage>
  );
};
