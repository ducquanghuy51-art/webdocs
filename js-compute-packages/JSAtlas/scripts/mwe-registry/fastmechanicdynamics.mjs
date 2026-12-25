export const FASTMECHANICDYNAMICS_MWES = {
  "configureGlobal": {
    "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastmechanicdynamics';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
  },
  "getGlobalSetup": {
    "exampleCode": "import { getGlobalSetup } from 'fastmechanicdynamics';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
  },
  "FastMechanicDynamicsError": {
    "exampleCode": "import { FastMechanicDynamicsError } from 'fastmechanicdynamics/errors';\nconst error = new FastMechanicDynamicsError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
  },
  createBody: {
    title: 'Khởi tạo chất điểm (Body)',
    summary: 'Tạo thực thể chất điểm bất biến với khối lượng, vị trí và vận tốc ban đầu.',
    signature: 'createBody(id: Identifier, options: CreateBodyOptions): Body',
    exampleCode: `import { createBody } from 'fastmechanicdynamics';

const body = createBody('m1', { mass: 4, position: { x: 0, y: 0 }, velocity: { x: 3, y: 4 } });
return body;`,
  },
  solveProjectileMotion: {
    title: 'Giải bài toán chuyển động ném xiên',
    summary: 'Tính tầm xa, độ cao cực đại và thời gian bay của vật ném xiên.',
    signature: 'solveProjectileMotion(options: SolveProjectileMotionOptions): ProjectileMotionResult',
    exampleCode: `import { solveProjectileMotion } from 'fastmechanicdynamics';

const res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });
return { range: res.range, maxHeight: res.maxHeight, flightTime: res.flightTime };`,
    scenarios: [
      {
        id: 'compute',
        label: 'Tính toán chuẩn',
        kind: 'compute',
        code: `import { solveProjectileMotion } from 'fastmechanicdynamics';

const res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });
return { range: res.range, maxHeight: res.maxHeight, flightTime: res.flightTime };`,
        expectedOutput: 'range: 40m, maxHeight: 10m, flightTime ≈ 2.828s',
      },
      {
        id: 'visual',
        label: 'Vẽ quỹ đạo parabol SVG',
        kind: 'visual',
        code: `import { solveProjectileMotion } from 'fastmechanicdynamics';
import { createSceneBuilder } from 'fastmechanicdynamics/ir';
import { renderSvg } from 'fastmechanicdynamics/svg';

const res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });
const pts = Array.from({ length: 21 }, (_, k) => {
  const t = (res.flightTime * k) / 20;
  return [20 * Math.SQRT1_2 * t, 20 * Math.SQRT1_2 * t - 5 * t * t];
});
const scene = createSceneBuilder({ width: 520, height: 280, theme: 'sgk-vietnam' })
  .setViewport({ x: [-2, 45], y: [-2, 15] })
  .addLine({ id: 'ground', from: [0, 0], to: [42, 0], style: { stroke: '#64748b' } })
  .addPolyline({ id: 'traj', points: pts, style: { stroke: '#0284c7', strokeWidth: 2.5 } })
  .build();
const svg = renderSvg(scene);
return { svg, scene, points: pts.length };`,
        expectedOutput: 'SVG quỹ đạo ném xiên 21 điểm (tầm xa 40m, cao max 10m)',
      },
      {
        id: 'edge',
        label: 'Ném gần thẳng đứng 89.9°',
        kind: 'edge',
        code: `import { solveProjectileMotion } from 'fastmechanicdynamics';

const res = solveProjectileMotion({ v0: 20, angleDeg: 89.9, gravity: 10 });
return { range: Number(res.range.toFixed(4)), maxHeight: Number(res.maxHeight.toFixed(3)), flightTime: Number(res.flightTime.toFixed(3)) };`,
        expectedOutput: 'range ≈ 0.14m, maxHeight ≈ 20m, flightTime ≈ 4s',
      },
    ],
  },
  buildScene: {
    title: 'Dựng SceneIR và render SVG cơ học',
    summary: 'Tạo SceneIR chuẩn hóa và xuất chuỗi SVG an toàn qua renderSvg.',
    signature: 'buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR',
    exampleCode: "import { buildScene, fitViewport, axesLayer } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 480, height: 300 });\nconst axes = axesLayer(viewport, 'sgk-vietnam');\nreturn renderSvg(buildScene([axes], { width: 480, height: 300 }));",
  },
};
