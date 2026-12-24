# Đánh giá & đề xuất giao diện `Components → Primitives` trên 3 studio

- **Ngày đánh giá:** 2026-12-20
- **Loại:** Đánh giá trực quan từ ảnh chụp thực tế `1440×900` + đề xuất chuẩn hóa giao diện thống nhất
- **Tiền nhiệm (Trước đó):** [rev-081_2026-12-20_hau-kiem-anh-chup-thuc-te-domains-plan-067.md](file:///d:/webdocs/docs/reviews/rev-081_2026-12-20_hau-kiem-anh-chup-thuc-te-domains-plan-067.md) · [plan-067](file:///d:/webdocs/docs/plans/plan-067_2026-12-20_thong-nhat-giao-dien-domains-va-sua-variation-table-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chờ chủ dự án duyệt để lập `plan-068`

> [!NOTE]
> Toàn bộ nhận định dưới đây được kiểm chứng trực tiếp bằng `read_file` trên 6 ảnh chụp thực tế `1440×900` (`http://localhost:3100`, `:3101`, `:3102`). Riêng ảnh `step_57_shot_1.png` (MDX-Book) thực tế chụp trang **`Domains`** thay vì **`Primitives`** — đã ghi nhận trung thực và cần chụp bù ở `plan-068`.

## 1. Bộ ảnh chụp kiểm chứng (`1440×900`)

| Studio | Màn hình | Ảnh chụp |
| :--- | :--- | :--- |
| Remotion (`:3100`) | Primitives Gallery | [step_49_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_49_shot_1.png) |
| Remotion (`:3100`) | Detail `Latex` | [step_51_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_51_shot_1.png) |
| SlideKit (`:3101`) | Primitives Gallery | [step_55_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_55_shot_1.png) |
| SlideKit (`:3101`) | Detail `MathBlock` | [step_55_shot_2.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_55_shot_2.png) |
| MDX-Book (`:3102`) | Trang đang mở (`Domains` — chưa phải `Primitives` Gallery) | [step_57_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_57_shot_1.png) |
| MDX-Book (`:3102`) | Detail `BookRichMathText` | [step_59_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_59_shot_1.png) |

## 2. Đánh giá chi tiết từng studio

### 2.1. So sánh Gallery `Components → Primitives`

| Hạng mục | Remotion (`:3100`) | SlideKit (`:3101`) | MDX-Book (`:3102`) |
| :--- | :--- | :--- | :--- |
| Số đếm sidebar vs thực tế | Sidebar ghi **`56`**, nhưng bấm vào `Latex` nút quay lại chỉ còn **`Danh sách (38)`** (bị lọc ngầm bởi chế độ `Nhà phát triển`) | Sidebar ghi **`36`**, pill ghi `Tất cả (36) \| Đồng bộ 100% (13) \| Đặc thù Studio (23)` | Sidebar ghi **`18+`**, ở Detail nút quay lại ghi **`Danh sách (18)`** |
| Thanh filter | **Quá nặng (3 dòng)**: lặp cả tab `Core / Primitives / Math / Physics / ...` đã có ở sidebar, kèm hàng tỷ lệ và hàng vai trò; **thiếu ô tìm kiếm & nút `Stage \| Grid \| List`** | **Thiếu hoàn toàn** hàng chip phân nhóm (`core / data / diagrams / typography`), **thiếu ô tìm kiếm & `Stage \| Grid \| List`** — chỉ có duy nhất hàng `Phân loại đồng bộ:` và khoảng trống trên đầu | Chưa kiểm chứng trực tiếp Gallery (`step_57` chụp nhầm `Domains`) |
| Tiêu đề thẻ | **Lỗi nghiêm trọng UX:** cả 9 thẻ đều lặp **cùng 1 tiêu đề nhóm** `"Văn bản Khoa học, Chữ Động & Số liệu"` → không phân biệt nhanh được chức năng từng component | **Tốt nhất:** mỗi thẻ có tên & mô tả riêng rõ ràng (`KaTeX Formula Block`, `Stepped Proof Derivation`, `Syntax Code Stage`, `Before / After Code Diff`...) | Chưa thấy Gallery; ở Detail chỉ lặp lại tên biến `BookRichMathText` |
| Badge trên thẻ | `Primitives (Nội dung & Hiệu ứng)` quá dài, chạm gần tên thẻ; tags dưới thẻ rớt 2 dòng | Ngắn gọn (`core`, `data`), nhưng còn chữ thường tiếng Anh | `Typography` (ở Detail) |
| Ngôn ngữ mô tả | Trộn Anh–Việt (tiêu đề Việt, mô tả tiếng Anh) | 100% tiếng Việt rõ ràng | Tiếng Việt quá sơ sài (`"Thành phần nguyên tử sách (Typography)."`) |
| Inspector mặc định | Đóng (lưới 3 cột thoáng) | Đóng (lưới 3 cột thoáng) | Đóng |

### 2.2. So sánh Detail / Stage

| Hạng mục | Remotion (`Latex`) | SlideKit (`MathBlock`) | MDX-Book (`BookRichMathText`) |
| :--- | :--- | :--- | :--- |
| Breadcrumb | `Remotion Studio / Components / primitives / Lat...` (`primitives` viết thường, bị cắt tên) | `SlideKit Studio / Components / primitives / MathBlock` (`primitives` viết thường, đủ tên) | `MDX-Book Studio / Components / primitives / Bo...` (`primitives` viết thường, bị cắt tên) |
| Sub-bar | **Gọn 1 dòng sạch:** `← Danh sách (38)`, `Latex`, `Primitives (Nội dung & Hiệu ứng)`, `Đặc thù Studio`, `Player`, `‹ Prev Next ›`, `Copy Snippet`, `Inspector` | **Gọn 1 dòng sạch:** `← Danh sách (36)`, `MathBlock`, `core`, `Đặc thù Studio`, `‹ Prev Next ›`, `Copy Snippet`, `Inspector` | **Gọn 1 dòng sạch:** `← Danh sách (18)`, `BookRichMathText`, `Typography`, `Đồng bộ 100%`, `‹ Prev Next ›`, `Copy Snippet`, `Inspector` |
| Tiêu đề & mô tả | Tiêu đề nhóm chung `"Văn bản Khoa học, Chữ Động & Số liệu"` + mô tả **tiếng Anh**; **thiếu ghi chú xanh** định hướng đồng bộ | Tiêu đề riêng `"KaTeX Formula Block"` + mô tả tiếng Việt rõ. Lưu ý nhỏ: ghi chú xanh nói `Step / Magic Move / Signature` chưa thật sát với `MathBlock` | **Sơ sài nhất:** tiêu đề lặp tên `BookRichMathText`, mô tả chỉ 1 dòng chung chung `"Thành phần nguyên tử sách (Typography)."` |
| Chất lượng Stage | **Đẹp nhất:** `<Player>` Blueprint tối render $\int_0^2 x^2\,dx$ + `colorMap`, có `Static React` & `Replay` | Sạch, sắc nét: KaTeX có đánh số phương trình `(1.1)` | Sạch, `<h2>` căn trái chuẩn (đã hết lỗi căn giữa từ `plan-067`) |

## 3. Điểm mạnh cần giữ lại từ mỗi studio

- **Từ SlideKit:** Hệ thống metadata riêng từng component (tiêu đề + mô tả tiếng Việt 2 dòng rõ ràng, dễ hiểu), sub-bar gọn và phân nhóm `Đồng bộ 100%` / `Đặc thù Studio` minh bạch.
- **Từ Remotion:** `<Player>` trực tiếp có `Static React` / `Replay` trong Stage, khả năng lọc nhanh theo đặc thù video (chỉ cần đưa gọn lại, không lặp danh mục sidebar).
- **Từ MDX-Book:** Stage gọn nhẹ, không nhiễu, `<h2>` căn trái chuẩn mực và mặc định Inspector đóng.

## 4. Đề xuất chuẩn hóa thống nhất `Components → Primitives`

1. **Dùng chung một `StudioFilterRibbon` 2 hàng gọn** (giống `Domains` sau `plan-067`) cho `Primitives` trên cả 3 studio:
   - **Hàng 1:** Chip phân nhóm thực chất của `Primitives` (`Tất cả`, `Typography`, `Diagrams`, `Overlays / Callouts`, `Surfaces / Media`, `Code / Data`) — bỏ các tab lặp sidebar ở Remotion và bỏ khoảng trống thiếu filter ở SlideKit.
   - **Hàng 2:** Ô tìm kiếm nhanh + nút **`Stage | Grid | List`** + pill lọc **`Đồng bộ 100%` / `Đặc thù Studio`** gọn trên 1 hàng.
2. **Chuẩn hóa metadata thẻ tiếng Việt riêng từng component (không lặp tiêu đề nhóm, không mô tả rỗng):**
   - **Remotion:** Tách `title` riêng cho từng Primitive (ví dụ `Latex` → `"Trình kết xuất công thức LaTeX"`) và việt hóa mô tả ngắn 1–2 dòng; rút gọn badge dài `Primitives (Nội dung & Hiệu ứng)` → nhóm ngắn (`Typography`, `Motion`, `Diagrams`, `Media`...).
   - **MDX-Book:** Viết tiêu đề & mô tả tiếng Việt cụ thể cho cả **18+ Primitives** (thay cho `"Thành phần nguyên tử sách (Typography)."`).
   - **SlideKit:** Chuẩn hóa nhãn badge viết hoa đẹp (`Core`, `Data`, `Diagrams`, `Typography`) và chỉnh lại `syncNote` cho khớp đúng nhóm (`MathBlock` không ghi cứng `Step / Magic Move`).
3. **Đồng bộ số đếm & breadcrumb:**
   - Breadcrumb thống nhất viết hoa **`Primitives`** (khớp `Domains`), nới `max-width` cho đoạn cuối để không cắt sớm `Latex` / `BookRichMathText`.
   - Khớp số đếm trên Sidebar với danh sách thực tế khi bấm vào (đặc biệt Remotion `56` vs `38` — mặc định mở `Tất cả Primitives` không lọc ngầm bởi `Dev`).
4. **Bổ sung ảnh chụp MDX-Book `Primitives` Gallery** khi nghiệm thu `plan-068`.

## 5. Cần chủ dự án xác nhận trước khi lập `plan-068`

1. Đồng ý chuẩn hóa **thanh lọc `Primitives` 2 hàng gọn** (`Nhóm chức năng` + `Tìm kiếm / Stage-Grid-List / Sync tier`) trên cả 3 studio?
2. Đồng ý **bỏ lọc ngầm `Dev`** khi bấm `Primitives` trên Remotion để số đếm sidebar khớp 100% với số thẻ hiển thị?
3. Đồng ý **bổ sung tiêu đề + mô tả tiếng Việt riêng** cho từng Primitive ở cả Remotion (thay tiêu đề nhóm lặp) và MDX-Book (thay câu `"Thành phần nguyên tử sách..."`)?
