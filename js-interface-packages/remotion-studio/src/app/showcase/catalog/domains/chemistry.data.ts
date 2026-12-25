import type {RawShowcaseItem} from '../../types';

const demos = () => import('./chemistry.demos');

export const DOMAINS_CHEMISTRY_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'chemistry-molecule-diagram',
    order: 1640,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'OrgChemMoleculeDiagram',
  filePath: 'src/lib/domains/chemistry/fastorganicchemistry/OrgChemMoleculeDiagram.tsx',
  summary: '2D structural formula with single/double/triple bonds, masked atom badges, and LaTeX symbols.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.MoleculeDiagramDemo),
  usageCode: `import {OrgChemMoleculeDiagram} from '@lib/chemistry';

export const Example = () => (
  <OrgChemMoleculeDiagram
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
  highlight: true},
  {id: 'c3',
  symbol: 'CH_2',
  rawLatex: true,
  x: 690,
  y: 300,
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
);`,
  props: [
      {name: 'atoms',
  type: 'MoleculeAtom[]',
  defaultValue: 'required',
  description: 'List of atoms/groups; set rawLatex: true for subscripts like CH_3 or NH_4^+.'},
  {name: 'bonds',
  type: 'MoleculeBond[]',
  defaultValue: 'required',
  description: 'Connections with bond order 1, 2, or 3.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '4',
  description: 'Frame offset between sequential atom/bond reveals.'},
  ],
  },
  {
    id: 'chemistry-bohr-atom',
    order: 1650,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'GenChemBohrAtom',
  filePath: 'src/lib/domains/chemistry/fastgeneralchemistry/GenChemBohrAtom.tsx',
  summary: 'Concentric electron shell diagram with deterministic orbital rotation and LaTeX nucleus.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.BohrAtomDemo),
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  GenChemBohrAtom} from '@lib/chemistry';

export const Example = () => (
  <VideoStageLayout>
    <GenChemBohrAtom symbol="Na" protons={11} shells={[2,
  8,
  1]} size={640} />
  </VideoStageLayout>
);`,
  props: [
      {name: 'symbol',
  type: 'string',
  defaultValue: 'required',
  description: 'Element symbol rendered in nucleus.'},
  {name: 'protons',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional proton count p^+ below symbol.'},
  {name: 'shells',
  type: 'number[]',
  defaultValue: 'required',
  description: 'Electron count per concentric shell.'},
  {name: 'angularSpeed',
  type: 'number',
  defaultValue: '0.85',
  description: 'Base angular speed in rad/s.'},
  ],
  },
  {
    id: 'chemistry-reaction-equation',
    order: 1660,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemReactionEquation',
  filePath: 'src/lib/domains/chemistry/standalone/ChemReactionEquation.tsx',
  summary: 'LaTeX chemical reaction equation with animated balancing coefficients and wiped arrow.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ReactionEquationDemo),
  usageCode: `import {ChemReactionEquation} from '@lib/chemistry';

export const Example = () => (
  <ChemReactionEquation
    reactants={[{coeff: '2',
  latex: '\\\\text{H}_2'},
  {latex: '\\\\text{O}_2'}]}
    products={[{coeff: '2',
  latex: '\\\\text{H}_2\\\\text{O}'}]}
    conditionLatex="\\Delta"
    showBalancing
  />
);`,
  props: [
      {name: 'reactants',
  type: 'ReactionSpecies[]',
  defaultValue: 'required',
  description: 'Left-hand side species with optional coeff and latex.'},
  {name: 'products',
  type: 'ReactionSpecies[]',
  defaultValue: 'required',
  description: 'Right-hand side product species.'},
  {name: 'conditionLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Reaction condition displayed above arrow.'},
  {name: 'showBalancing',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Highlight and spring-scale stoichiometric coefficients.'},
  ],
  },
  {
    id: 'chemistry-energy-profile',
    order: 1670,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemEnergyProfile',
  filePath: 'src/lib/domains/chemistry/standalone/ChemEnergyProfile.tsx',
  summary: 'Reaction coordinate energy curve with Ea activation barrier and Delta H LaTeX annotations.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.EnergyProfileDemo),
  usageCode: `import {ChemEnergyProfile} from '@lib/chemistry';

