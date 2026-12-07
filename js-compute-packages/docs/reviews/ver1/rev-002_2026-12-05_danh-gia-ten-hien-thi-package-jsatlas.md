# Đánh giá Hiện tượng Tên Gói Không Đồng nhất (`/core`, `-js`, `.js`) trên JSAtlas & Đề xuất Giải quyết Triệt để

**Mã tài liệu:** `rev-002`  
**Ngày lập:** 2026-12-05  
**Tham chiếu:** `JSAtlas/scripts/sync-js-libraries.mjs`, `package.json` của 4 gói, `PACKAGE-STRUCTURE-RULES.md`

---

## 1. Mô tả Hiện tượng

Khi mở ứng dụng **JSAtlas**, tên các thư viện hiển thị tại **LibrarySwitcher**, **TopBar** và **LibraryOverview** đang không đồng nhất về định dạng:
- `fastgeo` (không có hậu tố)
- `fastcalc.js` (có hậu tố `.js`)
- `@fastgraph/core` (có scope `@...` và hậu tố `/core`)
- `faststats-js` (có hậu tố `-js` và thêm chữ `s` ở `stats`)

---

## 2. Nguyên nhân Gốc rễ (Root Cause)

Qua kiểm tra mã nguồn, hiện tượng trên xuất phát từ **2 nguyên nhân kết hợp**:

### Nguyên nhân 1 — Lệch chuẩn ở trường `"name"` trong `package.json` của 4 gói
Mỗi thư viện đang đặt tên npm `"name"` theo một quy ước khác nhau:
- `fastgeo.js/package.json`: `"name": "fastgeo"`
- `fastcalc.js/package.json`: `"name": "fastcalc.js"`
- `fastgraph.js/package.json`: `"name": "@fastgraph/core"`
- `faststat.js/package.json`: `"name": "faststats-js"`

*(Thậm chí tên thư mục trên ổ đĩa lại là `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js` — không khớp với `"name"` trong `package.json` của 3/4 gói.)*

### Nguyên nhân 2 — `JSAtlas/scripts/sync-js-libraries.mjs` lấy thẳng `pkgJson.name` làm tên hiển thị (`name`)
Trong `JSAtlas/scripts/sync-js-libraries.mjs` (dòng 268–269):
```js
const libraryObj = {
  id: meta.id,
  name: pkgJson.name,        // <-- Bị gán trực tiếp bằng "@fastgraph/core", "faststats-js"...
  packageName: pkgJson.name,
  ...
};
```
Khác với **TeXAtlas** (nơi tách bạch `name` hiển thị đẹp như `GeoCompute`, `FuncCompute`, `GraphCompute`, `StatCompute` và `packageTag` như `fastgeo.sty`), **JSAtlas** đang dùng chung `pkgJson.name` cho cả tên hiển thị UI lẫn tên gói npm kỹ thuật.

---

## 3. Đề xuất Phương án Giải quyết Triệt để

Để giải quyết triệt để cả ở tầng giao diện (`JSAtlas`) lẫn tầng hệ sinh thái (`package.json` & `docs-portal`), đề xuất thực hiện theo **2 lớp**:

### Lớp 1 — Chuẩn hóa Tách bạch `displayName` và `packageName` trong `JSAtlas` (An toàn, Không Breaking Change)
- Trong `JSAtlas/scripts/sync-js-libraries.mjs`, bổ sung trường `name` (tên hiển thị chuẩn, đồng nhất không chứa `/core`, `-js`, `.js`) tách riêng khỏi `packageName` (tên npm thực tế dùng cho câu lệnh `import`):

| `id` | Tên hiển thị (`name`) đề xuất | Tên npm (`packageName`) giữ nguyên để `import` |
| :--- | :--- | :--- |
| `fastgeo` | **`FastGeo`** *(hoặc `fastgeo`)* | `fastgeo` |
| `fastcalc` | **`FastCalc`** *(hoặc `fastcalc`)* | `fastcalc.js` |
| `fastgraph` | **`FastGraph`** *(hoặc `fastgraph`)* | `@fastgraph/core` |
| `faststat` | **`FastStat`** *(hoặc `faststat`)* | `faststats-js` |

- Trong UI (`LibrarySwitcher.tsx`, `TopBar.tsx`, `LibraryOverview.tsx`):
  - Tiêu đề chính hiển thị `library.name` đồng nhất (`FastGeo`, `FastCalc`, `FastGraph`, `FastStat`).
  - Dòng phụ nhỏ (subtitle/badge) hiển thị `library.packageName` (`import ... from '...'`) để lập trình viên vẫn biết chính xác tên gói khi cài đặt/import.

### Lớp 2 — Chuẩn hóa Tên Gói npm Thống nhất Toàn Hệ sinh thái (Triệt để ở tầng Package, Áp dụng cho Major Release)
Nếu muốn đồng nhất 100% cả tên thư mục, tên npm và tên hiển thị (theo hướng `PACKAGE-STRUCTURE-RULES.md` đã gợi ý scope chung):
- **Phương án A (Scope chung `@fastmath/*` hoặc `@fastcompute/*`):**
  - `@fastcompute/geo` (hoặc `@fastmath/geo`)
  - `@fastcompute/calc`
  - `@fastcompute/graph`
  - `@fastcompute/stat`
- **Phương án B (Không scope, `fast<domain>`):**
  - `fastgeo`, `fastcalc`, `fastgraph`, `faststat`
- **Lưu ý khi đổi tên npm:** Cần cập nhật đồng loạt `package.json`, `vite.config.ts` (`JSAtlas`), `docs/01..08`, `examples/`, `tests/`, và phát hành major version (kèm deprecated alias nếu đã publish lên npm).

---

## 4. Khuyến nghị Thực hiện Ngay

1. **Thực hiện ngay Lớp 1** trong `JSAtlas` (`sync-js-libraries.mjs` + `LibrarySwitcher.tsx` / `TopBar.tsx`) để giao diện JSAtlas sạch và đồng nhất ngay lập tức (`FastGeo`, `FastCalc`, `FastGraph`, `FastStat`) mà không làm gãy bất kỳ đường dẫn `import` nào trong `examples/`, `tests/` hay `sandboxWorker.ts`.
2. **Lên lộ trình Lớp 2** khi chuẩn bị publish đồng bộ major version mới lên npm.
