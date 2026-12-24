# Đánh giá Sự Tuân thủ `design-001` — GĐ 4: `domains/math/` (76 tệp)

- **Ngày đánh giá:** 2026-12-17
- **Phạm vi:** Toàn bộ **76 tệp `.tsx`** trong `js-interface-packages/remotion-studio/src/lib/domains/math/` (`contexts/`: 3, `shared/`: 2, `fastcalc/`: 24 [15 gốc + 9 `layers/`], `fastgeo/`: 16 [2 gốc + 14 `layers/`], `fastgraph/`: 9, `space3d/`: 9 [1 gốc + 8 `layers/`], `standalone/`: 7, root `Video*`: 6)
  - *Ghi chú phạm vi:* `plan-047` ghi tóm tắt `fastgeo/ (15), fastcalc/ (25)` (lệch 1 tệp giữa 2 nhóm con), tổng thực tế khớp đúng **76 tệp**.
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (tiêu chí T1–T7) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [rev-043](rev-043_2026-12-17_ra-soat-design-001-video-va-28-templates.md) *(GĐ 3: `video/` — 45 tệp)*
- **Kế nhiệm (Tiếp theo):** [rev-045](rev-045_2026-12-17_ra-soat-design-001-domains-physics-chemistry.md) *(GĐ 5: `domains/physics/` + `domains/chemistry/` — 57 tệp)*

---

## 1. Tóm tắt Kết quả & Quét tĩnh Tự động (76 tệp)

| Nhóm thư mục | Tổng tệp | ✅ Đạt | 🔧 Refine | 🎨 Redesign | Tỷ lệ Đạt |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `math/contexts/` | 3 | 3 | 0 | 0 | 100% |
| `math/shared/` | 2 | 2 | 0 | 0 | 100% |
| `math/fastcalc/` (gồm `layers/`) | 24 | 20 | 4 | 0 | 83.3% |
| `math/fastgeo/` (gồm `layers/`) | 16 | 14 | 2 | 0 | 87.5% |
| `math/fastgraph/` | 9 | 9 | 0 | 0 | 100% |
| `math/space3d/` (gồm `layers/`) | 9 | 9 | 0 | 0 | 100% |
| `math/standalone/` | 7 | 5 | 2 | 0 | 71.4% |
| `math/Video*` (gốc) | 6 | 6 | 0 | 0 | 100% |
| **Tổng GĐ 4** | **76** | **68** | **8** | **0** | **89.5%** |

### Kết quả Quét tĩnh Tự động
- **0 lỗi hardcode màu `#hex` và 0 lỗi literal `rgba()` (T1):** Toàn bộ 76/76 tệp dùng `VideoTheme` tokens và `toRgba(...)`, đạt 100% chuẩn bảng màu.
- **4 tệp dùng `spring()` thô chưa qua `useMotionProgress()` / `useRenderCapabilities()` (T5):** `CalcPointMarker.tsx:90`, `CalcVector.tsx:43`, `GeoPoint.tsx:42`, `AlgStepDerivation.tsx:89`.
- **1 tệp dùng `boxShadow` thủ công (T1/T5):** `GeoTheoremBadge.tsx:69` (`0 6px 20px ${toRgba(tone, 0.16)}`) chưa dùng `theme.effects.elevationShadows.*` và chưa tắt khi `quality="fast"`.
- **2 bảng SVG chứa nhiều cột số thiếu `tabular-nums` (T2):** `CalcSignTable.tsx:173`, `CalcVariationTable.tsx:285`.
- **8 lệnh `.slice(0, ...)`:** 6 lệnh là reveal tiến trình theo frame (`CalcSequencePlot.tsx:81`, `CalcSlopeField.tsx:92`, `GeoCircle.tsx:115`, `GeoLocus.tsx:76`, `GeoSweep.tsx:77`, `GraphGridTilingView.tsx:101`), 1 lệnh là prop cấu hình `maxStepLabels` (`CalcCobwebPlot.tsx:132`), và 1 lệnh giới hạn hình học Venn 2D tối đa 3 tập (`StatVennDiagram.tsx:88` — cần xử lý biên/ghi chú rõ khi `sets.length === 0` hoặc `> 3`).
- **Khuyến nghị kiến trúc chung:** 57/76 tệp dùng `interpolate(frame, ...)` / `useAnimationProgress` trực tiếp cho vẽ tiến trình SVG; về dài hạn nên chuẩn hóa qua hook `useRevealProgress` đọc `useRenderCapabilities()` để đồng bộ `reducedMotion` cho toàn bộ phân khu toán học.

