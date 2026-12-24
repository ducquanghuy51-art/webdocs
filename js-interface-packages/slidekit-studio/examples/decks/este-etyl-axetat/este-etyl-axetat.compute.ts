import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg } from 'fastorganicchemistry/svg';

export function computeEsteEtylAxetatDeckData() {
  const mol = createPresetMolecule('org_deck', 'ethyl-acetate');
  const scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });
  const svg = renderSvg(scene, { theme: 'sgk-vietnam', includeBackground: false });

  return {
    iupacName: mol.iupacName,
    molarMass: Number(mol.molarMass.toFixed(2)),
    scene,
    svg,
  };
}
