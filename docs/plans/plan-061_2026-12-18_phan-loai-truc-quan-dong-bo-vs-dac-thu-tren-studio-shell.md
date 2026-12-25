# Kế hoạch: Phân loại Trực quan Thành phần "Đồng bộ 100%" vs "Đặc thù Studio" trên Giao diện Web App (`plan-061`)

- **Ngày lập:** 2026-12-18
- **Trạng thái:** ✅ Hoàn thành *(5/5 Giai đoạn)*
- **Phạm vi:** `js-interface-packages/studio-shell`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [plan-060](plan-060_2026-12-18_chuan-hoa-component-workbench-templates-va-themes-ba-studio.md) · [rev-068](../reviews/rev-068_2026-12-18_hau-kiem-component-workbench-templates-themes-plan-060.md) · [rev-064](../reviews/rev-064_2026-12-18_danh-gia-nguyen-nhan-khac-biet-primitives-va-domains-js-interface.md)
- **Kế nhiệm (Tiếp theo):** [rev-069](../reviews/rev-069_2026-12-20_hau-kiem-phan-loai-sync-tier-plan-061.md) *(Hậu kiểm xác nhận 16/16 cổng CI PASS)*

---

## 1. Bối cảnh & Mục tiêu

Sau [plan-059](plan-059_2026-12-18_chuan-hoa-typography-va-mo-rong-wave-4-domain-visuals.md) và [plan-060](plan-060_2026-12-18_chuan-hoa-component-workbench-templates-va-themes-ba-studio.md), cả 3 studio (`remotion-studio`, `slidekit-studio`, `mdx-book-studio`) đã có cùng vỏ `@webdocs/studio-shell` và cùng màn hình `StudioComponentWorkbench`. Tuy nhiên, khi người dùng hoặc nhà phát triển mở app lên duyệt `Components`, **họ vẫn chưa thấy rõ trên giao diện đâu là thành phần đã được đồng bộ 100% giữa 3 studio, đâu là thành phần đặc thù riêng của từng medium, và đâu là hạ tầng lõi**.

**Mục tiêu của `plan-061`:**
1. Chuẩn hóa phân loại **3 Tầng Đồng bộ (`StudioSyncTier`)** hiển thị nhất quán trên giao diện web app của cả 3 studio:
   - **`synced-100` ("Đồng bộ 100% · 3 Studio"):** Các thành phần dùng chung lõi & có đủ bản tương đương 1-1 trên cả `SlideKit`, `Remotion`, `MDX-Book`:
     - `28` Canonical Templates (`CANONICAL_TEMPLATE_PURPOSES`).
     - `48` Canonical Domain Visuals (`DOMAIN_CATALOG_METADATA`: `Slide*` / `Video*` / `Book*`).
     - `7` Sơ đồ tư duy (`primitives/diagrams/`) + `4` Canonical Scientific Typography (`RichMathText`, `ScientificNumber`, `AnnotatedEquation`, `EquationDerivation`).
     - `5` Core Layouts + `2` Compute Views (`FastSceneView`, `FastTableView`).
   - **`studio-native` ("Đặc thù Studio"):** Các thành phần chỉ phục vụ bản chất riêng của từng phương tiện:
     - `remotion-studio`: `effects/` (`19`), typography chuyển động (`KineticText`, `KaraokeCaption`, `TimecodeCounter`, ...), và kho mô phỏng Native theo frame (`Calc*`, `Geo*`, `Space3D*`, `Mech*`, `Chem*`).
     - `slidekit-studio`: `animation/` (`MotionBlock`, `SvgPathDraw`, ...), `signatures/` (`EditorialTheoremCard`, `MarginaliaLayout`, `LiveFormulaInspector`, `BlueprintSpecSheet`), `MathBlock`, `domains/charts/general/`.
     - `mdx-book-studio`: `media/` (`BookImage`, `AudioView`, `VideoPlayer`, `SimulationView`, `BookBeforeAfterCompare`), `overlays/` đặc thù đọc sách (`BookFootnoteBar`, `BookTopicPillBar`).
   - **`core-infra` ("Hạ tầng Lõi / Dev"):** `core/tokens`, `core/runtime`, `*CoreRendererShell`, `ProgressProvider`, `DomainFigureView` (dispatcher).
