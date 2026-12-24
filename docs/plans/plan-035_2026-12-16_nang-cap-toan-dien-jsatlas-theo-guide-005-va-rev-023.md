# Kế hoạch `plan-035`: Nâng cấp Toàn diện `JSAtlas` theo `guide-005` & `rev-023`

- **Mã tài liệu:** `plan-035`
- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–5)
- **Tiền nhiệm (Trước đó):** [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md) · [rev-023](../reviews/rev-023_2026-12-16_danh-gia-cau-truc-va-hien-thi-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*
- **Phạm vi:** `js-compute-packages/JSAtlas/` (`src/`, `scripts/`), `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`

---

## 1. Mục tiêu

Triển khai trọn vẹn kiến trúc mới của [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md) để khắc phục toàn bộ điểm yếu cấu trúc, ví dụ và UX trong [rev-023](../reviews/rev-023_2026-12-16_danh-gia-cau-truc-va-hien-thi-jsatlas.md):

1. Dọn sạch tệp/nhãn thừa (`faststat.ts`, `fast*.js`), nâng cấp `atlas.ts` hỗ trợ **`JsOutputContract`** (kiểu dữ liệu đầu ra, bảng trường `fields`, `consumerHint` cho thư viện khác, `sampleJson`), `scenarios[]`, `expectedOutput`, `JsLibraryCapabilities`, `JsLibraryStats`.
2. Bổ sung **Trang chủ Ma trận 12 Gói (`EcosystemDashboard`)**, **Chế độ Public vs Dev/Quản trị**, **Phân nhóm 3 môn học**, **Hash Routing `#/<pkg>/<api>`** và **Khối Năng lực / Giới hạn / Khoảng trống / Lộ trình (`Supported vs Gaps`)**.
3. Đa dạng hóa ví dụ & phủ **100% `exampleCaption` / `expectedOutput`**, tăng mạnh số lượng **ví dụ vẽ hình (`renderSvg` / `SceneIR`)** cho nhóm Giải tích, Thống kê, Đồ thị và 4 gói Vật lý.
4. Nâng cấp **UI/UX `ApiDetail` & `JsLiveRunner`** (Split-view 2 cột, chọn 12 `ThemeId`, phóng to toàn màn hình SVG, tải `.svg`/`.png`, phím tắt `Ctrl+Enter`, tab `SceneIR` JSON, `CanvasDriver` thật).

---

## 2. Lộ trình 5 Giai đoạn

### Giai đoạn 1: Chuẩn hóa Dữ liệu, Dọn tệp thừa & Hash Routing ✅
- [x] **Bước 1.1:** Xóa tệp thừa `JSAtlas/src/data/libraries/faststat.ts` (đã có `faststats.ts`) và đổi nhãn `fast*.js` ở `Sidebar.tsx:95` thành `12 fast* packages`.
- [x] **Bước 1.2:** Mở rộng `JSAtlas/src/types/atlas.ts` với `JsOutputContract` (`OutputDataKind`, `JsOutputField`, `consumerHint`, `sampleJson`), `JsExampleScenario`, `JsCapabilityTopic`, `JsLibraryCapabilities`, `JsLibraryStats` (tách riêng `computeCount`, `sceneBuilderCount`, `typeCount`, `internalCount`, `visualExampleCount`, `handwrittenMweCount`).
- [x] **Bước 1.3:** Nâng cấp `useLibraryExplorer.ts` hỗ trợ **Hash Routing** (`#/`, `#/<pkg>`, `#/<pkg>/<apiId>`), chế độ `viewMode: 'public' | 'dev'` (mặc định `'public'`), và bộ lọc `outputFilter: 'all' | 'svg' | 'table' | 'compute'`.
- [x] **Kiểm chứng GĐ 1:** `npm.cmd run lint` & `npm.cmd run build` tại `JSAtlas/` đạt 0 lỗi (`✓ built in 23.52s`).

### Giai đoạn 2: Xây dựng Metadata `capabilities/` & `EcosystemDashboard` + `LibraryOverview` mới ✅
- [x] **Bước 2.1:** Tạo thư mục `JSAtlas/scripts/capabilities/<pkg>.mjs` (12 tệp + `index.mjs`) khai báo rõ cho từng gói: `supported[]`, `constraints[]`, `gaps[]`, `roadmap[]`.
- [x] **Bước 2.2:** Cập nhật `sync-js-libraries.mjs` tự động trích xuất **`outputContract`** (phân giải kiểu trả về từ `.d.ts` thành danh sách `fields`, phân loại `outputKind` và gắn `consumerHint` cho `@webdocs/scene-renderer`/`@webdocs/domain-visuals`/`FastTableView`), tính toán `JsLibraryStats` và nhúng `capabilities` vào từng `src/data/libraries/<pkg>.ts`.
- [x] **Bước 2.3:** Tạo `src/components/ecosystem/EcosystemDashboard.tsx` (Ma trận 12 gói theo 3 cụm Toán/Lý/Hóa) và nâng cấp `LibrarySwitcher.tsx` (nhóm 3 môn) + `Sidebar.tsx` (badge `SVG`/`IR`/`TBL`/`TYPE`, ẩn `Internal` & thu gọn `Type` ở chế độ `Public`, bộ lọc nhanh) + `TopBar.tsx` + `App.tsx`.
- [x] **Bước 2.4:** Nâng cấp `LibraryOverview.tsx` với 4 chỉ số thực chất, khối **Năng lực Đã Hỗ trợ (`Supported`)**, khối **Giới hạn & Khoảng trống (`Constraints & Gaps`)** và **Hướng Phát triển Tiếp theo (`Roadmap`)**.
- [x] **Kiểm chứng GĐ 2:** `npm.cmd run atlas:verify` & `npm.cmd run atlas:build` PASS (`✓ built in 23.77s`).

### Giai đoạn 3: Phủ 100% `exampleCaption` & Bổ sung Ví dụ Vẽ hình + Đa kịch bản (`scenarios`) ✅
- [x] **Bước 3.1:** Cập nhật `scripts/mwe-generator.mjs` và `scripts/sync-js-libraries.mjs` tự động sinh `exampleCaption` (`expectedOutput`) rõ ràng cho mọi API chưa có caption tay, không còn gói nào có `captions=0`.
- [x] **Bước 3.2:** Bổ sung ví dụ vẽ hình (`buildScene` + `renderSvg`) và đa kịch bản (`scenarios[]`: *Tính toán* + *Vẽ hình SVG* + *Biên*) cho các API trọng tâm ở 7 gói đang ít hình vẽ:
  - `fastcalc` (đồ thị hàm số, tiếp tuyến, tích phân, bảng biến thiên, chuỗi Taylor)
  - `faststats` (histogram, boxplot, scatter regression, phân phối chuẩn)
  - `fastgraph` (đồ thị có hướng/vô hướng, cây khung, tô màu, Dijkstra)
  - `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum` (quỹ đạo, chu trình P-V, đường sức/mạch RLC, chuyển mức/phân rã)
- [x] **Bước 3.3:** Cập nhật `scripts/verify-examples.mjs` kiểm định **tất cả `scenarios[]`** của mọi API (bắt buộc `0 failed`, `0 stubs`, và cảnh báo nếu `captions === 0`).
- [x] **Kiểm chứng GĐ 3:** `npm.cmd run atlas:verify` PASS 100% mọi MWE & scenarios mới (`611 passed, 0 failed` Registry MWE; `539 passed, 0 failed, 0 stubs` Generated MWE; `0` gói thiếu `exampleCaption`; `atlas:build` PASS).

### Giai đoạn 4: Nâng cấp UI/UX `ApiDetail` & `JsLiveRunner` (Split-view, Theme Switcher, CanvasDriver thật) ✅
- [x] **Bước 4.1:** Nâng cấp `ApiDetail.tsx` sang bố cục **Split-view 2 cột** trên desktop (`>= 1280px`), bổ sung khối **"Dữ liệu Đầu ra & Hợp đồng Tích hợp (`OutputContract`)"** (hiển thị kiểu trả về, bảng cấu trúc từng trường đầu ra, gợi ý adapter/component cho thư viện tiêu thụ và nút Copy Sample JSON/TS shape), hiển thị nổi bật hộp **"Đầu vào → Đầu ra mong đợi (`expectedOutput`)"**, thanh chuyển tab nhiều kịch bản (`scenarios[]`), và phím tắt `Ctrl+Enter` để chạy sandbox.
- [x] **Bước 4.2:** Nâng cấp `JsLiveRunner.tsx` + `sandboxWorker.ts`:
  - Thêm **bộ chọn 12 `ThemeId`** trực tiếp trên thanh Sandbox để xem lại SVG/SceneIR theo từng theme ngay lập tức.
  - Thêm nút **Phóng to Toàn màn hình SVG**, **Tải xuống `.svg` / `.png`**, **Copy JSON**.
  - Bổ sung tab **`SceneIR`** (xem cấu trúc JSON trung gian của `SceneIR` khi ví dụ trả về `scene`).
  - Nâng cấp tab **`Canvas`** chạy trực tiếp `renderCanvas(scene, ctx)` khi ví dụ trả về `scene` (chỉ fallback SVG raster nếu ví dụ chỉ trả về chuỗi `svg` thô).
- [x] **Kiểm chứng GĐ 4:** `npm.cmd run atlas:build` PASS (`✓ built in 26.46s`) và kiểm tra trực quan trên trình duyệt tại `http://localhost:3000` (Split-view, `OutputContract`, `scenarios[]`, 12 `ThemeId`, `SceneIR`, `CanvasDriver` trực tiếp đều PASS).

### Giai đoạn 5: Kiểm chứng Toàn cục, Cập nhật Tài liệu & Khóa CI ✅
- [x] **Bước 5.1:** Cập nhật Mục 6 của [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md) dẫn chiếu sang [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md).
- [x] **Bước 5.2:** Chạy `npm.cmd run verify:structure` (`12/12 PASS`), `npm.cmd run atlas:verify` (`0 failed, 0 stubs`), `npm.cmd run atlas:build` (`PASS`) tại `js-compute-packages/` và `node scripts/verify-interface-symmetry.mjs` (`13/13 PASS`).
- [x] **Bước 5.3:** Đánh dấu hoàn thành `plan-035` và đồng bộ [docs/plans/README.md](README.md).
