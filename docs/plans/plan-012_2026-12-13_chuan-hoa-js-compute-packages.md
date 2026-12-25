# Kế hoạch `plan-012`: Chuẩn hóa Toàn diện `js-compute-packages` (8 Gói Toán & Vật lý)

**Trạng thái:** ✅ Hoàn thành (GĐ 1–4)  
**Ngày lập:** 2026-12-13  
**Tiền nhiệm (Trước đó):** [rev-003](../reviews/rev-003_2026-12-13_danh-gia-thong-nhat-va-lech-pha-js-compute-packages.md) · [plan-010](plan-010_2026-12-13_dong-bo-webdocs-voi-cac-goi-js-compute-moi.md) · [plan-011](plan-011_2026-12-13_khac-phuc-triet-de-loi-mdx-book-studio.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có — nền tảng chuẩn để tiếp nhận 4 gói Hóa học trong `guide-003`)*  
**Phạm vi:** `js-compute-packages/` (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `scripts/`, `docs-portal/`, `JSAtlas/`) và `docs/guide/guide-003_*.md`

---

## 1. Mục tiêu & Nguyên tắc

Khắc phục triệt để các điểm lệch pha đã chỉ ra trong [rev-003](../reviews/rev-003_2026-12-13_danh-gia-thong-nhat-va-lech-pha-js-compute-packages.md) giữa **4 gói Toán** và **4 gói Vật lý**, đồng thời chốt chuẩn kỹ thuật trước khi xây dựng và tích hợp **4 gói Hóa học** (`fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`):
1. **Không phá vỡ API đang chạy** tại `JSAtlas`, `@webdocs/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio` và `fastdocs`.
2. **Giữ vững kỷ luật 0 runtime dependencies** và TypeScript strict (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `NodeNext`) trên cả 8/8 gói.
3. **Chuẩn hóa ở tầng nguồn (`js-compute-packages`)** để các studio không phải tự viết workaround cho từng gói lẻ.

---

## 2. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### Giai đoạn 1 — Chuẩn hóa Hợp đồng `SceneIR` & `RenderSvgOptions` (P0–P1) ✅
- [x] **Bước 1.1 — Chuẩn hóa `Viewport.padding` trên cả 8 gói:**
  - Đã cập nhật `toViewportPoint()` (và kéo theo `hitTestScene()`, `getSceneLatexLabels()`) trong 4 gói Toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) qua `normalizeViewportPadding()` để xử lý an toàn cả `padding: number` lẫn `{ top, right, bottom, left }` và tọa độ `[x, y] | { x, y }`.
- [x] **Bước 1.2 — Chuẩn hóa `CirclePrimitive`, `TextPrimitive` & `layer.id`:**
  - Đã kiểm chứng các hàm dựng và driver `SceneIR` của cả 8 gói build sạch với `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`.
- [x] **Bước 1.3 — Chuẩn hóa `RenderSvgOptions`:**
  - Đã bổ sung `readonly theme?: ThemeId | ThemeSpec | undefined` vào `RenderSvgOptions` / `SvgRenderOptions` và đấu nối `resolveTheme(options?.theme ?? scene.theme)` trong `drivers/svg/index.ts` của cả 4 gói Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`).
  - Đã chạy `node scripts/run-all.mjs lint` & `build`: **8/8 gói đạt** (`0 errors`).

---

### Giai đoạn 2 — Chuẩn hóa `package.json`, `scripts` & Môi trường Kiểm thử (P1–P2) ✅
- [x] **Bước 2.1 — Gỡ đường dẫn hard-code trong `fastgraph` & `faststats`:**
  - Đã sửa `fastgraph/package.json` và `faststats/package.json`: bỏ `..\JSAtlas\node_modules\.bin\tsc.cmd`, thống nhất dùng `tsc` chuẩn.
  - Đã cập nhật `workspaces` trong `js-compute-packages/package.json` đủ 8 gói.
- [x] **Bước 2.2 — Khắc phục môi trường chạy `test` ở gốc `js-compute-packages/`:**
  - Đã sửa `tests/wave4-audit.test.ts` ở cả 4 gói Toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) để tự nhận diện đúng `pkgRoot` khi chạy trực tiếp từ `tests/` (`tsx`) lẫn từ `dist-test/tests/`.
- [x] **Bước 2.3 — Kiểm chứng `run-all.mjs`:**
  - Đã chạy `node scripts/run-all.mjs test` tại `js-compute-packages/`: **8/8 gói đạt 100%** (0 lỗi).

---

### Giai đoạn 3 — Chuẩn hóa Tài liệu `docs/` cho 4 Gói Vật lý & `docs-portal/` (P2) ✅
- [x] **Bước 3.1 — Bổ sung bộ tài liệu chuẩn `docs/` cho 4 gói Vật lý:**
  - Đã tạo bộ tài liệu chuẩn (`01-getting-started.md`, `02-core-concepts.md`, `05-api-reference.md`) trong `docs/` cho `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics` và `fastnuclearquantum`.
- [x] **Bước 3.2 — Kết nối đầy đủ vào `js-compute-packages/docs-portal/`:**
  - Đã cập nhật `docs-portal/.vitepress/config.mts` (`rewrites`, `nav` nhóm Toán học & Vật lý, `sidebar` cho cả 8 gói) và `docs-portal/index.md`.

---

### Giai đoạn 4 — Cập nhật `guide-003` & Nghiệm thu Chuẩn Mở rộng (Hóa học) ✅
- [x] **Bước 4.1 — Cập nhật chuẩn thiết kế trong `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`:**
  - Đã bổ sung **Mục 10 — Quy chuẩn Đồng bộ `SceneIR`, `RenderSvgOptions` & `package.json`** chốt các quy tắc `Viewport.padding`, `radiusPx`, `at`, `layer.id` duy nhất, `RenderSvgOptions.theme` và `package.json` scripts cho các gói mới (như 4 gói Hóa học).
- [x] **Bước 4.2 — Nghiệm thu toàn bộ `js-compute-packages` & `JSAtlas`:**
  - `node scripts/run-all.mjs lint`, `build`, `test` đã đạt **8/8 gói** (`100%`).
  - Đã chạy `npm.cmd run sync:libraries`, `npm.cmd run verify:examples`, `npm.cmd run lint`, `npm.cmd run build` tại `js-compute-packages/JSAtlas/`.
  - Đã đánh dấu hoàn thành `plan-012` và cập nhật bảng tại [docs/plans/README.md](README.md).