---

## 2. Bảng Đánh giá Chi tiết Theo Từng Tệp (76 tệp)

### 2.1. `math/contexts/` (3 tệp) & `math/shared/` (2 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 1 | `contexts/CoordinateContext.tsx` | 251 | ✅ Đạt | — | Context hệ tọa độ thuần logic, chuẩn phân tầng T6. |
| 2 | `contexts/GeometryContext.tsx` | 203 | ✅ Đạt | — | Context hình học phẳng thuần logic, chuẩn T6. |
| 3 | `contexts/Space3DContext.tsx` | 37 | ✅ Đạt | — | Context chiếu 3D thuần logic, chuẩn T6. |
| 4 | `shared/MathStepRow.tsx` | 86 | ✅ Đạt | — | Component dùng chung tuân thủ `VideoTheme`. |
| 5 | `shared/VectorArrowSvg.tsx` | 83 | ✅ Đạt | — | Helper SVG dùng chung nhận màu từ caller, 0 hardcode. |

### 2.2. `math/fastcalc/` (24 tệp: 15 gốc + 9 `layers/`)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 6 | `fastcalc/CalcAlgebraicTransformBoard.tsx` | 149 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 7 | `fastcalc/CalcCobwebPlot.tsx` | 159 | ✅ Đạt | — | `slice(0, maxStepLabels)` ở L132 là prop cấu hình hợp lệ. |
| 8 | `fastcalc/CalcComplexPlane.tsx` | 320 | ✅ Đạt | — | Tuân thủ `VideoTheme` và SVG `viewBox`. |
| 9 | `fastcalc/CalcCoordinatePlane.tsx` | 438 | ✅ Đạt | — | Tuân thủ `VideoTheme` và hệ tọa độ. |
| 10 | `fastcalc/CalcDistributionCurve.tsx` | 163 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 11 | `fastcalc/CalcIntervalSetVisualizer.tsx` | 273 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 12 | `fastcalc/CalcLinearProgramSweep.tsx` | 182 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 13 | `fastcalc/CalcNumberLine.tsx` | 356 | ✅ Đạt | — | Tuân thủ `VideoTheme` và trục số. |
| 14 | `fastcalc/CalcSequencePlot.tsx` | 166 | ✅ Đạt | — | `slice(0, visibleCount)` ở L81 là reveal theo frame. |
| 15 | `fastcalc/CalcSignTable.tsx` | 402 | 🔧 Refine | `typeset` | Bảng xét dấu SVG (`<svg>` L167–173) thiếu `fontVariantNumeric: 'tabular-nums'`. |
| 16 | `fastcalc/CalcSlopeField.tsx` | 124 | ✅ Đạt | — | `slice` ở L92 là reveal nghiệm theo tiến trình `pSol`. |
| 17 | `fastcalc/CalcSolidOfRevolution.tsx` | 357 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 18 | `fastcalc/CalcTaylorApproximation.tsx` | 139 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 19 | `fastcalc/CalcUnitCircle.tsx` | 327 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 20 | `fastcalc/CalcVariationTable.tsx` | 587 | 🔧 Refine | `typeset` | Bảng biến thiên SVG (`<svg>` L279–285) thiếu `fontVariantNumeric: 'tabular-nums'`. |
| 21 | `fastcalc/layers/CalcAnimatedCurve.tsx` | 284 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 22 | `fastcalc/layers/CalcAsymptoteLine.tsx` | 118 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 23 | `fastcalc/layers/CalcHalfPlaneRegion.tsx` | 179 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 24 | `fastcalc/layers/CalcPointMarker.tsx` | 191 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L90; nên đổi sang `useMotionProgress()` để hỗ trợ `reducedMotion`. |
| 25 | `fastcalc/layers/CalcPolarCurve.tsx` | 172 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 26 | `fastcalc/layers/CalcRiemannSum.tsx` | 155 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 27 | `fastcalc/layers/CalcShadedArea.tsx` | 157 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 28 | `fastcalc/layers/CalcTangentLine.tsx` | 162 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 29 | `fastcalc/layers/CalcVector.tsx` | 78 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L43; nên đổi sang `useMotionProgress()` để hỗ trợ `reducedMotion`. |