2. Gắn **Badge phân biệt trực quan + Bộ lọc nhanh theo `SyncTier` + Bảng tổng hợp `StudioSyncSummaryCard` trên trang Overview** của cả 3 app để tiện theo dõi tiến độ phủ đồng bộ và định hướng phát triển mới.

---

## 2. Thiết kế UI Chuẩn trên `@webdocs/studio-shell`

| Vị trí UI | Quy ước hiển thị |
| --- | --- |
| **Card (Grid) & Toolbar (Stage)** trong `StudioComponentWorkbench` | Hiển thị pill badge `syncTier` ngay cạnh tên component:<br>• `synced-100`: màu xanh ngọc (`Đồng bộ 100%`)<br>• `studio-native`: màu hổ phách (`Đặc thù Remotion` / `Đặc thù SlideKit` / `Đặc thù MDX-Book`)<br>• `core-infra`: màu xám slate (`Hạ tầng Lõi`) |
| **Thanh lọc (`StudioComponentWorkbench`)** | Thêm dải segmented filter nhanh: `Tất cả (N)` · `Đồng bộ 100% (N₁)` · `Đặc thù Studio (N₂)` · `Hạ tầng Lõi (N₃)` để tách bạch ngay danh sách khi duyệt hoặc kiểm toán. |
| **Trang `Overview`** trên cả 3 studio | Hiển thị khối **`StudioSyncSummaryCard`** liệt kê rõ từng nhóm đã đồng bộ 100% (`28` Templates, `48` Domain Visuals, `7` Diagrams, `4` Typography, `5` Layouts, `2` Compute) bên cạnh danh sách nhóm đặc thù của studio hiện tại. |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1 — Mở rộng `@webdocs/studio-shell` (`StudioSyncTier`, Badge, Filter & `StudioSyncSummaryCard`)
- [x] **1.1. Định nghĩa type & metadata trong `studio-shell/src/types.ts`:**
  - Thêm `StudioSyncTier = 'synced-100' | 'studio-native' | 'core-infra'`, hằng `STUDIO_SYNC_TIER_META`, trường `syncTier?: StudioSyncTier` và `syncNote?: string` vào `StudioWorkbenchItem`.
- [x] **1.2. Nâng cấp `StudioComponentWorkbench` & tạo `StudioSyncSummaryCard`:**
  - `StudioComponentWorkbench.tsx`: render pill badge `syncTier` trên Card (Grid) và Stage Toolbar; tự động hiển thị thanh lọc nhanh theo `syncTier` khi `items` có từ 2 tier trở lên (kèm đếm số lượng từng tier).
  - Tạo `StudioSyncSummaryCard.tsx`: component tóm tắt tỷ lệ & danh mục *Đồng bộ 100% vs Đặc thù Studio* dùng chung cho trang Overview của cả 3 studio.
  - Bổ sung CSS (`.ws-tier-badge--synced`, `.ws-tier-badge--native`, `.ws-tier-badge--infra`, `.ws-sync-summary`) trong `studio-shell.css`, export tại `src/index.ts`, viết unit test trong `tests/studio-shell.test.ts`, chạy `lint`, `build`, `test` (**5/5 PASS**).

### Giai đoạn 2 — Áp dụng Phân loại `SyncTier` cho `remotion-studio`
- [x] **2.1. Ánh xạ `CompatibilityTier` → `StudioSyncTier` trong `App.tsx`:**
  - Map `canonical-cross-studio → synced-100`, `native-remotion → studio-native`, `backend-infra → core-infra` từ `classification.ts` vào `StudioWorkbenchItem.syncTier` và `syncNote` (`selectionHint`).
