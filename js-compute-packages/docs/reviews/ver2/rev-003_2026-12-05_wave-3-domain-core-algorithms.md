# Báo cáo Triển khai Thực tế Wave 3 — Lõi Nghiệp vụ & Giải thuật Miền (`*-ver-2`)

> **Mã tài liệu:** `rev-003` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/reviews/ver2/`  
> **Phạm vi:** Triển khai song song 4 luồng **Wave 3 (Nhóm `2a/2b/2c` & `3a/3b/3c` + Serialization/IR mở rộng)** cho cả 4 thư viện `fastcalc-ver-2`, `fastgeo-ver-2`, `fastgraph-ver-2`, `faststats-ver-2`.

---

## 1. Kết quả Tổng quan & Kiểm định Thực thi (Cộng dồn Wave 1 + Wave 2 + Wave 3)

| Thư viện | File `.ts` (`src/`) | `.js` / `node:*` / `eval` (`src/`) | Subpaths `dist/` | `npm run build` (`tsc`) | `npm test` (`node --test`) |
|---|---:|---:|---:|---|---|
| **`fastcalc-ver-2`** | 16 | `0` / `0` / `0` | 8 / 8 | Exit `0` (0 lỗi) | **14 / 14 passed** (0 failed, 0 skipped) |
| **`fastgeo-ver-2`** | 15 | `0` / `0` / `0` | 8 / 8 | Exit `0` (0 lỗi) | **15 / 15 passed** (0 failed, 0 skipped) |
| **`fastgraph-ver-2`** | 15 | `0` / `0` / `0` | 8 / 8 | Exit `0` (0 lỗi) | **18 / 18 passed** (0 failed, 0 skipped) |
| **`faststats-ver-2`** | 15 | `0` / `0` / `0` | 8 / 8 | Exit `0` (0 lỗi) | **17 / 17 passed** (0 failed, 0 skipped) |
| **TỔNG CỘNG** | **61** | **0 / 0 / 0** | **32 / 32** | **4 / 4 Exit `0`** | **64 / 64 passed** |

---

## 2. Chi tiết Triển khai theo Từng Thư viện

### 2.1. `fastcalc-ver-2` (Giải tích, Đường cong giải tích & ODE)
- **`src/internal/parser/index.ts`:** Parser đệ quy thuần tự viết (0 `eval`/`new Function`), hỗ trợ `+ - * / ^`, nhân ẩn, 14 hàm toán học (`sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `exp`, `ln`, `log`, `sqrt`, `abs`, `floor`, `ceil`, `sign`), giới hạn `MAX_EXPRESSION_LENGTH = 512`, `MAX_AST_DEPTH = 32`.
- **`src/core/factories.ts`:** Đủ `8` factory `2a` (`createFunction`, `createPiecewise`, `createParametric`, `createPolar`, `createImplicit`, `createConic`, `createPolyline`, `createSpline`), `4` factory `2b` (`createAccumulation`, `createComposite`, `createTransform`, `derivePiecewiseBranch`), `deriveParams` (`2c`), và `formatNumber` (`6`).
- **`src/compute/index.ts`:** Đủ `7` hàm `3a` + `25` thuật toán `3b` (tích phân, giới hạn, RK4/Euler ODE, Taylor, tiệm cận, tiếp tuyến, cực trị, bảng biến thiên…) hỗ trợ `AbortSignalLike`.
- **`src/serialization/index.ts`:** Bổ sung `buildVariationModel`, `buildSignTable`, `buildPiecewiseTable`.

### 2.2. `fastgeo-ver-2` (Hình học Euclid 2D/3D & Hình học Olympic)
- **`src/core/entities.ts`:** Đủ `10` factory `2a` (`createPoint`..`createSphere`), `10` factory Olympic `2b` gom theo `kind` (`createTriangleCenter`, `createSpecialCircle`, `createTheoremLine`, `createConjugatePoint`, `createPointCoordinates`, `createRealizedTriangle`…), `6` phép biến hình `2c` (`transformGeo`, `translate`, `rotate`, `reflect`, `homothety`, `invert`), và `formatGeo` (`6`).
- **`src/compute/index.ts`:** Đủ `10` hàm `3a` (bao gồm `evalExpr` dùng parser đệ quy an toàn), `7` thuật toán `3b` (`computeBitangents`, `computeLocusSamples`, `computeRadicalAxis`, `computeRadicalCenter`, `computeSweep`, `solveGeo`, `solveOptimization` hỗ trợ `AbortSignalLike`), và `11` vị từ/khẳng định `3c` (`is*`, `checkValue`, `assertRelation` trả `AssertResult`).
- **`src/ir/index.ts` & `src/serialization/index.ts`:** Bổ sung `createProjector3D`, `project3D`, `shapeLayer`, `markLayer`, `labelLayer` và `buildLegend`, `renderLegend`.

