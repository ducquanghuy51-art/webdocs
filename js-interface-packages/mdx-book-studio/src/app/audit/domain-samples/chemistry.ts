export const CHEMISTRY_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  BohrAtomView: { symbol: "C", atomicNumber: 6, shells: [2, 4] },
  OrbitalBoxView: {
    orbitals: [
      { subshell: "1s", boxes: ["both"] },
      { subshell: "2s", boxes: ["both"] },
      { subshell: "2p", boxes: ["up", "up", "empty"] },
    ],
  },
  EnergyProfileView: { reactantsEnergy: 40, activationEnergy: 85, productsEnergy: 20 },
  PeriodicTableHighlightView: { highlighted: [{ symbol: "C", atomicNumber: 6, group: 14, period: 2 }] },
  MoleculeDiagramView: {
    atoms: [
      { id: "O", element: "O", x: 240, y: 110 },
      { id: "H1", element: "H", x: 157, y: 174.25 },
      { id: "H2", element: "H", x: 323, y: 174.25 },
    ],
    bonds: [{ from: "O", to: "H1", order: 1 }, { from: "O", to: "H2", order: 1 }],
  },
  TitrationBenchView: {
    setup: { kind: "strong-acid-strong-base", analyteVolumeMl: 25, analyteConcentrationM: 0.1, titrantConcentrationM: 0.1 },
  },
  ElectrochemicalCellView: { anodeLabel: "Zn | Zn²⁺", cathodeLabel: "Cu²⁺ | Cu", anodePotentialV: -0.76, cathodePotentialV: 0.34 },
  PhaseDiagramPTView: {
    substance: "H₂O",
    triplePoint: { t: 0.35, p: 0.2 },
    criticalPoint: { t: 0.85, p: 0.75 },
    state: { t: 0.6, p: 0.5, label: "A" },
  },
  ReactionKineticsPlotView: {
    order: 1,
    halfLife: 3,
    series: [{ label: "[A]", points: [{ time: 0, concentration: 1 }, { time: 3, concentration: 0.5 }, { time: 6, concentration: 0.25 }] }],
  },
  HessCycleDiagramView: { states: ["C(s) + O₂(g)", "CO₂(g)", "CO(g) + ½O₂(g)"], steps: [{ from: 0, to: 1, label: "ΔH₁", enthalpy: -393.5, emphasis: true }, { from: 0, to: 2, label: "ΔH₂", enthalpy: -110.5 }, { from: 2, to: 1, label: "ΔH₃", enthalpy: -283 }] },
};
