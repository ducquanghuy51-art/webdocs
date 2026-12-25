# Kế hoạch `plan-013`: Chuẩn hóa 4 Gói Hóa học Mới & Đồng bộ Toàn diện `js-compute-packages` (12 Gói)

**Trạng thái:** ✅ Hoàn thành (GĐ 1–4)  
**Ngày lập:** 2026-12-14  
**Tiền nhiệm (Trước đó):** [plan-012](plan-012_2026-12-13_chuan-hoa-js-compute-packages.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có — bước tiếp theo sau khi hoàn tất là đồng bộ 4 gói Hóa học sang `js-interface-packages` & `fastdocs` nếu chủ dự án yêu cầu)*  
**Phạm vi:** `js-compute-packages/` (`fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`, `package.json`, `scripts/run-all.mjs`, `docs-portal/`, `JSAtlas/`, `README.md`, `llms.txt`)

---

## 1. Bối cảnh & Hiện trạng sau khi Thêm 4 Gói Hóa học

Sau khi hoàn tất [plan-012](plan-012_2026-12-13_chuan-hoa-js-compute-packages.md) cho 8 gói Toán & Vật lý, **4 gói Hóa học** đã được tải về `js-compute-packages/`, chuẩn hóa cấu trúc gói cơ bản (`src/`, `tests/`, `dist/`, `package.json` 8 subpaths, `tsconfig.json`, `tsconfig.test.json`), đăng ký vào `workspaces` / `run-all.mjs` và tích hợp chạy thử thành công trên `JSAtlas` (`http://localhost:3001`, 562/562 Registry MWE pass):

| Gói Hóa học | Trạng thái hiện tại | Điểm cần chuẩn hóa tiếp theo |
| :--- | :--- | :--- |
| `fastgeneralchemistry` | Đã build `dist/`, tích hợp `JSAtlas` (162 API, 93 MWE registry) | Chưa chạy kiểm thử qua `run-all.mjs test`; `./themes` thiếu `defineTheme`, `withTheme`, `resolveContrastSafeColor`, `toThemeCssVars`; chưa có `docs/` & `docs-portal` |
| `fastinorganicchemistry` | Đã build `dist/`, tích hợp `JSAtlas` (152 API, 99 MWE registry) | Chưa chạy kiểm thử qua `run-all.mjs test`; `./themes` thiếu `defineTheme`, `withTheme`, `resolveContrastSafeColor`, `toThemeCssVars`; chưa có `docs/` & `docs-portal` |
| `fastorganicchemistry` | Đã build `dist/`, tích hợp `JSAtlas` (193 API, 85 MWE registry) | Chưa chạy kiểm thử qua `run-all.mjs test`; `./themes` thiếu `defineTheme`, `withTheme`, `resolveContrastSafeColor`, `toThemeCssVars`; chưa có `docs/` & `docs-portal` |
| `fastappliedchemistry` | Đã build `dist/`, tích hợp `JSAtlas` (169 API, 74 MWE registry) | Chưa chạy kiểm thử qua `run-all.mjs test`; `./themes` thiếu `THEMES`/`THEME_IDS` đủ bộ 10 API chuẩn; chưa có `docs/` & `docs-portal` |

### Nguyên tắc thực hiện
1. **Không phá vỡ API đang chạy** trên `JSAtlas` (539/539 MWE không stub đang pass).
2. **Giữ vững kỷ luật 0 runtime dependencies** và TypeScript strict (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `NodeNext`) trên cả **12/12 gói**.
3. **Tuân thủ quy chuẩn `js-compute-packages/AGENTS.md` & `guide-003`** (Mục 10 về `SceneIR`, `RenderSvgOptions`, `./themes` 10 API chuẩn, và Mục 6 về MWE).

---

## 2. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### Giai đoạn 1 — Kiểm thử 12/12 Gói & Chuẩn hóa Hợp đồng `SceneIR` / `./themes` (P0) ✅
- [x] **Bước 1.1 — Kiểm chứng `lint`, `build`, `test` toàn hệ 12/12 gói:**
  - Đã chạy `node scripts/run-all.mjs lint`, `node scripts/run-all.mjs build` và `node scripts/run-all.mjs test` tại `js-compute-packages/`: **12/12 gói đạt 100%** (`fastgeneralchemistry` 11/11, `fastinorganicchemistry` 11/11, `fastorganicchemistry` 10/10, `fastappliedchemistry` 12/12).
