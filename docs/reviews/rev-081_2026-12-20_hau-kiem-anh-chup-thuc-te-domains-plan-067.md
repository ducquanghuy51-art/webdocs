# Hậu kiểm ảnh chụp thực tế `1440×900` — `Components → Domains` (`plan-067`)

- **Ngày hậu kiểm:** 2026-12-20
- **Phạm vi:** Kiểm chứng kết quả triển khai [plan-067](../plans/plan-067_2026-12-20_thong-nhat-giao-dien-domains-va-sua-variation-table-ba-studio.md) (`verify:ecosystem:browser` + 6 ảnh chụp thực tế `1440×900`)
- **Tiền nhiệm (Trước đó):** [rev-080](rev-080_2026-12-20_danh-gia-va-de-xuat-giao-dien-domains-ba-studio.md) · [plan-067](../plans/plan-067_2026-12-20_thong-nhat-giao-dien-domains-va-sua-variation-table-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Đề xuất vá nhanh các mục nhỏ còn lại (`plan-068` nếu chủ dự án yêu cầu)

## 1. Kết quả kiểm định tự động

| Hạng mục | Kết quả |
| :--- | :--- |
| `@webdocs/domain-visuals` (`build` + `test`) | **37/37 PASS** (gồm 4 test hồi quy `variation-table-layout.test.ts`) |
| `@webdocs/studio-shell` (`build` + `test`) | **8/8 PASS** (gồm test ẩn filter ở `stage`, render `list`, chặn lặp số `Tất cả (48) 48`) |
| `remotion-studio` (`contracts.test.tsx`) | **118/118 PASS** |
| `npm.cmd run verify:ecosystem:browser` | **16/16 PASS** (đủ 22 mục đối xứng tĩnh + lint/build/test 3 studio + 3 geometry/contrast gates) |

## 2. Kết quả kiểm chứng trực tiếp bằng mắt (`1440×900`)

> [!NOTE]
> Mọi nhận xét dưới đây đều được kiểm chứng trực tiếp bằng `read_file` trên file ảnh thực tế. Ghi nhận trung thực mọi điểm đạt và điểm còn sót (bao gồm ảnh bị chụp lệch trang).

| # | Màn hình | Ảnh chụp | Trạng thái | Ghi nhận từ pixel thực tế |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **SlideKit** `SlideVariationTable` Detail | [step_12_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_12_shot_1.png) | **✅ Đạt 10/10** | Breadcrumb `SlideKit Studio / Components / Domains / SlideVariationTable`; ẩn hoàn toàn filter bar; sub-bar 1 dòng không đè chữ (`← Danh sách (55)`, `SlideVariationTable`, `Toán học`, `Đồng bộ 100%`, `☐ Step`, `‹ Prev Next ›`, `Copy Snippet`, `Inspector`); **`-∞`/`+∞` lùi vào trong viền**; **`f'(x)` hiện đúng `+   0   -   0   +`**; không scrollbar ngang |
| 2 | **MDX-Book** `Domains` Gallery | [step_16_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_16_shot_1.png) | **✅ Đạt 9.5/10** | 2 hàng lọc gọn (`Tất cả 48`, `Toán 12`, `Thống kê 13`, `Vật lý 10`, `Hóa học 10`, `Mã nguồn 3` / `Mọi gói js-compute ▼`, `Stage / Grid / List`, ô `Tìm tên Book*...`); lưới **3 cột** thoáng, Inspector đóng mặc định |
| 3 | **MDX-Book** `BookVariationTable` Detail | [step_18_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_18_shot_1.png) | **✅ Đạt 9.5/10** | Ẩn filter bar; **hết lặp `Web / Tab / Mob / A4`**; sub-bar 1 dòng sạch; **`-∞`/`+∞` lùi vào trong viền**; **`f'(x)` hiện đúng `+   0   -   0   +`**; vừa trọn khung. Còn nhỏ: `<h2>` `"Bảng biến thiên hàm số"` vẫn căn giữa (do CSS cục bộ ghi đè `.ws-workbench-title`) và breadcrumb cuối bị cắt (`Boo...`) |
| 4 | **Remotion** `Domains` Gallery | [step_6_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_6_shot_1.png) | **⚠️ Còn lỗi** | Đã vào đúng `Components / domains` (không rơi về `Examples`), lưới **3 cột** thoáng. **Còn lỗi:** thanh `<FilterRibbon>` bị render **2 lần** (1 lần ở `StudioShellLayout.filterRibbon` và 1 lần ở `StudioComponentWorkbench.filterBar`) |
| 5 | **Remotion** `CalcVariationTable` Detail | [step_8_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_8_shot_1.png) | **⚠️ Còn nhẹ** | **Hết lặp `16:9 / 9:16 / 4:5 / 1:1`** ở sub-bar; breadcrumb cập nhật `Remotion Studio / Components / Domains / Calc...`. **Còn nhẹ:** sub-bar hơi bị cuộn cắt ~8px phía trên (`.ws-stage-scroll` giữ scroll vị trí cũ khi chuyển vào detail), và tại `0:00 / 0:04` animation chưa vẽ xong bảng (đúng theo frame 0) |
| 6 | **SlideKit** `Domains` Gallery | [step_10_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_10_shot_1.png) | **ℹ️ Lệch trang chụp** | Ảnh `step_10` thực tế đang chụp trang `SlideKit Studio / Templates / Lesson Intro` (chưa bấm chuyển sang `Domains` trước khi chụp) |

## 3. Tổng kết những lỗi lớn của `rev-080` đã được xử lý triệt để

1. **Sửa hoàn toàn `VariationTableView` (`@webdocs/domain-visuals`):** cả SlideKit và MDX-Book hiện dấu **`+   0   -   0   +`** chính xác 100% và `-∞`/`+∞` cách đều viền dọc ngoài.
2. **Xóa hoàn toàn chồng chéo/tràn ngang trên SlideKit Detail:** sub-bar 1 dòng sạch, badge `Đồng bộ 100%` nguyên vẹn, không scrollbar ngang.
3. **Xóa hoàn toàn lặp thanh tỷ lệ khung hình ở sub-bar** của cả MDX-Book (`Web | Tab | Mob | A4`) và Remotion (`16:9 | 9:16 | 4:5 | 1:1`).
4. **Ẩn filter bar khi ở `Stage`**, mặc định mở **`Grid` 3 cột** với Inspector đóng, bổ sung chế độ **`List`**, dropdown `Mọi gói js-compute`, ô tìm kiếm nhanh trên cả SlideKit và MDX-Book.

## 4. Hạng mục đánh bóng nhỏ (nếu muốn làm tiếp `plan-068`)

1. **Remotion `src/App.tsx`:** bỏ `<FilterRibbon>` bị trùng ở `StudioShellLayout.filterRibbon` khi đang ở `pillar === 'components'`, và cuộn `.ws-stage-scroll` về `scrollTop = 0` khi chuyển sang `screen === 'detail'`.
2. **MDX-Book:** sửa rule CSS cục bộ đang căn giữa `<h2>` để `"Bảng biến thiên hàm số"` căn trái đồng nhất với mô tả bên dưới; nới nhẹ `max-width` của `.ws-bc-current` để không cắt sớm `BookVariationTable` / `CalcVariationTable`.
3. Chụp bổ sung 1 ảnh riêng cho **SlideKit Domains Gallery** sau khi sửa xong Remotion.

## 5. Cập nhật sau đợt vá đánh bóng cuối (2026-12-20 — Tất cả 6/6 màn hình đạt chuẩn)

Đã vá dứt điểm cả 3 điểm còn sót:
- **`remotion-studio/src/App.tsx`:** Thêm `pillar !== 'components'` vào `StudioShellLayout.filterRibbon` (bỏ `<FilterRibbon>` bị lặp) và bổ sung `useEffect` reset `.ws-stage-scroll.scrollTop = 0` khi vào `screen === 'detail'`.
- **`@webdocs/studio-shell/src/styles/studio-shell.css`:** Khóa `.ws-workbench-meta .ws-workbench-title` và `.ws-workbench-desc` với `text-align: left !important;` (chặn CSS cục bộ của MDX-Book căn giữa `<h2>`), đồng thời rebuild `dist/`.

### Ảnh kiểm chứng lại (`1440×900`, mở trực tiếp bằng `read_file`)

| Màn hình | Ảnh chụp | Trạng thái cuối |
| :--- | :--- | :--- |
| **Remotion** `Domains` Gallery | [step_26_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_26_shot_1.png) | **✅ 10/10** — Chỉ còn 1 thanh `<FilterRibbon>`, lưới 3 cột thoáng, Inspector đóng |
| **Remotion** `CalcVariationTable` Detail | [step_28_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_28_shot_1.png) | **✅ 10/10** — Sub-bar hiển thị trọn vẹn 100% không bị cắt, hết lặp tỷ lệ khung hình, `<Player>` render sắc nét |
| **SlideKit** `Domains` Gallery | [step_32_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_32_shot_1.png) | **✅ 10/10** — Đúng trang `Domains`, 2 hàng lọc gọn (không lặp `48 48`, có `Mọi gói js-compute ▼`, `Stage / Grid / List`, ô tìm kiếm), lưới 3 cột thoáng |
| **MDX-Book** `BookVariationTable` Detail | [step_36_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_36_shot_1.png) | **✅ 10/10** — `<h2>` `"Bảng biến thiên hàm số"` **căn trái đồng nhất**, breadcrumb đủ `BookVariationTable`, `f'(x)` đúng `+   0   -   0   +`, `-∞`/`+∞` lùi vào trong viền |