export const Example = () => (
  <ChemEnergyProfile
    reactantEnergy={65}
    activationPeak={145}
    productEnergy={28}
    width={960}
    height={640}
  />
);`,
  props: [
      {name: 'reactantEnergy',
  type: 'number',
  defaultValue: 'required',
  description: 'Initial energy level of reactants.'},
  {name: 'activationPeak',
  type: 'number',
  defaultValue: 'required',
  description: 'Transition state peak energy.'},
  {name: 'productEnergy',
  type: 'number',
  defaultValue: 'required',
  description: 'Final energy level of products.'},
  {name: 'labels',
  type: '{ yAxis?; xAxis?; reactants?; products? }',
  defaultValue: 'English defaults',
  description: 'Localized UI-font labels rendered via native SVG <text> (supports Vietnamese diacritics).'},
  {name: 'durationFrames',
  type: 'number',
  defaultValue: '45',
  description: 'Curve stroke reveal duration in frames.'},
  ],
  },
  {
    id: 'chemistry-beaker-vessel',
    order: 1680,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemBeakerVessel',
  filePath: 'src/lib/domains/chemistry/standalone/ChemBeakerVessel.tsx',
  summary: 'Clipped SVG glass beaker simulating solution color transitions via interpolateColors.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.BeakerVesselDemo),
  usageCode: `import {ChemBeakerVessel} from '@lib/chemistry';

export const Example = () => (
  <ChemBeakerVessel
    fillLevel={0.68}
    startColor="#38bdf8"
    endColor="#ec4899"
    colorTransitionFrames={[20,
  70]}
    labelLatex="\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}"
  />
);`,
  props: [
      {name: 'fillLevel',
  type: 'number',
  defaultValue: '0.65',
  description: 'Liquid fill ratio between 0.08 and 0.92.'},
  {name: 'startColor / endColor',
  type: 'string',
  defaultValue: "'#38bdf8' / '#ec4899'",
  description: 'Initial and final solution color interpolated over frames.'},
  {name: 'effervescence / precipitate / heating',
  type: 'boolean / object',
  defaultValue: 'false',
  description: 'Deterministic rising gas bubbles, settling bottom precipitate layer, and burner flame.'},
  {name: 'electrodeStrip',
  type: '{ label?; color?; coatingColor? }',
  defaultValue: 'undefined',
  description: 'Dipped metal strip accumulating surface plating during reaction.'},
  ],
  },
  {
    id: 'chemistry-organic-structure-builder',
    order: 1690,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'OrgChemStructureBuilder',
  filePath: 'src/lib/domains/chemistry/fastorganicchemistry/OrgChemStructureBuilder.tsx',
  summary: 'Automated 2D organic structure builder generating benzene, naphthalene, cycloalkanes, and zig-zag skeletal chains with outward substituents and IUPAC numbering.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.OrganicStructureBuilderDemo),
  usageCode: `import {OrgChemStructureBuilder} from '@lib/chemistry';

export const Example = () => (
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
);`,
  props: [
      {name: 'template',
  type: "'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain'",
  defaultValue: "'benzene'",
  description: 'Backbone ring or carbon chain geometry preset.'},
  {name: 'substituents',
  type: 'OrganicSubstituent[]',
  defaultValue: '[]',
  description: 'Substituents attached at 1-based vertex positions with optional wedge/dash stereo.'},
  {name: 'doubleBonds / tripleBonds',
  type: 'number[]',
  defaultValue: '[]',
  description: '1-based edge indices to render as multiple bonds.'},
  {name: 'showNumbering / skeletal',
  type: 'boolean',
  defaultValue: 'false / true',
  description: 'Toggle IUPAC vertex numbers and skeletal implicit carbon style.'},
  ],
  },
  {
    id: 'chemistry-orbital-diagram',
    order: 1700,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'GenChemOrbitalDiagram',
  filePath: 'src/lib/domains/chemistry/fastgeneralchemistry/GenChemOrbitalDiagram.tsx',
  summary: 'Hund-Pauli quantum orbital box diagram paired with 3D s, p, and d atomic orbital wavefunction lobes.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.OrbitalDiagramDemo),
  usageCode: `import {GenChemOrbitalDiagram} from '@lib/chemistry';

