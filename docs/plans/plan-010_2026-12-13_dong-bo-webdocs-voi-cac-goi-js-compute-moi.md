# Kế hoạch `plan-010`: Đồng bộ Toàn bộ Hệ thống `webdocs` với Các Gói `js-compute-packages` Mới

**Trạng thái:** ✅ Hoàn thành (GĐ 1–6)  
**Ngày lập:** 2026-12-13  
**Tiền nhiệm (Trước đó):** [plan-009](plan-009_2026-12-12_chuan-hoa-co-che-va-noi-dung-js-interface-packages.md) · [plan-007](plan-007_2026-12-12_thong-nhat-hop-dong-hien-thi-sceneir-chung.md) · [plan-008](plan-008_2026-12-12_tich-hop-js-compute-vao-mdx-book-studio.md)  
**Kế nhiệm (Tiếp theo):** *(Chưa có — các đợt tích hợp gói mới tiếp theo như nhóm Hóa học sẽ kế thừa khung chuẩn hóa của kế hoạch này)*  
**Phạm vi:** `js-compute-packages/` (`scripts/`, `docs-portal/`, `docs/`), `js-interface-packages/scene-renderer/`, `js-interface-packages/slidekit-studio/`, `js-interface-packages/remotion-studio/`, `js-interface-packages/mdx-book-studio/`, `fastdocs/`, `scripts/`, `docs/`

---

## 1. Bối cảnh & Hiện trạng Kiểm toán (Audit)

Hiện tại thư mục `js-compute-packages/` đã mở rộng từ **4 gói Toán** (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) lên **8 gói** với sự bổ sung **4 gói Vật lý mới**:
- `fastmechanicdynamics` (Cơ học & Động lực học, Dao động & Sóng cơ)
- `fastthermodynamics` (Nhiệt học & Chất khí)
- `fastelectromagnetics` (Điện học, Từ học, Cảm ứng điện từ & Sóng điện từ)
- `fastnuclearquantum` (Quang điện, Mẫu Bohr, Tia X, Hạt nhân & Phóng xạ)

Cả 4 gói mới đều đã có mã nguồn TypeScript, build `dist/`, test đạt và đã được tích hợp đầy đủ vào `js-compute-packages/JSAtlas` (211/211 Registry MWEs đạt, 539/539 non-stub MWEs đạt, `tsc --noEmit` và `vite build` sạch). Tuy nhiên, qua rà soát thực tế toàn bộ mã nguồn `webdocs`, **5 tầng còn lại đang bị lệch pha** so với 8 gói hiện có:

1. **Nội bộ `js-compute-packages/`:**
   - `js-compute-packages/scripts/run-all.mjs` vẫn hard-code danh sách cũ `['fastgeo.js', 'fastcalc.js', 'fastgraph.js', 'faststat.js']` (sai tên thư mục đã bỏ `.js` và thiếu 4 gói Vật lý).
   - `js-compute-packages/docs-portal/.vitepress/config.mts` vẫn cấu hình `rewrites`, `nav`, `sidebar` trỏ tới `../fastgeo.js/docs/...`, `../fastcalc.js/docs/...`, `../fastgraph.js/docs/...`, `../faststat.js/docs/...` và chưa có 4 gói Vật lý.
2. **Tầng hợp đồng hiển thị `js-interface-packages/scene-renderer/`:**
   - `package.json` mới phụ thuộc `fastcalc`; `src/types.ts` import `SceneIR`, `ThemeId`, `Viewport` từ `fastcalc/types`. Chưa có bảng định danh gói chuẩn (`FastPackageId` cho đủ 8 gói) và chưa có bộ test kiểm chứng `SceneIR` sinh ra từ 4 gói Vật lý đi qua `UnifiedSceneView` / `viewport` / `latex-overlay` / `playback`.
