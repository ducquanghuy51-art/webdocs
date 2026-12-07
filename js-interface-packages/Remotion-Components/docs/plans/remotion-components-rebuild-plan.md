# Kế hoạch Tái cấu trúc Hệ thống `Remotion-Components`

- **Ngày lập:** 2026-12-06
- **Trạng thái:** Hiệu lực (bắt buộc tuân thủ theo `AGENTS.md`)

---

## 1. Mục tiêu & Định hướng Kiến trúc

Tái cấu trúc hệ thống thư viện component trong `Remotion-Components` theo 3 nguyên tắc:

1. **Giữ lại Core Primitives (`@lib/core`) và General Presentation (`@lib/general`):** Không phá vỡ API nền tảng, tokens, theme, timeline hooks (`useSafeFrame`, `useSafeVideoConfig`), `Latex`, `StageLayout`, `TitleCard`, `SplitFrame`, `SlideFrame`.
2. **Xây dựng và tổ chức lại `Math & Coordinate` (`@lib/math`):**
   - Tách thành **Nhóm Tương thích `fastgeo`** (nhận trực tiếp entity đầu ra của `fastgeo`, giải quyết auto bounding box & union bounds chống tràn/thiếu hình, chuẩn hóa đơn vị góc rad/deg & `anticlockwise`, bổ sung primitive còn thiếu).
   - Các component/lệnh còn lại của `@lib/math` đưa vào **Nhóm Chưa phân loại (Phát triển sau)** để giữ ổn định và chuẩn hóa ở các giai đoạn tiếp theo.
3. **Giữ nguyên tạm thời các thư viện domain khác:** `Physics Simulation` (`@lib/physics`), `Chemistry` (`@lib/chemistry`), `Charts & Tables` (`@lib/charts`), `Code Walkthrough` (`@lib/code`) sẽ chỉnh sửa sau.

---

## 2. Kế hoạch Thực thi Từng Bước

### Bước 1 — Tái phân nhóm `Math & Coordinate` trong Showcase (`src/showcase/`)
- **Mục tiêu:** Tổ chức lại sidebar và registry của `Math & Coordinate` theo đúng 2 nhóm mới.
- **Công việc:**
  1. Cập nhật `LIBRARY_SUBGROUPS` và `ITEM_SUBGROUP_ID_MAP` trong `src/showcase/subgroups.ts`:
     - Nhóm 1 (`math-fastgeo`): **Hình học Tương thích `fastgeo`** — chứa `GeometryCanvas`, `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoPolygon`, `GeoCircle`, `GeoAngle` (và các component 2D/3D mới bổ sung cho `fastgeo`).
     - Nhóm 2 (`math-unclassified`): **Chưa phân loại (Phát triển sau)** — gom toàn bộ các component còn lại thuộc `libraryId: 'math'` (`CoordinatePlane`, `AnimatedCurve`, `ShadedArea`, `VariationTable`, `SignTable`, `NumberLine`, `StepDerivation`, `FormulaReveal`, `Space3D*`, `RiemannSum`, `CobwebPlot`, `VennDiagram`, `ProbabilityTree`, `ModularCircle`, `CombinatorialGrid`, ...).
  2. Cập nhật `src/showcase/subgroups.test.ts` để đảm bảo 100% item trong `math` thuộc đúng 2 subgroup trên, không có subgroup rỗng.
- **Tiêu chí xong:** `npm test` (`subgroups.test.ts`) pass; Sidebar hiển thị 2 nhóm con rõ ràng dưới `Math & Coordinates`.

### Bước 2 — Mở rộng Kiểu đầu vào tương thích trực tiếp `fastgeo` (`src/libs/math/`)
- **Mục tiêu:** Cho phép truyền thẳng object đầu ra của `fastgeo` (`PointEntity`, `LineEntity`, `CircleEntity`, `TriangleEntity`, `ArcEntity`, `SectorEntity`) vào `@lib/math` mà không cần viết helper `toPt2`, đồng thời giữ tương thích ngược 100% với `[number, number]`.
- **Công việc:**
  1. Trong `src/libs/math/GeometryContext.tsx`:
     - Định nghĩa kiểu structural:
       - `GeoPointInput = readonly [number, number] | { readonly x: number; readonly y: number }`
       - `GeoLineInput = { readonly p1: GeoPointInput; readonly p2: GeoPointInput; readonly segment?: boolean }`
       - `GeoCircleInput = { readonly center: GeoPointInput; readonly radius: number }`
     - Export helper `normalizeGeoPoint(pt: GeoPointInput): [number, number]`.
  2. Cập nhật props các component 2D (tất cả đều giữ hỗ trợ kiểu cũ):
     - `GeoPoint`: `at: GeoPointInput` (nếu `at` có `id` dạng `PointEntity` và không truyền `label`, hỗ trợ fallback hoặc giữ rõ ràng).
     - `GeoSegment`: `from: GeoPointInput`, `to: GeoPointInput`, và thêm tùy chọn `line?: GeoLineInput`.
     - `GeoLine`: `through?: readonly [GeoPointInput, GeoPointInput]` và thêm `line?: GeoLineInput` (tự nhận biết `line.segment === true` nếu cần).
     - `GeoPolygon`: `points?: ReadonlyArray<GeoPointInput>` và thêm `triangle?: { readonly vertices: ReadonlyArray<GeoPointInput> }`.
     - `GeoCircle`: `center?: GeoPointInput`, `radius?: number`, và thêm `circle?: GeoCircleInput`; bổ sung `startAngleRad?: number`, `endAngleRad?: number`, `anticlockwise?: boolean` để nhận trực tiếp `ArcEntity`.
     - `GeoAngle`: `vertex: GeoPointInput`, `rayA: GeoPointInput`, `rayB: GeoPointInput`.
  3. Cập nhật `src/libs/math/index.ts` export đầy đủ `GeoPointInput`, `GeoLineInput`, `GeoCircleInput`, `normalizeGeoPoint`.
