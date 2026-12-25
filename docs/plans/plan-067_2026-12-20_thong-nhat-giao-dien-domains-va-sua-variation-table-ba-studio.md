# Kế hoạch `plan-067`: Thống nhất 100% Giao diện `Components → Domains` & Sửa lỗi `VariationTableView` trên 3 Studio

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4 · Hậu kiểm [rev-081](../reviews/rev-081_2026-12-20_hau-kiem-anh-chup-thuc-te-domains-plan-067.md))
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `@webdocs/domain-visuals` · `@webdocs/studio-shell` · `mdx-book-studio` · `slidekit-studio` · `remotion-studio`
- **Tiền nhiệm (Trước đó):** [rev-080_2026-12-20_danh-gia-va-de-xuat-giao-dien-domains-ba-studio.md](../reviews/rev-080_2026-12-20_danh-gia-va-de-xuat-giao-dien-domains-ba-studio.md) · [plan-066](plan-066_2026-12-20_thong-nhat-giao-dien-chi-tiet-examples-detail-ba-studio.md) · [rev-079](../reviews/rev-079_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-detail-plan-066.md)
- **Kế nhiệm (Tiếp theo):** [rev-081](../reviews/rev-081_2026-12-20_hau-kiem-anh-chup-thuc-te-domains-plan-067.md) (còn 2 điểm đánh bóng nhỏ ở Remotion/MDX-Book)

## 1. Mục tiêu & Quyết định đã duyệt

Dựa trên đánh giá trực quan `rev-080` (ảnh `1440×900`) và xác nhận của chủ dự án:
1. **Mặc định khi bấm `Domains` trên sidebar:** mở chế độ **`Grid` (3 cột thoáng, Inspector mặc định ĐÓNG)** ở cả 3 studio.
2. **Ẩn thanh filter Gallery khi vào Detail/Stage:** khi đang xem chi tiết 1 component, ẩn hoàn toàn thanh chip lọc phía trên và chỉ giữ **sub-bar 1 dòng** (`← Danh sách (<count>)` + tên/badges + `<Prev | Next>` + `Copy Snippet` + `Inspector`).
3. **Sửa triệt để 2 lỗi gốc của `VariationTableView`** trong `@webdocs/domain-visuals` (dấu đạo hàm `+ 0 0 0 -` và `-∞`/`+∞` đè viền dọc).
4. **Kết hợp điểm mạnh 3 studio:**
   - **MDX-Book:** Inspector đóng mặc định, lưới 3 cột, dropdown `Mọi gói js-compute ▼`, Stage trọn khung.
   - **SlideKit:** `Stage | Grid | List`, ô tìm kiếm nhanh, chip `Diagrams 7`, Props JSON chỉnh trực tiếp.
   - **Remotion:** `<Player>` trực tiếp + `Static React` / `Replay` trong slot `mediaControls`, ghi chú Native vs Canonical.
5. **Nghiệm thu bằng ảnh chụp thực tế `1440×900` trên cả 6 màn hình** (chụp bù riêng Remotion Domains Gallery vì `step_100` trước đó đang mở trang `Examples`).

## 2. Nguyên nhân gốc đã xác định trong mã nguồn