3. **Tầng `js-interface-packages/slidekit-studio/`:**
   - `package.json` mới khai báo 4 gói Toán (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`).
   - `vite.config.ts` chưa có alias subpath cho các gói `fast*` mới.
   - `src/slide-kit/compute/adapters.ts` mới chỉ có adapter cho 4 gói Toán; Slide Catalog & Live Deck chưa có nhóm môn Vật lý dùng 4 gói mới.
4. **Tầng `js-interface-packages/remotion-studio/`:**
   - `package.json` mới khai báo 4 gói Toán.
   - `vite.config.ts` dùng regex `^fast(calc|geo|graph|stats)...` nên chưa resolve 4 gói Vật lý.
   - `src/adapters/jsCompute.tsx` và `src/examples/` chưa kết nối `SceneIR` từ 4 gói Vật lý (trong khi `@lib/physics` chỉ là thư viện UI/animation riêng của `remotion-studio`).
5. **Tầng `js-interface-packages/mdx-book-studio/` & `fastdocs/`:**
   - `src/core/blocks.ts` giới hạn `FAST_COMPUTE_ENGINES = ["fastcalc", "fastgeo", "fastgraph", "faststats"] as const`.
   - `src/compiler/run-figure.ts` (`PRESET_RUNNER` và thông báo lỗi `ERR_MODULE_NOT_FOUND`) mới hỗ trợ 4 gói Toán.
   - `books/fast-compute-showcase/` chưa có minh họa `.fig.ts` và preset `<FastFigure>` cho 4 gói Vật lý; gói đóng gói `fastdocs/vendor/mdx-books-*.tgz` cần được build lại và đồng bộ sau khi mở rộng.

---

## 2. Nguyên tắc Đồng bộ & Bảo toàn

1. **Tuân thủ `AGENTS.md` của gốc và từng dự án con:** Không commit/push tự động; mọi thay đổi liên dự án thực hiện theo từng giai đoạn rõ ràng, giữ nguyên comment/docstring hiện có không liên quan.
2. **Chuẩn hóa một nguồn sự thật (Single Source of Truth) cho danh sách gói:** Tránh lặp lại danh sách `fastcalc | fastgeo | ...` thủ công ở nhiều file dễ lệch pha khi thêm gói mới (như nhóm Hóa học trong tương lai).
3. **Bảo toàn đặc thù từng ứng dụng giao diện:**
   - `slidekit-studio`: Giữ nguyên `1280×720`, quy tắc tách riêng `.compute.ts` và `.interface.tsx` trong Live Deck, 32 Transitions / 42 Animations.
   - `remotion-studio`: Giữ nguyên `useSafeFrame()`, `svg-foreign-object` KaTeX, và API hiện hữu của `@lib/physics`.
   - `mdx-book-studio` & `fastdocs`: Giữ nguyên kiến trúc build-time figure compiler + `disk-cache`, `reader-gate` (`free`/`paid`), `paged.css` + `fallbackSvg`, và luồng đóng gói `.tgz` sang `fastdocs`.
4. **Tương thích Windows PowerShell:** Mọi lệnh kiểm tra dùng `npm.cmd` (tránh lỗi `ExecutionPolicy` với `npm.ps1`).

---

## 3. Lộ trình Triển khai Chi tiết (6 Giai đoạn)

### Giai đoạn 1 — Chuẩn hóa Nội bộ `js-compute-packages/` (`scripts`, `docs-portal`, `docs/guide`) ✅
- [x] **Bước 1.1 — Kiểm chứng toàn bộ 8 gói compute:**
  - Đảm bảo cả 8 gói (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`) đều có đủ `package.json` (`exports` chuẩn `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`), `dist/*.js` + `dist/*.d.ts`, và vượt qua `lint`, `build` (8/8 đạt; 4 gói Vật lý đạt 15+8+8+10 = 41/41 test; lưu ý `fastgeo/tests/wave4-audit.test.ts` cần chạy sau `tsc -p tsconfig.test.json` khi có `@types/node`).
