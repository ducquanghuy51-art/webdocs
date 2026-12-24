# Báo cáo Tổng Kiểm toán `rev-097`: Rà soát Đồng bộ Toàn diện 3 Studio Web Apps (`SlideKit` · `Remotion` · `MDX-Book`) & Các Gói Dùng Chung

- **Ngày đánh giá:** 2026-12-21
- **Phương pháp:** Phối hợp **4 subagent kiểm toán song song** (read-only) quét toàn bộ mã nguồn thực tế, đối chiếu từng `file:line`, không dựa vào báo cáo cũ:
  1. **Shell & Navigation Auditor** (`@webdocs/studio-shell`, `CatalogApp.tsx`, `App.tsx`, `BookStudioApp.tsx`)
  2. **Templates & Examples Auditor** (28 Templates, 4 Theme, Gallery & Detail, `CANONICAL_TEMPLATE_SAMPLES`)
  3. **Components 5-Slot Auditor** (`Domains`, `Primitives`, `Layouts`, `Compute`, `Core`, bộ lọc, live preview, Inspector)
  4. **Lab & Theme Tokens Auditor** (9/9 Studio Lab, Canonical Theme Tokens, Font/Tiếng Việt, `vite.config.ts`, cổng tích hợp)
- **Tiền nhiệm (Trước đó):** [rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md](rev-096_2026-12-21_hau-kiem-ruot-ba-compiler-plan-074.md) · [plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md](../plans/plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md)
- **Kế nhiệm (Tiếp theo):** [plan-075_2026-12-21_xu-ly-triet-de-p0-p1-p2-rev-097-ba-studio.md](../plans/plan-075_2026-12-21_xu-ly-triet-de-p0-p1-p2-rev-097-ba-studio.md)

---

## Tóm tắt Điều hành

| Mức độ | Số lượng điểm lệch (đã khử trùng lặp) | Bản chất chính |
| :--- | ---: | :--- |
| **P0 (Sai dữ liệu / Bug logic / Đảo Light–Dark)** | **8** | Đảo cực sáng/tối `modern` & `blueprint`, `THEME_MAP` sai ở `PlayerTimelineLab`, `Domains 48 vs 18` & `Core 6 vs 21` ở Remotion, hardcode `40/40` thay vì `48/48`, bug `useMemo` & `false && allowBookDefaultTheme`, Inspector mở nhầm dữ liệu, chênh lệch mã nguồn thật vs stub ở Example Detail. |
| **P1 (Lệch trải nghiệm & kiến trúc giữa 3 app)** | **14** | Trùng nút `Inspector`, `editorial` accent xanh vs đỏ nâu, font tiếng Việt thiếu serif/Google Fonts, `CANONICAL_TEMPLATE_SAMPLES` mới phủ 13/28 (wired 13/6/3), `MDX-Book` `18` vs `24` Primitives, `SlideKit` ép sai theme ở `PrimitiveRenderer`, thiếu dropdown `js-compute` & filter ribbon, `theorem-corollary` key sai, `preview:lan` đụng cổng `3200` của `fastdocs`, Tab 2 Compiler chưa đồng nhất nút Copy. |
| **P2 (Lệch nhãn Việt/Anh, default state, nợ kỹ thuật nhỏ)** | **11** | Trộn Anh–Việt ở Sidebar/Chips/Footer, `lang="en"` ở Remotion, hardcode `Georgia`, `selectedEntry.component.name` dễ minify, `Ctrl+K` cắt 120 mục ở Remotion, `vite.config.ts` thiếu `port: 3101` ở SlideKit, `dark mode` không lưu `localStorage`, code chết `diagrams` & legacy `book-component-showcase.tsx`. |

---

## 1. Danh mục Phát hiện **P0** (Cần sửa ngay trước khi mở rộng tính năng)

