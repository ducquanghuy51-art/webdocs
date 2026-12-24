# Đánh giá Cấu trúc & Hiển thị của `JSAtlas` (`rev-023`)

- **Ngày:** 2026-12-16
- **Phạm vi:** `js-compute-packages/JSAtlas/` (`src/App.tsx`, `src/types/atlas.ts`, `src/data/libraries/`, `src/components/`, `src/runtime/`, `scripts/sync-js-libraries.mjs`)
- **Tiền nhiệm (Trước đó):** [rev-021](rev-021_2026-12-16_tai-danh-gia-tuan-thu-js-compute-theo-guide-003-sau-plan-034.md) · [rev-022](rev-022_2026-12-16_danh-gia-tuan-thu-js-interface-theo-guide-004.md)
- **Kế nhiệm (Tiếp theo):** [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md) · [plan-035](../plans/plan-035_2026-12-16_nang-cap-toan-dien-jsatlas-theo-guide-005-va-rev-023.md)

---

## 1. Điểm mạnh & Điểm yếu của Cấu trúc `JSAtlas` Hiện tại

### A. Điểm mạnh
1. **Tự động hóa đồng bộ từ mã nguồn thật (`sync-js-libraries.mjs`):** Quét trực tiếp `.d.ts` trong `dist/` của **12/12 gói `fast*`**, phân vào **7 Trụ cột** (`Public` / `Internal`), gắn ví dụ từ `scripts/mwe-registry/*.mjs` (hoặc fallback `mwe-generator.mjs`) và sinh `src/data/libraries/<pkg>.ts`.
2. **Tải lười theo gói (`libraryLoaders` trong `src/data/libraries/index.ts`):** `stubLibraries` hiển thị metadata nhẹ ngay lúc khởi động, chỉ dynamic-import dữ liệu chi tiết của gói khi người dùng chọn, giúp bundle khởi tạo nhanh dù quản lý hơn 500+ API.
3. **Web Worker Sandbox thực thi thật (`sandboxWorker.ts` + `JsLiveRunner.tsx`):** Cô lập mã ví dụ trên Web Worker, chuyển đổi `import` ESM động cho cả 12 gói, bảo toàn `BigInt`, đo thời gian chạy (`durationMs`), hỗ trợ chỉnh sửa live code và trình bày 6 tab (`SVG`, `Canvas`, `Kết quả tính toán`, `Bảng biểu`, `Bảng màu`, `Data / JSON`).
4. **Kiểm định MWE tự động (`verify:examples`):** Chạy thật **581/581** Registry MWEs và **539/539** non-stub MWEs trên Node (`0 failed, 0 stubs`), đảm bảo ví dụ hiển thị không bị chết.

### B. Điểm yếu
1. **Còn rác/tên cũ sót lại:** Thư mục `src/data/libraries/` vẫn tồn tại tệp thừa `faststat.ts` bên cạnh `faststats.ts`; `Sidebar.tsx:95` vẫn hiển thị nhãn cũ `fast*.js`.
2. **Tab `Canvas` trong `JsLiveRunner.tsx` (dòng 56–75) chưa chạy `CanvasDriver` thật:** Thực chất chỉ chuyển `result.svg` thành `Blob('image/svg+xml')` rồi vẽ lại lên `<canvas>`, chưa gọi trực tiếp `renderCanvas(scene, ctx)` của thư viện `fast*`.
3. **Chưa kết nối với tầng `js-interface` (`@webdocs/scene-renderer`):** `JSAtlas` mới chỉ hiển thị `<svg>` thô từ `renderSvg`, chưa cho xem đối chiếu `SceneIR` JSON hoặc render thử qua `UnifiedSceneView` với 4 theme chuẩn của Studio (`editorial`, `modern`, `blueprint`, `chalkboard`).
4. **Tư duy hiển thị thuần "Từ điển API" thay vì "Quản trị Năng lực & Độ phủ":** Giao diện 2 cột hiện tại phục vụ tốt việc tra cứu từng hàm rời rạc, nhưng chưa trả lời được bức tranh tổng thể về **năng lực đã có**, **khoảng trống chưa làm được**, và **tình trạng đồng bộ giữa 12 gói**.

---

