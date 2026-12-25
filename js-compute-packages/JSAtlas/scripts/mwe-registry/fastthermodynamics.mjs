export const FASTTHERMODYNAMICS_MWES = {
  "configureGlobal": {
    "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastthermodynamics';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
  },
  "getGlobalSetup": {
    "exampleCode": "import { getGlobalSetup } from 'fastthermodynamics';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
  },
  "FastThermodynamicsError": {
    "exampleCode": "import { FastThermodynamicsError } from 'fastthermodynamics/errors';\nconst error = new FastThermodynamicsError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
  },
  createGasState: {
    title: 'Khởi tạo trạng thái khí lý tưởng (GasState)',
    summary: 'Tạo thực thể trạng thái khí (p, V, T, n, i) bất biến theo phương trình Clapeyron–Mendeleev.',
    signature: 'createGasState(id: Identifier, input: GasStateInput): GasState',
    exampleCode: `import { createGasState } from 'fastthermodynamics';

const state = createGasState('s1', { p: 1e5, V: 0.02, T: 300, i: 3 });
return state;`,
  },
  solveIdealGas: {
    title: 'Giải phương trình trạng thái khí lý tưởng',
    summary: 'Tính đại lượng còn thiếu từ p, V, T, n và kiểm chứng trạng thái khí lý tưởng.',
    signature: 'solveIdealGas(input: IdealGasSolveInput): IdealGasSolveResult',
    exampleCode: `import { solveIdealGas } from 'fastthermodynamics';

const res = solveIdealGas({ V: 0.024943, T: 300, n: 1, i: 3 });
return { solvedVariable: res.solvedVariable, p: res.state.p, T: res.state.T };`,
    scenarios: [
      {
        id: 'compute',
        label: 'Tính áp suất p',
        kind: 'compute',
        code: `import { solveIdealGas } from 'fastthermodynamics';

const res = solveIdealGas({ V: 0.024943, T: 300, n: 1, i: 3 });
return { solvedVariable: res.solvedVariable, p: Number(res.state.p.toFixed(1)), T: res.state.T };`,
        expectedOutput: 'solvedVariable: "p", p ≈ 100002 Pa, T: 300 K',
      },
      {
        id: 'visual',
        label: 'Vẽ đường đẳng nhiệt p–V (SVG)',
        kind: 'visual',
        code: `import { solveIdealGas } from 'fastthermodynamics';
import { createSceneBuilder } from 'fastthermodynamics/ir';
import { renderSvg } from 'fastthermodynamics/svg';

const vols = [0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05];
const pts = vols.map((V) => [V * 1000, solveIdealGas({ V, T: 300, n: 1, i: 3 }).state.p / 1000]);
const scene = createSceneBuilder({ width: 520, height: 280, theme: 'sgk-vietnam' })
  .setViewport({ x: [0, 55], y: [0, 280] })
  .addPolyline({ id: 'isotherm', points: pts, stroke: '#dc2626', width: 2.5 })
  .build();
const svg = renderSvg(scene);
return { svg, scene, samples: pts.length };`,
        expectedOutput: 'SVG đường đẳng nhiệt T=300K trên đồ thị (V [L], p [kPa])',
      },
      {
        id: 'edge',
        label: 'Tính nhiệt độ T từ p, V, n',
        kind: 'edge',
        code: `import { solveIdealGas } from 'fastthermodynamics';

const res = solveIdealGas({ p: 101325, V: 0.0224, n: 1, i: 5 });
return { solvedVariable: res.solvedVariable, T: Number(res.state.T.toFixed(2)) };`,
        expectedOutput: 'solvedVariable: "T", T ≈ 272.97 K (điều kiện tiêu chuẩn)',
      },
    ],
  },
  buildScene: {
    title: 'Dựng SceneIR và render SVG nhiệt động lực học',
    summary: 'Tạo SceneIR chuẩn hóa và xuất chuỗi SVG an toàn qua renderSvg.',
    signature: 'buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR',
    exampleCode: "import { buildScene, fitViewport, axesLayer } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 480, height: 300 });\nconst axes = axesLayer(viewport, 'sgk-vietnam');\nreturn renderSvg(buildScene([axes], { width: 480, height: 300 }));",
  },
};
