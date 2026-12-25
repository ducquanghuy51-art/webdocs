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
    points: [
      { volumeMl: 0, ph: 1.0 },
      { volumeMl: 12.5, ph: 2.2 },
      { volumeMl: 25.0, ph: 7.0 },
      { volumeMl: 35.0, ph: 12.0 },
    ],
    equivalencePoint: { volumeMl: 25.0, ph: 7.0 },
  },
  ElectrochemicalCellView: { anodeLabel: "Zn | Zn²⁺", cathodeLabel: "Cu²⁺ | Cu", cellPotentialV: 1.1 },
  PhaseDiagramPTView: {
    substance: "H₂O",
    triplePoint: { t: 0.35, p: 0.2 },
    criticalPoint: { t: 0.85, p: 0.75 },
    state: { t: 0.6, p: 0.5, label: "Lỏng" },
  },
  ReactionKineticsPlotView: {
    order: 1,
    halfLife: 3,
    series: [{ label: "[A]", points: [{ time: 0, concentration: 1 }, { time: 3, concentration: 0.5 }, { time: 6, concentration: 0.25 }] }],
  },
};
