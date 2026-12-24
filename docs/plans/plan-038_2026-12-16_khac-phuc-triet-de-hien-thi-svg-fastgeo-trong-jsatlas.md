# Kế hoạch Khắc phục Triệt để Hiển thị SVG/Canvas của `FastGeo` trên `JSAtlas` (`plan-038`)

- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Phạm vi:** `js-compute-packages/fastgeo/` (`src/ir/`, `src/drivers/`, `tests/`) & `js-compute-packages/JSAtlas/` (`scripts/verify-examples.mjs`)
- **Tiền nhiệm (Trước đó):** [rev-026](../reviews/rev-026_2026-12-16_ra-soat-hien-thi-svg-fastgeo-trong-jsatlas.md) · [plan-037](plan-037_2026-12-16_bo-sung-muc-examples-da-goc-nhin-cho-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** *(Nghiệm thu trực quan IMO 2025 & `createConjugatePoint` trên `JSAtlas`, cân nhắc mở rộng sang `fastcalc`/`fastgraph`/`faststats` nếu cần)*

---

## 1. Mục tiêu Cốt lõi

1. Loại bỏ hoàn toàn cơ chế giả `entityPreviewLayer` (vẽ dãy chấm 1D trên trục $Ox$ với nhãn `${e.id} (${e.kind})`) khi gọi `buildScene(entities)` / `renderSvg(entities)` / `renderCanvas(ctx, entities)` trong `fastgeo`.
2. Dựng **hình học 2D thật** cho toàn bộ các thực thể của `fastgeo` (`point`, `line`, `circle`, `triangle`, `arc`, `sector`, `vector`, `conic`, kèm chiếu 2D cơ bản cho `plane`/`sphere`).
3. Tự động ôm khung nhìn (`autoFitGeoBounds`) và **khóa tỷ lệ trục $X:Y = 1:1$** để đường tròn luôn tròn và hai đường vuông góc luôn đạt $90^\circ$ trên màn hình.
4. Đưa toàn bộ **51/51** MWE vẽ hình của `FastGeo` và **Ví dụ IMO 2025** (`#/fastgeo/examples`) hiển thị đúng hình học thật trên `JSAtlas`, kèm test tự động chống tái phát.

---

## 2. Lộ trình Triển khai (4 Giai đoạn)

### Giai đoạn 1: Tự động Ôm Khung nhìn (`autoFitGeoBounds`) & Khóa Tỷ lệ `1:1` trong `fastgeo/src/ir/index.ts` ✅
- [x] **1.1. Kiểm tra cấu trúc trường dữ liệu của `GeoEntity` trong `fastgeo/src/types/index.ts`:**
  - Xác nhận chính xác tên thuộc tính của `PointEntity`, `LineEntity`, `CircleEntity`, `TriangleEntity`, `ArcEntity`, `SectorEntity`, `VectorEntity`, `ConicEntity`, `PlaneEntity`, `SphereEntity`.
- [x] **1.2. Viết `computeEntityBounds(entities)` & `equalizeAspectBounds(bounds, width, height, padding)`:**
  - Thu thập hộp bao (`minX, maxX, minY, maxY`) từ tọa độ điểm, 3 đỉnh tam giác, `center ± radius` của đường tròn, điểm đầu/cuối vectơ, điểm mẫu cung/quạt/cô-nic (kèm fallback an toàn `[-5, 5]` nếu không có tọa độ hữu hạn).
  - Thêm lề (`15%`) và mở rộng trục ngắn hơn để `scaleX === scaleY` theo kích thước `width` × `height` (`640 × 400`).
  - Áp dụng trong `buildScene(input, options)` khi `input` là thực thể / mảng thực thể và `options.bounds` chưa được truyền tường minh.

### Giai đoạn 2: Thay `entityPreviewLayer` bằng Bộ Dựng Hình học Thật `entitiesToLayer` ✅
- [x] **2.1. Cài đặt chuyển đổi cho từng `CoreEntityKind` trong `fastgeo/src/ir/index.ts`:**
  - `point`: `circle` (`radiusPx: 4`) tại `[e.x, e.y]` + `text` nhãn `e.id` lệch gọn (`dy: -10`).
  - `line`: cài đặt `clipLineToBounds(a, b, c, bounds)` (Liang-Barsky / cắt 4 cạnh hộp bao) để vẽ `line` primitive xuyên suốt khung nhìn + nhãn tên đường ở gần mép trong.
  - `vector`: vẽ `line` từ điểm đầu đến điểm cuối + 2 đoạn cánh mũi tên tại đầu mút.
  - `triangle`: vẽ `polyline` khép kín (`closed: true`) qua 3 đỉnh `A, B, C` với nền tô mờ nhẹ (`opacity: 0.08`) + viền nét rõ.
  - `circle`: lấy mẫu 128 điểm theo công thức tham số `(cx + r cos θ, cy + r sin θ)` với `polyline` (`closed: true`), đảm bảo tương thích 100% cả `SvgDriver`, `CanvasDriver` và giữ nguyên tỷ lệ toán học khi resize/theme.
  - `arc` & `sector`: lấy mẫu 64 điểm từ `startAngle` tới `endAngle`; `sector` nối thêm về tâm và `closed: true` kèm tô mờ.
  - `conic`: lấy mẫu đường cong (`ellipse`, `parabola`, `hyperbola`) theo tham số của `ConicEntity` và cắt gọn trong `bounds`.
  - `plane` & `sphere`: chiếu 2D đơn giản qua `project3D` mặc định (vẽ hình chiếu điểm/hình tròn/lưới phẳng) để không bị rơi về chấm 1D.
- [x] **2.2. Giữ phân tầng màu sắc hài hòa theo `ThemeSpec` (`sgk-vietnam` .. `risograph-studio`):**
  - Đường tròn/tam giác/cô-nic dùng `theme.slots.primary` / `secondary` / `series`, đường thẳng dùng `ink` / `muted`, điểm dùng `accent` / `highlight` / `series` với độ tương phản WCAG AA.

### Giai đoạn 3: Kiểm tra `SvgDriver` / `CanvasDriver` & Unit Test `fastgeo` ✅
- [x] **3.1. Rà soát `fastgeo/src/drivers/svg/index.ts` và `fastgeo/src/drivers/canvas/index.ts`:**
  - Bổ sung hỗ trợ `fill-opacity` (trong `SvgDriver`) và `ctx.globalAlpha` (trong `CanvasDriver`) cho `polyline` có tô nền mờ (`triangle`, `sector`, `plane`, `sphere`).
- [x] **3.2. Viết unit test mới trong `fastgeo/tests/`:**
  - Tạo [geometry-scene-render.test.ts](file:///d:/webdocs/js-compute-packages/fastgeo/tests/geometry-scene-render.test.ts) kiểm tra `renderSvg([tri, c1, line, vec, arc, sec, conic, A, B, C])` sinh hình học thật (`data-layer="geometry"`, `<polygon>`, `<polyline>`, `<line>`, `<circle>`, `fill-opacity="0.08"`), không chứa `data-layer="entities"` hay nhãn giả, và `buildScene([circle])` đạt tỷ lệ `1:1`.
  - Biên dịch `fastgeo/tsconfig.json` ra `dist/` và chạy toàn bộ `fastgeo/tests/*.test.ts`: **80/80 passed, 0 failed**.

### Giai đoạn 4: Nâng cấp `verify-examples.mjs` & Nghiệm thu Trực quan trên `JSAtlas` ✅
- [x] **4.1. Bổ sung kiểm định chất lượng SVG vào `JSAtlas/scripts/verify-examples.mjs`:**
  - Đã thêm `assertRealFastgeoSvg` kiểm tra mọi MWE và Library Example của `fastgeo` trả về `svg` không được chứa `data-layer="entities"`.
- [x] **4.2. Chạy `atlas:verify` & `atlas:build`, nghiệm thu trên trình duyệt:**
  - `npm.cmd run atlas:verify`: **611 passed, 0 failed** (`All non-stub MWE: 539 passed, 0 failed`, `remaining typeof stubs: 0`, `exampleCaption coverage: 0 libraries with captions === 0`, `Library Examples: 6 passed, 0 failed`).
  - `npm.cmd run atlas:build` (`tsc --noEmit` + `vite build`): hoàn tất thành công (`exit code 0`).
  - Kiểm tra thực tế trên trình duyệt tại `http://localhost:3000`:
    - `#/fastgeo/examples` (**IMO 2025 Bài 2**): hiển thị `[data-layer="geometry"]` với 3 đường tròn (`Omega`, `Gamma`, `circleBEF`), 3 đường thẳng (`MN`, `AP`, `h`) và 10 điểm 2D (`M, N, A, B, C, D, P, E, F, H`); tab `Canvas` render sạch lỗi.
    - `#/fastgeo/fastgeo-createConjugatePoint`: hiển thị tam giác `ABC` tô mờ, elip cô-nic `E`, đường đối cực `d` và 3 điểm `K, G, P_conic`.

---

## 3. Ghi chú An toàn & Phạm vi
- Không thay đổi chữ ký public API của `fastgeo` (`buildScene`, `renderSvg`, `renderCanvas`, `SvgDriver`, `CanvasDriver`).
- Mọi thay đổi trong `fastgeo` phải qua `npm test` và `verify-structure.mjs` (`12/12` gói đạt chuẩn).
