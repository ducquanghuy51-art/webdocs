# Đối chiếu Lệnh Tính toán: `fastcalc-ver-2` vs `FuncCompute` (`fastcalc.sty`)

- **Ngày lập:** 2026-12-06
- **Phạm vi:** Chỉ đối chiếu các **lệnh khai báo & tính toán giải tích** (Nhóm 2, 3, 4, 5 trong `FuncCompute`), bỏ qua nhóm macro TeX, JSON I/O, Theme và tầng vẽ TikZ/SVG.

---

## 1. Bảng Đối chiếu Trực tiếp

| Chuyên đề / Bài toán | Lệnh `FuncCompute` | Trạng thái ở `fastcalc-ver-2` | Tương ứng trong `fastcalc-ver-2` & Ghi chú |
| :--- | :--- | :---: | :--- |
| **Hàm số & tham số** | `\CalcNewFunction`, `\CalcSetParams` | ✅ | `createFunction`, `deriveParams` (bất biến, trả về bản sao mới). |
| **Hàm hợp, biến đổi, từng khúc** | `\CalcNewComposite`, `\CalcNewTransform`, `\CalcNewPiecewise`, `\CalcAddBranch` | ✅ | `createComposite`, `createTransform`, `createPiecewise`, `derivePiecewiseBranch`. |
| **Nội suy & gấp khúc** | `\CalcNewSpline`, `\CalcNewPolyline` | ✅ | `createSpline` (hỗ trợ cả `mode: 'catmull-rom'` lẫn `mode: 'hermite'` bậc 3 với `slopes`), `createPolyline`. |
| **Đường cong tham số, cực, ẩn, Conic** | `\CalcNewParametric`, `\CalcNewPolar`, `\CalcNewImplicit`, `\CalcNewConic`, `\CalcGetConic` | ✅ | `createParametric`, `createPolar`, `createImplicit`, `createConic`, `computeConic` (đủ conic xoay $B\ne 0$, tiêu điểm, tâm sai, đường chuẩn, tiệm cận, tiếp tuyến), `computePolarAnalysis`, `computeImplicitAnalysis` (Marching Squares). |
| **Tích phân tích lũy** | `\CalcNewAccumulation` | ✅ | `createAccumulation` |
| **Tập xác định, tiệm cận, đối xứng, lồi/lõm** | `\CalcGetDomain`, `\CalcGetAsymptotes`, `\CalcGetSymmetry`, `\CalcGetConcavity` | ✅ | `computeDomain`, `computeAsymptotes`, `computeSymmetry`, `computeConcavity` |
| **Giới hạn, liên tục, khả vi** | `\CalcGetLimit`, `\CalcGetContinuity`, `\CalcGetDifferentiability` | ✅ | `computeLimit` (symbolic 7 dạng vô định + L'Hôpital), `computeContinuity`, `computeIntervalContinuity`, `computeDifferentiability` |
| **Điểm đặc biệt, BBT, GTLN/GTNN, Tóm tắt** | `\CalcGetSpecialPoints`, `\CalcGetVariationTable`, `\CalcGetOptimum`, `\CalcGetSummary`, `\CalcGetValueTable`, `\CalcGetCurvePath` | ✅ | `computeSpecialPoints`, `computeVariationTable`, `computeOptimum`, `computeSummary`, `computeValueTable`, `computeCurvePath` |
| **Tiếp tuyến, pháp tuyến, 2 đường thẳng** | `\CalcGetTangents`, `\CalcGetNormal`, `\CalcGetLineRelation` | ✅ | `computeTangents`, `solveTangentLines`, `computeNormal`, `computeLineRelation` |
| **Tương giao & hàm ngược** | `\CalcGetCurveIntersections`, `\CalcGetInverse` | ✅ | `computeCurveIntersections`, `computeInverse` |
| **Biện luận tham số $m$** | `\CalcGetParametricAnalysis`, `\CalcQuerySolutionsAt`, `\CalcGetParamCondition` | ✅ | `computeParametricAnalysis`, `computeSolutionsAt`, `computeParamCondition`, `solveParametricCalculus` |
| **Diện tích, thể tích, độ dài cung, mặt tròn xoay, trọng tâm** | `\CalcGetArea`, `\CalcGetSolid`, `\CalcGetArcLength`, `\CalcGetSurfaceArea`, `\CalcGetCentroid` | ✅ | `computeArea`, `computeSolid`, `computeCrossSectionVolume`, `computeArcLength`, `computeSurfaceArea`, `computeCentroid` |
| **Khai triển Taylor/Maclaurin** | `\CalcGetTaylor` | ✅ | `computeTaylor` (dùng đạo hàm symbolic AST khi có biểu thức; bậc `0..8`, `FuncCompute` tới bậc `15`). |
| **Động học $s-v-a$** | `\CalcGetKinematics` | ✅ | `computeKinematics` |
| **Phương trình vi phân (ODE)** | `\CalcGetODE`, `\CalcGetODERungeKutta` | ✅ | `solveOde` (Euler & RK4), `solveOdeRk4`, hỗ trợ sinh lưới trường hướng `slopeField` (`xSteps`, `ySteps`, `xRange`, `yRange`). |
| **Tổng Riemann** | `\CalcGetRiemann` | ✅ | `computeRiemann` tính đồng thời `left`, `right`, `midpoint`, `trapezoid`, `exactIntegral`, `error` và danh sách `intervals`. |

---

## 2. Kết luận Ngắn gọn

- **Đã đạt (~100% lệnh tính toán):** Toàn bộ các nhóm lệnh tính toán giải tích của `FuncCompute` đều đã có mặt đầy đủ trong `fastcalc-ver-2` (và còn vượt trội thêm phần Symbolic CAS, Đa thức, Số phức, Xác suất liên tục, Quy hoạch tuyến tính).
- **Đã hoàn thành bổ sung (2026-12-06):**
  - ✅ **Nội suy & gấp khúc:** `createSpline` hỗ trợ cả `'catmull-rom'` và `'hermite'` bậc 3 kèm `slopes`.
  - ✅ **Phương trình vi phân (ODE):** `solveOde` & `solveOdeRk4` hỗ trợ tùy chọn `slopeField` sinh lưới trường hướng.
  - ✅ **Tổng Riemann:** `computeRiemann` tính đủ `left`, `right`, `midpoint`, `trapezoid`, `exactIntegral`, `error`, `intervals`.
- *(Khác biệt còn lại chỉ là giới hạn bậc mặc định)*: `computeTaylor` giới hạn bậc `8` (thay vì `15`).
