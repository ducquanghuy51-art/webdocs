# Đánh giá Nhóm `5. Giao diện, Theme & Tùy biến` (`themes-styling`) & Hướng Chuẩn hóa 100%

**Mã tài liệu:** `rev-004`  
**Ngày lập:** 2026-12-05  
**Phạm vi:** 4 gói `fastgeo`, `fastcalc`, `fastgraph`, `faststat`

---

## 1. Hiện trạng Nhóm `themes-styling` trên 4 Gói

Qua đối chiếu trực tiếp `src/`, `package.json` `exports` và dữ liệu đồng bộ trên `JSAtlas`:

| Gói | Có `src/themes/` & `./themes`? | Số lượng mục trên `JSAtlas` | Các API / Hằng số đang có | Vấn đề chính |
| :--- | :---: | :---: | :--- | :--- |
| **`fastgeo`** | Có (`src/themes/index.js`, `fastgeo/themes`) | **8** | `defineTheme`, `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle`, `BuiltinThemeName`, `ThemeDefinition`, `ThemeElementName`, `ThemeKey` *(và ở `src/themes/index.js` còn có `getTheme`, `hasTheme`, `listThemes`, `registerTheme`, `createCustomTheme`, `applyTheme`, `getActiveTheme`, `setTheme`, `withTheme`, `BUILTIN_THEME_IDS`)* | **Trùng lặp nội bộ & lệch `.d.ts`**: `src/themes/index.js` và `src/drivers/theme.js` tồn tại song song 2 bộ API khác tên; `src/types/index.d.ts` không phản ánh đầy đủ `src/themes/index.js` |
| **`fastcalc`** | **Không** | **1** | Chỉ export `Theme` (type) ở `fastcalc/graphics`; `defineTheme` / `setTheme` nằm kín trong `FastCalcContext` | Thiếu hoàn toàn thư mục `src/themes/`, thiếu subpath `fastcalc/themes`, thiếu các hàm thuần (`getTheme`, `resolveTheme`, WCAG contrast) |
| **`fastgraph`** | **Không** *(nằm trong `src/drivers/`)* | **15** | `GEO_THEMES`, `GEO_THEME_IDS`, `BUILTIN_THEMES`, `getGeoTheme`, `ThemeRegistry`, `withStyleScope`, `contrastRatio`, `relativeLuminance`, `resolveContrastSafeColor`, `toGeoThemeCssVars`, `TIKZ_COLORS` (export qua `fastgraph/canvas` / `fastgraph/svg`) | Đặt nhầm vị trí (nằm trong `src/drivers/` thay vì `src/themes/`), thiếu subpath `fastgraph/themes`, tên hàm gắn tiền tố `Geo`/`StyleScope` (`getGeoTheme`, `withStyleScope`, `toGeoThemeCssVars`) |
| **`faststat`** | Có (`src/themes/index.ts`, `faststat/themes`) | **44** | `GEO_THEMES`, `GEO_THEME_IDS`, `GEO_THEME_LIST`, `getTheme`, `resolveTheme`, `withTheme`, `contrastRatio`, `relativeLuminance`, `resolveContrastSafeColor`, `buildLatexCssVars`, cùng sketch & color helpers (`deepFreeze`, `parseCssColor`, `sketchLine`...) | Đầy đủ nhất nhưng tên kiểu/hằng số còn mang tiền tố `Geo*` (`GEO_THEMES`, `GeoTheme`), còn `buildLatexCssVars` khác tên với `toGeoThemeCssVars` của `fastgraph` |

---

## 2. Nguyên nhân Gốc rễ của Sự Khác biệt

1. **Kiến trúc Theme được phát triển theo từng gói rời rạc:**
   - `fastgeo` và `faststat` triển khai hệ thống 10 phong cách (`GeoTheme`) trong `src/themes/` và mở subpath `./themes`.
   - `fastgraph` lại đặt `geo-themes.ts`, `scene-themes.ts`, `tikz-themes.ts` vào `src/drivers/` và re-export qua `./svg`, `./canvas`, `./tikz` mà không tách `./themes`.
   - `fastcalc` chỉ thiết kế theme như một phần cấu hình nội bộ của `FastCalcContext` và `graphics`.
