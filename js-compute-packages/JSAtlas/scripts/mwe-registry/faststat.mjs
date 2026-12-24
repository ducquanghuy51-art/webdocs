export const FASTSTAT_MWES = {
  hitTestScene: {
    summary: "Tìm primitive dưới con trỏ trên SceneIR.",
    exampleCode: "import { createSceneBuilder, fitViewport, toViewportPoint, hitTestScene } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [0, 4], y: [0, 4] })\n  .addCircle({ id: 'peak', center: [2, 2], radiusPx: 6 })\n  .build();\nconst { x, y, padding } = scene.viewport;\nconst viewport = fitViewport({ x, y }, { width: scene.width, height: scene.height, padding: padding[0] });\nreturn hitTestScene(scene, toViewportPoint(viewport, [2, 2]), 10);",
  },
  CanvasDriver: {
    summary: "Dùng CanvasDriver vẽ SceneIR.",
    exampleCode: "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { CanvasDriver } from 'faststats/canvas';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
  },
  renderCanvas: {
    summary: "Vẽ SceneIR lên Canvas 2D.",
    exampleCode: "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { renderCanvas } from 'faststats/canvas';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nreturn { summary: renderCanvas(scene, ctx, { themeId: 'nordic-textbook' }), scene };",
  },
  SvgDriver: {
    summary: "Dùng SvgDriver với tùy chọn mặc định cho SceneIR.",
    exampleCode: "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nconst driver = new SvgDriver({ background: '#ffffff' });\nreturn driver.renderToString(scene, { description: 'Kết xuất từ SvgDriver' });",
  },
  renderSvg: {
    summary: "Dựng SceneIR rồi xuất SVG bằng renderSvg.",
    exampleCode: "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { renderSvg } from 'faststats/svg';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nreturn renderSvg(scene, { themeId: 'swiss-editorial' });",
  },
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
        code: "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nconst scores = createRaw([4, 7, 9, 11, 12], { id: 'IrCheck' });\nconst viewport = fitViewport({ x: [0, 15], y: [0, 5] });\nreturn buildScene([chartLayer(scores, 'histogram', viewport)], { bounds: viewport.bounds });",
        expectedOutput: 'SceneIR có 1 layer histogram và bounds hợp lệ',
      },
    ],
  },
};
