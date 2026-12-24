export const FASTSTAT_MWES = {
  createRaw: {
    title: 'Khởi tạo tập dữ liệu thô (RawDataset)',
    summary: 'Tạo RawDataset bất biến từ mảng số liệu để tính thống kê mô tả.',
    signature: 'createRaw(values: readonly number[], options?: DatasetOptions): RawDataset',
    exampleCode: `import { createRaw, statMean, statMedian, statStdDev } from 'faststats';

const ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'Scores' });
return {
  mean: statMean(ds),
  median: statMedian(ds),
  stdDev: Number(statStdDev(ds).toFixed(4)),
};`,
    scenarios: [
      {
        id: 'compute',
        label: 'Thống kê mô tả cơ bản',
        kind: 'compute',
        code: `import { createRaw, statMean, statMedian, statStdDev } from 'faststats';

const ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'Scores' });
return { mean: statMean(ds), median: statMedian(ds), stdDev: Number(statStdDev(ds).toFixed(4)) };`,
        expectedOutput: 'mean ≈ 21.43, median: 22, stdDev ≈ 6.1379',
      },
      {
        id: 'visual',
        label: 'Vẽ biểu đồ cột tần số SVG',
        kind: 'visual',
        code: `import { createRaw } from 'faststats';
import { buildScene, chartLayer, fitViewport } from 'faststats/ir';
import { SvgDriver } from 'faststats/svg';

const ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'ScoresPlot' });
const vp = fitViewport({ x: [10, 35], y: [0, 5] });
const scene = buildScene([chartLayer(ds, 'histogram', vp)], { bounds: vp.bounds });
const svg = new SvgDriver().renderToString(scene);
return { svg, scene };`,
        expectedOutput: 'Chuỗi SVG biểu đồ histogram phân bố điểm số',
      },
      {
        id: 'edge',
        label: 'Mẫu đồng nhất (độ lệch chuẩn = 0)',
        kind: 'edge',
        code: `import { createRaw, statMean, statStdDev } from 'faststats';

const ds = createRaw([42, 42], { id: 'ConstantPair' });
return { mean: statMean(ds), stdDev: statStdDev(ds) };`,
        expectedOutput: 'mean: 42, stdDev: 0',
      },
    ],
  },
  buildScene: {
    title: 'Dựng SceneIR và render SVG biểu đồ thống kê',
    summary: 'Biến đổi Dataset thành SceneIR trung gian để render SVG hoặc Canvas.',
    signature: 'buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR',
    exampleCode: `import { createRaw } from 'faststats';
import { buildScene, chartLayer, fitViewport } from 'faststats/ir';
import { SvgDriver } from 'faststats/svg';

const ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21], { id: 'HistData' });
const vp = fitViewport({ x: [0, 25], y: [0, 5] });
const layer = chartLayer(ds, 'histogram', vp);
const scene = buildScene([layer], { bounds: vp.bounds });
return { svg: new SvgDriver().renderToString(scene) };`,
    scenarios: [
      {
        id: 'visual',
        label: 'Render histogram ra SVG',
        kind: 'visual',
        code: `import { createRaw } from 'faststats';
import { buildScene, chartLayer, fitViewport } from 'faststats/ir';
import { SvgDriver } from 'faststats/svg';

const ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21], { id: 'HistData' });
const vp = fitViewport({ x: [0, 25], y: [0, 5] });
const scene = buildScene([chartLayer(ds, 'histogram', vp)], { bounds: vp.bounds });
const svg = new SvgDriver().renderToString(scene);
return { svg, scene };`,
        expectedOutput: 'Chuỗi SVG biểu đồ histogram hoàn chỉnh',
      },
      {
        id: 'compute',
        label: 'Kiểm tra cấu trúc SceneIR',
        kind: 'compute',
        code: `import { createRaw } from 'faststats';
import { buildScene, chartLayer, fitViewport } from 'faststats/ir';

const ds = createRaw([4, 7, 9, 11, 12], { id: 'IrCheck' });
const vp = fitViewport({ x: [0, 15], y: [0, 5] });
const scene = buildScene([chartLayer(ds, 'histogram', vp)], { bounds: vp.bounds });
return { layerCount: scene.layers?.length ?? 0, hasBounds: Boolean(scene.bounds) };`,
        expectedOutput: 'SceneIR có 1 layer histogram và bounds hợp lệ',
      },
    ],
  },
};