## 2. Các Điểm Hiển thị THỪA & THIẾU để Quản lý và Kiểm soát `js-compute`

### A. Điểm hiển thị THỪA (Gây nhiễu khi quản lý)
1. **Gộp chung `type`/`interface` (Trụ cột 7) và `internal` vào tổng số `API / biểu tượng` (`itemCount`):**
   - Các gói có hàng trăm kiểu dữ liệu tĩnh ở Trụ cột 7 (như `fastcalc` có `86 / 119 / 15` mục type) khiến con số tổng API bị phình to, che lấp số lượng **hàm tính toán thực sự (`3a`, `3b`, `3c`)**.
2. **Hiển thị mặc định cả `Internal` và `Type` ngang hàng trên Sidebar:**
   - Người dùng cuối hoặc thư viện khác (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`) chỉ cần dùng Public API (`2a`–`5c`), việc trải phẳng hàng trăm mục `type` làm khó tìm hàm tính toán cốt lõi.
3. **Lưới 12 gói lặp lại trên `LibraryOverview`:**
   - Khi đã có `LibrarySwitcher` ở Sidebar, lưới 12 card trên `LibraryOverview` chỉ lặp lại tên + mô tả ngắn mà không mang thông tin quản trị (không có số liệu hàm, trạng thái test/MWE hay nhóm môn học).
4. **Lặp thông tin giữa `title`, `summary` và `1. Định nghĩa API` (`definition`) trong `ApiDetail.tsx`:**
   - Với các API sinh tự động, `summary` và `definition` thường mang nội dung gần giống nhau.

### B. Điểm hiển thị THIẾU (Cần bổ sung để quản trị 12 gói)
1. **Thiếu Dashboard Ma trận 12 Gói (Ecosystem Matrix):** Không có màn hình tổng hợp hiển thị cả 12 gói (nhóm Toán 4 / Vật lý 4 / Hóa học 4) kèm các chỉ số kiểm soát:
   - Số hàm tính toán (`compute*`/`solve*`/`analyze*`) vs số builder `SceneIR` (`5a`) vs số `types`.
   - Độ phủ MWE viết tay (`mwe-registry`) vs MWE tự sinh (`mwe-generator`).
   - Trạng thái chuẩn `guide-003` (`verify:structure`, `lint`, `test`, `8/8 subpaths`).
2. **Thiếu phân nhóm môn học trong `LibrarySwitcher`:** 12 gói đang xếp phẳng, chưa phân 3 cụm **Toán học (4)**, **Vật lý (4)**, **Hóa học (4)**.
3. **Thiếu bộ lọc theo mục đích sử dụng & loại đầu ra:** Không lọc được theo *"Hàm tính toán trả số/bảng"* vs *"Hàm dựng `SceneIR` vẽ hình"* vs *"Hàm tuần tự hóa/Theme/Lỗi"*.
4. **Thiếu tab/khối kiểm tra `SceneIR` JSON & `CanvasDriver` thật** trong `JsLiveRunner.tsx`.

---

## 3. Đề xuất Cách Hiển thị Mới cho Người dùng Cuối & Thư viện Khác

Để người dùng cuối (tác giả bài giảng/sách) và các thư viện tiêu thụ (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) nhìn vào `JSAtlas` là biết ngay **đã tính được gì, chưa tính được gì, và nên phát triển tiếp thế nào**, đề xuất tái cấu trúc hiển thị theo **4 lớp rõ ràng**:

### 1. Màn hình Trang chủ Hệ sinh thái ("Bản đồ Năng lực 12 Gói `js-compute`")
- Chia 3 cụm (**Toán học**, **Vật lý**, **Hóa học**), mỗi gói hiển thị 4 chỉ số thực chất thay cho một con số `itemCount` chung:
  - **Hàm tính toán (`compute`/`solve`/`analyze`)** | **Builder `SceneIR`** | **Độ phủ kiểm thử (Tests & MWE)** | **Kết nối `js-interface`** (đã có component miền ở `@webdocs/domain-visuals` hay dùng `UnifiedSceneView` chung).

### 2. Chế độ xem theo "Bài toán / Năng lực Chuyên đề" (Capabilities View) trong từng gói
- Bên cạnh cây **7 Trụ cột** (dành cho tra cứu kỹ thuật), bổ sung tab **"Năng lực & Bài toán"** nhóm theo chủ đề sư phạm (VD: *Khảo sát hàm số*, *Hình học Oxyz*, *Chu trình nhiệt*, *Cân bằng hóa học*):
  - Mỗi năng lực nêu rõ: **Đầu vào** → **Hàm xử lý** → **Đầu ra (`MathValue` / `TableData` / `SceneIR`)** → **Nút chạy thử ngay**.
- Mặc định bật chế độ **"Public API (Người dùng & Tích hợp)"** (ẩn `Internal` và thu gọn `Types`); có công tắc chuyển sang **"Chế độ Quản trị / Dev"** để soi đủ `7 Trụ cột` + `Internal` + trạng thái `MWE`.

### 3. Mục "Phạm vi, Giới hạn & Khoảng trống (Supported vs Gaps)"
- Khai báo metadata chuẩn cho từng gói (ví dụ `capabilities.json` hoặc block chuẩn trong `docs/`) và hiển thị ngay trên `LibraryOverview`:
  - **Đã tính toán & vẽ được (Supported):** liệt kê các dạng toán/mô hình vật lý–hóa học đã hỗ trợ đầy đủ.
  - **Giới hạn hiện tại (Constraints / Partial):** nêu rõ biên kỹ thuật (VD: chỉ hàm 1 biến thực, giải số chưa hỗ trợ symbolic cấp cao, chu trình chuẩn 2D...).
  - **Chưa hỗ trợ (Not Yet Supported / Gaps):** liệt kê minh bạch những phần chưa có để người dùng cuối không kỳ vọng nhầm và đội phát triển không trùng lặp.

### 4. Mục "Lộ trình & Gợi ý Phát triển Tiếp (Roadmap & Integration Status)"
- Hiển thị trực tiếp các đầu việc mở rộng tiếp theo ngay trong `JSAtlas`:
  - **Chiều sâu thuật toán:** những chủ đề còn trống ở từng gói (lấy từ `Gaps`).
  - **Chiều sâu minh họa:** danh sách `SceneIR` builder mới cần bổ sung và đối chiếu xem đã có adapter/component chuyên biệt trong `@webdocs/domain-visuals` hay chưa.
  - **Chiều sâu kiểm soát chất lượng:** thống kê API nào chưa có MWE viết tay hoặc chưa có test biên để ưu tiên bổ sung.

---

## 4. Đánh giá Sâu về Cơ chế Tạo Ví dụ & Trải nghiệm UI/UX *(Bổ sung)*

### A. Cơ chế Tạo Ví dụ (`mwe-registry/` & `mwe-generator.mjs`): Thiếu Đa dạng, Thiếu Mô tả Đầu ra & Thiếu Ví dụ Vẽ hình

Qua thống kê trực tiếp trên **12 tệp dữ liệu** trong `JSAtlas/src/data/libraries/` và `scripts/mwe-generator.mjs`:

| Gói | Số ví dụ gọi `renderSvg(...)` | Số ví dụ gọi `renderCanvas(...)` | Số ví dụ trả `table:` | Số ví dụ trả `metrics:` | Số ví dụ có `exampleCaption` (mô tả đầu ra) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`fastgeo.ts`** | **60** | 1 | 0 | 0 | **0** |
| **`fastcalc.ts`** | **2** | 1 | 0 | 0 | **0** |
| **`fastgraph.ts`** | **4** | 1 | 0 | 1 | **0** |
| **`faststats.ts`** | **1** | 1 | 0 | 0 | **0** |
| **`fastmechanicdynamics.ts`** | **1** | 0 | 0 | 0 | **0** |
| **`fastthermodynamics.ts`** | **1** | 0 | 0 | 0 | **0** |
| **`fastelectromagnetics.ts`** | **1** | 0 | 0 | 0 | **0** |
| **`fastnuclearquantum.ts`** | **2** | 0 | 0 | 0 | **0** |
| **`fastgeneralchemistry.ts`** | **6** | 6 | 26 | 93 | **0** |
| **`fastinorganicchemistry.ts`** | **14** | 3 | 11 | 0 | **0** |
| **`fastorganicchemistry.ts`** | **19** | 2 | 2 | 0 | **0** |
| **`fastappliedchemistry.ts`** | **17** | 1 | 1 | 0 | **0** |

**3 vấn đề cốt lõi từ bảng số liệu trên:**
1. **0/12 gói có `exampleCaption` (`captions=0`):** Trường `exampleCaption?: string` đã có sẵn trong `JsApiItem` (`src/types/atlas.ts:38`), nhưng hiện bị bỏ trống trên **100%** ví dụ. Người dùng không biết ví dụ đang kiểm chứng bài toán gì và **đầu ra mong đợi** là gì (giá trị số, bảng hay đồ họa).
2. **Thiếu nghiêm trọng ví dụ vẽ hình (`renderSvg` / `SceneIR`) ở nhóm Giải tích, Thống kê & 4 gói Vật lý:**
   - `fastcalc` (chỉ 2 ví dụ `renderSvg`), `faststats` (1), `fastgraph` (4), và cả 4 gói Vật lý (`fastmechanicdynamics` 1, `fastthermodynamics` 1, `fastelectromagnetics` 1, `fastnuclearquantum` 2) hầu hết chỉ trả về **JSON thô**, dù bản chất đây là các thư viện tính toán phục vụ **vẽ đồ thị, biểu đồ, quỹ đạo, chu trình, mạch điện, quang phổ**.
   - Nếu không vẽ hình trực quan bằng `buildScene(...)` + `renderSvg(scene)`, người dùng cuối và đội tích hợp `js-interface` không thể thấy trực quan năng lực đồ họa thật của gói.
3. **Cơ chế 1 ví dụ / 1 API quá đơn điệu (`exampleCode: string`):**
   - Mỗi API chỉ gắn được 1 đoạn code cố định (chủ yếu mức tối thiểu để vượt qua `verify:examples`), chưa hỗ trợ nhiều tab kịch bản cho cùng 1 API (ví dụ: *1. Tính toán cơ bản* · *2. Vẽ hình `SceneIR`/`SVG`* · *3. Trường hợp biên/Lỗi*).

### B. Trải nghiệm UI/UX Sơ sài & Thiếu Tiện lợi (`ApiDetail`, `JsLiveRunner`, `Sidebar`, `App`)

1. **Không giữ trạng thái URL (`window.location.hash`):** `useLibraryExplorer` lưu state thuần trong React state — mỗi lần reload (`F5`) hoặc muốn gửi link trực tiếp tới một hàm (`#/fastcalc/computeDerivative`) đều bị reset về trang chủ `LibraryOverview`.
2. **Sandbox thiếu điều khiển tương tác trực quan (`JsLiveRunner.tsx`):**
   - Không có **bộ chọn 12 `ThemeId`** ngay trên khung xem trước để thử đổi theme (`sgk-vietnam`, `blueprint-cad`, `chalkboard-atelier`...) và thấy hình vẽ đổi màu tức thì.
   - Không có nút **Phóng to / Toàn màn hình** cho SVG, không có nút **Tải về `.svg` / `.png`**, và không có nút **Copy JSON kết quả**.
   - Không hỗ trợ phím tắt chạy code (`Ctrl + Enter`) và khi bấm sửa code chỉ hiện `<textarea>` đơn điệu không có đánh số dòng hay highlight.
3. **Thiếu nhãn phân loại trực quan trên Sidebar & Overview:**
   - Sidebar hiện danh sách tên hàm thuần chữ, không có badge phân biệt nhanh API nào **có vẽ hình (`SVG`)**, API nào **có bảng (`Table`)**, API nào chỉ là **hằng số/kiểu tĩnh (`Type`)**.
4. **Cần tái định hướng UX từ "Danh bạ chữ" → "Studio Kiểm chứng Trực quan":**
   - Đặt phần **Kết quả trực quan (SVG / Bảng / Chỉ số)** lên song song hoặc nổi bật ngang hàng với code (split-view 2 cột trên màn hình rộng), kèm mô tả rõ **Đầu vào → Đầu ra mong đợi (`exampleCaption` / `expectedOutput`)** để người dùng nhìn 3 giây là hiểu ngay hàm đó làm được gì.
