import { solveProjectileMotion } from 'fastmechanicdynamics';
import { buildProjectileScene } from 'fastmechanicdynamics/ir';
import { renderSvg } from 'fastmechanicdynamics/svg';

export const PROJECTILE_V0 = 25;
export const PROJECTILE_ANGLE_DEG = 45;
export const PROJECTILE_GRAVITY = 10;

export function computeNemXienCoHocDeckData() {
  const result = solveProjectileMotion({
    v0: PROJECTILE_V0,
    angleDeg: PROJECTILE_ANGLE_DEG,
    gravity: PROJECTILE_GRAVITY,
  });

  const scene = buildProjectileScene(result, {
    width: 520,
    height: 300,
    theme: 'sgk-vietnam',
  });
  const svg = renderSvg(scene, { includeBackground: false });

  return {
    range: Number(result.range.toFixed(2)),
    maxHeight: Number(result.maxHeight.toFixed(2)),
    flightTime: Number(result.flightTime.toFixed(2)),
    scene,
    svg,
  };
}
