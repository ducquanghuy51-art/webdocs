# Kế hoạch: Chuẩn hóa Cách Đóng gói File & Khai báo Ngăn `domains/` trên 3 Studio (`plan-058`)

- **Ngày lập:** 2026-12-18
- **Trạng thái:** ✅ Hoàn thành *(4/4 Giai đoạn)*
- **Phạm vi:** `slidekit-studio/src/lib/domains/`, `mdx-book-studio/src/lib/domains/`, `remotion-studio/src/lib/domains/`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [rev-064](../reviews/rev-064_2026-12-18_danh-gia-nguyen-nhan-khac-biet-primitives-va-domains-js-interface.md) · [plan-052](plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [plan-053](plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md)
- **Kế nhiệm (Tiếp theo):** [rev-065](../reviews/rev-065_2026-12-18_hau-kiem-dong-goi-domains-ba-studio-plan-058.md) *(Hậu kiểm xác nhận 16/16 cổng CI PASS)*

---

## 1. Mục tiêu & Quy chuẩn Thống nhất Ngăn `domains/`

Loại bỏ hoàn toàn sự khác biệt về cách đóng gói file và cú pháp khai báo giữa 3 studio trong `src/lib/domains/`:

1. **Quy tắc 1 File = 1 Component cho 40/40 Canonical Domain Visuals:**
   - Mọi component chuẩn trong 5 môn học (`math/`, `physics/`, `chemistry/`, `charts/`, `code/`) trên cả 3 studio phải nằm tại tệp riêng **`<Prefix><BaseName>.tsx`** (`Slide*` | `Video*` | `Book*`).
   - Thống nhất 100% cú pháp khai báo trong mỗi tệp:
     - `export type <FileName>Props = ...`
     - `export const <FileName>: React.FC<<FileName>Props> = (...) => ...;`
2. **Pure Barrel `domains/<subject>/index.ts` (Cấm `index.tsx` chứa JSX logic):**
   - Toàn bộ 5 thư mục môn học trên cả 3 studio chỉ dùng **`index.ts`** thuần re-export tường minh (không `export *`, không định nghĩa component bên trong `index.ts`).
3. **Hợp nhất Helper Theme dùng chung tại `domains/shared/theme.ts`:**
   - `slidekit-studio`: dùng `domains/shared/theme.ts` (`resolveSlideDomainTheme`, `useSlideDomainProgress`, `SlideDomainBaseProps`).
   - `mdx-book-studio`: tạo `domains/shared/theme.ts` (`useResolvedBookDomainTheme`, `BookDomainBaseProps`), xóa sạch `useResolvedBookTheme` lặp lại ở 5 môn học.
   - `remotion-studio`: đưa `useResolvedVideoDomainContext` & `VideoDomainVisualProps` về `domains/shared/theme.ts`, dọn sạch các `videoShared.ts` trùng lặp trong 5 thư mục môn học.

---

## 2. Lộ trình 4 Giai đoạn Triển khai

### Giai đoạn 1 — Chuẩn hóa `slidekit-studio/src/lib/domains/` (40 `Slide*.tsx` + 5 pure barrel `index.ts`) ✅ *(2026-12-18)*
- [x] **1.1. Tách 40 component từ 5 tệp `domains/{math,physics,chemistry,charts,code}/index.tsx`:**
  - Tạo **40 tệp `Slide<BaseName>.tsx`** chuẩn `'use client';` + `export type Slide<BaseName>Props` + `export const Slide<BaseName>: React.FC<Slide<BaseName>Props>`.
  - Thay 5 tệp `index.tsx` bằng **5 pure barrel `index.ts`** (giữ nguyên 100% named exports, bao gồm cả 7 chart & 2 code block riêng của `slidekit-studio`).
- [x] **1.2. Kiểm chứng `slidekit-studio`:**
  - Chạy `npx.cmd tsc --noEmit`, `npm.cmd test` (**20 files · 127/127 PASS**), `npm.cmd run verify:geometry` (**PASS**), `npm.cmd run build` (`✓ built in 8.06s`) đạt 100%.

### Giai đoạn 2 — Chuẩn hóa `mdx-book-studio/src/lib/domains/` (40 `Book*.tsx` + `shared/theme.ts` + 5 pure barrel `index.ts`) ✅ *(2026-12-18)*
- [x] **2.1. Tạo `domains/shared/theme.ts`:**
  - Chứa `BookDomainBaseProps`, `useResolvedBookDomainTheme` (dùng chung cho toàn bộ 40 `Book*.tsx`, xóa bản sao `useResolvedBookTheme` ở 5 môn học).
- [x] **2.2. Tách 40 component từ 5 tệp `domains/{math,physics,chemistry,charts,code}/index.tsx`:**
  - Tạo **40 tệp `Book<BaseName>.tsx`** chuẩn `"use client";` + `export type Book<BaseName>Props` + `export const Book<BaseName>: FC<Book<BaseName>Props>`.
  - Thay 5 tệp `index.tsx` bằng **5 pure barrel `index.ts`** và cập nhật `domains/index.ts`.
- [x] **2.3. Kiểm chứng `mdx-book-studio`:**
  - Chạy `npx.cmd tsc --noEmit`, `npx.cmd vitest run` (toàn bộ suite), `npm.cmd run verify:geometry`, `npm.cmd run build` (`✓ built in 3.06s`), `npm.cmd run build:lib` đạt 100% PASS.

### Giai đoạn 3 — Dọn đồng bộ `remotion-studio/src/lib/domains/` (`shared/theme.ts` dùng chung) ✅ *(2026-12-18)*
- [x] **3.1. Hợp nhất `domains/shared/theme.ts`:**
  - Đưa `useResolvedVideoDomainContext` & `VideoDomainVisualProps` vào `domains/shared/theme.ts`.
  - Cập nhật **40/40 tệp `Video<BaseName>.tsx`** import từ `../shared/theme`, xóa 5 tệp `videoShared.ts` trùng lặp trong `math/`, `physics/`, `chemistry/`, `charts/`, `code/`, và cập nhật `scripts/build-libs.mjs` để emit `.d.ts` sạch.
- [x] **3.2. Kiểm chứng `remotion-studio`:**
  - Chạy `npx.cmd tsc --noEmit`, `npx.cmd vitest run` (**22 files · 197/197 PASS**), `npm.cmd run build:libs` (**9/9** `@lib/*`), `npm.cmd run build` (`✓ built in 9.55s`) đạt 100% PASS.

### Giai đoạn 4 — Khóa CI Đối xứng 1-File/Component (`Mục 17`), Cập nhật `guide-004` & Hậu kiểm (`rev-065`)
- [x] **4.1. Nâng cấp `scripts/verify-interface-symmetry.mjs` (thêm Mục 17):**
  - Khóa cứng cả 3 studio phải có đủ **40/40 tệp `<Prefix><BaseName>.tsx`** trong 5 môn học `domains/<subject>/`.
  - Cấm sự tồn tại của `domains/<subject>/index.tsx` (bắt buộc pure barrel `index.ts`).
  - Bắt buộc tồn tại `domains/shared/theme.ts` trên cả 3 studio.
- [x] **4.2. Cập nhật `guide-004`, kiểm chứng hệ sinh thái & đóng kế hoạch:**
  - Cập nhật quy chuẩn 1-File/Component trong [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
  - Chạy `npm.cmd run verify:ecosystem:browser` (**16/16 PASS**), xuất hậu kiểm [rev-065](../reviews/rev-065_2026-12-18_hau-kiem-dong-goi-domains-ba-studio-plan-058.md) và cập nhật `docs/plans/README.md`.
