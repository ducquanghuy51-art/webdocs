import type {SceneIR} from 'fastgeo/types';
import {computeElectronConfiguration} from 'fastgeneralchemistry';
import {buildBohrAtomScene} from 'fastgeneralchemistry/ir';
import {createCoordinationComplex as createInorganicComplex} from 'fastinorganicchemistry';
import {buildComplexGeometryScene} from 'fastinorganicchemistry/ir';
import {createPresetMolecule} from 'fastorganicchemistry';
import {buildMoleculeScene} from 'fastorganicchemistry/ir';
import {analyzeComplexCFT, createCoordinationComplex as createAppliedComplex} from 'fastappliedchemistry';
import {buildCrystalFieldScene} from 'fastappliedchemistry/ir';
import {adaptBohrConfigToProps} from '@webdocs/domain-visuals/adapters';
import type {BohrAtomViewProps} from '@webdocs/domain-visuals';

/** Build `SceneIR` for Bohr electron shells via `fastgeneralchemistry` for `<FastSceneView />`. */
export function buildFastGeneralBohrScene(options?: {
  atomicNumberZ?: number;
  theme?: string;
}): SceneIR {
  return buildBohrAtomScene(options?.atomicNumberZ ?? 12, {
    theme: (options?.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Build `SceneIR` for an octahedral coordination complex via `fastinorganicchemistry` for `<FastSceneView />`. */
export function buildFastInorganicComplexScene(options?: {theme?: string}): SceneIR {
  const complex = createInorganicComplex('cu_remotion', {
    formula: '[Cu(NH3)4(H2O)2]2+',
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [{formula: 'NH3', count: 4}, {formula: 'H2O', count: 2}],
    geometry: 'octahedral',
    color: 'Xanh thẫm',
  });
  return buildComplexGeometryScene(complex, {
    theme: (options?.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Build `SceneIR` for a 2D organic molecule via `fastorganicchemistry` for `<FastSceneView />`. */
export function buildFastOrganicMoleculeScene(options?: {
  preset?: 'ethyl-acetate' | 'ethanol' | 'benzene';
  theme?: string;
}): SceneIR {
  const mol = createPresetMolecule('org_remotion', options?.preset ?? 'ethyl-acetate');
  return buildMoleculeScene(mol, {
    theme: (options?.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Build `SceneIR` for a CFT d-orbital splitting diagram via `fastappliedchemistry` for `<FastSceneView />`. */
export function buildFastAppliedCftScene(options?: {theme?: string}): SceneIR {
  const complex = createAppliedComplex('fe_cn6_remotion', {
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
  return buildCrystalFieldScene(cft, {
    theme: (options?.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Convert fastgeneralchemistry electron configuration into BohrAtomViewProps. */
export function fromFastGeneralBohrConfig(atomicNumberZ = 12): BohrAtomViewProps {
  const config = computeElectronConfiguration(atomicNumberZ);
  return adaptBohrConfigToProps(config);
}