- [x] **2.2. Gắn `StudioSyncSummaryCard` vào màn hình `Overview` & kiểm chứng:**
  - Gắn `StudioSyncSummaryCard` vào Overview của `App.tsx` (hiển thị rõ `Synced 100%` vs `Native Remotion (30-60fps)` vs `Core Runtime & Backend Infra`).
  - Verify `tsc --noEmit`, `vitest run` (`22` files, **197/197 PASS**) & `vite build` (`13.45s`).

### Giai đoạn 3 — Áp dụng Phân loại `SyncTier` cho `slidekit-studio`
- [x] **3.1. Gắn `syncTier` cho toàn bộ 5 ngăn trong `CatalogApp.tsx`:**
  - `domains`: `48` `Slide*` + `7` Diagrams = `synced-100`.
  - `primitives`: `diagrams/` & `equation-derivation` / `code-block` / `callout-box` / `before-after-compare` / `footnote-reference-bar` / `quote-pull-block` = `synced-100`; `animation/`, `signatures/`, `MathBlock`, `effects/` = `studio-native`.
  - `layouts` (`5`) & `compute` (`2`) = `synced-100`; `core` (`4`) = `core-infra`.
- [x] **3.2. Gắn `StudioSyncSummaryCard` vào `Overview` & kiểm chứng:**
  - Hiển thị `StudioSyncSummaryCard` trên Overview của `CatalogApp.tsx`.
  - Verify `tsc --noEmit`, `npm.cmd test` (`20` files, **127/127 PASS**), `verify:geometry` (`3/3` PASS) & `vite build` (`10.64s`).

### Giai đoạn 4 — Áp dụng Phân loại `SyncTier` cho `mdx-book-studio`
- [x] **4.1. Gắn `syncTier` cho toàn bộ 5 ngăn trong `BookStudioApp.tsx`:**
  - `domains` (`48` `Book*`), `primitives/diagrams` (`7`), `primitives/typography` (`4` `Book*`), `BookCallout`, `BookQuotePullBlock`, `BookBeforeAfterCompare`, `BookSurfaceCard`, `layouts` (`5`), `compute` (`2`) = `synced-100`.
  - `overlays/` đặc thù đọc sách (`BookFootnoteBar`, `BookTopicPillBar`, `BookSectionHeader`) = `studio-native`.
  - `core` (`BookStyleProvider`, `BookTheme`, `ProgressProvider`, `BookCoreRendererShell`) = `core-infra`.
  - Đồng bộ nhãn số lượng động `48 Book*` trên Overview của `BookStudioApp.tsx`.
- [x] **4.2. Gắn `StudioSyncSummaryCard` vào `Overview` & kiểm chứng:**
  - Hiển thị `StudioSyncSummaryCard` trên Overview của `BookStudioApp.tsx`.
  - Verify `tsc --noEmit`, `vitest run` (`2` files, **4/4 PASS**), `verify:geometry` (`3/3` PASS) & `vite build` (`8.09s`).

### Giai đoạn 5 — Khóa CI (`Mục 20`), Tài liệu `guide-004` & Hậu kiểm (`rev-069`)
- [x] **5.1. Nâng cấp `scripts/verify-interface-symmetry.mjs` (thêm Mục 20):**
  - Kiểm tra cả 3 studio đều gắn `syncTier` (`synced-100`, `studio-native`, `core-infra`) cho `StudioWorkbenchItem` và sử dụng `StudioSyncSummaryCard` từ `@webdocs/studio-shell` (`20/20` Mục PASS).
- [x] **5.2. Chạy `npm.cmd run verify:ecosystem:browser` & xuất hậu kiểm `rev-069`:**
  - Cập nhật [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md#L193), chạy toàn bộ cổng kiểm định hệ sinh thái (**16/16 PASS**, `5m8s`, exit code `0`), xuất [rev-069](../reviews/rev-069_2026-12-20_hau-kiem-phan-loai-sync-tier-plan-061.md) và đồng bộ [docs/plans/README.md](README.md).