- **Tiêu chí xong:** `npm run build:libs` và `npm run lint` đạt; có thể truyền thẳng `ptA`, `line`, `circum`, `tri` từ `fastgeo` vào JSX.

### Bước 3 — Giải quyết Bounding Box tự động & Chống cắt hình (`GeometryCanvas`)
- **Mục tiêu:** Loại bỏ lỗi tràn/thiếu hình khi vẽ từ `fastgeo`, hỗ trợ cả hình tĩnh và hình động (animation không bị rung camera).
- **Công việc:**
  1. Xây dựng helper thuần hàm `computeGeoDomains(entities, options?)` (trong `GeometryContext.tsx` hoặc `geoBounds.ts`):
     - Hỗ trợ nhận hỗn hợp `PointEntity`, `LineEntity` (lấy `p1, p2` tham khảo hoặc chỉ clip nếu vô hạn), `CircleEntity` (`center.x ± radius`, `center.y ± radius`), `TriangleEntity` (`vertices`), `ArcEntity` / `SectorEntity`, hoặc mảng điểm `GeoPointInput`.
     - Thêm `paddingRatio` mặc định (ví dụ `0.15`) để chừa không gian an toàn cho nhãn `A, B, C, (O), d_S`.
     - Hỗ trợ truyền mảng nhiều snapshot (`frames`/`samples`) để tính **Union Bounding Box** cố định cho cả scene động.
  2. Cập nhật `GeometryCanvas.tsx`:
     - Cho phép `xDomain` / `yDomain` là tùy chọn khi người dùng truyền `entities` / `bounds` (deterministic, tính 1 lần trong `useMemo`, **không** dùng `useEffect` 2-pass).
     - Bật `clipPlot` hợp lý và bảo vệ nhãn sát biên để không bị cắt mất chữ.
- **Tiêu chí xong:** Viết unit test trong `src/libs/__tests__/` kiểm chứng `computeGeoDomains` với hình tròn ngoại tiếp, tam giác tù, và union bounds cho chuyển động.

### Bước 4 — Bổ sung Component & Adapter còn thiếu cho `fastgeo`
- **Mục tiêu:** Đảm bảo các thực thể phổ biến của `fastgeo` đều có cách render trực tiếp trên `GeometryCanvas` / `Space3DCanvas`.
- **Công việc:**
  1. Bổ sung `GeoVector` (hoạt động trong `GeometryContext`) để nhận trực tiếp `VectorEntity` (`{ origin, dx, dy }`).
  2. Bổ sung hỗ trợ `ArcEntity` / `SectorEntity` (qua `GeoCircle` nâng cấp hoặc `GeoArc`).
  3. Cập nhật `SceneIRCanvas` trong `src/adapters/jsCompute.tsx` sang interface structural chung (không trói type vào `fastcalc/types`) để nhận mượt `SceneIR` từ `fastgeo/ir`.
  4. Mở rộng `SpaceSegment` / `Space3DContext` nhận thêm `{ x, y, z?: number }` và `readonly [number, number, number]` của `fastgeo` 3D.
- **Tiêu chí xong:** `npm run build:libs`, `npm run lint`, `npm test` đạt toàn bộ.

### Bước 5 — Chuẩn hóa lại Các Ví dụ & Cập nhật Showcase (`src/examples/` + `src/showcase/`)
- **Mục tiêu:** Áp dụng bộ component `fastgeo`-compatible mới và auto bounding box vào toàn bộ ví dụ hình học, cập nhật tài liệu props trên Web App.
- **Công việc:**
  1. Refactor `FastGeo_01_DuongSimson_createTheoremLine.tsx`, `FastGeo_02_DuongEuler_createTheoremLine.tsx`, `FastGeo_03_DiemMiquel_createMiquelPoint.tsx` (bỏ `toPt2`, truyền thẳng entity `fastgeo`, dùng `computeGeoDomains` / union bounds để không bao giờ lọt khung).
  2. Cập nhật `src/showcase/registry.tsx` (usage snippets, bảng props mới của `GeometryCanvas`, `GeoPoint`, `GeoLine`, `GeoCircle`, `GeoPolygon`, `GeoVector`).
  3. Chạy kiểm tra toàn diện cuối đợt:
     - `npm run build:libs`
     - `npm run lint`
     - `npm test`
     - `npm run build`
     - Kiểm tra hiển thị thực tế trên Showcase App (`npm run dev`).
- **Tiêu chí xong:** Mọi bước kiểm tra đều thoát mã `0`; hình vẽ trong `SimsonLine`, `EulerLine`, `MiquelPoint` nằm cân đối, đầy đủ nhãn trong khung hình ở mọi frame.
