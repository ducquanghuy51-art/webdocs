import { analyzeComplexCFT, createCoordinationComplex } from 'fastappliedchemistry';
import { buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { renderSvg } from 'fastappliedchemistry/svg';

export function computeChuanDoVaPinDienHoaDeckData() {
  const complex = createCoordinationComplex('fe_cn6_deck', {
    formula: '[Fe(CN)6]4-',
    centralMetal: 'Fe',
    oxidationState: 2,
    dElectrons: 6,
    ligand: 'CN-',
    ligandFieldStrength: 'strong',
    coordinationNumber: 6,
    deltaSplittingCm1: 33000,
    pairingEnergyCm1: 17600,
  });
  const cft = analyzeComplexCFT(complex);
  const scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });
  const svg = renderSvg(scene, { theme: 'sgk-vietnam', includeBackground: false });

  return {
    spinState: cft.spinState,
    unpairedElectrons: cft.unpairedElectrons,
    scene,
    svg,
  };
}
