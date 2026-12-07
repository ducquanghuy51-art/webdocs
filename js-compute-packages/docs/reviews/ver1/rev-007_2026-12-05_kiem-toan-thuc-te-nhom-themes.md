# Kiểm toán Thực tế Nhóm `5. Giao diện, Theme & Tùy biến` & Giải pháp Đồng nhất Tuyệt đối (13/13)

**Mã tài liệu:** `rev-007`  
**Ngày lập:** 2026-12-05  
**Mục tiêu:** Đánh giá thẳng thắn lý do Nhóm 5 vẫn lệch số lượng (`26`, `15`, `16`, `24`) và khác lệnh giữa 4 gói, đồng thời đưa ra giải pháp chuẩn hóa tuyệt đối về **đúng 13 biểu tượng giống hệt nhau** trên cả 4 gói.

---

## 1. Kết quả Kiểm toán Thực tế (Không che giấu)

Dù cả 4 gói đều đã có đủ 13 biểu tượng chuẩn, số lượng và danh sách thực tế ở Nhóm 5 hiện vẫn **chưa đồng nhất**:

| Gói | Số mục hiện tại | 13 biểu tượng chuẩn | Các mục dư thừa / lạc chỗ đang làm nhiễu |
| :--- | :---: | :---: | :--- |
| **`fastgeo`** | **26** | Có đủ 13 | **Dư 13 mục:** `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` (hàm cũ ở `drivers/`), `getActiveTheme`, `setTheme`, `applyTheme`, `hasTheme`, `listThemes`, `createThemeRegistry`, `defaultRegistry`, `toRendererConfig`, `THEME_SCHEMA_VERSION`, `ctx.isThemesOn`. |
| **`fastcalc`** | **15** | Có đủ 13 | **Dư 2 mục:** `ctx.setTheme`, `ctx.setVariationTheme` (method trên `FastCalcContext`). |
| **`fastgraph`** | **16** | Có đủ 13 | **Dư 3 mục:** `ThemeRegistry`, `TIKZ_COLORS`, `TIKZ_THEMES` (rò rỉ từ `fastgraph/canvas` & `fastgraph/svg`). |
| **`faststat`** | **24** | Có đủ 13 | **Dư 11 mục:** `deepFreeze`, `mulberry32`, `hashElementKey`, `parseCssColor`, `THEME_COUNT` (tiện ích nội bộ), `sketchCircle`, `sketchLine`, `sketchRect`, `generateHandHachure`, `generateWatercolorWash` (hàm vẽ nét của driver), `mixColor` (`faststat/core`). |

---

## 2. Nguyên nhân Gốc rễ (Thừa nhận Thẳng thắn)

1. **Trước đó mới làm bước "Bổ sung cho đủ" chứ chưa "Cắt bỏ phần thừa":**
   - Khi chuẩn hóa `./themes`, tôi đã thêm 13 biểu tượng chuẩn vào `src/themes/index.*`, nhưng **vẫn giữ lại** các hàm cũ/phụ trợ (`getGlobalTheme`, `applyTheme`, `createThemeRegistry`, `deepFreeze`, `mulberry32`, `sketchLine`, `TIKZ_COLORS`...) trong export công khai của `./themes` và `drivers/`.
2. **`verify-structure.mjs` mới kiểm tra "có mặt" (superset) chứ chưa kiểm tra "bằng chính xác" (exact match):**
   - `verify-structure.mjs` chỉ kiểm tra `requiredThemeSymbols` có tồn tại trong `tMod` hay không, chưa cấm các export dư thừa nằm ngoài bộ 13 chuẩn.

---

## 3. Giải pháp Triệt để: Hợp đồng `./themes` Đóng Kín (Exact 13 Exports)

Để cả 4 gói trên `JSAtlas` và trong mã nguồn **đồng nhất 100% cả về tên lệnh lẫn số lượng (13/13 mục ở Nhóm 5)**:

### 3.1. Khóa cứng danh sách Export công khai của `src/themes/index.(ts|js)`
Subpath `./themes` của **cả 4 gói** chỉ được phép export **duy nhất 13 biểu tượng** (10 runtime values + 3 types):
- **Values (10):** `THEMES`, `THEME_IDS`, `getTheme`, `resolveTheme`, `defineTheme`, `withTheme`, `toThemeCssVars`, `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`
- **Types (3):** `ThemeId`, `ThemeSpec`, `ResolvedTheme`

### 3.2. Dọn dẹp các mục dư thừa ở từng gói
1. **`fastgeo`:**
   - Gỡ `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` khỏi `src/drivers/index.js` & `src/types/index.d.ts` (các file nội bộ dùng trực tiếp `src/themes/`).
   - `src/themes/index.js` và `src/themes/index.d.ts` **chỉ export đúng 13 biểu tượng chuẩn** (giữ `registry.js`, `adapter.js`, `constants.js` làm module nội bộ của `themes/`).
2. **`fastgraph`:**
   - Đưa `ThemeRegistry`, `TIKZ_COLORS`, `TIKZ_THEMES` vào đúng phạm vi `drivers/tikz` (Nhóm 4 — `graphics-drivers`, không thuộc Nhóm 5).
3. **`faststat`:**
   - Không re-export `deepFreeze`, `mulberry32`, `hashElementKey`, `parseCssColor`, `THEME_COUNT` ra `src/themes/index.ts` (dùng nội bộ trong `themes/` và `drivers/`).
   - Chuyển `sketchCircle`, `sketchLine`, `sketchRect`, `generateHandHachure`, `generateWatercolorWash` sang thuộc phạm vi `drivers/` (Nhóm 4) hoặc nội bộ driver; chuyển `mixColor` về Nhóm 3/4.
4. **Phân loại trên `JSAtlas` (`sync-js-libraries.mjs`):**
   - Nhóm `5. Giao diện, Theme & Tùy biến` chỉ nhận đúng các biểu tượng của hợp đồng `./themes` (các method cấu hình context như `ctx.setTheme`, `ctx.setVariationTheme`, `ctx.isThemesOn` xếp vào Nhóm 1 `config-context`).
5. **Khóa cứng trong `verify-structure.mjs`:**
   - Kiểm tra `Object.keys(tMod).sort()` của `./themes` ở **cả 4 gói** phải **khớp chính xác 100%** với 10 runtime values chuẩn (không thừa, không thiếu).
