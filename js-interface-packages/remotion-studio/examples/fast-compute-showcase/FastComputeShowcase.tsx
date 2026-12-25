import React from 'react';
import {
  FastSceneView,
  FastTableView,
} from '../../src/lib/compute';
import {
  FastComputeErrorBox,
  safeRunFastCompute,
  type ComputeResultEnvelope,
  type FastTableData,
} from '@webdocs/scene-renderer';
import {adaptBohrConfigToProps, adaptStatsTableToProps} from '@webdocs/domain-visuals/adapters';
import {buildVariationModel} from 'fastcalc';
import {createSceneBuilder as createCalcSceneBuilder} from 'fastcalc/ir';
import {createPoint, createTriangle, createTriangleCenter} from 'fastgeo';
import {createSceneBuilder as createGeoSceneBuilder} from 'fastgeo/ir';
import {createGraph, dijkstra} from 'fastgraph';
import {buildScene as buildGraphScene} from 'fastgraph/ir';
import {createRaw, statMean, statMedian} from 'faststats';
import {createSceneBuilder as createStatsSceneBuilder} from 'faststats/ir';
import {solveProjectileMotion} from 'fastmechanicdynamics';
import {buildProjectileScene} from 'fastmechanicdynamics/ir';
import {createCarnotCycle, solveThermoCycle} from 'fastthermodynamics';
import {buildPVDiagramScene} from 'fastthermodynamics/ir';
import {analyzeEmWave, createEmWave} from 'fastelectromagnetics';
import {buildEmWaveScene} from 'fastelectromagnetics/ir';
import {computeBohrState, createAtomBohr} from 'fastnuclearquantum';
import {buildBohrEnergyScene} from 'fastnuclearquantum/ir';
import {computeElectronConfiguration} from 'fastgeneralchemistry';
import {buildBohrAtomScene} from 'fastgeneralchemistry/ir';
import {analyzeCoordinationComplex, createCoordinationComplex} from 'fastinorganicchemistry';
import {buildComplexGeometryScene} from 'fastinorganicchemistry/ir';
import {createPresetMolecule} from 'fastorganicchemistry';
import {buildMoleculeScene} from 'fastorganicchemistry/ir';
import {
  analyzeComplexCFT,
  createCoordinationComplex as createAppliedComplex,
} from 'fastappliedchemistry';
import {buildCrystalFieldScene} from 'fastappliedchemistry/ir';

