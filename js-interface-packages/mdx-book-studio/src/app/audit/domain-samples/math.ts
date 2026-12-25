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
    intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false, label: "[-2, 3)" }],
  },
  CoordinatePlaneView: {
    xMin: -3,
    xMax: 3,
    yMin: -1,
    yMax: 5,
    curves: [{ label: "y = x²", points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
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
};