| # | Điểm chưa đồng bộ | Vị trí cụ thể (`file:line`) | Hiện trạng thực tế |
| :--- | :--- | :--- | :--- |
| **P0-1** | **Mâu thuẫn Light/Dark & Token của 4 Canonical Themes ngay cả nội bộ từng studio** | `studio-shell/src/types.ts:54-59`<br>`scene-renderer/.../theme-bridge.ts:12-53`<br>`slidekit-studio/.../slideTokens.ts:45-94`<br>`remotion-studio/src/app/lab/PlayerTimelineLab.tsx`<br>`mdx-book-studio/src/lib/book/themes/blueprint/blueprint.ts:7-15`<br>`mdx-book-studio/src/lib/book/themes/modern/modern.ts` | - **`modern`:** Dark ở `scene-renderer` (`obsidian-glass`), `slideTokens.ts` (`#09090b`) và `CanonicalVideoThemeProvider` (`#0f172a`), nhưng **Light** ở `studio-shell` swatch (`#2563eb`), `book/themes/modern.ts` (`#f8fafc`), và `PlayerTimelineLab.tsx` (`LIGHT_THEME`).<br>- **`blueprint`:** Dark ở `studio-shell`, `scene-renderer`, `slideTokens`, `VIDEO_BLUEPRINT_THEME`, `book-design-tokens`, nhưng **Light** ở `mdx-book/themes/blueprint/blueprint.ts` (`#fdfdf8` / `#1a519f`).<br>- **`PlayerTimelineLab.tsx`:** dùng `THEME_MAP` cục bộ ánh xạ sai hoàn toàn so với `CanonicalVideoThemeProvider`. |
| **P0-2** | **Remotion `Domains`: Sidebar `48` nhưng thực tế chỉ render `18/48` `Video*` canonical** | `remotion-studio/src/App.tsx:84,517,722-732,793-803`<br>`remotion-studio/src/app/showcase/registry.tsx` | Thiếu **30** `Video*` canonical (`charts: 6/13`, `chemistry: 3/10`, **`code: 0/3`**, `math: 5/12`, `physics: 4/10`), bao gồm `VideoSignTable`, `VideoNumberLine`, `VideoCoordinatePlane`, `VideoBarChart`, `VideoLineChart`, `VideoForceVector`, `VideoElectricCircuit`, `VideoCodeWindow`, `VideoCodeDiff`, `VideoTraceTable`, v.v. |
| **P0-3** | **Remotion `Core`: Sidebar hardcode `6` nhưng thực tế render `21` mục** | `remotion-studio/src/App.tsx:342-345,531`<br>`remotion-studio/src/app/showcase/registry.tsx:8820-10525` | Badge Sidebar báo `6`, nhưng khi click lọc `libraryId === 'core'` hiển thị tới **21** mục. |
| **P0-4** | **Hardcode `40/40` Canonical thay vì `48/48` ở vỏ dùng chung** | `studio-shell/src/components/StudioShellLayout.tsx:41`<br>`studio-shell/src/components/StudioSidebar.tsx:46-52`<br>`studio-shell/src/components/AgentsDocModal.tsx:41` | Footer của cả 3 studio, `DEFAULT_SLOTS` và modal `AGENTS.md` đều hiển thị sai **`40/40`** trong khi `DOMAIN_CATALOG_METADATA.length === 48` (`math: 12, charts: 13, physics: 10, chemistry: 10, code: 3`). |
| **P0-5** | **Dead code `allowBookDefault={false && allowBookDefaultTheme}`** | `studio-shell/src/components/StudioTopBar.tsx:72`<br>`mdx-book-studio/src/app/BookStudioApp.tsx:296,1226` | State mặc định của `MDX-Book` là `designChoice = 'book'`, nhưng nút `"Theo sách"` bị khóa bởi `false &&` → khi mở MDX-Book lần đầu **không có pill Theme nào sáng active** trên TopBar. |
| **P0-6** | **Bug `useMemo` thiếu dependency `examplesViewMode` ở SlideKit breadcrumb** | `slidekit-studio/src/app/CatalogApp.tsx:452-480` | `breadcrumb` đọc `examplesViewMode` (dòng 456) nhưng thiếu trong dependency array (dòng 480) → breadcrumb bị stale khi chuyển Gallery ↔ Detail trong Examples. |
| **P0-7** | **Inspector mở nhầm dữ liệu ở pillar không phù hợp (`Overview` / `Examples` / `Lab` / `Templates`)** | `studio-shell/src/components/StudioShellLayout.tsx:126`<br>`mdx-book-studio/src/app/BookStudioApp.tsx:1244-1299`<br>`slidekit-studio/src/app/CatalogApp.tsx:562`<br>`remotion-studio/src/App.tsx:594-621` | `StudioShellLayout` ghi đè cứng `open={inspectorOpen}`, phớt lờ `inspectorProps.open` của `CatalogApp`. Ở `MDX-Book` và `Remotion`, bật Inspector tại Overview/Lab vẫn hiện dữ liệu của item cũ từ `Components`/`Examples`. |
| **P0-8** | **Chênh lệch chất lượng 4 tab Code trong `StudioExampleDetailView`** | `slidekit-studio/src/app/CatalogApp.tsx:726-731`<br>`remotion-studio/src/App.tsx:1160-1178`<br>`mdx-book-studio/src/app/BookStudioApp.tsx:704-723` | `SlideKit` hiển thị **mã nguồn thật 100%** (`.compute.ts`, `.interface.tsx`, MDX, runtime JSON live); `Remotion` chỉ hiển thị snippet tổng hợp/stub; `MDX-Book` chỉ hiển thị comment stub cho `compute`/`mdx` và JSX giả cho `interface`. |

