import { computeElectronConfiguration, locateInPeriodicTable } from 'fastgeneralchemistry';
import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';
import { renderSvg } from 'fastgeneralchemistry/svg';

export const ATOMIC_NUMBER_Z = 12;

export function computeCauTaoNguyenTuBohrDeckData() {
  const config = computeElectronConfiguration(ATOMIC_NUMBER_Z);
  const periodic = locateInPeriodicTable(ATOMIC_NUMBER_Z);
  const scene = buildBohrAtomScene(ATOMIC_NUMBER_Z, { theme: 'sgk-vietnam', width: 440, height: 283 });
  const svg = renderSvg(scene, { background: null });

  return {
    atomicNumberZ: ATOMIC_NUMBER_Z,
    symbol: config.symbol,
    condensedConfig: config.condensedNotation,
    valenceElectrons: config.valenceElectrons,
    period: periodic.period,
    group: periodic.group,
    block: periodic.block,
    scene,
    svg,
  };
}