### 2.3. `fastgraph-ver-2` (Lý thuyết Đồ thị & Hình học Rời rạc)
- **`src/core/graph.ts`:** `RESERVED_KEYWORDS`, `DisjointSet`, `MinHeap`, `MinstdPrng`; `createGraph` (edge DSL + 7 preset); `createGraphFromPoints`, `createGraphFromPrufer`; `transformGraph`, `toPruferCode`; `BigRatMath`, `computeDeterminant`, `computeCyclotomic`, `getValue`, `readProp`, `formatProp`.
- **`src/compute/index.ts`:** Đủ `17` giải thuật `3b` (`dijkstra`, `floydWarshall`, `solveMST`, `solveEuler`, `solveHamilton`, `solveBipartiteMatching`, `computeMaxFlow`, `colorGraph`, `traverseGraph`, `analyzeGraph`, `analyzeExtremal`, `analyzeTournament`, `analyzeLatticePolygon` Pick, `computeConvexHull`, `computeFarey`, `computeGraphAlgebra`, `solveGridTiling` có `AbortSignalLike`) và `3` hàm kiểm tra `3c` (`checkDegreeSequence`, `checkLandauSequence`, `verifyResultGraph`).
- **`src/serialization/index.ts`:** Bổ sung `renderDegreeTable`, `renderMatrix`, `renderTraceTable`, `renderProofBox`, `explainEuler`, `buildTrueFalseItems`.

### 2.4. `faststats-ver-2` (Thống kê, Xác suất & Hồi quy)
- **`src/core/datasets.ts`:** `DEFAULT_META`, `EPSILON`; `10` factory `2a` phủ đủ 9 `DatasetKind`; `createRV` + `createDistribution` (6 phân phối: `bernoulli`, `binomial`, `discrete-uniform`, `geometric`, `hypergeometric`, `poisson`); `12` phép biến đổi `2c` (bao gồm `convolveRV`); `3` guard `3c` (`isValidDataset`, `isDatasetType`, `isCompatible`) và `formatNumber`.
- **`src/compute/index.ts`:** Đủ `18` hàm `3a` (ổn định số học Welford + parser an toàn `evalMathExpr` + `formatSymbolicSteps`) và `8` hàm suy diễn `3b` (`statOutliers`, `statCovariance`, `statCorrelation`, `statRegression`, `statChiSquare`, `statProb`, `statExpected`, `statGrowth`).
- **`src/ir/index.ts` & `src/serialization/index.ts`:** Bổ sung `chartLayer(ds, kind, viewport, theme)` (8 loại biểu đồ thống kê) và `exportForPlotEngine`.

---

## 3. Checklist Nghiệm thu Wave 3 & Sẵn sàng Wave 4

- [x] Cả 4 gói **100% TypeScript strict**, `0` `.js` trong `src/`, `0` `node:*` trong `src/`, `0` `eval`/`new Function`.
- [x] Mọi payload đầu ra đều qua `deepFreeze`, mọi options đều qua `assertPlainObject` + `rejectUnknownKeys` + `12` mã lỗi chuẩn.
- [x] **64 / 64** tests (Wave 1 + Wave 2 + Wave 3) pass trên cả 4 gói.
- [x] **Sẵn sàng cho Wave 4:** Tích hợp kiểm thử 4 lớp toàn diện, viết lại 100% MWE chuẩn Mục 6 cho `fastcalc`, `fastgeo`, `fastgraph`, `faststats` trong `JSAtlas` và nghiệm thu `atlas:verify` + `atlas:build`.
