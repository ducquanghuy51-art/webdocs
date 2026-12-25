import React from 'react';
import {VideoStageLayout} from '@lib/video';
import {
  OrgChemMoleculeDiagram,
  GenChemBohrAtom,
  ChemReactionEquation,
  ChemEnergyProfile,
  ChemBeakerVessel,
  OrgChemStructureBuilder,
  GenChemOrbitalDiagram,
  GenChemPeriodicTable,
  ChemTitrationBench,
  AppChemElectrochemicalCell,
  ChemPhaseDiagramPT,
  ChemReactionKineticsView,
  ChemEquilibriumShiftLab,
  ChemSpectrumAnalyzer,
  InorgChemCrystalLattice3D,
  ChemHessCycleDiagram,
  ChemLabApparatus,
} from '@lib/chemistry';

export const MoleculeDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <OrgChemMoleculeDiagram
      width={900}
      height={600}
      atomRadius={42}
      atoms={[
        {id: 'c1',
  symbol: 'H_3C',
  rawLatex: true,
  x: 210,
  y: 300},
  {id: 'c2',
  symbol: 'CH',
  rawLatex: true,
  x: 450,
  y: 300,
  color: '#38bdf8',
  highlight: true},
  {id: 'c3',
  symbol: 'CH_2',
  rawLatex: true,
  x: 690,
  y: 300,
  color: '#38bdf8',
  highlight: true},
  ]}
      bonds={[
        {from: 'c1',
  to: 'c2',
  order: 1},
  {from: 'c2',
  to: 'c3',
  order: 2},
  ]}
    />
  </VideoStageLayout>
);

export const BohrAtomDemo: React.FC = () => (
  <VideoStageLayout>
    <GenChemBohrAtom
      symbol="Na"
      protons={11}
      shells={[2,
  8,
  1]}
      highlightValenceShell
      ionCharge={1}
      size={640}
    />
  </VideoStageLayout>
);

export const ReactionEquationDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemReactionEquation
      reactants={[
        {coeff: '2',
  latex: '\\text{H}_2',
  state: 'g'},
  {latex: '\\text{O}_2',
  state: 'g'},
  ]}
      products={[{coeff: '2',
  latex: '\\text{H}_2\\text{O}',
  state: 'l'}]}
      conditionLatex="t^\circ"
      enthalpyLatex="\Delta_r H^\circ_{298} = -571.6\text{ kJ}"
      showBalancing
      fontSize={58}
    />
  </VideoStageLayout>
);

export const EnergyProfileDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemEnergyProfile
      reactantEnergy={65}
      activationPeak={145}
      catalystActivationPeak={112}
      productEnergy={28}
      width={960}
      height={640}
    />
  </VideoStageLayout>
);

export const BeakerVesselDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemBeakerVessel
      fillLevel={0.68}
      startColor="#38bdf8"
      endColor="#10b981"
      colorTransitionFrames={[20,
  70]}
      effervescence
      electrodeStrip={{label: '\\text{Fe}',
  color: '#94a3b8',
  coatingColor: '#d97706'}}
      labelLatex="\text{Fe} + \text{CuSO}_4 \rightarrow \text{FeSO}_4 + \text{Cu}"
      width={420}
      height={460}
    />
  </VideoStageLayout>
);

export const OrganicStructureBuilderDemo: React.FC = () => (
  <VideoStageLayout>
    <OrgChemStructureBuilder
      template="benzene"
      showNumbering
      substituents={[
        {position: 1,
  groupLatex: 'OH',
  highlight: true},
  {position: 2,
  groupLatex: 'NO_2'},
  {position: 4,
  groupLatex: 'NO_2'},
  {position: 6,
  groupLatex: 'NO_2'},
  ]}
    />
  </VideoStageLayout>
);

export const OrbitalDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <GenChemOrbitalDiagram mode="both" aoShape="pz" showRulesCheck />
  </VideoStageLayout>
);

export const PeriodicTableHighlightDemo: React.FC = () => (
  <VideoStageLayout>
    <GenChemPeriodicTable
      mode="compact"
      zoomAtomicNumber={11}
      trendOverlay="electronegativity"
      highlightElements={[
        {z: 11,
  badge: 'IA'},
  {z: 17,
  badge: 'VIIA'},
  ]}
    />
  </VideoStageLayout>
);

export const TitrationBenchDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemTitrationBench
      mode="weak-acid-strong-base"
      analyteFormula="\text{CH}_3\text{COOH}"
      indicator="phenolphthalein"
      pKa={4.76}
    />
  </VideoStageLayout>
);

export const ElectrochemicalCellDemo: React.FC = () => (
  <VideoStageLayout>
    <AppChemElectrochemicalCell
      cellType="galvanic"
      anode={{metal: 'Zn',
  ion: 'Zn^{2+}',
  standardPotential: -0.76}}
      cathode={{metal: 'Cu',
  ion: 'Cu^{2+}',
  standardPotential: 0.34}}
      showElectronFlow
      showVoltmeter
    />
  </VideoStageLayout>
);

export const PhaseDiagramPTDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemPhaseDiagramPT
      substance="H2O"
      showRegions
      showSpecialPoints
      stateTrajectory={[
        {p: 0.004,
  t: 260,
  label: 'A'},
  {p: 1.0,
  t: 273,
  label: 'B'},
  {p: 1.0,
  t: 373,
  label: 'C'},
  ]}
      animateTracer
    />
  </VideoStageLayout>
);

export const ReactionKineticsViewDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemReactionKineticsView
      temperatureK={480}
      compareTemperatureK={300}
      activationEnergyKJ={50}
      catalystActivationKJ={36}
    />
  </VideoStageLayout>
);

export const EquilibriumShiftLabDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemEquilibriumShiftLab
      enthalpySign="exothermic"
      disturbance="add-reactant"
      disturbanceTimeSec={2.0}
    />
  </VideoStageLayout>
);

export const SpectrumAnalyzerDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemSpectrumAnalyzer
      mode="ir"
      titleLatex="\text{Phổ IR: Ethanol (CH}_3\text{CH}_2\text{OH)}"
      peaks={[
        {position: 3340,
  intensity: 78,
  width: 240,
  labelLatex: '\text{O-H}\, (3340)', highlight: true}, {position: 2970, intensity: 64, width: 70, labelLatex: '\text{C-H}\, (2970)'}, {position: 1055, intensity: 82, width: 55, labelLatex: '\text{C-O}\, (1055)'}, ]}
    />
  </VideoStageLayout>
);

export const CrystalLattice3DDemo: React.FC = () => (
  <VideoStageLayout>
    <InorgChemCrystalLattice3D
      latticeType="nacl"
      highlightUnitSlice
      showPackingInfo
      atomRadiiMode="ball-and-stick"
    />
  </VideoStageLayout>
);

export const HessCycleDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemHessCycleDiagram variant="born-haber" highlightRoute="auto" />
  </VideoStageLayout>
);

export const LabApparatusDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemLabApparatus preset="distillation" showFlowArrows />
  </VideoStageLayout>
);
