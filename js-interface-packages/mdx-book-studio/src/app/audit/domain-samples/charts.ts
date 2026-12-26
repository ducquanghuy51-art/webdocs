export const CHARTS_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  BoxPlotView: {
    xLabel: "Lớp",
    yLabel: "Điểm kiểm tra (thang điểm 10)",
    groups: [
      { label: "Lớp A", min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 },
      { label: "Lớp B", min: 3, q1: 5.5, median: 7, q3: 8, max: 9.5 },
    ],
  },
  HistogramView: {
    xLabel: "Thời gian tự học (giờ/tuần)",
    yLabel: "Tần số (học sinh)",
    bins: [{ from: 0, to: 2, count: 3 }, { from: 2, to: 4, count: 8 }, { from: 4, to: 6, count: 14 }, { from: 6, to: 8, count: 9 }],
  },
  ScatterRegressionView: {
    xLabel: "Thời gian t (s)",
    yLabel: "Quãng đường s (m)",
    points: [{ x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 8.0 }],
    slope: 2,
    intercept: 0.05,
    rSquared: 0.998,
  },
  BarChartView: { xLabel: "Quý", yLabel: "Doanh thu (tỷ đồng)", bars: [{ label: "Q1", value: 42 }, { label: "Q2", value: 68 }, { label: "Q3", value: 55 }] },
  LineChartView: {
    series: [{ label: "y(t)", points: [{ x: 0, y: 1 }, { x: 1, y: 2.5 }, { x: 2, y: 4.1 }, { x: 3, y: 6.2 }] }],
  },
  ConfidenceIntervalPlotView: {
    referenceValue: 0,
    intervals: [
      { label: "Nhóm A", estimate: 1.2, lower: 0.4, upper: 2.0 },
      { label: "Nhóm B", estimate: -0.3, lower: -1.1, upper: 0.5 },
    ],
  },
  HypothesisTestStageView: { h0: "μ = 0", h1: "μ ≠ 0", statisticValue: 2.3, criticalValue: 1.96, pValue: 0.021 },
  DiscretePMFChartView: {
    highlightKs: [2],
    showCumulative: true,
    points: [{ k: 0, probability: 0.1 }, { k: 1, probability: 0.3 }, { k: 2, probability: 0.4 }, { k: 3, probability: 0.2 }],
  },
  SummaryStatsPanelView: {
    divisor: "n-1", stats: [{ label: "n", value: 30 }, { label: "Trung bình", value: 4.25 }, { label: "Độ lệch chuẩn", value: 1.2 }],
  },
  ContingencyTableView: { rowLabels: ["Nam", "Nữ"], columnLabels: ["Đạt", "Chưa đạt"], counts: [[30, 10], [25, 15]] },
  HeatmapMatrixView: { rowLabels: ["Chiều cao", "Cân nặng", "Thời gian chạy"], columnLabels: ["Chiều cao", "Cân nặng", "Thời gian chạy"], values: [[1, 0.78, -0.35], [0.78, 1, -0.18], [-0.35, -0.18, 1]], min: -1, max: 1 },
  RadarChartView: { axes: ["Tốc độ", "Độ chính xác", "Bộ nhớ", "Ổn định", "Mở rộng"], series: [{ label: "Thuật toán A", values: [88, 92, 74, 90, 82] }, { label: "Thuật toán B", values: [72, 80, 91, 78, 86] }], maxValue: 100 },
  PieDonutChartView: { slices: [{ label: "Toán", value: 42 }, { label: "Vật lý", value: 28 }, { label: "Hóa học", value: 18 }, { label: "Tin học", value: 12 }], centerLabel: "100%" },
};
