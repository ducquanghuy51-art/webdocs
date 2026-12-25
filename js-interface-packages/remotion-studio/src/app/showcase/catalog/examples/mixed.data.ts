import type {RawShowcaseItem} from '../../types';

export const EXAMPLES_MIXED_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'example-js-compute-showcase',
    order: 2300,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'JsComputeShowcase',
  filePath: 'examples/videos/FastCalc_FastGraph_FastStats_01_ThongKeDoThi_dijkstra.tsx',
  summary:
      'End-to-End integration composing fastcalc, faststats, and fastgraph v2 with CalcVariationTable, StatBoxPlot, and FastSceneView.',
  durationInFrames: 180,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_FastGraph_FastStats_01_ThongKeDoThi_dijkstra').then((m) => m.JsComputeShowcase),
  usageCode: `import {AbsoluteFill} from 'remotion';
import {VideoFrame} from '@lib/general';
import {CalcVariationTable} from '@lib/math';
import {StatBoxPlot} from '@lib/charts';
import {computeVariationTable,
  createFunction} from 'fastcalc';
import {createRaw} from 'faststats';
import {createGraph,
  dijkstra} from 'fastgraph';
import {createSceneBuilder} from 'fastgraph/ir';
import {fromFastCalcVariation,
  fromFastStatsBoxGroup,
  FastSceneView} from '../../lib/compute';

// 1) fastcalc-ver-2 -> CalcVariationTable
// 2) faststats-ver-2 -> StatBoxPlot
// 3) fastgraph-ver-2 -> FastSceneView`,
  scenes: [
      {label: '1. Initial',
  frame: 0},
  {label: '2. SceneIR Animated',
  frame: 40},
  ],
  props: [
      {name: 'durationInFrames',
  type: '180',
  defaultValue: '6s @ 30fps',
  description: 'Registered in src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Full HD Remotion composition target.'},
  ],
  },
];