### 2.3. `math/fastgeo/` (16 tệp: 2 gốc + 14 `layers/`)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 30 | `fastgeo/GeometryCanvas.tsx` | 194 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `GeometryContext`. |
| 31 | `fastgeo/GeoTheoremBadge.tsx` | 144 | 🔧 Refine | `design-system` · `optimize` | Dùng `boxShadow` thủ công ở L69; chuyển sang `theme.effects.elevationShadows.sm` và tắt khi `quality="fast"`. |
| 32 | `fastgeo/layers/GeoAngle.tsx` | 167 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 33 | `fastgeo/layers/GeoArc.tsx` | 203 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 34 | `fastgeo/layers/GeoCircle.tsx` | 175 | ✅ Đạt | — | `slice(0, visibleCount)` ở L115 là reveal theo frame. |
| 35 | `fastgeo/layers/GeoConic.tsx` | 325 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 36 | `fastgeo/layers/GeoLine.tsx` | 98 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 37 | `fastgeo/layers/GeoLocus.tsx` | 169 | ✅ Đạt | — | `slice(0, maxIdx + 1)` ở L76 là reveal quỹ tích theo frame. |
| 38 | `fastgeo/layers/GeoPoint.tsx` | 83 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L42; nên đổi sang `useMotionProgress()` để hỗ trợ `reducedMotion`. |
| 39 | `fastgeo/layers/GeoPolygon.tsx` | 98 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 40 | `fastgeo/layers/GeoSector.tsx` | 203 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 41 | `fastgeo/layers/GeoSegment.tsx` | 139 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 42 | `fastgeo/layers/GeoSegmentMark.tsx` | 143 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 43 | `fastgeo/layers/GeoSweep.tsx` | 98 | ✅ Đạt | — | `slice(0, visibleCount)` ở L77 là reveal theo frame. |
| 44 | `fastgeo/layers/GeoTransformMorph.tsx` | 301 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 45 | `fastgeo/layers/GeoVector.tsx` | 105 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |

### 2.4. `math/fastgraph/` (9 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 46 | `fastgraph/GraphAlgorithmView.tsx` | 140 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 47 | `fastgraph/GraphBipartiteView.tsx` | 145 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 48 | `fastgraph/GraphCanvas.tsx` | 325 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 49 | `fastgraph/GraphDisjointSetView.tsx` | 132 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 50 | `fastgraph/GraphFlowNetworkView.tsx` | 125 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 51 | `fastgraph/GraphGridTilingView.tsx` | 125 | ✅ Đạt | — | `slice(0, visibleTiles)` ở L101 là reveal theo frame. |
| 52 | `fastgraph/GraphMinHeapView.tsx` | 135 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 53 | `fastgraph/GraphTreeHierarchyView.tsx` | 181 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 54 | `fastgraph/GraphTwoSatView.tsx` | 128 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |

