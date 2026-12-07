# Báo cáo Kiểm kê Các Hàm Nội bộ Chưa Public API trong `fastgeo-ver-2`

- **Ngày lập:** 2026-12-05
- **Phạm vi:** `fastgeo-ver-2/src/**/*.ts` (đối chiếu với root entry [src/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/index.ts) và subpath `exports` trong [package.json](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/package.json))
- **Mục tiêu:** Liệt kê toàn bộ các hàm đang nằm ở mức nội bộ (chưa mở ra Public API của `fastgeo`), đặc biệt là nhóm hàm hình học/toán học tương tự `projectPointOnLine2D` để phục vụ đánh giá mở rộng API khi tích hợp với `Remotion-Components` hoặc người dùng cuối.

---

## 1. Nhóm A — Hàm Hình học & Toán học Nội bộ (`file-private`)

Đây là nhóm đáng chú ý nhất vì chứa các phép tính hình học trực tiếp mà người dùng bên ngoài thường cần (giống `projectPointOnLine2D`), nhưng hiện chỉ khai báo nội bộ trong file.

### 1.1. Trong [core/entities.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/core/entities.ts)

| Dòng | Chữ ký hàm | Mô tả / Vai trò | Đánh giá Public API |
| :--- | :--- | :--- | :--- |
| L222 | `projectPointOnLine2D(p: PointEntity, line: LineEntity): readonly [number, number]` | Chiếu vuông góc điểm 2D `p` lên đường thẳng `line` (đang dùng trong `createTheoremLine` cho đường thẳng Simson). | **Nên public cao** (`projectPointOnLine` trả về `PointEntity`). |
| L169 | `triangleSides(tri: TriangleEntity): readonly [number, number, number]` | Tính độ dài 3 cạnh `[a, b, c]` của tam giác (`BC, CA, AB`). | **Nên cân nhắc** (`computeTriangleSides` hoặc thuộc tính qua `getValue`). |
| L177 | `barycentricPoint(id, tri, u, v, w, operation, meta?): PointEntity` | Tạo điểm từ tọa độ tỷ cự `(u : v : w)` đối với tam giác `tri`. | **Nên cân nhắc** (bổ sung cho `toBarycentric` đã public ở `compute/index.ts` — tạo thành cặp thuận/nghịch `toBarycentric` ↔ `fromBarycentric`). |
| L203 | `circumcenterPoint(id, tri, operation, meta?): PointEntity` | Tính tâm đường tròn ngoại tiếp tam giác `tri`. | Đã có tương đương qua `createTriangleCenter(id, tri, 'circumcenter')`. |
| L49 | `coercePoint(input: PointInput, operation, fallbackId?): PointEntity` | Chuẩn hóa `PointInput` (`PointEntity` hoặc `[x, y]` / `[x, y, z]`) thành `PointEntity`. | Helper nội bộ (không cần public trực tiếp). |
| L66 | `makePoint(id, x, y, z, meta, operation): PointEntity` | Khởi tạo `PointEntity` bất biến sau validate. | Đã có public `createPoint`. |
| L89 | `makeLineFromPoints(id, p1, p2, segment, meta, operation): LineEntity` | Dựng `LineEntity` từ 2 điểm (có hỗ trợ `segment`). | Đã có public `createLine`. |
| L128 | `makeLineFromCoeffs(id, a, b, c, meta, operation): LineEntity` | Dựng `LineEntity` từ phương trình `ax + by + c = 0`. | Đã có public `createLine({ id, a, b, c })`. |
| L413 | `makeArcOrSector(kind, op, idOrOpts, ...)` | Dựng chung cho `ArcEntity` và `SectorEntity`. | Đã có public `createArc`, `createSector`. |
| L1417 | `mapEntityPoints(entity, fn, operation): GeoEntity` | Ánh xạ mọi điểm thành phần của một entity qua biến đổi `fn` (dùng cho `translate`, `rotate`, `reflect`, `homothety`, `invert`). | Không cần public (đã có `transformGeo`). |
| L40 | `validateMeta(meta, operation)` | Kiểm tra tính hợp lệ của `meta` object. | Helper nội bộ. |

### 1.2. Trong [ir/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/ir/index.ts)

| Dòng | Chữ ký hàm | Mô tả / Vai trò | Đánh giá Public API |
| :--- | :--- | :--- | :--- |
| L488 | `distPointToSegment(p: Point2D, a: Point2D, b: Point2D): number` | Tính khoảng cách Euclid từ điểm `p` đến **đoạn thẳng** `ab` (không phải đường thẳng vô hạn). | **Nên public cao** (hiện `computeDistance(point, line)` chỉ tính khoảng cách tới đường thẳng vô hạn). |
| L497 | `primitiveDistancePx(scene, prim, pxPt): number` | Tính khoảng cách (pixel) từ con trỏ đến primitive trong `SceneIR` (phục vụ `hitTestScene`). | Helper nội bộ cho `hitTestScene`. |
| L38 | `niceStep(rawStep: number): number` | Làm tròn bước chia trục tọa độ đẹp (`1, 2, 5 × 10^k`). | Helper nội bộ cho `niceTicks`. |
| L66 | `isBounds(input): input is Bounds` | Type guard phân biệt `Bounds` với `Point2D[]`. | Helper nội bộ. |
| L295 | `isSceneIR(val): val is SceneIR` | Type guard kiểm tra `SceneIR`. | Có thể cân nhắc export ở `fastgeo/ir`. |
| L299 | `isLayer(val): val is Layer` | Type guard kiểm tra `Layer`. | Helper nội bộ. |
| L303 | `entityPreviewLayer(entities, theme): Layer` | Tạo layer dựng nhanh từ danh sách entity. | Helper nội bộ cho `buildScene`. |