export const Example = () => (
  <GenChemOrbitalDiagram mode="both" aoShape="pz" showRulesCheck />
);`,
  props: [
      {name: 'mode',
  type: "'boxes' | 'shapes' | 'both'",
  defaultValue: "'both'",
  description: 'Show spin orbital boxes, 3D AO wavefunction lobes, or both.'},
  {name: 'subshells',
  type: 'OrbitalSubshell[]',
  defaultValue: 'Nitrogen 1s2 2s2 2p3',
  description: 'Subshells with box spin states (empty, up, down, paired).'},
  {name: 'aoShape',
  type: "'s' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2'",
  defaultValue: "'pz'",
  description: '3D atomic orbital wavefunction lobe geometry.'},
  {name: 'showRulesCheck',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display Hund and Pauli rule reminder banner.'},
  ],
  },
  {
    id: 'chemistry-periodic-table-highlight',
    order: 1710,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'GenChemPeriodicTable',
  filePath: 'src/lib/domains/chemistry/fastgeneralchemistry/GenChemPeriodicTable.tsx',
  summary: 'Interactive periodic table explorer highlighting element groups, zoomed atomic properties card, and periodic trends.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PeriodicTableHighlightDemo),
  usageCode: `import {GenChemPeriodicTable} from '@lib/chemistry';