---

## 2. Danh mục Phát hiện **P1** (Lệch đồng bộ trải nghiệm & dữ liệu)

1. **`editorial` lệch màu nhấn (accent) ở `Remotion`:** `ACADEMIC_PAPER_THEME` (`tokens.ts:413,425`) dùng nền `#faf8f5`, accent **xanh dương `#1d4ed8`**, trong khi `SlideKit` & `MDX-Book` dùng nền `#f7f2e6`, accent **đỏ nâu `#8a2a1f`**.
2. **Nút `Inspector` trùng lặp ở cả 3 studio:** đồng thời có icon button ở `StudioTopBar.tsx:91-102` và text button `"Inspector"` ở `StudioTemplateWorkbench.tsx:103-111` / `StudioComponentWorkbench.tsx:226-234`.
3. **`MDX-Book` `Primitives` lệch số đếm (`24` vs `18`) & legacy `40`:** `PRIMITIVE_ITEMS.length === 24` (`BookStudioApp.tsx:109-232`), nhưng Overview vẫn hardcode `"18 + 5"` / `"18 Primitives"` (`L624,644`); file cũ `book-component-showcase.tsx:32-39,153` còn hardcode `Toán (10)`, `Thống kê (10)`, `Vật lý (8)`, `Hóa học (9)` (= `40`) và `"Primitives & Diagrams (18)"`.
4. **4/24 Primitives ở `MDX-Book` chỉ là placeholder nét đứt:** `BookImage`, `AudioView`, `SimulationView`, `VideoView` (`BookStudioApp.tsx:163-231`) chưa render live preview thật.
5. **Thiếu Live Preview ở ngăn `Core`:** cả `SlideKit` (`CatalogApp.tsx:1078-1083`) và `MDX-Book` (`BookStudioApp.tsx:1153-1158`) chỉ hiện text thuần tên + mô tả.
6. **Ép sai Theme trong `SlideKit` & hardcode màu ở `MDX-Book`:**
   - `CatalogApp.tsx:945-953` (`PrimitiveRenderer`): `modern` → `'editorial'`, `chalkboard` → `'blueprint'`.
   - `CatalogApp.tsx:1029-1034` (`FastSceneView`/`FastTableView`): `modern` → `'academic-editorial'`.
   - `BookStudioApp.tsx:1040-1064` (`FastSceneView`): mock object ép `as any` với `stroke: "#2563eb"` cứng.
7. **Bug key `theorem-corollary` vs `theorem-corollary-edge` ở Remotion:** `remotion-studio/src/lib/video/templates/registry.ts:177` & `App.tsx:1094-1099` khiến template rơi về archetype mặc định `'asymmetric-split'` và `groupTag: 'TEMPLATE'` thay vì `'THEORY · 05'`.
8. **`CANONICAL_TEMPLATE_SAMPLES` mới phủ 13/28 & wired chưa đều:**
   - `domain-visuals/src/templates/index.ts:78-282` thiếu 15 mẫu (`3 opening`, `6 analysis`, `6 practice`).
   - Đã wired: **`mdx-book` 13/28**, **`remotion` 6/28** (chỉ `stem`), **`slidekit` 3/28** (bỏ trống 10 mẫu có sẵn).