export function buildFastComputeShowcaseEnvelopes(): ComputeResultEnvelope[] {
  const results = [
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const model = buildVariationModel((x: number) => x * x - 4, [-3, 3]);
      const scene = createCalcSceneBuilder({width: 480, height: 280, theme: 'cinema-dark'})
        .setViewport({x: [-3, 3], y: [-5, 5]})
        .addLine({id: 'axis-x', from: [-3, 0], to: [3, 0]})
        .build();
      return {engine: 'fastcalc', scene: scene as never, metrics: {columns: model.columns.length}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const pA = createPoint('A', 0, 0);
      const pB = createPoint('B', 4, 0);
      const pC = createPoint('C', 1, 3);
      const tri = createTriangle('ABC', pA, pB, pC);
      const g = createTriangleCenter('G', tri, 'centroid');
      const scene = createGeoSceneBuilder({width: 480, height: 280, theme: 'cinema-dark'})
        .setViewport({x: [-1, 5], y: [-1, 4]})
        .addPolyline({id: 'tri', points: [[0, 0], [4, 0], [1, 3]], closed: true})
        .addCircle({id: 'G', center: [g.x, g.y], radiusPx: 5})
        .build();
      return {engine: 'fastgeo', scene: scene as never, metrics: {centroidX: g.x}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const g = createGraph('G_rm', {vertices: ['A', 'B', 'C', 'D'], edges: ['A--B/2', 'B--D/3', 'A--C/4', 'C--D/2']});
      const res = dijkstra(g, 'A', 'D');
      const scene = buildGraphScene(g, {theme: 'cinema-dark', title: 'Dijkstra'});
      return {engine: 'fastgraph', scene: scene as never, metrics: {distance: res.distance}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const ds = createRaw([5, 6, 7, 7, 8, 8, 9, 10]);
      const mean = statMean(ds);
      const median = statMedian(ds);
      const table: FastTableData = adaptStatsTableToProps({
        headers: ['Chỉ số', 'Giá trị'],
        rows: [
          ['Trung bình', Number(mean.toFixed(2))],
          ['Trung vị', median],
        ],
      });
      const scene = createStatsSceneBuilder({width: 480, height: 280, theme: 'cinema-dark'})
        .setViewport({x: [0, 5], y: [0, 12]})
        .addRect({id: 'mean', x: 1, y: 0, width: 1, height: mean})
        .addRect({id: 'med', x: 3, y: 0, width: 1, height: median})
        .build();
      return {engine: 'faststats', scene: scene as never, table, metrics: {mean}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const proj = solveProjectileMotion({v0: 25, angleDeg: 45, gravity: 10});
      const scene = buildProjectileScene(proj, {width: 480, height: 280, theme: 'cinema-dark'});
      return {engine: 'fastmechanicdynamics', scene: scene as never, metrics: {range: proj.range}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const carnot = createCarnotCycle('carnot_rm', {Th: 600, Tc: 300, V1: 0.005, V2: 0.01});
      const sol = solveThermoCycle(carnot);
      const scene = buildPVDiagramScene(carnot, {width: 480, height: 280, theme: 'cinema-dark'});
      return {engine: 'fastthermodynamics', scene: scene as never, metrics: {efficiency: sol.efficiency}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const wave = analyzeEmWave(createEmWave('em_rm', {frequency: 1e8, electricAmplitude: 50}));
      const scene = buildEmWaveScene(wave, {width: 480, height: 280, theme: 'cinema-dark'});
      return {engine: 'fastelectromagnetics', scene: scene as never, metrics: {wavelength: wave.wavelength}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const bohr = computeBohrState(createAtomBohr('H2', {atomicNumberZ: 1, levelN: 2}));
      const scene = buildBohrEnergyScene({atomicNumberZ: 1, maxLevelN: 5, theme: 'cinema-dark'});
      return {engine: 'fastnuclearquantum', scene: scene as never, metrics: {energyEv: bohr.energyEv}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const cfg = computeElectronConfiguration(12);
      const props = adaptBohrConfigToProps(cfg);
      const scene = buildBohrAtomScene(12, {theme: 'cinema-dark'});
      return {
        engine: 'fastgeneralchemistry',
        scene: scene as never,
        domainBlock: {domain: 'chemistry', component: 'BohrAtomView', data: props as unknown as Record<string, unknown>},
        metrics: {symbol: cfg.symbol},
      };
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const complex = createCoordinationComplex('cu_rm', {
        formula: '[Cu(NH3)4(H2O)2]2+',
        centralMetal: 'Cu',
        oxidationState: 2,
        ligands: [{formula: 'NH3', count: 4}, {formula: 'H2O', count: 2}],
        geometry: 'octahedral',
        color: 'Xanh thẫm',
      });
      const analyzed = analyzeCoordinationComplex(complex);
      const scene = buildComplexGeometryScene(complex, {theme: 'cinema-dark'});
      return {engine: 'fastinorganicchemistry', scene: scene as never, metrics: {geometry: analyzed.geometry}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const mol = createPresetMolecule('org_rm', 'ethyl-acetate');
      const scene = buildMoleculeScene(mol, {theme: 'cinema-dark'});
      return {engine: 'fastorganicchemistry', scene: scene as never, metrics: {iupacName: mol.iupacName}};
    }),
    safeRunFastCompute<ComputeResultEnvelope>(() => {
      const complex = createAppliedComplex('fe_rm', {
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
      const scene = buildCrystalFieldScene(cft, {theme: 'cinema-dark'});
      return {engine: 'fastappliedchemistry', scene: scene as never, metrics: {spinState: cft.spinState}};
    }),
  ];

  return results.map((r) => {
    if (!r.ok) throw r.error;
    return r.data;
  });
}

export const FastComputeShowcase: React.FC = () => {
  try {
    const envelopes = buildFastComputeShowcaseEnvelopes();
    return (
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
        {envelopes.map((env) => (
          <div key={env.engine}>
            {env.scene ? <FastSceneView scene={env.scene} /> : null}
            {env.table ? <FastTableView data={env.table} compact /> : null}
          </div>
        ))}
      </div>
    );
  } catch (err) {
    return <FastComputeErrorBox error={err} />;
  }
};
