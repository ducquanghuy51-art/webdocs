export const FASTELECTROMAGNETICS_MWES = {
  "configureGlobal": {
    "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastelectromagnetics';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
  },
  "getGlobalSetup": {
    "exampleCode": "import { getGlobalSetup } from 'fastelectromagnetics';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
  },
  "FastElectromagneticsError": {
    "exampleCode": "import { FastElectromagneticsError } from 'fastelectromagnetics/errors';\nconst error = new FastElectromagneticsError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
  },
  createPointCharge: {
    title: 'Khởi tạo điện tích điểm (PointCharge)',
    summary: 'Tạo thực thể điện tích điểm bất biến với điện tích q (C) và tọa độ 2D.',
    signature: 'createPointCharge(id: Identifier, q: number, position: Vector2D, options?: PointChargeOptions): PointCharge',
    exampleCode: `import { createPointCharge } from 'fastelectromagnetics';

const q1 = createPointCharge('q1', 4e-6, [0, 0]);
return q1;`,
  },
  computeCoulombForce: {
    title: 'Tính lực tương tác tĩnh điện Coulomb',
    summary: 'Tính vector lực Coulomb tổng hợp tác dụng lên điện tích thử từ hệ điện tích nguồn.',
    signature: 'computeCoulombForce(target: PointCharge, sources: readonly PointCharge[]): CoulombForceResult',
    exampleCode: `import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';

const q1 = createPointCharge('q1', 4e-6, [0, 0]);
const q2 = createPointCharge('q2', 1e-6, [0.3, 0]);
const res = computeCoulombForce(q2, [q1]);
return { magnitude: res.magnitude, fx: res.force[0], fy: res.force[1] };`,
    scenarios: [
      {
        id: 'compute',
        label: 'Tính lực đẩy hai điện tích cùng dấu',
        kind: 'compute',
        code: `import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';

const q1 = createPointCharge('q1', 4e-6, [0, 0]);
const q2 = createPointCharge('q2', 1e-6, [0.3, 0]);
const res = computeCoulombForce(q2, [q1]);
return { magnitude: Number(res.magnitude.toFixed(4)), fx: Number(res.force[0].toFixed(4)), fy: res.force[1] };`,
        expectedOutput: 'magnitude ≈ 0.3994 N, fx ≈ +0.3994 N, fy: 0',
      },
      {
        id: 'visual',
        label: 'Vẽ sơ đồ điện tích & vector lực SVG',
        kind: 'visual',
        code: `import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';
import { createSceneBuilder } from 'fastelectromagnetics/ir';
import { renderSvg } from 'fastelectromagnetics/svg';

const q1 = createPointCharge('q1', 4e-6, [0, 0]);
const q2 = createPointCharge('q2', 1e-6, [0.3, 0]);
const res = computeCoulombForce(q2, [q1]);
const scene = createSceneBuilder({ width: 520, height: 240, theme: 'sgk-vietnam' })
  .setViewport({ x: [-0.2, 0.6], y: [-0.2, 0.2] })
  .addCircle({ id: 'q1', center: [0, 0], radiusPx: 10, fill: '#ef4444' })
  .addCircle({ id: 'q2', center: [0.3, 0], radiusPx: 8, fill: '#f97316' })
  .addLine({ id: 'force', from: [0.3, 0], to: [0.3 + res.force[0] * 0.4, 0], stroke: '#0284c7', width: 3 })
  .build();
const svg = renderSvg(scene);
return { svg, scene };`,
        expectedOutput: 'SVG hai điện tích điểm q1, q2 kèm vector lực đẩy F',
      },
      {
        id: 'edge',
        label: 'Cân bằng từ hai điện tích đối xứng',
        kind: 'edge',
        code: `import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';

const q1 = createPointCharge('q1', 2e-6, [-0.5, 0]);
const q3 = createPointCharge('q3', 2e-6, [0.5, 0]);
const qTest = createPointCharge('qt', 1e-6, [0, 0]);
const res = computeCoulombForce(qTest, [q1, q3]);
return { netForce: Number(res.magnitude.toFixed(6)) };`,
        expectedOutput: 'netForce = 0 N (triệt tiêu hoàn toàn tại trung điểm)',
      },
    ],
  },
  buildScene: {
    title: 'Dựng SceneIR và render SVG điện từ học',
    summary: 'Tạo SceneIR chuẩn hóa và xuất chuỗi SVG an toàn qua renderSvg.',
    signature: 'buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR',
    exampleCode: "import { buildScene, fitViewport, axesLayer } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 480, height: 300 });\nconst axes = axesLayer(viewport, 'sgk-vietnam');\nreturn renderSvg(buildScene([axes], { width: 480, height: 300 }));",
  },
};
