export const MATH_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  VariationTableView: {
    xValues: ["-∞", "-1", "1", "+∞"],
    derivativeSigns: ["+", "0", "-", "0", "+"],
    yValues: ["-∞", "2", "-2", "+∞"],
  },
  SignTableView: {
    xValues: ["-∞", "1", "3", "+∞"],
    rows: [
      { label: "x - 1", signs: ["-", "0", "+", "+", "+"] },
      { label: "x - 3", signs: ["-", "-", "-", "0", "+"] },
      { label: "f(x)", signs: ["+", "0", "-", "0", "+"], role: "result" },
    ],
  },
  NumberLineView: {
    min: -5,
    max: 5,
    intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false, label: "[-2; 3)" }],
  },
  CoordinatePlaneView: {
    xMin: -3,
    xMax: 3,
    yMin: -1,
    yMax: 5,
    curves: [{ kind: "curve", label: "y = x²", expression: "x^2" }],
  },
  GeometryCanvasView: {
    points: [
      { id: "A", x: 0, y: 0, label: "A" },
      { id: "B", x: 4, y: 0, label: "B" },
      { id: "C", x: 2, y: 3, label: "C" },
    ],
    segments: [{ from: "A", to: "B" }, { from: "B", to: "C" }, { from: "C", to: "A" }],
  },
  GraphCanvasView: {
    nodes: [
      { id: "S", label: "S", x: 100, y: 120 },
      { id: "M", label: "M", x: 260, y: 60 },
      { id: "T", label: "T", x: 420, y: 120 },
    ],
    edges: [{ from: "S", to: "M", weight: "2" }, { from: "M", to: "T", weight: "3" }, { from: "S", to: "T", weight: "9" }],
  },
  UnitCircleView: { angleDeg: 120, showSin: true, showCos: true, showTan: true },
  RiemannSumView: { fn: (x: number) => x * x, a: 0, b: 2, n: 6, rule: "midpoint", exactValue: 8 / 3 },
  StepDerivationBoardView: {
    steps: [
      { expression: "2x + 3 = 7", reason: "Phương trình ban đầu" },
      { expression: "2x = 4", reason: "Trừ 3 hai vế" },
      { expression: "x = 2", reason: "Chia 2 hai vế" },
    ],
  },
  VectorField2DView: { field: (x: number, y: number) => [-y, x] as const, density: 9 },
  ProbabilityTreeView: { root: { id: "root", label: "Ω", children: [{ id: "A", label: "A", probability: "0.6", children: [{ id: "AB", label: "B", outcome: "P(A∩B)=0.42", probability: "0.7", emphasis: true }, { id: "ABc", label: "B̄", outcome: "P(A∩B̄)=0.18", probability: "0.3" }] }, { id: "Ac", label: "Ā", probability: "0.4", children: [{ id: "AcB", label: "B", outcome: "P(Ā∩B)=0.08", probability: "0.2" }, { id: "AcBc", label: "B̄", outcome: "P(Ā∩B̄)=0.32", probability: "0.8" }] }] } },
  VennProbabilityView: { sets: [{ label: "A", value: "P(A)=0.5" }, { label: "B", value: "P(B)=0.4" }], intersectionLabel: "P(A∩B)=0.15" },
};
