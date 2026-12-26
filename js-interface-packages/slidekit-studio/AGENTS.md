# AGENTS.md — Quy chuẩn Kiến trúc Thư viện SlideKit

Tài liệu này định nghĩa các nguyên tắc kiến trúc **bắt buộc** cho mọi kỹ sư và AI Agent khi bảo trì hoặc mở rộng thư viện `src/lib/`. Mọi đóng góp mới phải tuân thủ nghiêm ngặt ranh giới tách biệt giữa **Thư viện Slide (`src/lib/`)** và **Ứng dụng Catalog (`src/app/`)**.

---

## 1. Triết lý Thiết kế Cốt lõi (Theme-Adaptive Templates)

Thư viện được tổ chức theo cấu trúc **28 mục đích slide (`purpose`) thuộc 5 nhóm**, mỗi mục đích là **1 component thuần duy nhất (`Slide<Name>Template.tsx`)**:

```text
Mục đích Slide (5 nhóm · 28 purpose)  ──▶  Slide<Name>Template.tsx  ──▶  4 CanonicalThemeId
```

### Quy tắc bất biến: Tách biệt Nội dung và Token Theme

- **Không nhân bản 3 file style** (`academic-editorial/`, `obsidian-kinetic/`, `blueprint-studio/`) cho cùng một mục đích slide.
- Mỗi `purpose` là **1 component thuần duy nhất** (`Slide<Name>Template.tsx`) đọc theme hiện hoạt từ `useSlideTheme()` và CSS custom properties `--theme-*` (`themeCssVars(theme)` từ `@webdocs/scene-renderer/theme`, nguồn màu và phông duy nhất), tương thích đồng bộ cả **4 `CanonicalThemeId`**: `editorial`, `modern`, `blueprint`, `chalkboard`.
- **Lợi ích kiến trúc:** Loại bỏ trùng lặp mã nguồn giữa các biến thể style, dễ dàng thêm mục đích mới và đồng bộ 100% với `remotion-studio` (`Video*Scene`) và `mdx-book-studio` (`Book*Section`).

---

## 2. Hợp đồng Sân khấu (Stage Contract)

Mọi slide component trong `src/lib/slide/templates/` đều phải tuân thủ 2 ràng buộc kỹ thuật sau:

### 2.1. Khung hình cố định `1280×720` (`16:9`)

- Sân khấu `SlideStage` luôn render bề mặt gốc cố định `width: 1280px` và `height: 720px`, sau đó dùng `ResizeObserver` để áp dụng `transform: scale(Math.min(w / 1280, h / 720))`.
- Do đó, mọi slide component:
  - Phải chiếm toàn bộ sân khấu (`w-full h-full relative overflow-hidden`).
  - Phải thiết kế kích thước chữ, padding, gap, và chiều rộng cột theo **đơn vị cố định tối ưu cho `1280×720`** (không dùng breakpoint `sm:` / `md:` / `lg:` để đổi layout bên trong slide).
  - Phải đảm bảo nội dung không tràn hoặc bị cắt ở khổ `1280×720` với dữ liệu độ dài chuẩn.

### 2.2. Độc lập & Tương thích sẵn với Next.js App Router

- Mọi tệp trong `src/lib/` có sử dụng React hooks (`useState`, `useEffect`, `useContext`, ...) hoặc `motion/react` **bắt buộc** khai báo `'use client';` ở dòng đầu tiên.
- **Cấm tuyệt đối** mọi lệnh `import` từ `src/app/` vào bên trong `src/lib/`. Thư mục `src/lib/` phải có thể copy nguyên vẹn sang dự án Next.js App Router khác và chạy ngay mà không cần chỉnh sửa.
- Không dùng API phía Node.js (`fs`, `path`, `process.cwd`) bên trong các UI component để đảm bảo chạy mượt hoàn toàn phía trình duyệt (React 19 Client Components).

---

## 3. Quy ước Đặt tên & Cấu trúc Thư mục Ổn định

```text
slidekit-studio/
  docs/                         # Tài liệu thiết kế & hướng dẫn nội bộ
  scripts/                      # run-tests.mjs, verify-lib.mjs
  examples/                     # Dữ liệu bài giảng mẫu & live-deck compute/mdx
  tests/                        # Toàn bộ unit/contract tests tập trung
  src/
    app/                        # Ứng dụng Catalog & Live Deck Demo (tách khỏi thư viện)
    lib/                        # 6 ngăn chuẩn hóa đồng bộ với js-interface-packages
      core/                     # Stage, Deck, StepContext, Transitions, Animations, Types
      layouts/                  # Re-export các layout trình chiếu thuần túy & layout chrome primitives
      primitives/               # typography, surfaces, overlays, diagrams, code, media, effects, animation, signatures, shared
      domains/                  # Wrapper trực quan theo miền (math, physics, chemistry, charts, code)
      compute/                  # Compute adapters kết nối js-compute-packages
      slide/                    # Ngăn đặc thù Slide (4 tiểu-ngăn phân nhóm sâu: stage, navigation, compiler, templates)
        stage/                  # shell/ (SlideDeck), view/ (SlideStage), flow/ (SlideFlowContainer)
        navigation/             # transitions/, overlays/, controls/, progress/, search/
        compiler/               # parser/, assets/, cli/
        templates/              # 28 Slide*Template + 5 nhóm (opening, theory, analysis, practice, stem), shared/, registry.ts
        index.ts                # Public API của ngăn slide
      index.ts                  # Public API duy nhất của thư viện
```

