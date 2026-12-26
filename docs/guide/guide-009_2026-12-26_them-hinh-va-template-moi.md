# Thêm một hình chuyên ngành hoặc một template mới (`guide-009`)

- **Ngày:** 2026-12-26
- **Tiền nhiệm (Trước đó):** [guide-008](guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md) (mục 5 và 6) · [design-005](../design/design-005_2026-12-25_hop-dong-he-interface.md)
- **Kế nhiệm (Tiếp theo):** Chưa có
- **Khi mâu thuẫn:** mã trong `js-interface-packages/domain-visuals/src/contracts/` và cổng kiểm tra đúng hơn tài liệu này

Danh mục hiện chốt 48 hình, 28 template, 18 khối lõi, 5 nhóm layout (`APPROVED_COUNTS` trong `scripts/verify-interface/lib/studios.mjs`). Thêm mục mới phải được chủ dự án đồng ý, rồi mới sửa số ở đó.

## A. Thêm một hình chuyên ngành

Một nguồn vẽ ở `domain-visuals`, ba studio chỉ bọc lại. Lấy `src/math/sign-table/` làm mẫu.

### 1. `js-interface-packages/domain-visuals`

| Việc | Tệp |
| --- | --- |
| Viết hình | `src/<môn>/<tên-hình>/`: `types.ts`, `schema.ts` (bảng trường, `validate…`, quy tắc khoa học), `describe.ts`, `view.tsx` (`defineDomainVisualView(profile, Draw)`), `catalog.ts` (`DomainVisualProfile` 9 phần và `catalogItemOf(profile)`), `index.ts` |
| Xuất theo môn | `src/<môn>/index.tsx` hoặc `index.ts` |
| Đăng ký bộ vẽ | `src/renderers/<môn>.tsx` và `CORE_RENDERER_REGISTRY` trong `src/renderers/index.ts` |
| Đăng ký kiểm dữ liệu | `DOMAIN_VISUAL_SCHEMAS` trong `src/schemas/index.ts` (`COMPUTE_VISUAL_CONTRACT` tự lấy danh sách từ đây) |
| Vào danh mục | `DOMAIN_CATALOG_METADATA` trong `src/catalog.ts` |
| Kiểm quy tắc khoa học | `tests/<môn>/<tên-hình>.test.ts`, so với giá trị tính độc lập |

Số liệu lấy từ gói `fast*`; hình không tự tính lại. Màu lấy từ theme, công thức vẽ bằng KaTeX.

### 2. Ba studio

Tên bọc là `Video…`, `Slide…`, `Book…` (không còn đuôi `View`).

- Thêm `src/lib/domains/<môn>/<Tiền tố><Tên>.tsx`, xuất ở `index.ts` cùng thư mục. Không xuất thẳng tên `…View`.
- Thêm dữ liệu mẫu cho trang đo: `slidekit-studio/src/app/audit/domain-audit-samples.ts`, `mdx-book-studio/src/app/audit/domain-samples/<môn>.ts`.
- MDX-Book: khối trong bài học chỉ nhận tên có trong `DOMAIN_VISUAL_COMPONENTS` (`mdx-book-studio/src/schema/blocks.ts`).
- Danh mục của ba app đọc từ `DOMAIN_CATALOG_METADATA`; không viết tay thẻ.
- Tùy chọn: thêm phép so hình với dữ liệu ở `scripts/interface-gates/lib/fidelity.mjs`.

### 3. Sửa các số chốt

`APPROVED_COUNTS.domains` và các test ghi cứng số hình. Tìm bằng:

```bash
grep -rnE "\b48\b" js-interface-packages/*/tests scripts/verify-interface
```

## B. Thêm một template

Một mục đích mới phải có đủ ở cả ba studio, cùng đợt.

### 1. Hợp đồng ở `domain-visuals`

| Việc | Tệp |
| --- | --- |
| Mã, `pascalName`, nhóm, tên tiếng Việt | `CANONICAL_TEMPLATE_PURPOSES` trong `src/schemas/index.ts` |
| Trường bắt buộc, tùy chọn của từng studio (cùng thứ tự với danh mục) | `TEMPLATE_DATA_FIELDS` trong `src/contracts/template-fields.ts` |
| Tên trường chưa có trong từ điển | kiểu, `TEMPLATE_FIELDS`, `TEMPLATE_FIELD_SHAPES` trong `src/contracts/template-content.ts` |
| Nhãn nhóm | `CANONICAL_TEMPLATE_GROUP_TAGS` trong `src/templates/index.ts` |

Nhóm Chuyên ngành dùng lại hình trong 48 hình, không tự vẽ SVG.

### 2. Từng studio

Làm theo mẫu vàng "Định nghĩa khái niệm":

- [Remotion](../../js-interface-packages/remotion-studio/docs/guide/lam-template-theo-mau-vang.md)
- [SlideKit](../../js-interface-packages/slidekit-studio/docs/guide/lam-template-theo-mau-vang.md) (đăng ký thêm ở `purposes.ts`, `registry.ts`, `compiler/assets/mdx-components.tsx`)
- [MDX-Book](../../js-interface-packages/mdx-book-studio/docs/guides/book-template-gold-sample.md) (thêm mã và nhóm ở `src/app/catalog/templates.ts`)

### 3. Sửa các số chốt

`APPROVED_COUNTS.templates` và các test ghi cứng số template:

```bash
grep -rnE "\b28\b" js-interface-packages/{domain-visuals,remotion-studio,slidekit-studio,mdx-book-studio}/tests scripts/verify-interface
```

## Nghiệm thu (cả A và B)

1. Trong mỗi gói đã sửa: `npm run lint` (MDX-Book là `npm run typecheck`), `npm test`, `npm run build`. Build `domain-visuals` trước các studio.
2. Ở gốc kho: `npm run interface:check`, `npm run interface:test`.
3. Đo trên trình duyệt: `node scripts/interface-gates/run.mjs <cổng> --only <mục>` với các cổng `open`, `theme`, `geometry` (xem [bộ đo ba studio](../../scripts/interface-gates/README.md)). Không thêm dòng vào danh sách lỗi còn mở.