### 1.3. Trong [compute/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/compute/index.ts)

| Dòng | Chữ ký hàm | Mô tả / Vai trò | Đánh giá Public API |
| :--- | :--- | :--- | :--- |
| L38 | `asPoint(input, operation, fallbackId?): PointEntity` | Ép `PointInput` sang `PointEntity`. | Helper nội bộ. |
| L49 | `isEntityKind<T>(val, kind): val is T` | Type guard kiểm tra kind của entity. | Đã có public `isType(entity, kind)`. |
| L53 | `isPointInput(val): val is PointInput` | Type guard kiểm tra `PointInput`. | Helper nội bộ. |
| L263 | `tokenizeExpr(expr: string): Token[]` | Tokenizer cho biểu thức toán trong `evalExpr`. | Helper nội bộ. |

---

## 2. Nhóm B — Hàm Hạ tầng & Render Nội bộ (`file-private`)

Các hàm thuần nội bộ phục vụ I/O, render driver, theme, config:

- **[core/config.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/core/config.ts):**
  - `L15`: `parseSemver(v: string): readonly [number, number, number]`
- **[drivers/canvas/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/drivers/canvas/index.ts):**
  - `L15`: `isCanvasElement(target: unknown): target is CanvasLike`
  - `L19`: `isContext2D(target: unknown): target is Canvas2DContextLike`
  - `L33`: `drawPrimitiveCanvas(ctx, prim, vp, defaultInk): number`
- **[drivers/svg/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/drivers/svg/index.ts):**
  - `L6`: `escapeXml(str: string): string`
  - `L15`: `renderPrimitiveSvg(prim, vp, defaultInk): string`
- **[serialization/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/serialization/index.ts):**
  - `L6`: `replacer(_key, value)` (JSON replacer)
  - `L18`: `reviver(_key, value)` (JSON reviver)
  - `L122`: `escapeCsvCell(cell, delimiter): string`
  - `L197`: `escapeXmlText(text): string`
- **[themes/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/themes/index.ts):**
  - `L145`: `parseHexRgb(hex): readonly [number, number, number]`
  - `L165`: `channelLuminance(c8): number`
- **[internal/math/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/internal/math/index.ts):**
  - `L7`: `gcdBigInt(a: bigint, b: bigint): bigint`

---

## 3. Nhóm C — Các Module `internal/*` (Export giữa các file trong package, KHÔNG có trong `package.json#exports`)

Những hàm dưới đây được `export` trong thư mục `src/internal/` để dùng chéo nội bộ trong `fastgeo-ver-2`, người dùng ngoài không thể import hợp lệ qua `exports`:

- **[internal/math/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/internal/math/index.ts):**
  - Số hữu tỷ chính xác (`BigRat`): `ratNormalize`, `ratParse`, `ratAdd`, `ratSub`, `ratMul`, `ratDiv`, `ratCompare`, `ratToNumber`, `ratToString`
  - Độ ổn định số học & giá trị toán: `kahanSum`, `welfordStats`, `toMathValue`
- **[internal/utils/freeze.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/internal/utils/freeze.ts):**
  - `deepFreeze<T>(value: T, seen?): Readonly<T>`
- **[internal/validation/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/internal/validation/index.ts):**
  - `assertPlainObject`, `rejectUnknownKeys`, `validateId`, `validateEntityKind`, `validateFinite`, `validateRange`, `checkAborted`, `enforceLimit`

---

## 4. Phân biệt với Các Hàm Đã Public qua Subpath Exports

Các hàm sau **không nằm trong root `fastgeo` (`src/index.ts`)**, nhưng **đã được public chính thức qua subpath** trong [package.json](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/package.json):

- `fastgeo/ir`: `niceTicks`, `fitViewport`, `toViewportPoint`, `axesLayer`, `legendLayer`, `hitTestScene`, `getSceneLatexLabels` (bên cạnh các hàm `buildScene`, `createSceneBuilder`, `createFigure`, `createProjector3D`, `project3D`, `shapeLayer`, `markLayer`, `labelLayer` có ở cả root).
- `fastgeo/svg`: `renderSvg`.
- `fastgeo/canvas`: `renderCanvas`.
- `fastgeo/themes`: `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `toThemeCssVars`.
- `fastgeo/errors`: `isFastGeoError`, `isFastGeoErrorCode`.
- `fastgeo/serialization`: `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited` (bên cạnh `buildLegend`, `renderLegend` có ở cả root).

---

## 5. Đề xuất Ưu tiên Bổ sung Public API cho `fastgeo-ver-2`

Nếu muốn nâng cấp trải nghiệm dựng hình (như ví dụ `SimsonLine` vừa làm), 4 hàm sau có giá trị thực tiễn cao nhất để public trực tiếp từ `fastgeo`:

1. **`projectPointOnLine(id, point, line)`** — nâng cấp từ `projectPointOnLine2D` ở [entities.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/core/entities.ts#L222), trả về `PointEntity` thay vì phải vòng qua `createMidpoint(id, P, reflect(P, line))`.
2. **`fromBarycentric(id, tri, u, v, w)`** — public hóa `barycentricPoint` ở [entities.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/core/entities.ts#L177) để đối xứng với `toBarycentric`.
3. **`computePointToSegmentDistance(point, a, b)`** — chuẩn hóa từ `distPointToSegment` ở [ir/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/ir/index.ts#L488) (và có thể kèm `isPointOnSegment(point, a, b)`).
4. **`computeTriangleSides(tri)`** — public hóa `triangleSides` ở [entities.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgeo-ver-2/src/core/entities.ts#L169) để lấy nhanh `[a, b, c]`.
