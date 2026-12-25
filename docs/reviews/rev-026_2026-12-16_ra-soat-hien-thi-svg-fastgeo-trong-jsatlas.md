# Rà soát & Đánh giá Triệt để Việc Hiển thị SVG của `FastGeo` trên `JSAtlas` (`rev-026`)

- **Ngày đánh giá:** 2026-12-16
- **Phạm vi:** `fastgeo/src/ir/index.ts`, `fastgeo/src/drivers/svg/index.ts`, `fastgeo/src/drivers/canvas/index.ts`, `JSAtlas/scripts/mwe-registry/fastgeo.mjs`, `JSAtlas/scripts/library-examples/fastgeo.mjs`, `JSAtlas/scripts/verify-examples.mjs`
- **Tiền nhiệm (Trước đó):** [rev-023](rev-023_2026-12-16_danh-gia-cau-truc-va-hien-thi-jsatlas.md) · [plan-037](../plans/plan-037_2026-12-16_bo-sung-muc-examples-da-goc-nhin-cho-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** *(Đề xuất lập `plan-038` nâng cấp `fastgeo/ir` + `svg`/`canvas` driver dựng hình học thật từ thực thể & chuẩn hóa tỷ lệ 1:1)*

---

## 1. Hiện trạng Quan sát từ Ảnh chụp Thực tế

Qua 2 ảnh chụp màn hình từ `JSAtlas` do chủ dự án cung cấp (**Hình 1: Ví dụ IMO 2025** và **Hình 2: `createConjugatePoint`**):
- Thay vì hiển thị các đường tròn (`Omega`, `Gamma`, `circleBEF`), đường thẳng (`AP`, `h`, `d`), tam giác (`ABC`), cô-nic (`E`) và các điểm tại đúng tọa độ 2D của chúng, khung SVG trên `JSAtlas` lại vẽ **một hàng chấm tròn xếp thẳng trên trục hoành $y = 0$** (cách đều nhau `1.5` đơn vị) kèm nhãn dạng `AP (line)`, `h (line)`, `M (point)`, `ABC (triangle)`, `E (conic)`...
- Lỗi này xảy ra **trên cả tab `SVG` lẫn tab `Canvas`**, và ảnh hưởng toàn bộ các ví dụ truyền danh sách thực thể vào `renderSvg([...])`.

---

## 2. Truy vết Nguyên nhân Gốc rễ (Root Cause Analysis)

### 2.1. Nguyên nhân #1 (Nghiêm trọng nhất): `entityPreviewLayer()` trong `fastgeo/src/ir/index.ts` thay thế mọi thực thể hình học bằng chấm 1D
- Tại [fastgeo/src/ir/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/ir/index.ts#L390-L403), khi `buildScene(input, options)` (và qua đó `renderSvg(entities)` tại [fastgeo/src/drivers/svg/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/drivers/svg/index.ts#L76)) nhận vào một `BaseEntity` hoặc mảng `BaseEntity[]`, nó gọi thẳng `entityPreviewLayer(input, theme)`.
- Tại [fastgeo/src/ir/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/ir/index.ts#L324-L349), `entityPreviewLayer` **bỏ qua toàn bộ dữ liệu hình học thật** (tọa độ `x, y` của `PointEntity`, phương trình/điểm của `LineEntity`, tâm & bán kính của `CircleEntity`, 3 đỉnh của `TriangleEntity`, cung/quạt `ArcEntity`/`SectorEntity`, vectơ `VectorEntity`, cô-nic `ConicEntity`), và thay bằng:
  ```ts
  center: [(idx - (entities.length - 1) / 2) * 1.5, 0],
  radiusPx: 6,
  ...
  text: `${e.id} (${e.kind})`,
  ```
- **Phạm vi ảnh hưởng tại `JSAtlas`:** Kiểm tra thực tế trong [mwe-registry/fastgeo.mjs](file:///d:/webdocs/js-compute-packages/JSAtlas/scripts/mwe-registry/fastgeo.mjs) cho thấy **51 / 51 (100%)** lệnh gọi `renderSvg(...)` của `FastGeo` đều truyền mảng thực thể `renderSvg([...])`, cộng thêm ví dụ IMO 2025 tại [library-examples/fastgeo.mjs](file:///d:/webdocs/js-compute-packages/JSAtlas/scripts/library-examples/fastgeo.mjs). Do đó **100% ví dụ SVG hình học của `FastGeo` trên `JSAtlas` hiện đang chỉ hiển thị dãy chấm 1D** (trừ ví dụ dùng `createFigure` dựng primitive thủ công).

### 2.2. Nguyên nhân #2: `CirclePrimitive` chỉ hỗ trợ `radiusPx` (pixel), thiếu bán kính không gian toán học
- Tại [fastgeo/src/drivers/svg/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/drivers/svg/index.ts#L30-L33) và [fastgeo/src/drivers/canvas/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/drivers/canvas/index.ts#L80-L90), primitive `circle` chỉ đọc `prim.radiusPx` (bán kính cố định theo pixel).
- Không có cơ chế quy đổi bán kính đường tròn toán học `r` (theo `viewport` từ tọa độ thực sang pixel), nên đường tròn hình học `CircleEntity` không thể render đúng kích thước tương đối với các điểm/đoạn thẳng nếu không quy đổi qua `viewport` hoặc xuất dạng đa giác/cung theo đơn vị toán học.

### 2.3. Nguyên nhân #3: `buildScene` mặc định `bounds: [-5, 5] x [-5, 5]` và `fitViewport` làm méo tỷ lệ 1:1
- Tại [fastgeo/src/ir/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/ir/index.ts#L377), khi không truyền `options.bounds`, `buildScene` ép cứng `{ x: [-5, 5], y: [-5, 5] }` thay vì tự động tính `bounds` bao quanh các thực thể đầu vào (`autoFitBounds`). Các hình có tọa độ lớn hơn `5` (hoặc rất nhỏ) sẽ bị cắt mất khỏi khung nhìn.
- Tại [fastgeo/src/ir/index.ts](file:///d:/webdocs/js-compute-packages/fastgeo/src/ir/index.ts#L130-L150), kích thước mặc định là `640 x 400` với `padding = 36`. Với `bounds` vuông `[-5, 5] x [-5, 5]`, tỷ lệ trục $X$ là `56.8 px/đơn vị` trong khi trục $Y$ là `32.8 px/đơn vị` (**méo tỷ lệ ~1.73 lần**). Với hình học phẳng Euclide (`FastGeo`), sự méo tỷ lệ làm đường tròn biến dạng, hai đường vuông góc không còn góc vuông $90^\circ$ trên màn hình.

### 2.4. Nguyên nhân #4: Khoảng trống trong `verify-examples.mjs`
- [verify-examples.mjs](file:///d:/webdocs/js-compute-packages/JSAtlas/scripts/verify-examples.mjs) hiện chỉ kiểm tra code chạy không ném lỗi và trả về giá trị khác `undefined`, **chưa có kiểm định chất lượng SVG** (ví dụ cảnh báo/chặn khi `fastgeo` sinh ra SVG chỉ chứa `<g data-layer="entities">` với dãy chấm 1D hoặc chuỗi SVG rỗng).

### 2.5. Ghi nhận liên đới trên hệ sinh thái
- Qua rà soát chéo `*/src/ir/index.ts`, 3 gói còn lại (`fastcalc`, `fastgraph`, `faststats`) cũng có hàm `entityPreviewLayer` tương tự khi gọi `buildScene(entities)` / `renderSvg(entities)`. Tuy nhiên mức độ biểu hiện rõ nhất là ở `fastgeo` vì 51/51 MWE của `fastgeo` truyền trực tiếp mảng `GeoEntity` vào `renderSvg([...])`.

---

## 3. Đề xuất Giải pháp Khắc phục Triệt để

1. **Thay thế `entityPreviewLayer` trong `fastgeo/src/ir/index.ts` bằng bộ chuyển đổi hình học thật (`entitiesToLayer(entities, viewport, theme)`):**
   - Hỗ trợ đầy đủ các `CoreEntityKind` 2D của `fastgeo`:
     - `point`: vẽ chấm tròn nhỏ (`radiusPx: 4`) + nhãn tên điểm tại `(x, y)`.
     - `line`: cắt đường thẳng $ax + by + c = 0$ theo khung `viewport.bounds` để vẽ đoạn thẳng xuyên suốt khung nhìn.
     - `vector`: vẽ đoạn thẳng từ gốc đến ngọn kèm đầu mũi tên.
     - `triangle`: vẽ đa giác khép kín 3 cạnh $AB, BC, CA$ (tô nền mờ nhẹ nếu cần) + 3 đỉnh nếu muốn.
     - `circle`: vẽ đường tròn đúng tâm $(cx, cy)$ và bán kính toán học $r$ (quy đổi sang pixel chuẩn xác theo `viewport` tỷ lệ 1:1, hoặc nội suy đa giác đều 128 cạnh trong không gian toán học để tương thích tuyệt đối cả `SvgDriver`, `CanvasDriver`, và `hitTestScene`).
     - `arc` & `sector`: lấy mẫu cung tròn từ `startAngle` tới `endAngle` (với `sector` nối thêm về tâm và tô mờ).
     - `conic`: lấy mẫu đường cong cô-nic (`ellipse`, `parabola`, `hyperbola`) trong `viewport.bounds`.
     - `plane` / `sphere` (3D): chiếu 2D qua `project3D` mặc định hoặc hiển thị chú thích chiếu 3D.
2. **Bổ sung `autoFitGeoBounds(entities)` & khóa tỷ lệ 1:1 (`aspectEqual`):**
   - Khi `buildScene(entities)` không truyền `options.bounds`, tự động tính khung bao (kèm padding ~15%) từ tất cả điểm, đỉnh tam giác, tâm + bán kính đường tròn, cung... và **mở rộng trục ngắn hơn để đảm bảo `scaleX === scaleY`** (tỷ lệ hình học 1:1 chuẩn xác, đường tròn luôn tròn, góc vuông luôn $90^\circ$).
3. **Bổ sung kiểm định hình học vào `verify-examples.mjs` & `fastgeo/tests/`:**
   - Viết unit test trong `fastgeo/tests/` xác nhận `renderSvg([circle, line, triangle, point])` sinh ra `<polygon>`/`<polyline>`/`<line>`/`<circle>` đúng tọa độ thật, không còn nhãn giả `(<kind>)` xếp trên `y = 0`.
   - Kiểm tra trực quan lại trên `JSAtlas` với **Ví dụ IMO 2025 (`#/fastgeo/examples`)** và **`createConjugatePoint` (`#/fastgeo/fastgeo-createConjugatePoint`)**.
