# Đánh giá Hiện trạng UI Web App & Đề xuất Kiến trúc Đồng bộ 3 Studio (`remotion-studio`, `slidekit-studio`, `mdx-book-studio`) theo Chuẩn `JSAtlas` (`rev-062`)

- **Ngày đánh giá:** 2026-12-18
- **Phạm vi:** Vỏ Web App (`src/app/` và `src/App.tsx`) của 3 studio thuộc `js-interface-packages/` (`remotion-studio`, `slidekit-studio`, `mdx-book-studio`) đối chiếu với chuẩn cổng thống nhất `JSAtlas` (`js-compute-packages/JSAtlas/src/`).
- **Tiền nhiệm (Trước đó):** [rev-057](rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [rev-059](rev-059_2026-12-18_hau-kiem-showcase-catalog-slidekit-va-mdx-book-plan-055.md) · [rev-061](rev-061_2026-12-18_hau-kiem-hop-nhat-loi-svg-native-remotion-plan-056.md)
- **Kế nhiệm (Tiếp theo):** *(Đề xuất lập `design-002` & `plan-057` nếu chủ dự án duyệt phương án đồng bộ vỏ Studio Shell)*

---

## 1. Bảng Chẩn đoán Đối chiếu Hiện trạng 4 Web App (`Remotion` · `SlideKit` · `MDX-Book` · `JSAtlas`)

Dù tầng lõi (`src/lib/`, `40/40` Canonical Domain Visuals, `28/28` Templates, `4` Canonical Themes) đã đạt độ đối xứng cao, **lớp vỏ Web App (`src/app/`)** của 3 studio hiện phát triển độc lập, tạo ra trải nghiệm đứt gãy nghiêm trọng:

| Tiêu chí | `remotion-studio` | `slidekit-studio` | `mdx-book-studio` | `JSAtlas` *(Chuẩn mục tiêu)* |
| :--- | :--- | :--- | :--- | :--- |
| **1. Kiến trúc khung vỏ (App Shell)** | Header dính trên + `FilterRibbon` + Lưới thẻ / Focus Stage rời | Workbench 3 cột (`CatalogSidebar 348px` + `StagePreview` + `PropsEditor`) | Không có Shell; chỉ là `div[data-part="preview"]` + danh sách `<ul><li>` | Workbench 2–3 vùng (`Sidebar` + `TopBar` + `Main`) ổn định trên mọi route |
| **2. Styling & Icon** | Tailwind CSS + `lucide-react` + `slate` palette | Tailwind CSS + `lucide-react` + `zinc` palette | **CSS thô 120 dòng** (`preview.css`) + inline styles, 0 icon library | Tailwind CSS + `lucide-react` + Dark/Light mode (`useTheme`) |
| **3. Từ điển tên gọi** | `Examples & Bài giảng` · `Components (@lib/*)` | `Live Deck Demo` · `Slide Catalog` · `Primitives Lab` · `Domain Visuals` | `Thư viện Sách mẫu` · `Xem trước 28 Book*Section Templates` · `Catalog Thư viện Sách` | Thống nhất: `Tổng quan` · `API` · `Examples` · `12 gói` |
| **4. Phân cấp 6 ngăn `src/lib/`** | **Có đủ** (`Core`, `Primitives`, `Layouts & Stages`, `Templates`, `Math/Physics/...`) | **Thiếu** `Core`, `Layouts`, `Compute` trên Sidebar; `Primitives` & `Domains` bị đẩy xuống cuối | **Rời rạc** ở `#/catalog` (chỉ có 3 tab `40 Book*` / `18 Primitives` / `28 Templates`) | Phân nhóm 4 tầng nhất quán trên mọi thư viện |
| **5. Bộ chọn 4 Phong cách chuẩn** | Chỉ có `dark`/`light` ở Focus Stage; **thiếu chọn 4 Canonical Theme** trên vỏ | **Xuất sắc:** cây `Mục đích → 4 Phong cách` kèm chấm swatch màu & badge `Light`/`Dark` ngay Sidebar | Nút chữ thô `<ThemeButtons>` (`editorial`, `modern`, `blueprint`, `chalkboard`) không swatch | Có Dark/Light shell + Theme preview nhất quán |
| **6. Tìm kiếm & Lọc đa chiều** | **Rất mạnh:** `Ctrl+K`, lọc `Audience`, `Role`, `js-compute`, `Môn học`, `Tỷ lệ`, `Backend` | Lọc theo `Môn học` (chip có số đếm), `Chặng bài giảng`, ô tìm kiếm trên Sidebar | Chỉ có ô `<input type="search">` + 2 `<select>` cơ bản ở `#/catalog` | Search tức thời + bộ lọc đầu ra + badge trực quan |
| **7. Stage & Chuyển khung hình** | `16:9` / `9:16` / `4:5` / `1:1` + Player / Static frame + HUD overlay | `StagePreview` + Split/Slide mode + Print/PDF (`?print=1`) | `iframe` + 3 nút thiết bị thô / checkbox `Khổ in A4 (794px)` | Split-view + Live Runner + Inspector |
| **8. Live Props & Source Code** | `SourceCodeDialog` đọc `?raw` (`src/lib` & `examples`), chưa có live props editor | **`PropsEditor` live** + `LiveDeckCodeInspector` | Chỉ có nút Copy snippet `<DomainFigure>` ở `#/catalog` | `JsCodeBlock` + `JsLiveRunner` |
| **9. Kết nối chéo hệ sinh thái** | Độc lập (không có nút chuyển sang SlideKit / MDX-Book) | Độc lập (có `AGENTS.md` viewer) | Độc lập | **`LibrarySwitcher` + `EcosystemDashboard` (12 gói)** |
| **10. Điểm trải nghiệm thị giác** | **8.0 / 10** | **8.5 / 10** | **2.5 / 10** *(xấu, thô, đứt gãy)* | **9.2 / 10** *(chuẩn cổng thống nhất)* |

---

## 2. Phân tích Sâu Điểm mạnh ("Tinh túy") & Điểm yếu của Từng Studio

### 2.1. `remotion-studio` — Mạnh về Phân loại Kỹ thuật & Lọc Đa chiều, Yếu về Khung Điều hướng Tổng thể
- **Tinh túy cần giữ:**
  1. **Hệ thống phân cấp 6 ngăn rõ ràng (`catalogFilters.ts`, `classification.ts`):** phân biệt rành mạch `Core`, `Primitives`, `Layouts & Stages`, `Templates`, và 5 nhóm `Domains`, kèm badge `js-compute` (`FastCalc`, `FastStats`, ...) và `Audience` (`end-user` vs `developer`).
  2. **`FilterRibbon` & `GalleryHeader`:** chuyển nhanh 2 chế độ (`Examples & Bài giảng` vs `Components`), phím tắt `Ctrl+K`, lọc tỷ lệ khung hình (`16:9`, `9:16`, `4:5`, `1:1`), 3 kiểu xem (`Grid`, `Grouped`, `List`).
  3. **`SourceCodeDialog` (`import.meta.glob` `?raw`):** xem và copy mã nguồn thật ngay trên trình duyệt.
- **Điểm yếu cần khắc phục:**
  1. **Thiếu Sidebar cố định:** người dùng không nhìn thấy cây mục lục toàn cục khi đang xem chi tiết (`FocusStageView`), phải quay lui liên tục.
  2. **Thiếu bộ chọn 4 Canonical Theme Swatches** (`Editorial`, `Modern`, `Blueprint`, `Chalkboard`) ngay trên thanh điều khiển như SlideKit.

### 2.2. `slidekit-studio` — Mạnh về Workbench 3 Cột & Bộ chọn Phong cách Trực quan, Yếu về Từ điển & Cấu trúc 6 Ngăn
- **Tinh túy cần giữ:**
  1. **Bố cục Workbench 3 cột (`CatalogApp.tsx`):** `CatalogSidebar (348px)` cố định bên trái + `StagePreview` ở trung tâm + `PropsEditor` chỉnh props trực tiếp bên phải.
  2. **Ngôn ngữ thị giác Editorial-Zinc:** nền trắng/xám tinh tế (`bg-zinc-50`, viền `border-zinc-200`, chữ `zinc-950`), tỷ trọng khoảng trắng hợp lý, rất "sạch" và chuyên nghiệp.
  3. **Cây `Mục đích → 4 Phong cách` kèm Swatch màu (`CatalogSidebar.tsx`):** hiển thị trực quan chấm màu (`swatchHex`) + nhãn `Light`/`Dark` cho từng biến thể phong cách, kèm chip lọc môn học có số đếm và nút mở `AGENTS.md`.
- **Điểm yếu cần khắc phục:**
  1. **Tên gọi lệch chuẩn hệ sinh thái:** gọi 28 templates là `Slide Catalog`, ví dụ hoàn chỉnh là `Live Deck Demo`, và gom `Domain Visuals` + `Primitives Lab` xuống mục phụ `Slide Engine`.
  2. **Thiếu nhánh `Core`, `Layouts`, `Compute` trên Sidebar:** người dùng không duyệt được các thành phần nền tảng này trực tiếp từ cây điều hướng.

### 2.3. `mdx-book-studio` — Nguyên nhân Trực tiếp khiến Giao diện Xấu & Nghèo nàn
Qua kiểm tra `BookStudioApp.tsx`, `preview.css` và `book-component-showcase.tsx`, có **5 nguyên nhân gốc rễ**:
1. **CSS vỏ app viết tay quá sơ sài (`preview.css`):** chỉ có 120 dòng CSS thô; toàn bộ nút bấm (`<button>`), ô nhập (`<select>`), danh sách (`<ul><li>`) và liên kết (`<a>`) dùng kiểu dáng mặc định thô cứng của trình duyệt.
2. **Trang chủ phơi thông tin nội bộ thô:** tiêu đề `Thư viện Sách mẫu (\`examples/books/\`)` và danh sách gạch đầu dòng `<ul><li>` không có thẻ sách (Book Cover Card), không mô tả, không icon, không thanh tìm kiếm.
3. **Không có App Shell (`Sidebar` + `TopBar`):** mỗi lần vào `#/templates`, `#/catalog`, hay `#/books/...` là một giao diện hoàn toàn khác nhau; điều hướng chỉ dựa vào các link chữ rời rạc (`← Thư viện Sách`).
4. **Cài đặt `BookComponentShowcase` (`#/catalog`) bằng inline-style chắp vá:** dù đã có đủ dữ liệu `40 Book*` + `18 Primitives` + `28 Templates`, phần trình bày dùng inline CSS rời rạc, thiếu `Layouts (5)`, `Compute (2)`, `Core`, thiếu `PropsEditor` và thiếu `SourceCodeDialog`.
5. **Trộn lẫn nút chỉnh giao diện sách (`DesignButtons` / `ThemeButtons`) thô sơ** không có swatch màu hay trạng thái trực quan như SlideKit.

---

## 3. Đề xuất Kiến trúc Giao diện Thống nhất: `JSInterface Studio Shell`

Mục tiêu: **Một bộ khung vỏ thống nhất cho cả 3 studio (`remotion-studio`, `slidekit-studio`, `mdx-book-studio`), tương tự cách `JSAtlas` thống nhất cho 12 gói `js-compute-packages`**, kết hợp **tinh túy Workbench + Editorial-Zinc + Swatch Phong cách của SlideKit** với **Phân cấp 6 ngăn + Bộ lọc đa chiều + Source Inspector của Remotion**.

### 3.1. Công thức Giao thoa Phong cách (`SlideKit` × `Remotion` theo mô hình `JSAtlas`)

| Thành phần giao diện | Lấy tinh túy từ | Cách áp dụng thống nhất cho cả 3 Studio |
| :--- | :--- | :--- |
| **Khung vỏ 3 vùng (App Shell)** | `SlideKit` + `JSAtlas` | `Sidebar (300–320px)` cố định trái + `TopBar (56px)` dính trên + `Main Stage` giữa + `Right Inspector` đóng/mở được. |
| **Bảng màu & Typography** | `SlideKit` (`zinc`) + `JSAtlas` (`#0B0F17` dark) | Nền sáng sạch `zinc-50` / `white` (hỗ trợ nút gạt Dark/Light cho vỏ như `JSAtlas`), viền mảnh `1px`, font `Plus Jakarta Sans` + `JetBrains Mono` (`tabular-nums`). |
| **Cây điều hướng & Bộ chọn Phong cách** | `SlideKit` + `Remotion` | Sidebar chia 4 trụ cột cố định; mục `Templates (28)` xổ xuống `Mục đích → 4 Phong cách` kèm chấm swatch màu + badge `Light`/`Dark`; có nút gạt nhanh **4 Canonical Theme Swatches** (`Editorial`, `Modern`, `Blueprint`, `Chalkboard`) ngay trên TopBar/Sidebar. |
| **Lọc đa chiều & Phím tắt** | `Remotion` + `JSAtlas` | Ô tìm kiếm `Ctrl+K` trên TopBar/Sidebar + `FilterRibbon` gọn trên Stage (lọc theo Môn học, Gói `js-compute`, Tỷ lệ/Khổ hiển thị, Chế độ Người dùng / Dev). |
| **Live Inspector & Source Code** | `SlideKit` + `Remotion` | Panel bên phải có 2 tab thống nhất: **Props (Live)** *(chỉnh props trực tiếp)* và **Mã nguồn / MDX** *(xem code `?raw` hoặc copy snippet `<DomainFigure>` / `<Slide*>` / `<Video*>`)*. |
| **Liên thông Hệ sinh thái** | `JSAtlas` (`LibrarySwitcher`) | Nút chuyển nhanh ở góc trên Sidebar (**Studio Switcher**): `Remotion (Video)` ↔ `SlideKit (Slide)` ↔ `MDX-Book (Sách)` ↔ `JSAtlas (Compute)`. |

### 3.2. Chuẩn hóa Từ điển & Cây Điều hướng 4 Trụ cột (100% Đồng nhất)

Loại bỏ hoàn toàn sự vênh tên gọi (`Slide Catalog`, `Live Deck Demo`, `Thư viện Sách mẫu`, `Components (@lib/*)`). Cả 3 studio dùng chung **đúng 4 trụ cột + 1 nhóm Lab đặc thù** trên Sidebar:

| Trụ cột chuẩn | Tên hiển thị thống nhất | Nội dung tương ứng ở `Remotion` | Nội dung tương ứng ở `SlideKit` | Nội dung tương ứng ở `MDX-Book` |
| :--- | :--- | :--- | :--- | :--- |
| **0. Tổng quan** | **Tổng quan Studio** | Dashboard số liệu `examples`, `components`, `28 templates`, `4 themes` | Dashboard tổng số deck, `28 templates`, `40 domains`, `primitives` | Dashboard tổng số sách mẫu, `28 templates`, `40 domains`, `18 primitives` |
| **1. Ví dụ hoàn chỉnh** | **Examples** | *Examples & Bài giảng* (lọc THCS/THPT/HSG/FastCalc/FastStats) | *Live Decks* (5 bộ deck STEM & Keynote hoàn chỉnh) | *Sách mẫu* (hiển thị dạng Book Cover Cards thay `<ul><li>`) |
| **2. Mẫu bài trình bày** | **Templates (28)** | 28 `Video*Scene` (28 mục đích × 4 phong cách) | 28 `Slide*Template` (28 mục đích × 4 phong cách + swatch) | 28 `Book*Section` (28 mục đích × 4 phong cách + swatch) |
| **3. Thư viện Thành phần** | **Components** | Cây 5 ngăn: `Domains (40+Native)` · `Primitives` · `Layouts (5)` · `Compute (2)` · `Core` *(Dev)* | Cây 5 ngăn: `Domains (40+7)` · `Primitives` · `Layouts (5)` · `Compute (2)` · `Core` *(Dev)* | Cây 5 ngăn: `Domains (40)` · `Primitives (18)` · `Layouts (5)` · `Compute (2)` · `Core` *(Dev)* |
| **4. Công cụ đặc thù** | **Studio Lab** | *Player & Frame Timeline Lab* | *Transitions, Animations & MDX Compiler* | *Book Reader, TOC & Print A4 Lab* |

### 3.3. Sơ đồ Bố cục Chuẩn của `StudioShell`

```text
+----------------------------------+---------------------------------------------------------------+
| [Studio Switcher v]  [Dark/Light]| Breadcrumb: Remotion / Templates / Định lý / Editorial        |
|  Remotion | SlideKit | MDX-Book  | [4 Theme Swatches] [Viewport/Aspect/A4] [View: Stage|Grid]    |
+----------------------------------+-----------------------------------------------+---------------+
| [Search...              Ctrl+K ] |                                               | INSPECTOR     |
|                                  |  FILTER RIBBON (Môn học | js-compute | Dev)   | [Props][Code] |
| > Tổng quan Studio               | --------------------------------------------- |               |
| > Examples (Bài giảng / Deck/Sách)|                                              | title: "..."  |
| v Templates (28)                 |                                               | theme: ...    |
|   > 01. Giới thiệu bài học       |             MAIN STAGE PREVIEW                |               |
|   v 02. Định nghĩa & Định lý     |      (Canvas 16:9 / 9:16 / Slide / A4)        | [Copy Code]   |
|     • Editorial  [■] Light       |                                               |               |
|     • Modern     [■] Light       |                                               |               |
|     • Blueprint  [■] Dark        |                                               |               |
|     • Chalkboard [■] Dark        |                                               |               |
| v Components                     |                                               |               |
|   • Domains (40+)                |                                               |               |
|   • Primitives                   |                                               |               |
|   • Layouts (5)                  |                                               |               |
|   • Compute (2)                  |                                               |               |
|   • Core (Dev Mode)              |                                               |               |
| > Studio Lab                     |                                               |               |
+----------------------------------+-----------------------------------------------+---------------+
| [AGENTS.md · Quy chuẩn]          | Status bar: 40/40 Canonical · 28/28 Templates · WCAG AA       |
+----------------------------------+---------------------------------------------------------------+
```

### 3.4. Đặc tả Tái sinh Giao diện cho `mdx-book-studio`
Để `mdx-book-studio` ngang hàng hoàn toàn về thẩm mỹ với `slidekit-studio` và `remotion-studio`:
1. **Tách biệt hoàn toàn CSS vỏ Studio và CSS trang sách:** giữ `src/lib/book/themes/` chỉ phục vụ nội dung sách; thay `src/app/preview.css` bằng Tailwind CSS + `lucide-react` cho toàn bộ vỏ `StudioShell`.
2. **Thay trang chủ `<ul><li>` bằng Grid Book Cover Cards:** mỗi cuốn sách mẫu có ảnh/màu bìa theo theme, số chương/bài, nhãn gói `js-compute` liên quan, nút `Đọc sách` và `Chế độ In A4`.
3. **Nâng cấp `#/catalog` thành đầy đủ 5 ngăn Components + 28 Templates:** hiển thị đủ `Domains (40)`, `Primitives (18)`, `Layouts (5)`, `Compute (2)` với Live Props Inspector và tab Copy `<DomainFigure>` / MDX snippet.
4. **Đưa điều khiển Reader lên TopBar:** chuyển bộ chọn thiết bị (`Desktop` / `Tablet` / `Mobile` / `A4 Print 794px`), mục lục (`BookToc`) và bộ chọn `4 Theme Swatches` thành thanh công cụ gọn, sắc nét trên TopBar thay vì các nút `<button>` thô.

---

## 4. Kiến trúc Chia sẻ Mã nguồn & Lộ trình Triển khai Đề xuất

Để không lặp lại tình trạng sửa ở studio này nhưng 2 studio kia bị lệch pha, nên đóng gói phần vỏ chung thành gói nội bộ **`@webdocs/studio-shell`** tại `js-interface-packages/studio-shell/` (tương tự `@webdocs/domain-visuals` và `@webdocs/scene-renderer`):

- **`@webdocs/studio-shell` cung cấp:** `StudioShellLayout`, `StudioSwitcher`, `StudioSidebar` (nhận cây dữ liệu 4 trụ cột chuẩn), `StudioTopBar` (Breadcrumb, `Ctrl+K` trigger, `ThemeSwatchPicker`, `ViewportSwitcher`, Dark/Light shell), `FilterRibbon`, `InspectorDrawer` (`Props` + `Code`), và `AgentsDocModal`.
- **Mỗi studio chỉ truyền vào cấu hình & renderer của mình:**
  - `remotion-studio` truyền `Player`/Static Frame Stage + `SHOWCASE_ITEMS`.
  - `slidekit-studio` truyền `StagePreview` + `SLIDE_REGISTRY` + `LIVE_DECK_REGISTRY`.
  - `mdx-book-studio` truyền `BookPage`/`BookLessonView` + `BOOK_TEMPLATE_REGISTRY` + `DOMAIN_CATALOG_METADATA`.

### Lộ trình 4 Giai đoạn đề xuất (nếu triển khai `plan-057`)
1. **Giai đoạn 1:** Khởi tạo gói `@webdocs/studio-shell` (Tailwind tokens Editorial-Zinc, 4 trụ cột Sidebar, TopBar, StudioSwitcher, ThemeSwatchPicker, InspectorDrawer).
2. **Giai đoạn 2 (Ưu tiên cao nhất):** Tái sinh toàn bộ `mdx-book-studio/src/app/` lên `@webdocs/studio-shell` (loại bỏ `preview.css` thô, nâng cấp trang chủ, Reader, Templates và Showcase 5 ngăn).
3. **Giai đoạn 3:** Chuẩn hóa `slidekit-studio/src/app/` theo `@webdocs/studio-shell` (đổi tên về từ điển chung `Examples` / `Templates` / `Components`, bổ sung nhánh `Core`, `Layouts`, `Compute` lên Sidebar).
4. **Giai đoạn 4:** Đồng bộ `remotion-studio/src/app/` với `@webdocs/studio-shell` (gắn Sidebar cố định + `ThemeSwatchPicker` 4 phong cách + `StudioSwitcher` + giữ nguyên `FilterRibbon` & `SourceCodeDialog`), kiểm chứng toàn hệ sinh thái (`verify:ecosystem:browser`).