### Quy tắc đặt tên chuẩn

| Thành phần | Quy ước | Ví dụ hợp lệ |
| :--- | :--- | :--- |
| Thư mục nhóm (`group`) | 5 nhóm chuẩn | `opening`, `theory`, `analysis`, `practice`, `stem` |
| Thư mục mục đích (`purpose`) | `kebab-case` | `lesson-intro`, `concept-definition`, `split-comparison`, `step-derivation`, `summary-checklist` |
| Tên React Component | `Slide[PurposePascal]Template` | `SlideLessonIntroTemplate`, `SlideConceptDefinitionTemplate` |
| Theme chuẩn (`CanonicalThemeId`) | 4 theme đồng bộ | `editorial`, `modern`, `blueprint`, `chalkboard` |
| Hồ sơ template | `slide<PurposePascal>Profile` | Khai cạnh component theo `TemplateProfile`; Catalog lấy dữ liệu mẫu từ `samples`, mã nhúng từ `docs` |

---

## 4. Quy trình Thêm Slide Component Mới (Checklist cho AI Agent)

Khi được yêu cầu bổ sung một slide mới, thực hiện lần lượt đúng **4 bước** sau:

- [ ] **Bước 1 — Xác định đúng vị trí thư mục:**
  Tạo thư mục `src/lib/slide/templates/<group>/<purpose>/` kèm `meta.ts`, `index.ts` và `Slide<PurposePascal>Template.tsx`.

- [ ] **Bước 2 — Xây dựng Component chuẩn Stage Contract & Theme Tokens:**
  - Đặt `'use client';` ở dòng 1.
  - Định nghĩa `interface Slide<PurposePascal>TemplateProps` rõ ràng với TypeScript strict (kèm `readonly theme?: CanonicalThemeId`).
  - Đọc `useSlideTheme(props.theme)`, bọc slide trong `SlideThemeProvider` và áp dụng `themeCssVars(theme)` cùng CSS custom properties `var(--theme-*)` để hỗ trợ cả 4 theme chuẩn (`editorial`, `modern`, `blueprint`, `chalkboard`).
  - Thiết kế chính xác cho khung `1280×720` (`w-full h-full`), sử dụng `motion/react` và tôn trọng `useReducedMotion()`.
  - Kèm `profile.ts` (`TemplateProfile` 9 phần, `buildSlide<PurposePascal>Mdx/Jsx`), `samples.ts` (ba mẫu) và dựng component bằng `defineSlideTemplate`; xem `docs/guide/lam-template-theo-mau-vang.md`.
  - Kiểm tra chắc chắn không có bất kỳ import nào trỏ tới `src/app/`.

- [ ] **Bước 3 — Export & Đăng ký vào `registry.ts`:**
  - Export component và types tại `src/lib/slide/templates/<group>/<purpose>/index.ts` và `src/lib/slide/templates/<group>/index.ts`.
  - Đăng ký metadata vào `src/lib/slide/templates/<group>/<purpose>/meta.ts`.
  - Đăng ký vào `SLIDE_TEMPLATE_REGISTRY` và `SLIDE_REGISTRY` trong `src/lib/slide/templates/registry.ts`.
  - Re-export ra `src/lib/slide/index.ts` và `src/lib/index.ts`.

- [ ] **Bước 4 — Khai báo trong MDX Mapping:**
  - Import và ánh xạ component mới vào đối tượng `slideMdxComponents` trong `src/lib/slide/compiler/assets/mdx-components.tsx` để tác giả có thể gọi trực tiếp `<NewSlideComponent ... />` trong tệp `.mdx`.

---

## 5. Quy tắc Hiển thị & Tách biệt Mã nguồn Dựng Slide

Khi hiển thị toàn bộ mã nguồn để dựng slide (trong Catalog, Live Deck Demo hoặc `CodeSnippetPanel`), **bắt buộc tách biệt rõ ràng 3 lớp mã**:

1. **Mã `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`):** Chỉ chứa phần tính toán thuần túy (khởi tạo hàm/hình/đồ thị/số liệu, tính tích phân/đạo hàm/giải thuật, dựng `SceneIR`), không trộn JSX hoặc CSS.
2. **Mã `js-interface-packages` (`@slide-kit` / `Slidekit-Studio`):** Chỉ chứa phần lắp ghép component React (`LessonIntroEditorial`, `FunctionAnalysisEditorial`, `FastSceneInteractive`, ...) và truyền props vào sân khấu `1280×720`.
3. **Mã MDX (`*.mdx`):** Chỉ chứa tài liệu trình chiếu khai báo nội dung slide phân tách bằng `---` và gọi các component đã ánh xạ trong `slideMdxComponents`.
