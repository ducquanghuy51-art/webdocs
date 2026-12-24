# Kế hoạch Xây dựng Nhóm Tương thích `fastcalc` trong `Remotion-Components`

- **Ngày lập:** 2026-12-06
- **Trạng thái:** Đề xuất thực thi (tuân thủ `AGENTS.md` và tiếp nối mô hình của `docs/plans/remotion-components-rebuild-plan.md`)
- **Phạm vi:** `@lib/math` (`src/libs/math/`), `src/adapters/jsCompute.tsx`, `src/showcase/`, `src/examples/`

---

## 1. Bối cảnh & Mục tiêu

Gói `fastcalc` (`fastcalc-ver-2`) đã hoàn thiện 175 runtime symbols bao gồm:
- **Thực thể (Entities):** `FunctionEntity`, `PolynomialEntity`, `ParametricEntity`, `PolarEntity`, `PiecewiseEntity`, `SplineEntity`, `PolylineEntity`, `SequenceEntity`, `IntervalSetEntity`, `AccumulationEntity`.
- **Giải tích & Đại số THPT / ĐH:** `computeDerivative`, `deriveDerivative`, `computeIntegral`, `computeRiemann`, `computeVariationTable`, `buildVariationModel`, `buildSignTable`, `computeAsymptotes`, `computeDomain`, `computeRange`, `computeSpecialPoints`, `computeCurveIntersections`, `solveTangentLines`, `computeSolid`, `computeCrossSectionVolume`, `solveEquation`, `solveInequality`, `computeLinearFeasibleRegion`, `solveLinearProgram2D`, `computeIterativeSequence`, `solveOde`, `solveOdeRk4`, `computeTaylor`, `computeInfiniteSeries`, `computePowerSeries`, `computeFourierSeries`.

Hiện tại trong `Remotion-Components`:
- `src/showcase/subgroups.ts` mới tách `Math & Coordinates` thành `math-fastgeo` (7 component) và `math-unclassified` (28 component).
- Các component giải tích/đại số (`CoordinatePlane`, `AnimatedCurve`, `ShadedArea`, `RiemannSum`, `TangentLine`, `VariationTable`, `SignTable`, `NumberLine`, `CobwebPlot`, `AsymptoteLine`, `HalfPlaneRegion`, `SolidOfRevolution`, `PointMarker`) vẫn chỉ nhận callback `(x: number) => number` hoặc dữ liệu thủ công; ngay cả `FastCalc_01_DaoHamTichPhan_computeDerivative.tsx` vẫn phải viết `(x) => x * x` và hardcode `xDomain`/`yDomain` thay vì truyền thẳng entity của `fastcalc`.

**Mục tiêu:**
1. Tách nhóm **`math-fastcalc` (Giải tích & Đại số Tương thích `fastcalc`)** trong `Math & Coordinates`.
2. Cho phép các component trong nhóm nhận **trực tiếp** entity và kết quả của `fastcalc` qua **structural typing** (giữ `@lib/math` zero-dependency với `fastcalc`, tương thích ngược 100% với callback thuần).
3. Cung cấp **Auto Bounding Box** (`computeMathDomains`) có lọc điểm gián đoạn/tiệm cận đứng, chuẩn hóa adapter trong `src/adapters/jsCompute.tsx`, cập nhật ví dụ `FastCalc_*` và Showcase.

---

## 2. Kế hoạch Thực thi Từng Bước

### Bước 1 — Tái phân nhóm `math-fastcalc` trong Showcase (`src/showcase/`)
- **Mục tiêu:** Tách các component giải tích & đại số tương thích `fastcalc` ra khỏi `math-unclassified`.
- **Công việc:**
  1. Cập nhật `LIBRARY_SUBGROUPS` và `ITEM_SUBGROUP_ID_MAP` trong `src/showcase/subgroups.ts`:
     - Giữ `math-fastgeo`: *Hình học Tương thích `fastgeo`* (7 component).
     - Thêm `math-fastcalc`: ***Giải tích & Đại số Tương thích `fastcalc`*** gồm 13 component:
       `CoordinatePlane`, `AnimatedCurve`, `AsymptoteLine`, `ShadedArea`, `RiemannSum`, `TangentLine`, `PointMarker`, `HalfPlaneRegion`, `CobwebPlot`, `SolidOfRevolution`, `VariationTable`, `SignTable`, `NumberLine`.
     - Cập nhật `math-unclassified`: *Chưa phân loại (Phát triển sau)* giữ các component còn lại (`FormulaReveal`, `StepDerivation`, `TermGrouping`, `VectorArrow`, `UnitCircle`, `Space3D*`, `OxyzAxes`, `Polyhedron3D`, `SpaceSegment`, `SpacePlaneSlice`, `DihedralAngleMarker`, `ModularCircle`, `VennDiagram`, `CombinatorialGrid`, `ProbabilityTree`).
  2. Cập nhật `src/showcase/subgroups.test.ts` kiểm tra toàn bộ item của `math` thuộc đúng 3 subgroup trên và không có subgroup rỗng.
