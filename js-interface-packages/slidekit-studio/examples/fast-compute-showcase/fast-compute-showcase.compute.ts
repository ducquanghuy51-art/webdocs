import {
  safeRunFastCompute,
  type ComputeResultEnvelope,
  type FastTableData,
} from '@webdocs/scene-renderer';
import { adaptBohrConfigToProps, adaptStatsTableToProps } from '@webdocs/domain-visuals/adapters';
import { buildVariationModel } from 'fastcalc';
import { createSceneBuilder as createCalcSceneBuilder } from 'fastcalc/ir';
import { renderSvg as renderCalcSvg } from 'fastcalc/svg';
import { createPoint, createTriangle, createTriangleCenter } from 'fastgeo';
import { createSceneBuilder as createGeoSceneBuilder } from 'fastgeo/ir';
import { renderSvg as renderGeoSvg } from 'fastgeo/svg';
import { createGraph, dijkstra } from 'fastgraph';
import { buildScene as buildGraphScene } from 'fastgraph/ir';
import { renderSvg as renderGraphSvg } from 'fastgraph/svg';
import { createRaw, statMean, statMedian, statStdDev } from 'faststats';
import { createSceneBuilder as createStatsSceneBuilder } from 'faststats/ir';
import { renderSvg as renderStatsSvg } from 'faststats/svg';
import { solveProjectileMotion } from 'fastmechanicdynamics';
import { buildProjectileScene } from 'fastmechanicdynamics/ir';
import { renderSvg as renderMechSvg } from 'fastmechanicdynamics/svg';
import { createCarnotCycle, solveThermoCycle } from 'fastthermodynamics';
import { buildPVDiagramScene } from 'fastthermodynamics/ir';
import { renderSvg as renderThermoSvg } from 'fastthermodynamics/svg';
import { analyzeEmWave, createEmWave } from 'fastelectromagnetics';
import { buildEmWaveScene } from 'fastelectromagnetics/ir';
import { renderSvg as renderEmSvg } from 'fastelectromagnetics/svg';
import { computeBohrState, createAtomBohr } from 'fastnuclearquantum';
import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';
import { renderSvg as renderNuclearSvg } from 'fastnuclearquantum/svg';
import { computeElectronConfiguration } from 'fastgeneralchemistry';
import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';
import { renderSvg as renderGenChemSvg } from 'fastgeneralchemistry/svg';
import { analyzeCoordinationComplex, createCoordinationComplex } from 'fastinorganicchemistry';
import { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';
import { renderSvg as renderInorgSvg } from 'fastinorganicchemistry/svg';
import { createPresetMolecule } from 'fastorganicchemistry';
import { buildMoleculeScene } from 'fastorganicchemistry/ir';
import { renderSvg as renderOrgSvg } from 'fastorganicchemistry/svg';
import {
  analyzeComplexCFT,
  createCoordinationComplex as createAppliedComplex,
} from 'fastappliedchemistry';
import { buildCrystalFieldScene } from 'fastappliedchemistry/ir';
import { renderSvg as renderAppliedSvg } from 'fastappliedchemistry/svg';

export function computeFastComputeShowcaseEnvelopes(): ComputeResultEnvelope[] {
  // 1. fastcalc
  const calcRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const model = buildVariationModel((x: number) => x * x - 4, [-3, 3]);
    const scene = createCalcSceneBuilder({ width: 480, height: 280, theme: 'sgk-vietnam' })
      .setViewport({ x: [-3, 3], y: [-5, 5] })
      .addLine({ id: 'axis-x', from: [-3, 0], to: [3, 0] })
      .addLine({ id: 'axis-y', from: [0, -5], to: [0, 5] })
      .addPolyline({
        id: 'parabola',
        points: Array.from({ length: 61 }, (_, i): [number, number] => [-3 + i / 10, (-3 + i / 10) ** 2 - 4]),
      })
      .build();
    return {
      engine: 'fastcalc',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderCalcSvg(scene, { background: null }),
      metrics: { columns: model.columns.length },
    };
  });

  // 2. fastgeo
  const geoRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const pA = createPoint('A', 0, 0);
    const pB = createPoint('B', 4, 0);
    const pC = createPoint('C', 1, 3);
    const tri = createTriangle('ABC', pA, pB, pC);
    const centroid = createTriangleCenter('G', tri, 'centroid');
    const scene = createGeoSceneBuilder({ width: 480, height: 280, theme: 'sgk-vietnam' })
      .setViewport({ x: [-1, 5], y: [-1, 4] })
      .addPolyline({ id: 'tri', points: [[0, 0], [4, 0], [1, 3]], closed: true })
      .addCircle({ id: 'G', center: [centroid.x, centroid.y], radiusPx: 5 })
      .build();
    return {
      engine: 'fastgeo',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderGeoSvg(scene, { background: null }),
      metrics: { centroidX: Number(centroid.x.toFixed(2)) },
    };
  });

  // 3. fastgraph
  const graphRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const g = createGraph('G_showcase', {
      vertices: ['A', 'B', 'D', 'C'],
      edges: ['A--B/2', 'B--D/3', 'A--C/4', 'C--D/2'],
    });
    const shortest = dijkstra(g, 'A', 'D');
    const scene = buildGraphScene(g, { theme: 'sgk-vietnam', title: 'Dijkstra' });
    return {
      engine: 'fastgraph',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderGraphSvg(scene, { background: null }),
      metrics: { distance: shortest.distance },
    };
  });

  // 4. faststats
  const statsRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const ds = createRaw([5, 6, 7, 7, 8, 8, 9, 10]);
    const mean = statMean(ds);
    const median = statMedian(ds);
    const sd = statStdDev(ds);
    const table: FastTableData = adaptStatsTableToProps(
      {
        headers: ['Chỉ số', 'Giá trị'],
        rows: [
          ['Trung bình', Number(mean.toFixed(2))],
          ['Trung vị', median],
          ['Độ lệch chuẩn', Number(sd.toFixed(2))],
        ],
      },
      'Thống kê mẫu faststats',
    );
    const scene = createStatsSceneBuilder({ width: 480, height: 280, theme: 'sgk-vietnam' })
      .setViewport({ x: [0, 5], y: [0, 12] })
      .addRect({ id: 'mean', x: 1, y: 0, width: 1, height: mean })
      .addRect({ id: 'med', x: 3, y: 0, width: 1, height: median })
      .build();
    return {
      engine: 'faststats',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      table,
      svg: renderStatsSvg(scene, { background: null }),
      metrics: { mean: Number(mean.toFixed(2)) },
    };
  });

  // 5. fastmechanicdynamics
  const mechRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const proj = solveProjectileMotion({ v0: 25, angleDeg: 45, gravity: 10 });
    const scene = buildProjectileScene(proj, { width: 480, height: 280, theme: 'sgk-vietnam' });
    return {
      engine: 'fastmechanicdynamics',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderMechSvg(scene, { background: null }),
      metrics: { range: Number(proj.range.toFixed(2)) },
    };
  });

  // 6. fastthermodynamics
  const thermoRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const carnot = createCarnotCycle('carnot_sc', { Th: 600, Tc: 300, V1: 0.005, V2: 0.01 });
    const sol = solveThermoCycle(carnot);
    const scene = buildPVDiagramScene(carnot, { width: 480, height: 280, theme: 'sgk-vietnam' });
    return {
      engine: 'fastthermodynamics',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderThermoSvg(scene, { background: null }),
      metrics: { efficiency: Number(sol.efficiency.toFixed(3)) },
    };
  });

  // 7. fastelectromagnetics
  const emRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const wave = analyzeEmWave(createEmWave('em_sc', { frequency: 1e8, electricAmplitude: 50 }));
    const scene = buildEmWaveScene(wave, { width: 480, height: 280, theme: 'sgk-vietnam' });
    return {
      engine: 'fastelectromagnetics',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderEmSvg(scene, { background: null }),
      metrics: { wavelengthM: Number(wave.wavelength.toFixed(2)) },
    };
  });

  // 8. fastnuclearquantum
  const nucRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const bohr = computeBohrState(createAtomBohr('H2', { atomicNumberZ: 1, levelN: 2 }));
    const scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' });
    return {
      engine: 'fastnuclearquantum',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderNuclearSvg(scene, { background: null }),
      metrics: { energyEv: Number(bohr.energyEv.toFixed(2)) },
    };
  });

  // 9. fastgeneralchemistry
  const genChemRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const cfg = computeElectronConfiguration(12);
    const props = adaptBohrConfigToProps(cfg);
    const scene = buildBohrAtomScene(12, { theme: 'sgk-vietnam' });
    return {
      engine: 'fastgeneralchemistry',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      domainBlock: {
        domain: 'chemistry',
        component: 'BohrAtomView',
        data: props as unknown as Record<string, unknown>,
      },
      svg: renderGenChemSvg(scene, { themeId: 'sgk-vietnam', background: null }),
      metrics: { symbol: cfg.symbol },
    };
  });

  // 10. fastinorganicchemistry
  const inorgRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const complex = createCoordinationComplex('cu_sc', {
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
    return {
      engine: 'fastinorganicchemistry',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderInorgSvg(scene, { themeId: 'sgk-vietnam', background: null }),
      metrics: { geometry: analyzed.geometry },
    };
  });

  // 11. fastorganicchemistry
  const orgRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const mol = createPresetMolecule('org_sc', 'ethyl-acetate');
    const scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });
    return {
      engine: 'fastorganicchemistry',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderOrgSvg(scene, { themeId: 'sgk-vietnam', background: null }),
      metrics: { iupacName: mol.iupacName },
    };
  });

  // 12. fastappliedchemistry
  const appRes = safeRunFastCompute<ComputeResultEnvelope>(() => {
    const complex = createAppliedComplex('fe_sc', {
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
    return {
      engine: 'fastappliedchemistry',
      scene: scene as unknown as ComputeResultEnvelope['scene'],
      svg: renderAppliedSvg(scene, { themeId: 'sgk-vietnam', background: null }),
      metrics: { spinState: cft.spinState },
    };
  });

  return [
    calcRes,
    geoRes,
    graphRes,
    statsRes,
    mechRes,
    thermoRes,
    emRes,
    nucRes,
    genChemRes,
    inorgRes,
    orgRes,
    appRes,
  ].map((res) => {
    if (!res.ok) throw res.error;
    return res.data;
  });
}
