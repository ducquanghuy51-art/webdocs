import type { SceneIR } from 'fastcalc/types';
import { computeElectronConfiguration } from 'fastgeneralchemistry';
import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';
import { renderSvg as renderGeneralChemSvg } from 'fastgeneralchemistry/svg';
import { analyzeCoordinationComplex, createCoordinationComplex } from 'fastinorganicchemistry';
import { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';
import { renderSvg as renderInorganicChemSvg } from 'fastinorganicchemistry/svg';
import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg as renderOrganicChemSvg } from 'fastorganicchemistry/svg';
import { analyzeComplexCFT, createCoordinationComplex as createAppliedComplex } from 'fastappliedchemistry';
import { buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { renderSvg as renderAppliedChemSvg } from 'fastappliedchemistry/svg';
import { resolveFastThemeId, type SlideComputeStyleId } from '../theme/theme-mapper';
export interface FastGeneralBohrOptions {
  atomicNumberZ?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastGeneralBohrOutput {
  svg: string;
  scene: SceneIR;
  symbol: string;
  electronConfig: string;
}

export function computeFastGeneralBohr(
  options: FastGeneralBohrOptions = {},
): FastGeneralBohrOutput {
  const z = options.atomicNumberZ ?? 12;
  const cfg = computeElectronConfiguration(z);
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildBohrAtomScene(z, { theme: theme as never }) as unknown as SceneIR;
  const svg = renderGeneralChemSvg(scene as never, {
    theme: theme as never,
    includeBackground: options.includeBackground ?? false,
  });
  return {
    svg,
    scene,
    symbol: cfg.symbol,
    electronConfig: cfg.condensedNotation,
  };
}

export interface FastInorganicComplexOptions {
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastInorganicComplexOutput {
  svg: string;
  scene: SceneIR;
  formula: string;
  geometry: string;
}

export function computeFastInorganicComplex(
  options: FastInorganicComplexOptions = {},
): FastInorganicComplexOutput {
  const complex = createCoordinationComplex('cu_slide', {
    formula: '[Cu(NH3)4(H2O)2]2+',
    centralMetal: 'Cu',
    oxidationState: 2,
    ligands: [{ formula: 'NH3', count: 4 }, { formula: 'H2O', count: 2 }],
    geometry: 'octahedral',
    color: 'Xanh thẫm',
  });
  const analyzed = analyzeCoordinationComplex(complex);
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildComplexGeometryScene(complex, { theme: theme as never }) as unknown as SceneIR;
  const svg = renderInorganicChemSvg(scene as never, {
    theme: theme as never,
    includeBackground: options.includeBackground ?? false,
  });
  return {
    svg,
    scene,
    formula: complex.formula,
    geometry: analyzed.geometry,
  };
}

export interface FastOrganicMoleculeOptions {
  preset?: 'ethyl-acetate' | 'ethanol' | 'benzene';
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastOrganicMoleculeOutput {
  svg: string;
  scene: SceneIR;
  iupacName: string;
  molarMass: number;
}

export function computeFastOrganicMolecule(
  options: FastOrganicMoleculeOptions = {},
): FastOrganicMoleculeOutput {
  const mol = createPresetMolecule('org_slide', options.preset ?? 'ethyl-acetate');
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildMoleculeScene(mol, { theme: theme as never }) as unknown as SceneIR;
  const svg = renderOrganicChemSvg(scene as never, {
    theme: theme as never,
    includeBackground: options.includeBackground ?? false,
  });
  return {
    svg,
    scene,
    iupacName: mol.iupacName,
    molarMass: mol.molarMass,
  };
}

export interface FastAppliedCftOptions {
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastAppliedCftOutput {
  svg: string;
  scene: SceneIR;
  spinState: string;
  unpairedElectrons: number;
}

export function computeFastAppliedCft(
  options: FastAppliedCftOptions = {},
): FastAppliedCftOutput {
  const complex = createAppliedComplex('fe_cn6_slide', {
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
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildCrystalFieldScene(cft, { theme: theme as never }) as unknown as SceneIR;
  const svg = renderAppliedChemSvg(scene as never, {
    theme: theme as never,
    includeBackground: options.includeBackground ?? false,
  });
  return {
    svg,
    scene,
    spinState: cft.spinState,
    unpairedElectrons: cft.unpairedElectrons,
  };
}