- **Tiêu chí xong:** `npm test` (`subgroups.test.ts`) pass; Sidebar hiển thị 3 nhóm con rõ ràng dưới `Math & Coordinates`.

---

### Bước 2 — Mở rộng Kiểu đầu vào Structural Tương thích `fastcalc` (`src/libs/math/`)
- **Mục tiêu:** Truyền thẳng `FunctionEntity`, `PolynomialEntity`, `ParametricEntity`, `PiecewiseEntity`, `SplineEntity`, `DerivativeResult`, `FourierSeriesResult`, `IntervalSetEntity`, `AsymptotesResult` vào JSX mà không cần viết wrapper thủ công.
- **Công việc:**
  1. Tạo `src/libs/math/fastcalcTypes.ts` (chỉ chứa structural interfaces + pure normalizer, **không** import runtime từ `fastcalc`):
     - `ScalarFnInput = ((x: number) => number) | { readonly evaluate: (x: number) => number; readonly domain?: readonly [number, number]; readonly expr?: string }`
     - `ParametricFnInput = ((t: number) => readonly [number, number]) | { readonly evaluate: (t: number) => readonly [number, number]; readonly range?: readonly [number, number] }`
     - `Point2DInput = readonly [number, number] | { readonly x: number; readonly y: number }`
     - `IntervalSetInput = { readonly intervals: ReadonlyArray<{ readonly start: number; readonly end: number; readonly leftClosed?: boolean; readonly rightClosed?: boolean }> }`
     - `AsymptotesInput = { readonly vertical?: readonly number[]; readonly horizontal?: readonly number[]; readonly oblique?: ReadonlyArray<{ readonly slope: number; readonly intercept: number }> }`
     - Export helpers `normalizeScalarFn`, `normalizeParametricFn`, `normalizePoint2D`.
  2. Cập nhật props các component (giữ tương thích ngược 100%):
     - `AnimatedCurve`: `fn?: ScalarFnInput`, `parametric?: ParametricFnInput`, tự lấy `domain` từ `fn.domain` nếu không truyền `fromX`/`toX`.
     - `ShadedArea`: `fn: ScalarFnInput`, `lowerFn?: ScalarFnInput`.
     - `RiemannSum`: `fn: ScalarFnInput`, bổ sung tùy chọn hiển thị giá trị `exactValue?: number` hoặc `riemannResult?: { readonly value: number }`.
     - `TangentLine`: `fn: ScalarFnInput`, `derivativeFn?: ScalarFnInput` (nhận trực tiếp object `DerivativeResult` từ `computeDerivative`).
     - `SolidOfRevolution`: `fn: ScalarFnInput`, `lowerFn?: ScalarFnInput`.
     - `CobwebPlot`: `fn: ScalarFnInput`, thêm `sequence?: { readonly terms?: readonly number[]; readonly u0?: number }` để nhận kết quả `computeIterativeSequence`.
     - `PointMarker`: hỗ trợ `at?: Point2DInput` song song với `x, y` cũ.
     - `NumberLine`: hỗ trợ `intervalSet?: IntervalSetInput` để nhận thẳng kết quả `computeDomain` / `solveInequality` / `createIntervalSet`.
     - `AsymptoteLine`: bổ sung hỗ trợ render nhiều đường hoặc helper từ `AsymptotesInput`.
  3. Export đầy đủ các type và normalizer qua `src/libs/math/index.ts`.
- **Tiêu chí xong:** `npm run build:libs` và `npm run lint` thoát mã `0`; truyền thẳng `f`, `derivative` từ `fastcalc` vào JSX không lỗi type.

---

### Bước 3 — Auto Bounding Box (`computeMathDomains`) & Bảo vệ Điểm gián đoạn (`CoordinatePlane`)
- **Mục tiêu:** Tự động tính `xDomain` / `yDomain` cân đối cho đồ thị hàm số, tránh vỡ khung khi hàm có tiệm cận đứng (ví dụ $\frac{x^2+1}{x-1}$) hoặc khi vẽ nhiều đối tượng cùng lúc.
- **Công việc:**
  1. Xây dựng `computeMathDomains(targets, options?)` trong `src/libs/math/CoordinateContext.tsx` (tương đồng `computeGeoDomains`):
     - Nhận danh sách hàm `ScalarFnInput` trên `[fromX, toX]`, danh sách điểm `Point2DInput`, hoặc miền `ParametricFnInput`.
     - Tự động loại bỏ giá trị gần tiệm cận đứng (`asymptotes?: number[] | AsymptotesInput`) và clamp theo quantile/ngưỡng biên `maxAbsY` để tiệm cận đứng không làm dẹt đồ thị.
     - Áp dụng `paddingRatio` mặc định (ví dụ `0.12`).
  2. Cập nhật `CoordinatePlane.tsx`:
     - Cho phép `xDomain` và `yDomain` là tùy chọn khi truyền `autoDomains` hoặc `domains` tính từ `computeMathDomains` (deterministic trong `useMemo`).
