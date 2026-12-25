# Đánh giá & Lý giải Sự Bất nhất về Templates, Themes và Giao diện Component trên 3 Thư viện `js-interface` (`rev-066`)

- **Mã tài liệu:** `rev-066`
- **Ngày đánh giá:** `2026-12-18`
- **Phạm vi:** So sánh trực tiếp 3 Web App Showcase (`slidekit-studio`, `mdx-book-studio`, `remotion-studio`) và tầng vỏ dùng chung `@webdocs/studio-shell`.
- **Tiền nhiệm (Trước đó):** [rev-062](rev-062_2026-12-18_danh-gia-va-de-xuat-dong-bo-ui-web-app-ba-studio-js-interface.md) · [plan-057](../plans/plan-057_2026-12-18_dong-bo-ui-web-app-studio-shell-ba-studio-js-interface.md) · [rev-063](rev-063_2026-12-18_hau-kiem-dong-bo-ui-studio-shell-plan-057.md)
- **Kế nhiệm (Tiếp theo):** *(Cơ sở lập `plan-060` để chuẩn hóa Unified Component Detail UI, Canonical Templates Tree & 4 Themes cho cả 3 studio)*

---

## 1. Kết luận Tổng quan

Mặc dù `plan-057` đã lắp chung thanh vỏ ngoài `@webdocs/studio-shell` (Sidebar, Topbar 4 nút theme, Inspector Drawer, Command Search), **phần ruột bên trong (Main Stage, Templates Tree, Theme Mapping, Component Detail UI)** vẫn giữ gần như nguyên trạng kiến trúc cũ của từng app trước `plan-057`. Đó là nguyên nhân trực tiếp gây ra 3 sự bất nhất mà chủ dự án chỉ ra:

1. **Templates:** `mdx-book` và `slidekit` tổ chức theo **28 mục đích sư phạm × 4 theme**; `remotion` vẫn chạy trên **`SHOWCASE_ITEMS` phẳng (`libraryId === 'templates'`)**, tách rời thành 28 `Video*Scene` và hiển thị dưới dạng lưới thẻ `ShowcaseCard` + `FocusStageView`.
2. **Themes:** `mdx-book` và `remotion` dùng thẳng `editorial`, `modern`, `blueprint`, `chalkboard` (trên `remotion` thực chất còn dùng 4 preview theme riêng `dark`, `light`, `paper`, `high-contrast` ở stage); còn `slidekit` có **lịch sử 3 biến thể component riêng** (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio` — xem `lesson-intro/meta.ts`), chỉ mới "ánh xạ gượng" sang 4 `CanonicalThemeId` ở Topbar.
3. **Giao diện khi mở vào 1 component:** Mỗi studio đang dùng **một thiết kế trang chi tiết (Component Detail UI) hoàn toàn khác nhau** về bố cục, vị trí bộ lọc, thanh công cụ preview, bảng props/JSON, xem code, và điều khiển trạng thái.

---

## 2. Lý giải Sự Bất nhất của Templates (`mdx-book` & `slidekit` vs `remotion`)

| Tiêu chí | `slidekit-studio` | `mdx-book-studio` | `remotion-studio` |
| --- | --- | --- | --- |
| **Nguồn dữ liệu Sidebar `Templates`** | `SLIDE_PURPOSES` (`28` mục đích, nhóm theo `opening`, `theory`, `analysis`, `practice`, `stem`) | `BOOK_TEMPLATE_REGISTRY` (`28` mục đích, nhóm theo `5` nhóm chuẩn) | `SHOWCASE_ITEMS.filter(libraryId === 'templates')` (`28` mục phẳng, map giả `styles: CANONICAL_THEME_SWATCHES`) |
| **Cấu trúc tệp Templates trong `src/lib/`** | Mỗi purpose có thư mục riêng `templates/<group>/<purpose>/meta.ts` + `Slide<Purpose>Template.tsx` | Mỗi purpose là 1 tệp `templates/<group>/book-<purpose>-section.tsx` + `registry.ts` | Mỗi purpose là 1 tệp `templates/<group>/Video<Purpose>Scene.tsx` + `registry.ts` |
| **Giao diện khi chọn 1 Template** | Mở **Stage 16:9 (`StagePreview`)** kèm **`PropsEditor` cố định bên phải** (`CatalogApp.tsx:354-375`) | Mở **khung đọc Web/Tablet/Mobile/A4** render trực tiếp `<SectionComponent />` (`BookStudioApp.tsx:501-524`) | Mở **Gallery lưới thẻ (`ShowcaseCard`)** hoặc **`FocusStageView`** có Remotion `<Player>` (`App.tsx:551-620`) |
| **Nguyên nhân gốc** | `slidekit` & `mdx-book` được xây dựng xoay quanh **trục 28 Purpose** với `PropsEditor`/trình đọc tĩnh; `remotion` được xây dựng như một **Thư viện Video Gallery** (tìm kiếm + lọc + click thẻ mới vào Player), nên khi ghép vào `StudioShellLayout` chỉ chuyển đổi `libraryFilter = 'templates'` mà không dựng một `TemplateStage` thống nhất. |

---

## 3. Lý giải Sự Bất nhất của Themes (`editorial / modern / blueprint / chalkboard` vs `slidekit`)

1. **Tại tầng Lõi Tokens (`src/lib/core/tokens/`):**
   - `slidekit-studio` ([slideTokens.ts](../../js-interface-packages/slidekit-studio/src/lib/core/tokens/slideTokens.ts#L46-L97)) và `mdx-book-studio` ([book-design-tokens.ts](../../js-interface-packages/mdx-book-studio/src/lib/core/tokens/book-design-tokens.ts#L45-L98)) **đã có đủ 4 object** `editorial`, `modern`, `blueprint`, `chalkboard` (`CanonicalThemeId`).
   - `remotion-studio` ([tokens.ts](../../js-interface-packages/remotion-studio/src/lib/core/tokens/tokens.ts)) ngược lại lưu motion/theme theo hệ cũ (`DARK_THEME`, `LIGHT_THEME`, `ACADEMIC_PAPER_THEME`, `HIGH_CONTRAST_THEME`).
2. **Tại tầng Template & UI hiển thị (nơi gây lệch thị giác thực tế):**
   - **Ở `slidekit-studio`:** Các template cũ được thiết kế từ Wave đầu với **3 biến thể style cứng** (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio` — như `LessonIntroEditorial`, `LessonIntroKinetic`, `LessonIntroBlueprint` trong [lesson-intro/meta.ts](../../js-interface-packages/slidekit-studio/src/lib/slide/templates/opening/lesson-intro/meta.ts#L13-L32)). Trong `CatalogApp.tsx:62-67` & `PropsEditor.tsx:102-113`, Topbar vẫn phải **suy diễn ngược (`inferCanonicalThemeFromSlideId`)** và khi người dùng đổi sang `chalkboard` trên Topbar thì bản chất vẫn đang đứng trên template `academic-editorial` hoặc `blueprint-studio` chứ chưa đồng nhất 1-1 như `mdx-book` và `remotion`.
   - **Ở `remotion-studio`:** Trên Topbar hiển thị 4 nút `editorial`, `modern`, `blueprint`, `chalkboard` (`canonicalTheme`), nhưng khi mở component trong `FocusStageView.tsx:33,67` lại dùng **bộ 4 theme khác hoàn toàn**: `ShowcaseThemeId = 'dark' | 'light' | 'paper' | 'high-contrast'`! Tức là có **2 thanh đổi theme không đồng bộ** tồn tại song song trong cùng 1 màn hình.
   - **Ở `mdx-book-studio`:** Có thêm **3 bộ chọn theme chồng chéo**: Topbar (`editorial / modern / blueprint / chalkboard`), `designChoice` (`book / ...`), và `paperTheme` (`paper / sepia / dark`) trong Studio Lab (`BookStudioApp.tsx:397,627`).

---

## 4. Liệt kê Triệt để Các Điểm Khác nhau về Giao diện khi Mở vào Một Component

So sánh trực tiếp màn hình khi mở 1 component (đặc biệt ngăn **`domains/`** và **`primitives/`**) trên 3 studio:

| Khía cạnh UI | `remotion-studio` ([App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx) · [FocusStageView.tsx](../../js-interface-packages/remotion-studio/src/app/showcase/components/FocusStageView.tsx)) | `slidekit-studio` ([DomainCatalogStudio.tsx](../../js-interface-packages/slidekit-studio/src/app/components/DomainCatalog/DomainCatalogStudio.tsx) · `PrimitivesLabStudio.tsx`) | `mdx-book-studio` ([BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx#L526-L616)) |
| --- | --- | --- | --- |
| **1. Luồng điều hướng vào Component** | Mở **Gallery lưới thẻ (`ShowcaseCard` / `ShowcaseListView`)** → Click thẻ mới chuyển sang màn hình riêng **`FocusStageView`** (có nút `← Quay lại`). | Mở thẳng **Master-Detail 2 cột** (`4` cột danh sách trái + `8` cột stage phải ngay trên 1 trang, không có trang Gallery riêng). | Mặc định ở **Gallery thẻ** hoặc **`Stage`** (tùy biến `viewMode`), click thẻ chuyển sang **Stage đơn cột** (ẩn mất danh sách bên trái). |
| **2. Vị trí & số lượng Bộ lọc (Filter Bar)** | Dùng **`FilterRibbon`** riêng: lọc theo `Audience` (`end-user` / `author` / `dev`), `Role`, `js-compute package`, `Library`, `Aspect` (`16:9`, `9:16`, `4:5`, `1:1`), sắp xếp. | Dùng **thanh tìm kiếm + pill môn học** ngay trên đầu `DomainCatalogStudio`; riêng `PrimitivesLab` lại có **`PrimitiveFilterBar` kiểu khác hẳn**. | Chỉ có **chip môn học (`SUBJECT_CHIPS`)** + ô tìm kiếm đơn giản ở Subbar; **hoàn toàn không có bộ lọc cho `primitives/`** (chỉ dump 18 thẻ ra lưới). |
| **3. Khung Preview & Nền Stage** | Khung **`<Player>` Remotion** có play/pause, timeline scrubber, static frame slider, bật/tắt HUD overlay, chọn tỷ lệ `16:9 / 9:16 / 4:5 / 1:1`, **nền stage đổi theo `dark/light/paper/high-contrast`**. | Khung **`SlideThemeProvider` tĩnh** (`animateOnStep` checkbox + ô nhập `step` 1..6), **không có chọn tỷ lệ viewport**, có ô sửa JSON props trực tiếp ở dưới stage. | Khung **div trắng đơn giản (`BookCoreRendererShell`)** theo `VIEWPORT_WIDTHS` (`web / tablet / mobile / a4`), **không có thanh tiến độ `progress`**, không có sửa props trực tiếp. |
| **4. Thanh đổi Theme trong Stage** | Có **4 nút `dark / light / paper / high-contrast`** ngay trên `FocusStageView` *(lệch với 4 nút trên Topbar)*. | Có **4 nút `editorial / modern / blueprint / chalkboard` lặp lại lần 2** ngay bên trong thẻ header của `DomainCatalogStudio` (`DomainCatalogStudio.tsx:218-227`), tách biệt với Topbar. | Không có nút theme trong stage (phụ thuộc Topbar), nhưng lại **không đồng nhất giữa `domains/`** (`BookStyleProvider`) **và `templates/`** (`BookThemeProvider`). |
| **5. Chỉnh Props & Xem Code / Inspector** | Dùng **Inspector Drawer bên phải** của `@webdocs/studio-shell` + **`SourceCodeDialog` modal** khi bấm xem mã nguồn (`App.tsx:577`). | **Không dùng Inspector Drawer** cho `domains/` và `primitives/` (`inspectorOpen` bị khóa chỉ cho `pillar === 'templates'` tại `CatalogApp.tsx:284`) — thay vào đó `DomainCatalogStudio` nhét textarea JSON + bảng props xuống dưới trang, còn `PrimitivesLab` dùng **`PrimitiveExportDrawer` riêng**. | Có nút `"Xem MDX <DomainFigure>"` mở **Inspector Drawer** của `@webdocs/studio-shell` với snippet MDX, **không có tab chỉnh Props trực tiếp**. |
| **6. Điều hướng Prev / Next giữa các Component** | Có nút **`Prev / Next`** ngay trên header `FocusStageView` để duyệt tuần tự không cần quay lại lưới. | Không có `Prev / Next` (chọn trực tiếp ở cột danh sách trái). | Không có `Prev / Next` (phải chuyển về `viewMode = "grid"` để chọn mục khác). |
| **7. Hiển thị `primitives/`, `layouts/`, `compute/`, `core/`** | Mỗi component trong `primitives/`, `layouts/`, `core/` đều có **Live Preview + Props + Code** giống hệt `domains/`. | `domains/` dùng `DomainCatalogStudio`; `primitives/` dùng `PrimitivesLabStudio` (UI khác); còn **`layouts/`, `compute/`, `core/` chỉ hiện danh sách text mô tả tĩnh** (`CatalogApp.tsx:382-399`). | `domains/` có `grid/stage`; `primitives/` dump lưới 18 thẻ không click mở detail được; **`layouts/`, `compute/`, `core/` chỉ hiện danh sách text mô tả tĩnh** (`BookStudioApp.tsx:601-615`). |
| **8. Số liệu đếm & Trạng thái Wave 4** | Đếm theo `SHOWCASE_ITEMS` (`180+` mục gồm cả Native); mục Overview vẫn ghi cứng `'40 / 40'` (`App.tsx:515`). | Overview vẫn ghi cứng `'40 + 7'` (`CatalogApp.tsx:299`) dù đã có 48 Wave 4. | `SUBJECT_CHIPS` & `CORE_SPECS` vẫn ghi cứng `40` (`BookStudioApp.tsx:80-85,121`) dù `DOMAIN_CATALOG_METADATA` đã lên `48`. |

---

## 5. Đề xuất Hướng Chuẩn hóa Triệt để (Tóm tắt Kiến trúc Đích)

Để giải quyết dứt điểm toàn bộ 3 bất nhất trên mà **không làm mất đặc thù medium** của từng studio, cần thực hiện một kế hoạch đồng bộ ruột (`plan-060`) xoay quanh **`@webdocs/studio-shell`**:

1. **Chuẩn hóa `StudioComponentWorkbench` dùng chung trong `@webdocs/studio-shell`:**
   - Khi mở bất kỳ component nào (`domains/`, `primitives/`, `layouts/`, `compute/`, `core/`) trên cả 3 studio, đều dùng **1 bố cục thống nhất**:
     - **Toolbar chuẩn:** Breadcrumb · `Prev / Next` · Bộ chọn Viewport/Progress đặc thù medium *(Slot `mediaControls`: Player/Frame ở Remotion, Step 1..6 ở SlideKit, Web/Tablet/A4 ở MDX-Book)* · Nút Copy JSX/MDX · Mở Inspector.
     - **Stage trung tâm:** Khung preview thống nhất nhận duy nhất **4 `CanonicalThemeId` từ Topbar** (`editorial`, `modern`, `blueprint`, `chalkboard`) — **xóa sạch** các thanh theme trùng lặp (`dark/light/paper/high-contrast` ở Remotion, 4 nút theme lặp ở `DomainCatalogStudio`, v.v.).
     - **Inspector Drawer thống nhất bên phải:** 3 tab cố định trên cả 3 studio: `Props (Live Editor)` · `Usage (JSX / MDX)` · `Schema / API`.
2. **Thống nhất luồng `Templates` theo `CANONICAL_TEMPLATE_PURPOSES` (28 mục đích × 4 theme) trên cả 3 studio:**
   - Đưa `remotion-studio` chuyển phần `Templates` sang cây 5 nhóm × 28 mục đích × 4 theme thật sự (thay vì lưới `SHOWCASE_ITEMS` rời rạc).
   - Chuẩn hóa `slidekit-studio` ánh xạ 1-1 `academic-editorial` → `editorial`, `obsidian-kinetic` → `modern`, `blueprint-studio` → `blueprint`, và bổ sung preset `chalkboard` cho đủ 4/4 `CanonicalThemeId`.
3. **Đồng bộ số đếm động từ `DOMAIN_CATALOG_METADATA.length` (`48`)** để không còn con số hardcode `40` bị lệch sau Wave 4.