2. **Chưa thống nhất quy ước đặt tên (Naming Convention) cho Theme & WCAG Helpers:**
   - Cùng một chức năng nhưng mỗi gói đặt một tên:
     - Lấy theme: `getTheme` (`faststat`, `fastgeo/themes`), `getGlobalTheme` (`fastgeo`), `getGeoTheme` (`fastgraph`).
     - Phạm vi theme tạm thời: `withTheme` (`faststat`, `fastgeo/themes`) vs `withStyleScope` (`fastgraph`).
     - Xuất CSS variables: `buildLatexCssVars` (`faststat`) vs `toGeoThemeCssVars` (`fastgraph`).
     - Đăng ký theme mới: `defineTheme` (`fastgeo`, `fastcalc`) vs `registerTheme` / `createCustomTheme` (`fastgeo/themes`).

---

## 3. Hướng Chuẩn hóa 100% (Zero-Alias — Chỉ dùng Tên Chuẩn)

### 3.1. Chuẩn hóa Cấu trúc Thư mục & `exports`
- **Bắt buộc ở cả 4 gói:**
  - Có thư mục `src/themes/` độc lập.
  - Có subpath `"./themes"` trong `package.json` `exports` (`fastgeo/themes`, `fastcalc/themes`, `fastgraph/themes`, `faststat/themes`).
  - Loại bỏ việc đặt file theme lẫn trong `src/drivers/` (`fastgraph`: di chuyển `geo-themes.ts` / `scene-themes.ts` về `src/themes/`).

### 3.2. Bộ Hợp đồng API Chuẩn Duy nhất ở `./themes` (Zero-Alias)

| Nhóm | Tên chuẩn duy nhất | Kiểu | Thay thế cho các tên cũ bị loại bỏ |
| :--- | :--- | :--- | :--- |
| **Bảng Theme** | `THEMES` | `const` | Thay thế `GEO_THEMES`, `BUILTIN_THEMES` |
| **Danh sách ID** | `THEME_IDS` | `const` | Thay thế `GEO_THEME_IDS`, `BUILTIN_THEME_IDS`, `GEO_THEME_LIST` |
| **Tra cứu** | `getTheme(id)` | `function` | Thay thế `getGeoTheme`, `getGlobalTheme`, `getActiveTheme` |
| **Phân giải** | `resolveTheme(themeOrId, overrides?)` | `function` | Chuẩn chung cho cả 4 gói |
| **Định nghĩa** | `defineTheme(spec)` | `function` | Thay thế `registerTheme`, `createCustomTheme` |
| **Phạm vi tạm** | `withTheme(themeOrId, fn)` | `function` | Thay thế `withStyleScope` |
| **CSS Vars** | `toThemeCssVars(theme)` | `function` | Thay thế `toGeoThemeCssVars`, `buildLatexCssVars` |
| **WCAG Contrast** | `relativeLuminance(color)`<br>`contrastRatio(fg, bg)`<br>`resolveContrastSafeColor(fg, bg, minRatio?)` | `function` | Chuẩn hóa đồng bộ ở cả 4 gói |
| **Kiểu TS** | `ThemeId`, `ThemeSpec`, `ResolvedTheme` | `type` | Thay thế `GeoThemeId`, `GeoTheme`, `GeoThemeSpec`, `ThemeDefinition`, `BuiltinThemeName`, `Theme` |

### 3.3. Lộ trình Thực thi (3 Bước)
1. **Bước 1 — Chuẩn hóa `src/themes/` và `./themes` ở cả 4 gói:**
   - `fastgeo`, `faststat`, `fastgraph`, `fastcalc` cùng implement bộ API chuẩn ở `src/themes/` và export qua `./themes` (xóa bỏ hoàn toàn các tên cũ/alias trùng lặp).
2. **Bước 2 — Đồng bộ `.d.ts`, `docs/reference/api-surface.json` và `JSAtlas`:**
   - Chạy `build:all`, làm mới `api-surface.json` và `npm run atlas:verify` để 4 gói đều hiển thị đồng nhất bộ API chuẩn trong nhóm `5. Giao diện, Theme & Tùy biến`.
3. **Bước 3 — Cập nhật `verify-structure.mjs`:**
   - Bắt buộc `src/themes/` và subpath `exports['./themes']` tồn tại ở cả 4 gói; kiểm tra đủ bộ symbol chuẩn (`THEMES`, `THEME_IDS`, `getTheme`, `resolveTheme`, `defineTheme`, `withTheme`, `toThemeCssVars`, `contrastRatio`, `relativeLuminance`, `resolveContrastSafeColor`) và cấm các tên cũ (`getGeoTheme`, `getGlobalTheme`, `withStyleScope`, `toGeoThemeCssVars`, `buildLatexCssVars`, `GEO_THEMES`, `GEO_THEME_IDS`, `BUILTIN_THEMES`).