- **Tiêu chí xong:** Viết unit test trong `src/libs/__tests__/` kiểm chứng `computeMathDomains` với hàm đa thức, hàm phân thức có tiệm cận đứng và tập điểm rời rạc.

---

### Bước 4 — Nâng cấp Adapter `src/adapters/jsCompute.tsx` cho toàn bộ API mới của `fastcalc`
- **Mục tiêu:** Chuyển đổi mượt mọi kết quả phân tích phức tạp của `fastcalc` sang props chuẩn của `@lib/math` mà không nhân bản logic tính toán trong UI.
- **Công việc:**
  1. Nâng cấp `fromFastCalcVariation` trong `src/adapters/jsCompute.tsx` để hỗ trợ cả `VariationTableResult` lẫn `VariationModel` (`buildVariationModel` — hiển thị chuẩn SGK với `-\infty`, `+\infty`, tiệm cận hai gạch `||`, giá trị giới hạn trái/phải).
  2. Bổ sung các adapter mới trong `src/adapters/jsCompute.tsx`:
     - `fromFastCalcSignTable(st)` → `{ xValues, rows }` cho `<SignTable />`.
     - `fromFastCalcDomain(intervalSet, domainRange?)` → `{ ticks, intervals, domain }` cho `<NumberLine />`.
     - `fromFastCalcAsymptotes(asym)` → mảng props `{ type, value, slope, intercept }` cho `<AsymptoteLine />`.
     - `fromFastCalcFeasibleRegion(region)` → `{ vertices, bounds }` cho quy hoạch tuyến tính 2D (`computeLinearFeasibleRegion`).
     - `fromFastCalcOdeTrajectory(ode)` → mảng `[x, y]` cho đồ thị nghiệm ODE (`solveOde` / `solveOdeRk4`).
     - `fromFastCalcFourier(fourier)` / `fromFastCalcSeries(series)` → hàm `evaluate(x)` & dãy tổng riêng $S_N$ cho `<AnimatedCurve />` và `<NumberLine />`.
  3. Mở rộng `src/adapters/jsCompute.test.tsx` kiểm thử đầy đủ các adapter mới trên dữ liệu thực từ `fastcalc`.
- **Tiêu chí xong:** `npm test` (`jsCompute.test.tsx`) pass 100%.

---

### Bước 5 — Chuẩn hóa Ví dụ `FastCalc_*` & Cập nhật Web App Showcase (`src/examples/` + `src/showcase/`)
- **Mục tiêu:** Minh họa trực tiếp chuẩn API tương thích `fastcalc` mới và đồng bộ Showcase App.
- **Công việc:**
  1. Refactor `src/examples/FastCalc_01_DaoHamTichPhan_computeDerivative.tsx`:
     - Truyền thẳng `f` (`FunctionEntity`) và `result.derivative` (`DerivativeResult`) vào `<AnimatedCurve />`, `<ShadedArea />`, `<TangentLine />`.
     - Dùng `computeMathDomains` thay cho domain hardcode.
     - Thay toàn bộ công thức Unicode (`∫₀² x² dx`, `F(2) − F(0) = 8/3`) bằng `<Latex />` chuẩn theo `AGENTS.md`.
  2. Thêm 2 ví dụ mới theo quy ước đặt tên `<GóiTươngThích>_<STT>_<NộiDung>_<HàmNổiBật>.tsx` (và đăng ký trong `src/examples/index.ts`, `src/Root.tsx`, `src/showcase/registry.tsx`):
     - `FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx`: Khảo sát hàm phân thức với `buildVariationModel` + `computeAsymptotes` + `<VariationTable />` + `<CoordinatePlane />` + `<AsymptoteLine />`.
     - `FastCalc_03_ChuoiFourier_computeFourierSeries.tsx`: Xấp xỉ sóng vuông/răng cưa bằng `computeFourierSeries` + `<AnimatedCurve />` theo từng bậc điều hòa $N$.
  3. Cập nhật `src/showcase/registry.tsx`: bổ sung usage snippet và bảng props mới cho các component trong `math-fastcalc`, đảm bảo nút `Code & Props` hiển thị đúng nguồn thực tế.
  4. Chạy kiểm tra toàn diện:
     - `npm test`
     - `npm run build:libs`
     - `npm run lint`
     - `npm run build`
- **Tiêu chí xong:** Toàn bộ lệnh kiểm tra thoát mã `0`; nhóm `Giải tích & Đại số Tương thích fastcalc` hoạt động đầy đủ trên Showcase App.