- [x] **Bước 1.2 — Sửa `js-compute-packages/scripts/run-all.mjs`:**
  - Thay mảng hard-code cũ `['fastgeo.js', 'fastcalc.js', 'fastgraph.js', 'faststat.js']` bằng danh sách chuẩn 8 thư mục thực tế (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`), tự động nạp `PATH` tới `JSAtlas/node_modules/.bin` và hỗ trợ chạy `npm.cmd` trên Windows.
- [x] **Bước 1.3 — Cập nhật `js-compute-packages/docs-portal/.vitepress/config.mts` & `index.md`:**
  - Sửa toàn bộ đường dẫn `rewrites` từ `../fast*.js/docs/:slug*` sang `../fast*/docs/:slug*` khớp cấu trúc thư mục hiện tại.
  - Cập nhật `nav`, `sidebar` và hero actions trỏ sang `JSAtlas` (`http://localhost:3001`) cho nhóm 4 gói Vật lý & toàn bộ 8 gói.
- [x] **Bước 1.4 — Cập nhật tài liệu chuẩn `js-compute-packages/docs/guide/guide-002_2026-12-10_kieu-du-lieu-dau-ra-fast-packages.md`:**
  - Bổ sung mục `3.5`–`3.8` tổng hợp subpath chuẩn và các hàm dựng `SceneIR` miền Vật lý của 4 gói mới.

---

### Giai đoạn 2 — Chuẩn hóa Hợp đồng & Kiểm chứng tại `@webdocs/scene-renderer` ✅
*(Kế thừa và hoàn tất phần P2 của `plan-009` bằng gói thật thay cho khung dự phòng)*
- [x] **Bước 2.1 — Khai báo Registry định danh gói chuẩn trong `scene-renderer/src/types.ts`:**
  - Đã bổ sung `FAST_COMPUTE_PACKAGE_IDS`, `FastComputePackageId`, `FastComputeDomain`, `FastComputePackageMeta`, `FAST_COMPUTE_PACKAGES` và `isFastComputePackageId` cho đủ 8 gói (`math` / `physics`), re-export tại `scene-renderer/src/index.ts`.
- [x] **Bước 2.2 — Kiểm chứng tương thích `SceneIR` của 4 gói Vật lý:**
  - Đã bổ sung test trong `scene-renderer/src/scene-renderer.test.ts` kiểm tra `SceneIR` thật từ `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`.
  - Đã phát hiện và chuẩn hóa xử lý `padding` dạng `{ top, right, bottom, left }` (như trong `fastelectromagnetics`) và tọa độ điểm `{ x, y } | [x, y]` tại `viewport.ts` (`normalizeViewportPadding`, `projectScenePoint`) & `latex-overlay.ts` (`extractLatexOverlays`).
- [x] **Bước 2.3 — Build & kiểm tra `@webdocs/scene-renderer`:**
  - Đã chạy `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd test` tại `js-interface-packages/scene-renderer/` (5/5 test đạt, `dist/` cập nhật).

---

### Giai đoạn 3 — Tích hợp 4 Gói Vật lý vào `slidekit-studio` ✅
- [x] **Bước 3.1 — Dependencies & Alias:**
  - Đã bổ sung 4 gói (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`) vào `slidekit-studio/package.json` và tạo liên kết junction trong `node_modules/`.
  - Đã cập nhật `slidekit-studio/vite.config.ts` với regex alias cho cả 8 gói `fast*` (`calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum`) trên các subpath `/ir`, `/svg`, `/canvas`, `/themes`, `/errors`, `/serialization`, `/types`.
- [x] **Bước 3.2 — Mở rộng `src/slide-kit/compute/adapters.ts`:**
  - Đã bổ sung `computeFastMechanicsProjectile`, `computeFastThermoCarnot`, `computeFastEmWave`, `computeFastNuclearBohr` (và re-export tại `src/slide-kit/compute/index.ts`).
  - Đã bổ sung test trong `src/slide-kit/compute/compute-adapters.test.ts` (12/12 test đạt).
- [x] **Bước 3.3 — Slide Catalog & Live Deck Demo môn Vật lý:**
  - Đã mở rộng `LiveDeckPackageBadge` trong `src/catalog/data/live-decks.ts` cho 4 gói Vật lý.
  - Đã tạo ví dụ Live Deck `quang-dien-bohr` (`quang-dien-bohr.compute.ts`, `quang-dien-bohr.interface.tsx`, `quang-dien-bohr.mdx`) dùng `fastnuclearquantum` và đăng ký vào `src/catalog/data/live-deck-registry.ts` dưới `subject: 'physics'`.
- [x] **Bước 3.4 — Kiểm tra `slidekit-studio`:**
  - Đã chạy `npm.cmd run lint`, `node --import tsx --test src/slide-kit/compute/compute-adapters.test.ts` (12/12 đạt) và `npm.cmd run build` (✓ built in 7.20s).

---

### Giai đoạn 4 — Tích hợp 4 Gói Vật lý vào `remotion-studio` ✅
- [x] **Bước 4.1 — Dependencies & Vite Regex Alias:**
  - Đã bổ sung 4 gói Vật lý (`file:../../js-compute-packages/<pkg>`) vào `remotion-studio/package.json` và tạo liên kết junction trong `node_modules/`.
  - Đã cập nhật `remotion-studio/vite.config.ts` mở rộng regex `^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum)...`.
- [x] **Bước 4.2 — Kết nối `src/adapters/jsCompute.tsx` & Giữ nguyên `@lib/physics`:**
  - Đã bổ sung `buildFastMechanicsProjectileScene`, `buildFastThermoCarnotScene`, `buildFastEmWaveScene`, `buildFastNuclearBohrScene` trong `src/adapters/jsCompute.tsx` cho `<SceneIRCanvas />`, giữ nguyên hoàn toàn API `@lib/physics`.
  - Đã bổ sung chuẩn hóa bán kính `circle` (`radiusPx ?? radius ?? r`) và tọa độ `text` (`at ?? position ?? point`) tại `scene-renderer/src/UnifiedSceneView.tsx` & `latex-overlay.ts` sau khi test Vitest phát hiện sai khác giữa các gói Vật lý.
- [x] **Bước 4.3 — Ví dụ & Kiểm thử:**
  - Đã tạo composition `NuclearBohrQuantum` (`src/examples/FastNuclearQuantum_01_QuangDienBohr_buildBohrEnergyScene.tsx`) và export tại `src/examples/index.ts`.
  - Đã bổ sung test trong `src/adapters/jsCompute.test.tsx`; chạy `npm.cmd run lint`, `npm.cmd test` (**9 files / 150 tests passed**) và `npm.cmd run build` (**✓ built in 7.02s**) tại `js-interface-packages/remotion-studio/`.

---

### Giai đoạn 5 — Tích hợp vào `mdx-book-studio` & Đồng bộ sang `fastdocs` ✅
- [x] **Bước 5.1 — Mở rộng `FAST_COMPUTE_ENGINES` & Dependencies:**
  - Đã mở rộng `FAST_COMPUTE_ENGINES` trong `mdx-book-studio/src/core/blocks.ts` lên đủ 8 gói; bổ sung 4 gói Vật lý vào `mdx-book-studio/package.json` và tạo liên kết junction trong `node_modules/`.
- [x] **Bước 5.2 — Mở rộng `src/compiler/run-figure.ts` & `src/compiler/check-svg.ts`:**
  - Đã mở rộng `PRESET_RUNNER` và thông báo `ERR_MODULE_NOT_FOUND` trong `run-figure.ts` hỗ trợ đủ 4 gói Vật lý mới.
  - Đã chuẩn hóa `check-svg.ts` (khi `allowDirectColors: true`) để nhận thuộc tính `data-*` an toàn, cho phép `\` trong `data-latex`, thực thể `&#39;` trong `font-family` và tự động gắn `idPrefix-` cho `id`/`url(#...)` sinh từ `js-compute-packages`.
- [x] **Bước 5.3 — Mở rộng Sách mẫu `books/fast-compute-showcase/` & Unit Test:**
  - Đã thêm 4 hình `.fig.ts` (`projectile-motion.fig.ts`, `carnot-cycle.fig.ts`, `em-wave.fig.ts`, `bohr-energy.fig.ts`) và mục 5–8 vào `lesson.mdx` của `fast-compute-showcase`.
  - Đã bổ sung test trong `tests/fast-figure.test.ts` (9/9 test trong `fast-figure.test.ts` + `fast-scene-view.test.tsx` đạt), build `books/fast-compute-showcase` và `npm.cmd run pack:lib` (`mdx-books-0.34.1.tgz`).
- [x] **Bước 5.4 — Đồng bộ sang `fastdocs` & Kiểm tra Cổng đọc:**
  - Đã cài bản `mdx-books-0.34.1.tgz` mới vào `fastdocs` (`--no-package-lock` do `fastdocs/package-lock.json` có xung đột lockfile cũ) và chạy đạt `typecheck` (**0 errors**), `vitest` (**11 files / 62 tests passed**) và `next build` (**✓ Compiled successfully in 39.2s**).

---

### Giai đoạn 6 — Đồng bộ Công cụ Gốc (`scripts/`, `docs/`) & Nghiệm thu Toàn Hệ thống ✅
- [x] **Bước 6.1 — Cập nhật `scripts/portal.mjs` & Tài liệu Hướng dẫn:**
  - Đã cập nhật mô tả `JSAtlas` trong `scripts/portal.mjs` và `docs/guide/guide-001_2026-12-11_khoi-dong-cac-ung-dung-interface-va-trang-chu.md` phản ánh đủ 8 gói Toán & Vật lý.
- [x] **Bước 6.2 — Kiểm tra Quy trình Mở rộng Cho Tương lai (Nhóm Hóa học):**
  - Đã bổ sung mục **9. Checklist 5 Bước Tích hợp Gói `fast*` Mới từ Google AI Studio vào `webdocs`** vào cuối `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`.
- [x] **Bước 6.3 — Nghiệm thu Toàn Hệ thống (`status` & kiểm thử chéo):**
  - Đã chạy `npm.cmd run verify:examples` & `npm.cmd run lint` trong `JSAtlas`, `npm.cmd run status` tại gốc `d:\webdocs`, và xác nhận tất cả các tầng (8 gói `js-compute`, `JSAtlas`, `@webdocs/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) đều đã đồng bộ và build/test sạch.
  - Đã đánh dấu hoàn thành `plan-010` và cập nhật bảng tại [docs/plans/README.md](README.md).

---

## 4. Ma trận Kiểm tra & Lệnh Nghiệm thu (Windows PowerShell)

| Khu vực | Lệnh kiểm tra chuẩn | Tiêu chí đạt |
| :--- | :--- | :--- |
| **`js-compute-packages/*`** | `node scripts/run-all.mjs test` | 8/8 gói build & pass 100% test |
| **`JSAtlas`** | `npm.cmd run sync:libraries; npm.cmd run verify:examples; npm.cmd run lint; npm.cmd run build` | Toàn bộ Registry MWEs pass 100%, 0 lỗi TS/Vite |
| **`scene-renderer`** | `npm.cmd run lint; npm.cmd run build; npm.cmd test` | `dist/` cập nhật, test SceneIR 8 gói pass |
| **`slidekit-studio`** | `npm.cmd run lint; npm.cmd run build` | 0 lỗi TS, build sạch, Live Deck Vật lý chạy được |
| **`remotion-studio`** | `npm.cmd run lint; npm.cmd test; npm.cmd run build` | 0 lỗi TS, Vitest pass, build sạch |
| **`mdx-book-studio` + `fastdocs`** | `npm.cmd run check` (tại `d:\webdocs`) | `sync:mdx-books` khớp, `mdx-book-studio` + `fastdocs` pass 100% |
