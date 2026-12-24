# Đánh giá & đề xuất giao diện `Components → Domains` trên 3 studio

- **Ngày đánh giá:** 2026-12-20
- **Loại:** Đánh giá trực quan từ ảnh chụp thực tế `1440×900` + đề xuất chuẩn hóa giao diện thống nhất
- **Tiền nhiệm (Trước đó):** [rev-079_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-detail-plan-066.md](file:///d:/webdocs/docs/reviews/rev-079_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-detail-plan-066.md) / [plan-066](file:///d:/webdocs/docs/plans/plan-066_2026-12-20_chuan-hoa-giao-dien-chi-tiet-examples-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chờ chủ dự án duyệt để lập `plan-067`

> [!NOTE]
> Toàn bộ nhận định dưới đây được kiểm chứng trực tiếp bằng mắt từ 6 ảnh chụp thực tế `1440×900` của trình duyệt (`http://localhost:3100`, `:3101`, `:3102`). Riêng ảnh Remotion gallery (`step_100_shot_1.png`) thực tế đang mở trang **Examples (`97`)**, chưa phải trang Domains Gallery — đã ghi nhận trung thực trong bảng bên dưới.

## 1. Bộ ảnh chụp kiểm chứng (`1440×900`)

| Studio | Màn hình | Ảnh chụp |
| :--- | :--- | :--- |
| Remotion (`:3100`) | Trang đang mở khi chụp (`Examples 97` — chưa vào Domains Gallery) | [step_100_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/8d3dc655-dbbb-4021-a052-ea441d761898/browser_sandbox/screenshots/step_100_shot_1.png) |
| Remotion (`:3100`) | Detail `CalcVariationTable` | [step_102_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/8d3dc655-dbbb-4021-a052-ea441d761898/browser_sandbox/screenshots/step_102_shot_1.png) |
| SlideKit (`:3101`) | Domains Gallery | [step_104_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/8d3dc655-dbbb-4021-a052-ea441d761898/browser_sandbox/screenshots/step_104_shot_1.png) |
| SlideKit (`:3101`) | Detail `SlideVariationTable` | [step_106_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/8d3dc655-dbbb-4021-a052-ea441d761898/browser_sandbox/screenshots/step_106_shot_1.png) |
| MDX-Book (`:3102`) | Domains Gallery | [step_110_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/8d3dc655-dbbb-4021-a052-ea441d761898/browser_sandbox/screenshots/step_110_shot_1.png) |
| MDX-Book (`:3102`) | Detail `BookVariationTable` | [step_108_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/8d3dc655-dbbb-4021-a052-ea441d761898/browser_sandbox/screenshots/step_108_shot_1.png) |

## 2. Đánh giá thẳng thắn từng studio (Gallery & Detail)

### 2.1. So sánh Gallery `Components → Domains`

| Hạng mục | Remotion (`:3100`) | SlideKit (`:3101`) | MDX-Book (`:3102`) |
| :--- | :--- | :--- | :--- |
| Ảnh kiểm chứng | Chưa chụp được Domains Gallery (`step_100` đang là `Examples 97`); cần kiểm tra lại route khi lập/nghiệm thu `plan-067` | Lọc đúng `Domains`, thẻ đầu là `SlideVariationTable` | Lọc đúng `Domains`, thẻ đầu là `BookVariationTable` |
| Thanh filter | Chưa đánh giá trực tiếp ở gallery; ở detail thấy thanh bị cắt dưới header | **Vỡ thành 3 dòng**: dòng 1 có `Tất cả (48) 48` (lặp số `48`!), `Toán 12`, `Thống kê 13`, `Vật lý 10`, `Hóa học 10`; dòng 2 `Mã nguồn 3`, `Diagrams 7`; dòng 3 `Stage / Grid / List` + ô tìm kiếm | **Gọn 1 dòng duy nhất**, dễ nhìn nhất |
| Bộ lọc `js-compute` | Không thấy | **Thiếu** dropdown `Mọi gói js-compute ▼` | **Có** dropdown `Mọi gói js-compute ▼` |
| Tìm kiếm | Không thấy ở detail | **Có** ô `Tìm tên Slide*...` | **Thiếu** ô tìm kiếm |
| Nút `Stage / Grid / List` | Không thấy ở detail | **Có** | **Có** |
| Nhóm `Diagrams 7` | Không áp dụng (hệ `180+`) | **Có** chip `Diagrams 7` | **Thiếu** chip `Diagrams 7` |
| Trạng thái Inspector mặc định | Đóng | **Mở sẵn** (~356px bên phải) → ép lưới còn **2 cột**, rất chật | **Đóng mặc định** → lưới **3 cột** thoáng, cân đối |
| Nhất quán số đếm | Sidebar `180+`, footer `271 Components · 40/40 Canonical` | Sidebar `48+7` (= 55), pill `Tất cả (48) 48`, tổng 5 nhóm = `48` (+7 Diagrams), footer `40/40 Canonical` | Sidebar `40`, footer `40/40 Canonical`, nhưng pill `Tất cả 48` |

### 2.2. So sánh Detail / Stage (`VariationTable`)

| Hạng mục | Remotion (`CalcVariationTable`) | SlideKit (`SlideVariationTable`) | MDX-Book (`BookVariationTable`) |
| :--- | :--- | :--- | :--- |
| Breadcrumb header | `Remotion Studio / Components / CalcVariationTa...` (bị cắt ngắn) | Đứng yên ở `SlideKit Studio / Components / domains` (không hiện tên component) | Đứng yên ở `MDX-Book Studio / Components / domains` (không hiện tên component) |
| Sub-bar điều khiển | **Lỗi nghiêm trọng:** bị cắt mất nửa trên dưới header cố định (`sách (265)`, `CalcVar...`, `16:9...`, `Player`, `<Prev Next>`, `Copy Snippet`, `Inspector`) | **Lỗi nghiêm trọng:** `Danh sách` và `Toán học` rớt xuống 2 dòng; badge xanh **`Đồng bộ 100%` bị cắt chữ (`Đồng`) và đè bởi checkbox `animateOnStep`** | **Gọn 1 dòng, không đè chữ**: `← Danh sách (48)`, `BookVariationTable`, `Toán học`, `Đồng bộ 100%`, `Web / Tab / Mob / A4`, `<Prev Next>`, `Copy Snippet`, `Inspector` |
| Lặp thanh tỷ lệ khung hình | **Bị lặp** `16:9 | 9:16 | 4:5 | 1:1` ở cả TopBar lẫn sub-bar | Không lặp ở sub-bar | **Bị lặp** `Web | Tab | Mob | A4` ở cả TopBar lẫn sub-bar |
| Thanh filter khi đang xem Stage | Bị cuộn/cắt phía trên | **Vẫn giữ nguyên cả 3 dòng** phía trên Stage, tốn ~140px chiều cao | **Vẫn giữ nguyên 1 dòng** phía trên Stage |
| Khung Stage & tràn ngang | Vừa khung, render `<Player>` Blueprint tối đẹp (`0:01 / 0:04`, `1920×1080 · 30 fps · 135f`), có `Static React` & `Replay` | **Tràn ngang nghiêm trọng** do Inspector mở sẵn: xuất hiện scrollbar ngang, **cắt mất cột `x / y' / y` bên trái và `+∞` bên phải** | Vừa trọn khung 100%, không scrollbar ngang |
| Căn lề tiêu đề | Tiêu đề + mô tả căn trái nhất quán | Tiêu đề + mô tả căn trái nhất quán | **Lệch:** `<h2>` `"Bảng biến thiên hàm số"` căn **giữa**, nhưng mô tả và ghi chú xanh bên dưới căn **trái** |
| Ngôn ngữ mô tả | Trộn Anh–Việt (tiêu đề Việt, mô tả tiếng Anh) | 100% tiếng Việt rõ ràng | 100% tiếng Việt rõ ràng |

### 2.3. Lỗi render dùng chung ở `VariationTableView` (`@webdocs/domain-visuals`)

Cả SlideKit (`step_106`) lẫn MDX-Book (`step_108`) đều mắc chung **2 lỗi thị giác nghiêm trọng** trong bảng biến thiên:

1. **Đè viền ngoài:** ký hiệu `-∞` và `+∞` ở hàng `x` và hàng `f(x)`/`y` nằm đè trực tiếp lên đường kẻ dọc biên trái/phải của bảng.
2. **Sai dấu đạo hàm (`f'(x)` / `y'`):** trong JSON Inspector của SlideKit (`step_106`) dữ liệu gốc là `"derivativeSigns": ["+", "0", "-", "0", "+"]`, nhưng trên bảng thực tế cả SlideKit và MDX-Book lại render thành **`+   0   0   0   -`** — mâu thuẫn hoàn toàn với mũi tên chiều biến thiên (tăng lên `2` → giảm xuống `-2` → tăng lên `+∞`).

## 3. Điểm mạnh cần giữ lại từ mỗi studio

- **Từ MDX-Book:**
  - Lưới **3 cột** thoáng, Inspector **mặc định đóng** để ưu tiên không gian cho Gallery và Stage.
  - Thanh filter gọn **1 dòng** có sẵn dropdown **`Mọi gói js-compute ▼`**.
  - Sub-bar Detail gọn 1 dòng, không wrap, không đè chữ; `VariationTable` hiển thị trọn khung không scrollbar ngang.
- **Từ SlideKit:**
  - Bộ ba nút chế độ xem **`Stage | Grid | List`** + ô tìm kiếm nhanh tên component.
  - Lọc chuẩn theo nhóm Domains và hỗ trợ **Props JSON chỉnh trực tiếp** trong tab `Props & Đầu vào` của Inspector.
  - Nhãn **`Đồng bộ 100%`** + badge gói `fast*` rõ ràng trên từng thẻ; mô tả 100% tiếng Việt.
- **Từ Remotion:**
  - Trải nghiệm **`<Player>` trực tiếp** với thanh tua thời gian + cặp nút **`Static React` / `Replay`** (vẫn nên giữ ở slot `stageControls` đặc thù studio).
  - Ghi chú định hướng rõ khi mở component Native: phân biệt bản đặc thù studio với bản `Canonical` đa studio.

## 4. Đề xuất giao diện thống nhất (`StudioDomainsWorkbench`)

Đề xuất đưa toàn bộ màn hình `Components → Domains` của cả 3 studio dùng chung một shell chuẩn trong `@webdocs/studio-shell` (tương tự `StudioExamplesGallery` ở `plan-065` và `StudioExampleDetailView` ở `plan-066`):

### 4.1. Chế độ **Gallery** (mặc định khi bấm `Domains`)
- **Inspector mặc định ĐÓNG** → lưới **3 cột** đồng đều trên desktop `1440px`.
- **Thanh lọc gọn tối đa 2 hàng có cấu trúc** (không bao giờ wrap lộn xộn 3 hàng):
  - **Hàng 1:** Nhóm chip danh mục (`Tất cả`, `Toán`, `Thống kê`, `Vật lý`, `Hóa học`, `Mã nguồn`, + `Diagrams` nếu studio có) — **bỏ số lặp** kiểu `Tất cả (48) 48`.
  - **Hàng 2:** Ô tìm kiếm nhanh + dropdown `Mọi gói js-compute ▼` + toggle `Stage | Grid | List`.
- **Thẻ component thống nhất:** Tên component (`Book*` / `Slide*` / `Calc*` hoặc `Video*`) + tag lĩnh vực + tiêu đề/mô tả tiếng Việt 2 dòng + badge trạng thái (`Đồng bộ 100%` hoặc `Đặc thù Studio`) + các pill `fast*`.

### 4.2. Chế độ **Detail / Stage** (khi bấm vào 1 component)
- **Breadcrumb TopBar cập nhật đầy đủ:** `<Studio> / Components / Domains / <ComponentName>`.
- **Ẩn thanh filter Gallery** khi đã vào màn hình Detail/Stage để dành tối đa chiều cao cho Stage.
- **Sub-bar chuẩn 1 dòng duy nhất (`flex-wrap: nowrap`, không overlap):**
  - Trái: `← Danh sách (<count>)` + Tên component + tag lĩnh vực + badge trạng thái (`Đồng bộ 100%` / `Đặc thù Studio`).
  - Phải: `stageControls` đặc thù (ví dụ `animateOnStep` ở SlideKit, `Player / Static React / Replay` ở Remotion) + `<Prev | Next>` + `Sao chép` + `Inspector`.
  - **Loại bỏ hoàn toàn thanh tỷ lệ khung hình bị lặp** ở sub-bar (chỉ giữ duy nhất trên `StudioTopBar`).
- **Header nội dung Stage thống nhất căn trái** (`<h2>` + mô tả tiếng Việt + dòng ghi chú đồng bộ).
- **Inspector mặc định ĐÓNG** khi mở Stage (người dùng chủ động bật khi cần chỉnh Props JSON / xem Cú pháp / Schema), tránh ép ngang làm cắt bảng `VariationTable`.

### 4.3. Sửa lỗi gốc dùng chung & đồng bộ số đếm
1. **Sửa `VariationTableView` trong `@webdocs/domain-visuals`:**
   - Sửa lỗi render hàng đạo hàm `f'(x)` / `y'` (đang hiển thị `+ 0 0 0 -` thay vì `+ 0 - 0 +`).
   - Thêm padding ngang cho nhãn `-∞` và `+∞` để không đè lên viền dọc của bảng.
2. **Thống nhất quy ước số đếm trên Sidebar / Pill / Footer:**
   - Ghi rõ phân biệt giữa tổng `Domains` (`48` ở MDX-Book / `48+7` ở SlideKit) với số lượng `Canonical` (`40`), không để sidebar ghi `40` mà pill lại ghi `48`.
3. **Bổ sung ảnh kiểm chứng riêng cho Remotion Domains Gallery** khi nghiệm thu `plan-067` (khắc phục việc `step_100_shot_1.png` chụp nhầm trang `Examples`).

## 5. Các điểm cần chủ dự án xác nhận trước khi lập `plan-067`

1. **Mặc định khi bấm `Domains` trên sidebar:** luôn mở **`Grid` (3 cột, Inspector đóng)** ở cả 3 studio?
2. **Ẩn thanh filter khi vào Detail/Stage:** đồng ý ẩn thanh chip lọc khi đã mở 1 component cụ thể (chỉ giữ nút `← Danh sách` + `<Prev | Next>`)?
3. **Phạm vi sửa `plan-067`:** gộp luôn việc sửa lỗi render `VariationTableView` (dấu `f'(x)` và đè viền `-∞`/`+∞`) vào cùng kế hoạch `plan-067`?