export const Example = () => (
  <GenChemPeriodicTable
    mode="compact"
    zoomAtomicNumber={11}
    trendOverlay="electronegativity"
    highlightElements={[{z: 11,
  badge: 'IA'},
  {z: 17,
  badge: 'VIIA'}]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'compact' | 'full'",
  defaultValue: "'compact'",
  description: 'Compact periods 1-4 for crisp video typography or full table.'},
  {name: 'zoomAtomicNumber',
  type: 'number',
  defaultValue: '11',
  description: 'Element atomic number Z displayed in the detail card.'},
  {name: 'highlightElements',
  type: 'PeriodicHighlightEntry[]',
  defaultValue: '[Na, Cl]',
  description: 'Highlighted elements with optional custom color and group badge.'},
  {name: 'trendOverlay',
  type: "'radius' | 'electronegativity' | 'metallic' | 'none'",
  defaultValue: "'electronegativity'",
  description: 'Directional trend arrows across periods and groups.'},
  ],
  },
  {
    id: 'chemistry-titration-bench',
    order: 1720,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemTitrationBench',
  filePath: 'src/lib/domains/chemistry/standalone/ChemTitrationBench.tsx',
  summary: 'Acid-base titration bench syncing animated burette & indicator color flask with an exact charge-balance pH = f(V) curve and equivalence point.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.TitrationBenchDemo),
  usageCode: `import {ChemTitrationBench} from '@lib/chemistry';

export const Example = () => (
  <ChemTitrationBench
    mode="weak-acid-strong-base"
    analyteFormula="\\text{CH}_3\\text{COOH}"
    indicator="phenolphthalein"
    pKa={4.76}
  />
);`,
  props: [
      {name: 'mode',
  type: "'strong-acid-strong-base' | 'weak-acid-strong-base'",
  defaultValue: "'strong-acid-strong-base'",
  description: 'Exact strong acid or buffered weak acid titration equilibrium solver.'},
  {name: 'indicator',
  type: "'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue'",
  defaultValue: "'phenolphthalein'",
  description: 'pH transition range and flask solution color shift.'},
  {name: 'volumeAddedAt',
  type: 'number | ((t: number) => number)',
  defaultValue: 'animated',
  description: 'Added titrant volume in mL at time t.'},
  {name: 'pKa',
  type: 'number',
  defaultValue: '4.76',
  description: 'Acid dissociation constant pKa used in weak-acid mode.'},
  ],
  },
  {
    id: 'chemistry-electrochemical-cell',
    order: 1730,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'AppChemElectrochemicalCell',
  filePath: 'src/lib/domains/chemistry/fastappliedchemistry/AppChemElectrochemicalCell.tsx',
  summary: 'Dual-mode Galvanic cell (salt bridge, voltmeter, electron stream, electrode plating) and Faraday electrolysis tank with live mass readout.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ElectrochemicalCellDemo),
  usageCode: `import {AppChemElectrochemicalCell} from '@lib/chemistry';

export const Example = () => (
  <AppChemElectrochemicalCell
    cellType="galvanic"
    anode={{metal: 'Zn',
  ion: 'Zn^{2+}',
  standardPotential: -0.76}}
    cathode={{metal: 'Cu',
  ion: 'Cu^{2+}',
  standardPotential: 0.34}}
  />
);`,
  props: [
      {name: 'cellType',
  type: "'galvanic' | 'electrolysis'",
  defaultValue: "'galvanic'",
  description: 'Spontaneous galvanic battery or powered Faraday electrolysis cell.'},
  {name: 'anode / cathode',
  type: 'GalvanicElectrodeConfig',
  defaultValue: 'Zn / Cu',
  description: 'Electrode metal, aqueous ion, and standard reduction potential E0.'},
  {name: 'currentAmps / molarMassA / valenceN',
  type: 'number',
  defaultValue: '5.0 / 64 / 2',
  description: 'Faraday electrolysis parameters computing m = AIt/(nF).'},
  ],
  },
  {
    id: 'chemistry-phase-diagram-pt',
    order: 1740,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemPhaseDiagramPT',
  filePath: 'src/lib/domains/chemistry/standalone/ChemPhaseDiagramPT.tsx',
  summary: 'P-T phase diagram for H2O, CO2, and custom substances with triple/critical points, anomalous melting slope, 1 atm reference, and animated state trajectory.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PhaseDiagramPTDemo),
  usageCode: `import {ChemPhaseDiagramPT} from '@lib/chemistry';

export const Example = () => (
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
);`,
  props: [
      {name: 'substance',
  type: "'H2O' | 'CO2' | 'custom'",
  defaultValue: "'H2O'",
  description: 'Preset thermodynamic phase boundaries (negative vs positive melting slope).'},
  {name: 'showRegions / showSpecialPoints',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render Solid/Liquid/Gas/Supercritical regions and Triple/Critical points.'},
  {name: 'stateTrajectory',
  type: 'PhaseStatePoint[]',
  defaultValue: 'undefined',
  description: 'Optional (T, p) path traced across phase boundaries.'},
  {name: 'animateTracer',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Animate state tracer dot along stateTrajectory.'},
  {name: 'cyclePeriodSec',
  type: 'number',
  defaultValue: '4',
  description: 'Tracer sweep period in physical seconds (replaces deprecated cyclePeriodSeconds).'},
  ],
  },
  {
    id: 'chemistry-reaction-kinetics-view',
    order: 1750,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemReactionKineticsView',
  filePath: 'src/lib/domains/chemistry/standalone/ChemReactionKineticsView.tsx',
  summary: 'Deterministic 2D particle collision chamber paired with a two-temperature Maxwell-Boltzmann energy distribution and Ea / catalyzed Ea tail comparison.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ReactionKineticsViewDemo),
  usageCode: `import {ChemReactionKineticsView} from '@lib/chemistry';

export const Example = () => (
  <ChemReactionKineticsView
    temperatureK={480}
    compareTemperatureK={300}
    activationEnergyKJ={50}
    catalystActivationKJ={36}
  />
);`,
  props: [
      {name: 'temperatureK / compareTemperatureK',
  type: 'number',
  defaultValue: '480 / 300',
  description: 'Active chamber temperature and baseline comparison temperature (K).'},
  {name: 'activationEnergyKJ / catalystActivationKJ',
  type: 'number',
  defaultValue: '50 / undefined',
  description: 'Activation energy threshold Ea and optional catalyzed threshold Ea_prime.'},
  {name: 'particleCount',
  type: 'number',
  defaultValue: '12',
  description: 'Number of A/B reactant particle pairs in the collision box.'},
  {name: 'seed',
  type: 'string',
  defaultValue: "'kinetics-v1'",
  description: 'Deterministic Remotion random seed for particle initial states.'},
  ],
  },
  {
    id: 'chemistry-equilibrium-shift-lab',
    order: 1760,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemEquilibriumShiftLab',
  filePath: 'src/lib/domains/chemistry/standalone/ChemEquilibriumShiftLab.tsx',
  summary: "Le Chatelier equilibrium shift simulator coupling live molar concentration bars with a multi-phase C_M(t) curve showing vertical jumps or thermal kinks at t1.",
  durationInFrames: 150,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.EquilibriumShiftLabDemo),
  usageCode: `import {ChemEquilibriumShiftLab} from '@lib/chemistry';

export const Example = () => (
  <ChemEquilibriumShiftLab
    enthalpySign="exothermic"
    disturbance="add-reactant"
    disturbanceTimeSec={2.0}
  />
);`,
  props: [
      {name: 'disturbance',
  type: "'add-reactant' | 'remove-product' | 'increase-pressure' | 'increase-temp' | 'decrease-temp' | 'catalyst'",
  defaultValue: "'add-reactant'",
  description: 'Perturbation applied at disturbanceTimeSec.'},
  {name: 'enthalpySign',
  type: "'exothermic' | 'endothermic'",
  defaultValue: "'exothermic'",
  description: 'Determines Le Chatelier shift direction under temperature changes.'},
  {name: 'reactants / products',
  type: 'EquilibriumSpeciesConfig[]',
  defaultValue: 'Haber-Bosch N2+3H2 <=> 2NH3',
  description: 'Stoichiometric coefficients and initial molar concentrations.'},
  {name: 'showMoleBars',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display live concentration bars synced to current timeline frame.'},
  ],
  },
  {
    id: 'chemistry-spectrum-analyzer',
    order: 1770,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemSpectrumAnalyzer',
  filePath: 'src/lib/domains/chemistry/standalone/ChemSpectrumAnalyzer.tsx',
  summary: 'Multi-mode spectroscopy analyzer supporting reversed-axis IR transmittance curves, Mass Spectrometry m/z sticks, and visible atomic emission/absorption lines.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.SpectrumAnalyzerDemo),
  usageCode: `import {ChemSpectrumAnalyzer} from '@lib/chemistry';

export const Example = () => (
  <ChemSpectrumAnalyzer
    mode="ir"
    peaks={[
      {position: 3340,
  intensity: 78,
  width: 240,
  labelLatex: '\\\\text{O-H}\\\\,
  (3340)',
  highlight: true},
  {position: 1055,
  intensity: 82,
  width: 55,
  labelLatex: '\\\\text{C-O}\\\\,
  (1055)'},
  ]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'ir' | 'ms' | 'atomic-line'",
  defaultValue: 'required',
  description: 'Infrared (4000-400 cm^-1), Mass Spec (m/z), or visible optical line spectrum.'},
  {name: 'peaks',
  type: 'SpectralPeak[]',
  defaultValue: 'required',
  description: 'Peak positions, intensities (0..100), widths, and LaTeX labels.'},
  {name: 'lineKind',
  type: "'emission' | 'absorption'",
  defaultValue: "'emission'",
  description: 'Bright colored lines on dark strip or dark Fraunhofer lines on rainbow.'},
  {name: 'molecularIonMz',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional m/z value highlighted as the molecular ion [M]+ in MS mode.'},
  ],
  },
  {
    id: 'chemistry-crystal-lattice-3d',
    order: 1780,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'InorgChemCrystalLattice3D',
  filePath: 'src/lib/domains/chemistry/fastinorganicchemistry/InorgChemCrystalLattice3D.tsx',
  summary: '3D crystal unit cell renderer (SC, BCC, FCC, NaCl, Diamond) using Orbit 3D projection, painter depth sorting, slice planes, and crystallographic stats.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CrystalLattice3DDemo),
  usageCode: `import {InorgChemCrystalLattice3D} from '@lib/chemistry';

export const Example = () => (
  <InorgChemCrystalLattice3D
    latticeType="nacl"
    highlightUnitSlice
    showPackingInfo
    atomRadiiMode="ball-and-stick"
  />
);`,
  props: [
      {name: 'latticeType',
  type: "'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond'",
  defaultValue: "'fcc'",
  description: 'Crystal lattice unit cell preset.'},
  {name: 'atomRadiiMode',
  type: "'ball-and-stick' | 'space-filling'",
  defaultValue: "'ball-and-stick'",
  description: 'Render slender ball-and-stick bonds or tangent space-filling spheres.'},
  {name: 'highlightUnitSlice',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Highlight characteristic (110)/(111) plane or coordination polyhedron.'},
  {name: 'showPackingInfo',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display Z, coordination number, packing efficiency, and lattice formula card.'},
  ],
  },
  {
    id: 'chemistry-hess-cycle-diagram',
    order: 1790,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemHessCycleDiagram',
  filePath: 'src/lib/domains/chemistry/standalone/ChemHessCycleDiagram.tsx',
  summary: 'Thermochemical Hess Law and Born-Haber cycle diagram with direct vs indirect enthalpy path tracing and live summation card.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.HessCycleDiagramDemo),
  usageCode: `import {ChemHessCycleDiagram} from '@lib/chemistry';

export const Example = () => (
  <ChemHessCycleDiagram variant="born-haber" highlightRoute="auto" />
);`,
  props: [
      {name: 'variant',
  type: "'hess' | 'born-haber'",
  defaultValue: "'hess'",
  description: 'Standard enthalpy triangle or 5-step NaCl Born-Haber cycle preset.'},
  {name: 'states / steps',
  type: 'HessStateNode[] / HessStepEdge[]',
  defaultValue: 'preset',
  description: 'Optional custom thermochemical states and directed enthalpy steps.'},
  {name: 'highlightRoute',
  type: "'auto' | 'direct' | 'indirect' | 'both'",
  defaultValue: "'auto'",
  description: 'Sequential animation or focused route emphasis.'},
  ],
  },
  {
    id: 'chemistry-lab-apparatus',
    order: 1800,
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemLabApparatus',
  filePath: 'src/lib/domains/chemistry/standalone/ChemLabApparatus.tsx',
  summary: 'Modular laboratory glassware rig supporting distillation (condenser), liquid-liquid separatory funnel extraction, and water/air gas collection.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.LabApparatusDemo),
  usageCode: `import {ChemLabApparatus} from '@lib/chemistry';

export const Example = () => (
  <ChemLabApparatus preset="distillation" showFlowArrows />
);`,
  props: [
      {name: 'preset',
  type: "'distillation' | 'gas-collection' | 'separatory-extraction' | 'custom'",
  defaultValue: "'distillation'",
  description: 'Complete assembled apparatus preset or custom module list.'},
  {name: 'collectionMethod',
  type: "'water-displacement' | 'upward-air' | 'downward-air'",
  defaultValue: "'water-displacement'",
  description: 'Gas jar orientation and collection mechanism.'},
  {name: 'modules',
  type: 'LabModuleSpec[]',
  defaultValue: 'undefined',
  description: 'Custom list of round-flask, condenser, separatory-funnel, delivery-tube, and gas-jar modules.'},
  ],
  },
];