| Vấn đề | File gốc | Nguyên nhân |
| :--- | :--- | :--- |
| `-∞` và `+∞` đè viền dọc | [domain-visuals/src/math/index.tsx](../../js-interface-packages/domain-visuals/src/math/index.tsx#L54-L66) | `xPos(0) = padX + labelColW` và `xPos(count - 1) = width - padX` đặt chữ ngay trên đường kẻ dọc |
| `f'(x)` / `y'` hiện `+ 0 0 0 -` | [domain-visuals/src/math/index.tsx](../../js-interface-packages/domain-visuals/src/math/index.tsx#L198-L239) | Mẫu JSON truyền `derivativeSigns` dạng xen kẽ 5 phần tử (`["+","0","-","0","+"]`) cho 4 `xValues` (chỉ có 3 khoảng), nhưng renderer map tuần tự 1-1 nên `'0'` rơi vào giữa khoảng và dấu `'-'`/`'+'` lệch/tràn khỏi bảng |
| Thanh filter vẫn hiện khi xem Stage | [StudioComponentWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioComponentWorkbench.tsx#L56-L88) | Render `.ws-workbench-filter` cho mọi `viewMode` thay vì ẩn khi `viewMode === 'stage'` |
| Thiếu giao diện `List` thực sự | [StudioComponentWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioComponentWorkbench.tsx#L92-L133) | Nhánh `else` gộp cả `list` vào `stage` |
| Tràn ngang, đè chữ ở sub-bar | [StudioComponentWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioComponentWorkbench.tsx#L135-L194) & `studio-shell.css` | Thiếu `flex-wrap: nowrap` / `white-space: nowrap` cho nút `Danh sách`, badge `Toán học`, `Đồng bộ 100%`; lặp thanh tỷ lệ khung hình ở sub-bar của Remotion & MDX-Book |
| Căn giữa `<h2>` lệch ở MDX-Book | `StudioComponentWorkbench.tsx` / CSS MDX-Book | Chưa ép `text-align: left` trên `.ws-workbench-meta` và `.ws-workbench-title` |

---

## 3. Kế hoạch triển khai theo 4 giai đoạn

### Giai đoạn 1 — Sửa gốc `VariationTableView` (`@webdocs/domain-visuals`) ✅
- [x] **1.1** Cập nhật `VariationTableView` trong [domain-visuals/src/math/index.tsx](../../js-interface-packages/domain-visuals/src/math/index.tsx):
  - Thêm `edgePadX = 34` để `xPos(0)` (`138`) và `xPos(count - 1)` (`666`) cách đều viền trái/phải (`104` / `700`), không đè lên đường kẻ dọc.
  - Thêm hàm `normalizeVariationSigns` tách riêng `intervalSigns` và `dividerSigns`: hỗ trợ mượt cả định dạng xen kẽ độ dài `2 * count - 3` (`["+", "0", "-", "0", "+"]`, `["+", "||", "-"]`) lẫn định dạng chuẩn độ dài `count - 1`, cập nhật luôn `computeYCoord(idx)` dùng `intervalSigns`.
- [x] **1.2** Kiểm tra dữ liệu mẫu `VariationTable` tại `catalog.ts`, `lessons/index.ts`, `templates/index.ts` — tất cả dùng chuẩn xen kẽ `['+', '0', '-', '0', '+']`, giữ nguyên hợp đồng dữ liệu và chuẩn hóa trực tiếp tại `VariationTableView`.
- [x] **1.3** Bổ sung [variation-table-layout.test.ts](../../js-interface-packages/domain-visuals/tests/variation-table-layout.test.ts) (4/4 PASS) và build + chạy toàn bộ test `@webdocs/domain-visuals` (**37/37 PASS**).

### Giai đoạn 2 — Nâng cấp `StudioComponentWorkbench` & `StudioFilterRibbon` (`@webdocs/studio-shell`) ✅
- [x] **2.1** Trong [StudioComponentWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioComponentWorkbench.tsx), [types.ts](../../js-interface-packages/studio-shell/src/types.ts) và [studio-shell.css](../../js-interface-packages/studio-shell/src/styles/studio-shell.css):
  - **Ẩn `.ws-workbench-filter` khi `viewMode === 'stage'`** để dành toàn bộ chiều cao cho Stage.
  - Mở rộng `StudioComponentWorkbenchProps.viewMode` sang `StudioViewMode` và hoàn thiện chế độ **`list`** (`.ws-workbench-list` / `.ws-workbench-list-row`).
  - Khóa layout `.ws-workbench-toolbar` thành **1 dòng sạch** (`white-space: nowrap`, `flex-shrink: 0` cho nút, `.ws-workbench-badge` và `.ws-tier-badge`).
  - Chuẩn hóa `.ws-workbench-grid` **3 cột** ở desktop `1440px` (`repeat(3, minmax(0, 1fr))`, responsive về 2 cột ở `<=1180px` và 1 cột ở `<=720px`).
  - Ép `text-align: left` cho `.ws-workbench-meta`, `.ws-workbench-title`, `.ws-workbench-desc`, `.ws-workbench-sync-note`.
- [x] **2.2** Trong [StudioFilterRibbon.tsx](../../js-interface-packages/studio-shell/src/components/StudioFilterRibbon.tsx): chặn lỗi lặp số `Tất cả (48) 48` (không nối thêm `count` nếu `label` đã chứa `(${count})`).
- [x] **2.3** Bổ sung test trong [studio-shell.test.ts](../../js-interface-packages/studio-shell/tests/studio-shell.test.ts); build và chạy toàn bộ test `@webdocs/studio-shell` (**8/8 PASS**).

### Giai đoạn 3 — Tích hợp chuẩn hóa trên cả 3 Studio ✅
- [x] **3.1** **SlideKit (`slidekit-studio`):** Cập nhật [CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx):
  - Mặc định `inspectorOpen = false`, nâng `wbViewMode` lên `StudioViewMode` (`'grid'` mặc định, hỗ trợ đầy đủ `Stage | Grid | List`).
  - Thêm state & dropdown **`Mọi gói js-compute`** (`wbComputeFilter`) truyền vào `filterDomainCatalog`; bỏ lặp số ở chip `Tất cả`.
  - Cập nhật breadcrumb `SlideKit Studio / Components / Domains / <ComponentName>` khi mở Detail.
  - Thu gọn nhãn `Step` trong `mediaControls` (`shrink-0 whitespace-nowrap`), không đè badge `Đồng bộ 100%`.
- [x] **3.2** **MDX-Book (`mdx-book-studio`):** Cập nhật [BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx):
  - Mặc định `viewMode = 'grid'`, `inspectorOpen = false` khi vào `Domains`; hỗ trợ đầy đủ `Stage | Grid | List`.
  - **Xóa `mediaControls={viewportControls}`** (hết lặp `Web | Tab | Mob | A4`).
  - Thêm ô tìm kiếm nhanh `Tìm tên Book*...` vào `StudioFilterRibbon.rightExtra`.
  - Cập nhật breadcrumb `MDX-Book Studio / Components / Domains / <ComponentName>` khi mở Detail.
- [x] **3.3** **Remotion (`remotion-studio`):** Cập nhật [App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx):
  - Đảm bảo `handleSelectComponentSlot` gọi `setPillar('components')` để luôn mở đúng Domains Gallery.
  - **Xóa `{viewportControls}` bị lặp** khỏi `mediaControls` (chỉ giữ nút `Player / Static` trên sub-bar và tỷ lệ khung hình duy nhất ở `StudioTopBar`).
  - Cập nhật breadcrumb `Remotion Studio / Components / Domains / <ComponentName>` khi mở Detail.

### Giai đoạn 4 — Build, Kiểm tra tự động & Hậu kiểm ảnh chụp `1440×900` ✅
- [x] **4.1** Chạy test thành công: `@webdocs/domain-visuals` (**37/37 PASS**), `@webdocs/studio-shell` (**8/8 PASS**), `remotion-studio` `contracts.test.tsx` (**118/118 PASS**).
- [x] **4.2** Chạy `npm.cmd run verify:ecosystem:browser` (**16/16 PASS** — toàn bộ 22 mục đối xứng tĩnh, lint/build/test 3 studio và 3 geometry/contrast gates).
- [x] **4.3** Chụp mới **6 ảnh thực tế `1440×900`** và kiểm tra trực tiếp từng pixel bằng `read_file`: xác nhận `VariationTableView` đạt 100% (`+ 0 - 0 +`, `-∞`/`+∞` lùi vào trong), SlideKit Detail **10/10**, MDX-Book Gallery & Detail **9.5/10**, ghi nhận trung thực 2 mục đánh bóng nhỏ ở Remotion (lặp `<FilterRibbon>`, scroll top ở detail) và MDX-Book (`<h2>` căn giữa).
- [x] **4.4** Lưu báo cáo hậu kiểm [rev-081](../reviews/rev-081_2026-12-20_hau-kiem-anh-chup-thuc-te-domains-plan-067.md) và đồng bộ trạng thái hoàn thành vào [docs/plans/README.md](README.md).

## 4. Rủi ro & lưu ý

- **Không sửa `remotion-studio`, `slidekit-studio`, `mdx-book-studio` lệch `AGENTS.md` riêng:** đọc quy tắc cục bộ trước khi chỉnh ở từng studio.
- **Không commit / push:** chỉ verify và để working tree sạch để chủ dự án duyệt.
- **Luôn kiểm chứng bằng ảnh chụp thật** sau khi build, không dựa riêng vào SSR hay static check.