### 2.5. `math/space3d/` (9 tệp: 1 gốc + 8 `layers/`)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 55 | `space3d/Space3DCanvas.tsx` | 121 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `Space3DContext`. |
| 56 | `space3d/layers/SpaceDihedralAngleMarker.tsx` | 156 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 57 | `space3d/layers/SpaceOxyzAxes.tsx` | 119 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 58 | `space3d/layers/SpacePlane.tsx` | 246 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 59 | `space3d/layers/SpacePlaneSlice.tsx` | 83 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 60 | `space3d/layers/SpacePolyhedron3D.tsx` | 341 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 61 | `space3d/layers/SpaceSegment.tsx` | 138 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 62 | `space3d/layers/SpaceSphere.tsx` | 227 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 63 | `space3d/layers/SpaceVector3D.tsx` | 134 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |

### 2.6. `math/standalone/` (7 tệp) & Root `Video*` (6 tệp)

| # | Tệp | Dòng | Đánh giá | Lệnh `impeccable` | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 64 | `standalone/AlgFormulaReveal.tsx` | 83 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 65 | `standalone/AlgModularCircle.tsx` | 337 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 66 | `standalone/AlgStepDerivation.tsx` | 226 | 🔧 Refine | `harden` | Dùng `spring()` thô ở L89; nên đổi sang `useMotionProgress()` để hỗ trợ `reducedMotion`. |
| 67 | `standalone/AlgTermGrouping.tsx` | 167 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 68 | `standalone/StatCombinatorialGrid.tsx` | 333 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 69 | `standalone/StatProbabilityTree.tsx` | 358 | ✅ Đạt | — | Tuân thủ `VideoTheme`, 0 hardcode màu. |
| 70 | `standalone/StatVennDiagram.tsx` | 316 | 🔧 Refine | `harden` | L88 `sets.slice(0, 3)` cắt giới hạn 3 tập; cần bổ sung xử lý/ghi chú rõ khi `sets.length === 0` hoặc `> 3`. |
| 71 | `VideoCoordinatePlane.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `CalcCoordinatePlane`. |
| 72 | `VideoGeometryCanvas.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `GeometryCanvas`. |
| 73 | `VideoGraphCanvas.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `GraphCanvas`. |
| 74 | `VideoNumberLine.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `CalcNumberLine`. |
| 75 | `VideoSignTable.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `CalcSignTable`. |
| 76 | `VideoVariationTable.tsx` | 20 | ✅ Đạt | — | Wrapper `Video*` gọn bọc `CalcVariationTable`. |

---

## 3. Danh sách Khuyến nghị Hành động (`🔧 Refine` — 8 mục)

1. **`fastcalc/layers/CalcPointMarker.tsx`** (`harden`): Thay `spring()` thô ở dòng 90 bằng `useMotionProgress()` để hỗ trợ `reducedMotion`.
2. **`fastcalc/layers/CalcVector.tsx`** (`harden`): Thay `spring()` thô ở dòng 43 bằng `useMotionProgress()` để hỗ trợ `reducedMotion`.
3. **`fastgeo/layers/GeoPoint.tsx`** (`harden`): Thay `spring()` thô ở dòng 42 bằng `useMotionProgress()` để hỗ trợ `reducedMotion`.
4. **`standalone/AlgStepDerivation.tsx`** (`harden`): Thay `spring()` thô ở dòng 89 bằng `useMotionProgress()` để hỗ trợ `reducedMotion`.
5. **`fastgeo/GeoTheoremBadge.tsx`** (`design-system` · `optimize`): Thay chuỗi `boxShadow` ở dòng 69 bằng `theme.effects.elevationShadows.sm` và tắt khi `quality="fast"`.
6. **`fastcalc/CalcSignTable.tsx`** (`typeset`): Bổ sung `fontVariantNumeric: 'tabular-nums'` ở `<svg>` (dòng 173).
7. **`fastcalc/CalcVariationTable.tsx`** (`typeset`): Bổ sung `fontVariantNumeric: 'tabular-nums'` ở `<svg>` (dòng 285).
8. **`standalone/StatVennDiagram.tsx`** (`harden`): Bổ sung xử lý/ghi chú rõ khi `sets.length === 0` hoặc `> 3` tại dòng 88 (`sets.slice(0, 3)`).