9. **Hành vi mặc định khi mở `Templates` & `Examples` khác nhau:**
   - Pillar mặc định: `SlideKit` → `templates`, `Remotion` → `examples`, `MDX-Book` → `examples`.
   - Theme mặc định: `SlideKit` → `editorial`, `Remotion` → `blueprint`, `MDX-Book` → `book` (không highlight).
   - `Templates` mặc định ở `MDX-Book` là `'grid'` (mất `StudioTemplateWorkbench` + `Preview/MDX/JSX`), khác `SlideKit`/`Remotion`.
   - `selectedTplStyleId` ở `MDX-Book` không cập nhật khi đổi Theme pill trên TopBar.
10. **Filter ribbon & dropdown không đồng đều:**
    - `compute` & `core`: cả 3 studio đều thiếu `filterBar` (`Stage/Grid/List` + search).
    - `domains` ở `Remotion` (canonical): thiếu dropdown `packageOptions` (`Mọi gói js-compute`).
    - `domains` ở `Remotion` (`showNativeDomains = true`): rơi về `FilterRibbon` cũ (mất toggle `Stage/Grid/List`).
    - `Examples` filter pills: `SlideKit` lọc theo **môn học**, `Remotion` theo **`subgroupLabel`**, `MDX-Book` theo **theme badge**.
    - `StudioExampleDetailView` ở `MDX-Book` thiếu `onPrev` / `onNext`.
11. **6 Studio Lab chưa đồng nhất cấu trúc:**
    - `SlideKit` `TransitionGallery` / `AnimationGallery`: 3 tab (`Thư viện`, `Tinh chỉnh`, `Mã nhúng`), có filter/search/So sánh A/B.
    - `Remotion` `VideoAnimationsLab`: thiếu tab `Tinh chỉnh` (chỉ có `Thư viện`, `Timeline`, `Mã nhúng`) và thiếu tốc độ `0.25x`.
    - `MDX-Book` `PageTurnFlowLab` / `ReaderPrintA4Lab`: chỉ 1 inspector tab, không filter/So sánh A/B; `ReaderPrintA4Lab` dùng `PAPER_PALETTES` riêng thay vì 4 canonical theme.
12. **3 Compiler còn lệch nhỏ ở Tab 2 & nút Copy:**
    - `copyLabel` Tab 2: `SlideKit` = `Sao chép`, `Remotion` = `Copy CLI`, `MDX-Book` = **ẩn nút Copy**.
    - `editorError`: `Remotion` nối bằng dấu cách `' '`, còn `SlideKit`/`MDX-Book` nối bằng `' · '`.
    - `MdxCompilerLab` biên dịch async qua `@mdx-js/mdx` thật (có loading/empty state); `PlayerTimelineLab` và `BookTocCompilerLab` dùng parser đồng bộ `parseCanonicalCompilerMdx`.
13. **An toàn Font tiếng Việt chưa đồng bộ:**
    - `SlideKit` tải `JetBrains Mono`, `Playfair Display`, `Plus Jakarta Sans`.
    - `Remotion` tải `DM Sans`, `JetBrains Mono`, `Plus Jakarta Sans` (**thiếu serif** cho `editorial`).
    - `MDX-Book` offline `@fontsource` (`EB Garamond`, `Inter`, `Nunito`, `Source Code Pro`), không có Google Fonts.
14. **Xung đột cổng `3200` với `FastDocs`:** `mdx-book-studio/package.json:55` khai `"preview:lan": "... --port 3200"` đụng thẳng cổng `3200` của `fastdocs`; `studio-shell` chưa có liên kết trực tiếp tới `FastDocs`.

---

## 3. Danh mục Phát hiện **P2** (Nhãn, cấu hình & nợ kỹ thuật nhỏ)

