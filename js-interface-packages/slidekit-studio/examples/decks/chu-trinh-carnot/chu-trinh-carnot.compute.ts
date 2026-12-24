import { createCarnotCycle, solveThermoCycle } from 'fastthermodynamics';
import { buildPVDiagramScene } from 'fastthermodynamics/ir';
import { renderSvg } from 'fastthermodynamics/svg';

export const CARNOT_TH_K = 600;
export const CARNOT_TC_K = 300;

export function computeChuTrinhCarnotDeckData() {
  const carnot = createCarnotCycle('carnot_deck', {
    Th: CARNOT_TH_K,
    Tc: CARNOT_TC_K,
    V1: 0.005,
    V2: 0.01,
  });
  const solution = solveThermoCycle(carnot);

  const scene = buildPVDiagramScene(carnot, {
    width: 520,
    height: 300,
    theme: 'sgk-vietnam',
  });
  const svg = renderSvg(scene, { includeBackground: false });

  return {
    efficiency: Number(solution.efficiency.toFixed(4)),
    netWorkJ: Number(solution.totalWorkByGas.toFixed(2)),
    scene,
    svg,
  };
}