- [x] **Bước 1.2 — Rà soát hợp đồng `SceneIR` & `RenderSvgOptions` (theo Mục 10 `guide-003`):**
  - Đã kiểm tra `toViewportPoint` / `Viewport.padding` và bổ sung `readonly theme?: ThemeId | ThemeSpec | undefined` vào `SvgRenderOptions` / `RenderSvgOptions` kèm `resolveTheme(options?.theme ?? scene.theme)` trong `drivers/svg/index.ts` của cả 4 gói Hóa học.
- [x] **Bước 1.3 — Chuẩn hóa đủ bộ 10 API `./themes` (theo `js-compute-packages/AGENTS.md` §7.6):**
  - Đã chuẩn hóa và export đủ 10 API (`THEMES`, `THEME_IDS`, `getTheme`, `defineTheme`, `resolveTheme`, `withTheme`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars`) trong `./themes` của cả 4 gói Hóa học (giữ `THEME_SPECS` alias ở `fastappliedchemistry`).
  - Đã bổ sung test kiểm định 10 API `./themes` + `renderSvg({ theme })` override + WCAG AA (`>= 4.5`) cho cả 4 gói Hóa học.

---

### Giai đoạn 2 — Chuẩn hóa Tài liệu API & MWE Registry trong `JSAtlas` (P1) ✅
- [x] **Bước 2.1 — Kiểm tra & bổ sung `mwe-registry` cho 100% public runtime symbols:**
  - Đã kiểm toán 4 gói Hóa học và bổ sung **19 MWE** còn thiếu (`defineTheme`, `withTheme`, `resolveContrastSafeColor`, `toThemeCssVars` cho cả 4 gói; `isFastGeneralChemistryErrorCode` cho `fastgeneralchemistry`; `THEMES`, `relativeLuminance` cho `fastappliedchemistry`): đạt **0 missing runtime MWE** (`98` + `103` + `89` + `80` entries).
- [x] **Bước 2.2 — Chuẩn hóa phân loại 7 Trụ cột — 17 Nhóm con:**
  - Đã kiểm tra `sync:libraries`: cả 4 gói Hóa học đạt chuẩn đồng nhất `4a:5 | 4b:3 | 4c:4` và phân loại đầy đủ 7 Trụ cột.
- [x] **Bước 2.3 — Kiểm chứng `JSAtlas`:**
  - Đã chạy `npm --prefix JSAtlas run sync:libraries`, `verify:examples`, `lint`, `build`: **0 failed**, **0 stubs**.

---

### Giai đoạn 3 — Bổ sung Bộ Tài liệu `docs/` cho 4 Gói Hóa học & Kết nối `docs-portal/` (P1–P2) ✅
- [x] **Bước 3.1 — Tạo bộ tài liệu chuẩn `docs/` cho 4 gói Hóa học:**
  - Đã tạo đủ 3 tệp tài liệu chuẩn (`01-getting-started.md`, `02-core-concepts.md`, `05-api-reference.md`) trong `docs/` cho `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry` và `fastappliedchemistry`.
- [x] **Bước 3.2 — Kết nối 4 gói Hóa học vào `js-compute-packages/docs-portal/`:**
  - Đã cập nhật `docs-portal/.vitepress/config.mts` (`rewrites`, nhóm `nav` **Hóa học**, `sidebar` cho `/chem-general/`, `/chem-inorganic/`, `/chem-organic/`, `/chem-applied/`) và `docs-portal/index.md` giới thiệu đủ 12 gói.

---

### Giai đoạn 4 — Cập nhật Tài liệu Workspace & Nghiệm thu Toàn hệ 12/12 Gói (P2) ✅
- [x] **Bước 4.1 — Cập nhật `js-compute-packages/README.md` & `js-compute-packages/llms.txt`:**
  - Đã cập nhật danh sách và mô tả đủ **12 gói** (4 Toán + 4 Vật lý + 4 Hóa học), lệnh workspace và thư mục `docs-portal/` / `JSAtlas/` trong `README.md` và `llms.txt`.
- [x] **Bước 4.2 — Nghiệm thu toàn diện:**
  - `node scripts/run-all.mjs lint`, `build`, `test`: **12/12 gói đạt 100%** (`exit code 0`).
  - `npm --prefix JSAtlas run sync:libraries`, `verify:examples` (581/581 Registry MWE, 539/539 non-stub MWE, 0 stubs), `lint`, `build`: **0 lỗi** (`exit code 0`).
  - Đã cập nhật trạng thái hoàn thành vào `plan-013` và bảng tại [docs/plans/README.md](README.md).
- [x] **Bước 4.3 — Đề xuất bước tiếp theo cho các dự án khác (chờ chủ dự án đồng ý):**
  - Đã sẵn sàng trao đổi với chủ dự án về việc mở rộng tích hợp 4 gói Hóa học sang `@webdocs/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio` và `fastdocs`.
