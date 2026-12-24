import { analyzeCoordinationComplex, createCoordinationComplex } from 'fastinorganicchemistry';
import { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';
import { renderSvg } from 'fastinorganicchemistry/svg';

export function computePhucChatBatDienDeckData() {
  const complex = createCoordinationComplex('cu_deck', {
    formula: '[Cu(NH3)4(H2O)2]2+',
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [
      { formula: 'NH3', count: 4 },
      { formula: 'H2O', count: 2 },
    ],
    geometry: 'octahedral',
    color: 'Xanh thẫm',
  });
  const analyzed = analyzeCoordinationComplex(complex);
  const scene = buildComplexGeometryScene(complex, { theme: 'sgk-vietnam' });
  const svg = renderSvg(scene, { theme: 'sgk-vietnam', includeBackground: false });

  return {
    formula: complex.formula,
    geometry: analyzed.geometry,
    scene,
    svg,
  };
}