1. **`StudioSidebar.tsx:251 vs 330` & `AgentsDocModal.tsx:13,45-46`:** Mâu thuẫn nội bộ `"Components (5 ngăn)"` vs `"Quy chuẩn 6 ngăn"` / `"Kiến trúc 6 Ngăn"`, và `"4 Trụ cột"` vs liệt kê 5 mục.
2. **Định dạng `statusLeft` (Footer) khác nhau cả 3 app:** `SlideKit` (Live Decks + Templates + Theme), `Remotion` (Examples + Components + Aspect), `MDX-Book` (sách mẫu + Giao diện + Khung + fallback `|| 7`).
3. **Nhãn `Studio Lab` & Breadcrumb:** `SlideKit` dùng `Gallery`, `Remotion` dùng `Lab`, `MDX-Book` có chữ `Lab` ở Sidebar nhưng bỏ chữ `Lab` ở Breadcrumb (`BookStudioApp.tsx:568-569`).
4. **Ngôn ngữ trộn Anh–Việt:** section headers Sidebar, chip `Primitives` (`Core/Data/Diagrams/Media/Signature` vs `Backdrops/Surfaces/Motion/Overlays/Typography` vs `Typography/Overlays/Media/Surfaces/Diagrams/Code`), chip `Layouts` Remotion (`Core Layouts`/`Frames & HUD`), badge `Ctrl+K` Search.
5. **Hardcode count dễ lệch:** `StudioSyncSummaryCard` cả 3 app hardcode `'7 + 4'` & `'5 + 2'`; `CatalogApp.tsx` hardcode `layouts: 5`, `core: 4` và số môn học `12,13,10,10,3`; `BookStudioApp.tsx` fallback `entries.length || 7`.
6. **`Ctrl+K` Search ở `Remotion` bị cắt `.slice(0, 120)`** (`App.tsx:383-406`).
7. **`selectedEntry.component.name` dễ bị minify** khi build production (`BookStudioApp.tsx:849,851,852`) — nên dùng `selectedEntry.componentName`.
8. **Hardcode `Georgia` cho tiếng Việt** tại `VideoTransitionsLab.tsx:60`, `PageTurnFlowLab.tsx:99,123`, `ReaderPrintA4Lab.tsx:74,114` và `VideoLessonIntroScene.tsx`.
9. **`remotion-studio/index.html`:** còn để `lang="en"` (chưa chuyển `"vi"`).
10. **`vite.config.ts` lệch cấu hình:** `slidekit-studio/vite.config.ts` thiếu `port: 3101`; `mdx-book-studio/vite.config.ts` thiếu `dedupe: ['react', 'react-dom']` & alias `fast*`; `typescript: 5.9.3` (so với `^7.0.2` ở 2 studio kia).
11. **Code chết & trùng lặp:** `wbDomainFilter === 'diagrams'` (`CatalogApp.tsx:132,262,822`), file cũ `book-component-showcase.tsx`, `Dark Mode` không lưu `localStorage`, và `Inspector` mặc định tab khác nhau (`'props'` ở SlideKit vs `'usage'` ở Remotion/MDX-Book).

---

## 4. Lộ trình Đề xuất (Gợi ý mở `plan-075`)

| Giai đoạn | Trọng tâm | Hạng mục xử lý |
| :--- | :--- | :--- |
| **GĐ 1 (P0 Khẩn)** | Sửa bug trực tiếp & số liệu sai | `StudioTopBar` (`false &&`), `CatalogApp` (`examplesViewMode` dep), `StudioShellLayout` (`open={inspectorOpen}` + guard 3 studio), đổi mọi hardcode `40/40` → `48/48`, sửa key `theorem-corollary-edge`, sửa `preview:lan` cổng `3200`. |
| **GĐ 2 (P0 Theme)** | 1 Nguồn sự thật cho 4 Canonical Themes | Chốt **Light/Dark** cho `modern` và `blueprint`, đồng bộ `editorial` accent `#8a2a1f` ở Remotion, bỏ `THEME_MAP` cục bộ ở `PlayerTimelineLab`, sửa ép theme ở `SlideKit` `PrimitiveRenderer` & `FastSceneView`, bổ sung font serif cho Remotion & Google Fonts/font-face tiếng Việt, thay `Georgia` hardcode. |
| **GĐ 3 (P0/P1 Components)** | Khớp 100% 5 ngăn `Components` | Đăng ký đủ 30 `Video*` còn thiếu hoặc đồng bộ đếm `Domains` / `Core` ở Remotion (`48/18`, `6/21`), cập nhật `MDX-Book` Overview `18 → 24`, dọn `book-component-showcase.tsx`, thêm `packageOptions` + `StudioFilterRibbon` thống nhất. |
| **GĐ 4 (P1/P2 Polish)** | Đồng bộ `Templates`, `Examples`, `Lab` & `Shell` | Wired nốt `CANONICAL_TEMPLATE_SAMPLES` (13→28), đồng bộ default pillar/theme/view, khử nút `Inspector` trùng, đồng bộ `statusLeft`, nhãn `Studio Lab` + `Ctrl+K` (bỏ `.slice(0,120)`), sửa `lang="vi"` & `port: 3101`. |
