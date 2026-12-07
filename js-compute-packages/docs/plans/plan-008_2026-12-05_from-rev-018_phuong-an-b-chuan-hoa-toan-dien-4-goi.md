# Kế hoạch Triển khai Phương án B — Chuẩn hóa Toàn diện Cú pháp 4 Gói

- **Ngày:** 2026-12-05
- **Tham chiếu:** `docs/reviews/rev-018_2026-12-05_danh-gia-toan-dien-thieu-chuan-hoa-cu-phap-va-giai-phap-triet-de.md`
- **Phạm vi:** `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`, `JSAtlas`

---

## Quy chuẩn Hợp đồng API Thống nhất (Unified Contract)

1. **Context Store (`*Context`)**:
   - Đủ 6 phương thức chuẩn trên cả 4 gói: `get(id)`, `has(id)`, `delete(id)`, `clear()`, `list()`, `clone(id, newId)`.
   - Khóa định danh thống nhất là `id` (loại bỏ dần `name` ở `fastcalc`, loại bỏ `deleteFunction` thay bằng `delete`).
2. **Khởi tạo đối tượng (`create*`)**:
   - Factory top-level chuẩn: `createPoint`/`createCircle`/... (`fastgeo`), `createFunction`/`createParametric`/... (`fastcalc`), `createGraph` (`fastgraph`), `createDataset`/`createRaw`/... (`faststat`).
3. **Biến đổi & Tính toán**:
   - Tách rạch ròi `get*` (đọc thuộc tính có sẵn) vs `compute*` / `solve*` / `analyze*` / `eval*` (tính toán & giải thuật).
4. **Render Pipeline 2 bước duy nhất**:
   - `buildScene(target, options?)` → `renderSvg(sceneOrTarget, options?)` / `renderCanvas(ctx2d, sceneOrTarget, options?)` + `SvgDriver.render()` / `renderToString()`.

---

## Lộ trình 4 Giai đoạn

1. **Giai đoạn 1:** Chuẩn hóa `Context Store` (`get`, `has`, `delete`, `clear`, `list`, `clone`) + khóa `id` trên cả 4 gói.
2. **Giai đoạn 2:** Chuẩn hóa Top-level `create*` factories và động từ `compute*` / `solve*` / `derive*` / `transform*`.
3. **Giai đoạn 3:** Chuẩn hóa Render Pipeline (`buildScene`, `renderSvg`, `renderCanvas`, `SvgDriver`, `CanvasDriver`).
4. **Giai đoạn 4:** Cập nhật `api-surface.json`, `JSAtlas` (`sync-js-libraries.mjs`, `mwe-generator.mjs`), chạy `verify:all`, `atlas:verify`, `atlas:build`.
