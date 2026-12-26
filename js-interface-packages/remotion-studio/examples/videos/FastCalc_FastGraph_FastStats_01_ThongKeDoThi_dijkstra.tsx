import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {VideoFrame} from '@lib/general';
import {VideoSectionHeader} from '@lib/primitives';
import {CalcVariationTable} from '@lib/math';
import {StatBoxPlot} from '@lib/charts';
import {computeVariationTable, createFunction} from 'fastcalc';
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
    const vt = computeVariationTable(fn, {range: [-2.5, 2.5]});
    return fromFastCalcVariation(vt);
  }, []);

  const boxGroups = useMemo(() => {
    const g1 = createRaw([62, 68, 70, 72, 74, 76, 78, 95], {id: 'ClassA'});
    const g2 = createRaw([58, 64, 66, 69, 71, 75, 80, 84], {id: 'ClassB'});
    return [
      fromFastStatsBoxGroup('a', 'Class A', g1),
      fromFastStatsBoxGroup('b', 'Class B', g2),
    ];
  }, []);

  const graphScene = useMemo(() => {
    const g = createGraph('Net', {
      vertices: ['A', 'B', 'C', 'D'],
      edges: ['A--B/2', 'B--C/3', 'A--C/6', 'C--D/1'],
    });
    const sp = dijkstra(g, 'A', 'D');
    return createSceneBuilder({
      title: `Dijkstra A->D = ${sp.distance}`,
      width: 480,
      height: 280,
      bounds: {x: [-1, 5], y: [-1, 3]},
    })
      .addLine({id: 'AB', from: [0, 1], to: [1.5, 2], stroke: '#1d4ed8', width: 3})
      .addLine({id: 'BC', from: [1.5, 2], to: [3, 1], stroke: '#1d4ed8', width: 3})
      .addLine({id: 'CD', from: [3, 1], to: [4.2, 1], stroke: '#1d4ed8', width: 3})
      .addCircle({id: 'A', center: [0, 1], radiusPx: 10, fill: '#dbeafe', stroke: '#1d4ed8'})
      .addCircle({id: 'D', center: [4.2, 1], radiusPx: 10, fill: '#dcfce7', stroke: '#047857'})
      .build();
  }, []);

  return (
    <AbsoluteFill>
      <VideoFrame
        header={<VideoSectionHeader title="JS-Compute v2 Ã— Remotion-Studio"
        subtitle="Headless Math/Stats/Graph Engines + Deterministic Remotion UI" />}
      >
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, padding: 24}}>
          <CalcVariationTable
            nodes={variationProps.nodes}
            intervals={variationProps.intervals}
            width={560}
          />
          <StatBoxPlot groups={boxGroups} width={520} height={260} title="Class Scores (faststats)" />
          <div style={{gridColumn: 'span 2', display: 'flex', justifyContent: 'center'}}>
            <FastSceneView scene={graphScene} delayFrames={10} durationFrames={30} />
          </div>
        </div>
      </VideoFrame>
    </AbsoluteFill>
  );
};
