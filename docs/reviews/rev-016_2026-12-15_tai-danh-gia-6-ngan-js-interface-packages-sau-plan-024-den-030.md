# Tái đánh giá Toàn diện 6 Ngăn `js-interface-packages` sau `plan-024` → `plan-030` (`rev-016`)

- **Ngày:** 2026-12-15
- **Phạm vi:** 5 gói `js-interface-packages` (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`), `fastdocs`, `scripts/verify-interface-symmetry.mjs`, `docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md`
- **Tiền nhiệm (Trước đó):** [rev-015](rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) · [plan-024](../plans/plan-024_2026-12-15_chuan-hoa-triet-de-thanh-phan-tich-hop-js-compute-trong-js-interface-packages.md) · [plan-025](../plans/plan-025_2026-12-15_chuan-hoa-triet-de-ngan-core-js-interface-packages.md) · [plan-026](../plans/plan-026_2026-12-15_chuan-hoa-triet-de-ngan-layouts-js-interface-packages.md) · [plan-027](../plans/plan-027_2026-12-15_chuan-hoa-triet-de-ngan-primitives-js-interface-packages.md) · [plan-028](../plans/plan-028_2026-12-15_chuan-hoa-triet-de-ngan-domains-js-interface-packages.md) · [plan-029](../plans/plan-029_2026-12-15_chuan-hoa-triet-de-ngan-compute-js-interface-packages.md) · [plan-030](../plans/plan-030_2026-12-15_chuan-hoa-triet-de-ngan-slide-video-book-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [plan-031](../plans/plan-031_2026-12-15_giai-quyet-triet-de-ton-dong-rev-016-js-interface-packages.md)

> Tài liệu này đối chiếu trực tiếp hiện trạng mã nguồn sau chuỗi 7 kế hoạch cải tổ liên tiếp (`plan-024` → `plan-030`) theo đúng cấu trúc 7 mục của [rev-015](rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md), chỉ ra rõ **những gì đã chuẩn hóa triệt để** và **những gì vẫn còn lệch pha / tồn đọng**.

---

## Bảng Tổng hợp Cải thiện Trước (`rev-015`) vs Sau (`plan-024` → `plan-030`)

| Hạng mục / Ngăn | Trước (`rev-015`) | Hiện tại (sau `plan-024` → `plan-030`) | Trạng thái Đồng bộ |
| :--- | :--- | :--- | :---: |
| **Kiểm soát tự động (`verify-interface-symmetry.mjs`)** | Chỉ có Mục 1–5 (thiếu kiểm tra chi tiết từng ngăn) | Đã khóa **11/11 Mục** (`11/11 PASS`), `npx.cmd tsc --noEmit` đạt **`ALL_6_TSC_PASS`** trên cả 6 dự án | **Đạt** |
| **1. Tích hợp `js-compute`** | Alias `FastSceneInteractive`, `SceneIRCanvas`, re-export adapter, thiếu showcase ở `slidekit` & `remotion` | **12/12 `fast*`**, **12/12 `examples/fast-compute-showcase/`**, 2-tier `examples/`, **1 `FastSceneView`**, **1 `FastTableView`**, **0 alias**, **0 adapter re-export** | **Đạt (95%)** |
| **2. `core/`** | Có file rời, `mdx-book` thiếu `tokens/`, `remotion` gộp vào `runtime/` & `tokens/` | `slidekit` **7** thư mục (**30** file), `remotion` **6** (**36** file), `mdx-book` **8** (**20** file); 0 file rời; 0 import ngược | **Khá (85%)** |
| **3. `layouts/`** | Tên gọi & số khung khác nhau, `mdx-book` thiếu `comparison`/`focus` | Cả 3 Studio đủ **5/5 khung cốt lõi** (`shell`, `grid`, `split`, `comparison`, `focus`); **0 `export *`**, **0 `@deprecated`** | **Đạt (95%)** |
| **4. `primitives/`** | `mdx-book` gộp `code`/`media` ngoài ngăn; tên gọi lẫn lộn | Cả 3 Studio đủ **5/5 nhóm** (`typography`, `surfaces`, `overlays`, `media`, `code`); `slidekit` 11 nhóm (**57** file), `remotion` 6 (**40**), `mdx-book` 5 (**15**) | **Khá (80%)** |
| **5. `domains/`** | Tên gọi hỗn tạp (`DomainVariationTable` vs `VariationTable` vs `Slide*`); `remotion` khác cấu trúc | Cả 3 Studio có **5/5 môn học** + đủ **26/26 `Slide*` \| `Video*` \| `Book*`**; 0 `*View` / `Domain*` lạc | **Khá (80%)** |
| **6. `compute/`** | Có `fast-error-box.tsx` re-export, hàm `@deprecated`, `mdx-book` giữ `src/compiler/` | Cả 3 Studio đúng **4/4 thư mục** (`views`, `engines`, `theme`, `runtime`), **6/6 tệp chuẩn**, bỏ `src/compiler/` ở `mdx-book`, **0 re-export ngoài**, **0 `@deprecated`** | **Đạt (98%)** |
| **7. `slide/ \| video/ \| book/`** | 3 cấu trúc hoàn toàn khác nhau; lệch theme (`3` vs `4` vs `3`) và lệch template (`78` vs `0` vs `0`) | Đồng bộ **5 tiểu-ngăn phân nhóm sâu (21 thư mục con)**, **4/4 `CanonicalThemeId`**, **26/26 templates**, **0 `@deprecated`**, **0 re-export ngoài Ngăn 6** | **Khá–Tốt (85%)** |

---

## 1. Thành phần Tích hợp `js-compute` (`plan-024`)

### Đã cải thiện được gì
- **Xóa sạch alias & phân mảnh:** cả 3 Studio thống nhất duy nhất cặp `FastSceneView` + `FastTableView` tại `src/lib/compute/views/{fast-scene-view,fast-table-view}.tsx`, không còn `FastSceneInteractive` (`slidekit`) hay `SceneIRCanvas` (`remotion`).
- **Độ phủ 12/12 gói `fast*` & `examples/` 2 tầng đồng bộ:**
  - `slidekit-studio`: `examples/decks/` + `examples/fast-compute-showcase/` (12/12 gói).
  - `remotion-studio`: `examples/videos/` + `examples/fast-compute-showcase/` (12/12 gói).
  - `mdx-book-studio`: `examples/books/` + `examples/fast-compute-showcase/` (12/12 gói).
- **Xóa re-export adapter & `FastComputeErrorBox` thừa:** các caller dùng `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` trực tiếp từ `@webdocs/scene-renderer`.

### Chưa được gì / Khác biệt còn lại
- **Thời điểm tính toán theo bản chất phương tiện:** `mdx-book-studio` biên dịch `fast*` ở build-time (Node CLI) và phát JSON/SVG tĩnh xuống Reader, còn `slidekit-studio` và `remotion-studio` gọi `fast*` trực tiếp ở runtime trình duyệt. Đây là khác biệt **hợp lý về mặt kiến trúc**, nhưng khiến khối `examples/fast-compute-showcase/` của `mdx-book` là sách tĩnh biên dịch sẵn thay vì live interactive scene.

---

## 2. Ngăn `core/` (`plan-025`)

| Studio | Thư mục con hiện hữu (`src/lib/core/`) | Số file `.ts/.tsx` | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: |
| **`slidekit-studio`** | `animation`, `motion`, `state`, `text`, `timeline`, `transitions`, `types` (**7**) | **30** | **3** | **0** |
| **`remotion-studio`** | `motion`, `runtime`, `timeline`, `tokens`, `types`, `utils` (**6**) | **36** | **0** | **0** |
| **`mdx-book-studio`** | `links`, `preferences`, `progress`, `runtime`, `state`, `text`, `tokens`, `types` (**8**) | **20** | **3** | **0** |

### Đã cải thiện được gì
- **Gỡ 100% file rời ở gốc `core/`** và khóa ranh giới 1 chiều (`core/` không import ngược từ `layouts/`, `primitives/`, `domains/`, `compute/`, Ngăn 6).
- **`mdx-book-studio` đã tách `tokens/` và `state/`** rõ ràng khỏi `runtime/` và `preferences/`.

### Chưa được gì / Tồn đọng
- **`slidekit-studio/src/lib/core/` vẫn thiếu `runtime/` và `tokens/`:** token giao diện slide vẫn nằm rải trong `primitives/surfaces/` và `slide/themes/` thay vì quy về `core/tokens/` như `remotion` và `mdx-book`.
- **Còn `export *`:** `slidekit/core/` (**3** file `index.ts`) và `mdx-book/core/` (**3** file `index.ts`) vẫn dùng `export *`, chưa siết triệt để như `remotion/core/` (**0** `export *`).

---

## 3. Ngăn `layouts/` (`plan-026`)

| Studio | Thư mục con (`src/lib/layouts/`) | Số file `.ts/.tsx` | 5 Khung cốt lõi (`shell`, `grid`, `split`, `comparison`, `focus`) | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `comparison`, `focus`, `grid`, `shell`, `split` (**5**) | **11** | Đủ 5/5 | **0** | **0** |
| **`remotion-studio`** | `comparison`, `focus`, `grid`, `math`, `shell`, `split` (**6**) | **13** | Đủ 5/5 (+ `math/`) | **0** | **0** |
| **`mdx-book-studio`** | `comparison`, `focus`, `grid`, `shell`, `split` (**5**) | **11** | Đủ 5/5 | **0** | **0** |

### Đã cải thiện được gì
- **Đối xứng 5/5 khung bố cục cốt lõi** trên cả 3 Studio, **0 `export *`**, **0 `@deprecated`**, **0 re-export ngược**, **0 file rời**.

### Chưa được gì / Tồn đọng
- `remotion-studio` vẫn có thêm `layouts/math/` (`layoutMath.ts` — helper tọa độ cho khung video), còn tên component bố cục vẫn giữ hậu tố riêng từng phương tiện (`Slide*` vs `*Frame` vs `*BlockLayout`).

---

## 4. Ngăn `primitives/` (`plan-027`)

| Studio | Thư mục con (`src/lib/primitives/`) | Số file `.ts/.tsx` | 5 Nhóm cốt lõi | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `animation`, `code`, `data`, `diagrams`, `effects`, `media`, `overlays`, `shared`, `signatures`, `surfaces`, `typography` (**11**) | **57** | Đủ 5/5 | **2** | **0** |
| **`remotion-studio`** | `code`, `effects`, `media`, `overlays`, `surfaces`, `typography` (**6**) | **40** | Đủ 5/5 (+ `effects/`) | **1** | **1** |
| **`mdx-book-studio`** | `code`, `media`, `overlays`, `surfaces`, `typography` (**5**) | **15** | Đủ 5/5 | **0** | **0** |

### Đã cải thiện được gì
- Cả 3 Studio đều có đủ **5 nhóm primitive chuẩn** (`typography`, `surfaces`, `overlays`, `media`, `code`), gom toàn bộ khối cơ bản về đúng `src/lib/primitives/`.

### Chưa được gì / Tồn đọng
- **Độ phình & dư thừa ở `slidekit`:** `slidekit/primitives/` vẫn giữ tới **11** thư mục (**57** file), gồm `data/`, `diagrams/`, `signatures/`, `animation/`, `effects/`, `shared/` và **2 `export *`**.
- **Tồn đọng legacy ở `remotion/primitives/`:** còn **1 `@deprecated`** và **1 `export *`**.

---

## 5. Ngăn `domains/` (`plan-028`)

| Studio | Thư mục con (`src/lib/domains/`) | Số file `.ts/.tsx` | Quy ước `Slide* \| Video* \| Book*` (26/26) | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `charts`, `chemistry`, `code`, `math`, `physics`, `shared` (**6**) | **7** | **26/26 `Slide*`** | **1** | **0** |
| **`remotion-studio`** | `charts`, `chemistry`, `code`, `math`, `native`, `physics`, `shared` (**7**) | **190** | **26/26 `Video*`** | **2** | **16** |
| **`mdx-book-studio`** | `charts`, `chemistry`, `code`, `dispatcher`, `math`, `physics` (**6**) | **7** | **26/26 `Book*`** | **1** | **0** |

### Đã cải thiện được gì
- Chuẩn hóa **26/26 component miền** mang đúng tiền tố **`Slide*` | `Video*` | `Book*`** (ví dụ `SlideVariationTable`, `VideoVariationTable`, `BookVariationTable`), xóa sạch tên `Domain*` và bare `*View` lạc chỗ.

### Chưa được gì / Tồn đọng
- **Gánh nặng legacy ở `remotion/domains/`:** trong khi `slidekit` và `mdx-book` cực gọn (mỗi bên **7** file bọc `@webdocs/domain-visuals`), `remotion/domains/` vẫn chứa **190** file (gồm cả `native/` và các component Remotion vẽ tay cũ) với **16 file còn `@deprecated`** và **2 `export *`**.
- `slidekit/domains/` (**1**) và `mdx-book/domains/` (**1**) vẫn còn `export *` trong barrel.

---

## 6. Ngăn `compute/` (`plan-029`)

| Studio | Thư mục con (`src/lib/compute/`) | Số file `.ts/.tsx` | 6 tệp bắt buộc | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **8** | Đủ 6/6 | **1** | **0** |
| **`remotion-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **8** | Đủ 6/6 | **0** | **0** |
| **`mdx-book-studio`** | `engines`, `runtime`, `theme`, `views` (**4**) | **10** | Đủ 6/6 | **0** | **0** |

### Đã cải thiện được gì
- **Ngăn `compute/` đạt độ đồng bộ cao nhất trong 5 ngăn chung:** cả 3 Studio cùng đúng 4 thư mục (`views`, `engines`, `theme`, `runtime`), đủ 6/6 tệp chuẩn, `mdx-book` đã bỏ hẳn `src/compiler/`, **0 re-export ngoài**, **0 `@deprecated`**.

### Chưa được gì / Tồn đọng
- Chỉ còn duy nhất **1 `export *`** trong `slidekit-studio/src/lib/compute/` (cần chuyển sang named export tường minh nếu muốn khớp chuẩn tuyệt đối của `remotion` và `mdx-book`).

---

## 7. Ngăn `slide/ | video/ | book/` (`plan-030`)

| Studio | Thư mục con (`stage`, `navigation`, `compiler`, `themes`, `templates`) | Tổng file `.ts/.tsx` | 4 Theme đồng tên | 26/26 Templates | `export *` | `@deprecated` |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **`slidekit-studio`** (`slide/`) | Đủ **5/5** tiểu-ngăn (**21** thư mục con) | **268** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Slide*Template`** (`SLIDE_TEMPLATE_REGISTRY`) | **34** | **0** |
| **`remotion-studio`** (`video/`) | Đủ **5/5** tiểu-ngăn (**21** thư mục con) | **75** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Video*Scene`** (`VIDEO_TEMPLATE_REGISTRY`) | **0** | **0** |
| **`mdx-book-studio`** (`book/`) | Đủ **5/5** tiểu-ngăn (**21** thư mục con) | **98** | `editorial`, `modern`, `blueprint`, `chalkboard` | **26/26 `Book*Section`** (`BOOK_TEMPLATE_REGISTRY`) | **0** | **0** |

### Đã cải thiện được gì
- **Cấu trúc phân nhóm sâu giống hệt nhau 100% trên cả 3 Studio** (`stage/{shell,view,flow}`, `navigation/{transitions,overlays,controls,progress,search}`, `compiler/{parser,assets,cli}`, `themes/{editorial,modern,blueprint,chalkboard}`, `templates/{opening,theory,analysis,practice,stem,shared}` + `registry.ts`).
- **4 Theme chuẩn hóa đồng tên (`CanonicalThemeId`)** và **26/26 mục đích sư phạm đối xứng** có registry + kiểm tra SSR/Contract test trên cả 3 Studio.
- **Đóng gói & tích hợp `fastdocs`:** đã cập nhật `BookDoneCount`, `BookDoneMark`, `BookLessonDone`, `BookStartReading`, `BookLessonView` và `mdx-books/themes/editorial.css`, vượt qua `npx.cmd tsc --noEmit`.

### Chưa được gì / Tồn đọng
1. **78 biến thể vật lý & `chalkboard` ánh xạ gián tiếp ở `slidekit`:** `slidekit/slide/templates/` vẫn bọc 78 file TSX cũ (`3` style × `26` purpose); chủ đề `chalkboard` mới ánh xạ về style nền gần nhất chứ chưa đọc token trực tiếp như `remotion` và `mdx-book`.
2. **Độ giàu nội dung 26/26 templates chưa ngang nhau:** 26 `Video*Scene` và 26 `Book*Section` hiện là khung scaffold chuẩn hóa đọc theme và render đầy đủ từng mục đích, nhưng chưa có animation/nội dung phong phú bằng các template đã phát triển lâu hơn của `slidekit`.
3. **Còn `export *` và 14 symbol cũ trong `slidekit/slide/`:** `slidekit/slide/` vẫn còn **34** file `index.ts` dùng `export *` và **14** export trong `navigation/overlays/SignatureOverlays.tsx` & `navigation/transitions/` chưa mang tiền tố `Slide*` ở symbol gốc (chỉ có alias `Slide*`).
4. **Cơ chế phân phối `mdx-books` sang `fastdocs`:** `fastdocs` đang dùng `"mdx-books": "file:vendor/mdx-books-0.34.1.tgz"` (giải nén trực tiếp khi cập nhật vì `fastdocs/package-lock.json` gặp lỗi lockfile khi chạy `npm install`), và `mdx-book` vẫn giữ alias `"classic"` / `"notebook"` trong `BOOK_THEMES` để không làm gãy các sách mẫu cũ.

---

## 8. Tổng kết Đã đạt vs Chưa đạt & Đề xuất Ưu tiên Tiếp theo

| Mức ưu tiên | Hạng mục tồn đọng | Phạm vi | Lý do / Tác động |
| :---: | :--- | :--- | :--- |
| **P1** | Thay **43** `export *` còn lại bằng named exports tường minh | `slidekit` (**41** file), `remotion` (**3**), `mdx-book` (**4**) | Bảo toàn tree-shaking & đồng nhất tuyệt đối với quy chuẩn `remotion/video/` và `mdx-book/book/`. |
| **P1** | Xử lý **17 `@deprecated`** còn sót | `remotion/domains/` (**16**), `remotion/primitives/` (**1**) | Dọn sạch legacy Remotion-native cũ sau khi đã có 26/26 `Video*`. |
| **P2** | Bổ sung `core/tokens/` & `core/runtime/` cho `slidekit` + đổi tên 14 symbol gốc trong `slide/navigation/` sang `Slide*` | `slidekit-studio` | Đưa `core/` và tiền tố `Slide*` của `slidekit` đạt 100% đối xứng. |
| **P2** | Làm giàu nội dung cho 26 `Video*Scene`, 26 `Book*Section` & gộp 78 template TSX của `slidekit` đọc `useSlideTheme()` trực tiếp | Cả 3 Studio (`templates/`) | Nâng chất lượng trình diễn từng nhóm `opening`, `theory`, `analysis`, `practice`, `stem` về cùng đẳng cấp. |
| **P2** | Sửa/tái tạo `fastdocs/package-lock.json` để `npm install` cập nhật `vendor/mdx-books-*.tgz` mượt | `fastdocs` | Tránh phải giải nén tarball thủ công khi nâng cấp `mdx-book-studio`. |
