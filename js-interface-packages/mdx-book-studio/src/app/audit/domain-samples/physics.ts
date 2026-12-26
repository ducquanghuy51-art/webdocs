export const PHYSICS_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  ForceVectorView: { vectors: [{ label: "F₁", angleDeg: 0, magnitude: 30 }, { label: "F₂", angleDeg: 90, magnitude: 40 }] },
  ElectricCircuitView: {
    elements: [
      { id: "u", kind: "source", label: "U", value: "12V" },
      { id: "r1", kind: "resistor", label: "R₁", value: "4Ω" },
      { id: "r2", kind: "resistor", label: "R₂", value: "2Ω" },
    ],
  },
  EnergyLevelView: {
    levels: [{ label: "n = 1", energyEv: -13.6 }, { label: "n = 2", energyEv: -3.4 }, { label: "n = 3", energyEv: -1.51 }],
  },
  RayOpticsBenchView: { focalLength: 100, objectDistance: 160, objectHeight: 45 },
  ThermoCycleDiagramView: {
    states: [
      { label: "1", volume: 1, pressure: 4 },
      { label: "2", volume: 3, pressure: 4 },
      { label: "3", volume: 3, pressure: 1.5 },
      { label: "4", volume: 1, pressure: 1.5 },
    ],
  },
  WaveInterferenceView: { phaseShift: Math.PI / 2 },
  SpringOscillatorView: { amplitude: 0.1, period: 2 },
  CollisionTrackView: {
    elastic: true,
    bodies: [
      { label: "A", mass: 2, velocityBefore: 3, velocityAfter: 0 },
      { label: "B", mass: 2, velocityBefore: 0, velocityAfter: 3 },
    ],
  },
  PhasorDiagramView: { phasors: [{ label: "U_R", magnitude: 80, angleDeg: 0 }, { label: "U_L", magnitude: 90, angleDeg: 90 }, { label: "U_C", magnitude: 30, angleDeg: -90 }, { label: "U", magnitude: 100, angleDeg: 36.87 }], phaseAngleLabel: "φ = 36,9°" },
  NuclearDecayCurveView: { halfLife: 5.27, initialAmount: 100, unit: "%", timeUnit: "năm", maxHalfLives: 4 },
};
