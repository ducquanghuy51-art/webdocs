# Báo cáo Đánh giá `rev-088`: Sự khác biệt ở `Studio Lab` giữa 3 Studio & Lộ trình Đồng bộ (Trọng tâm: Remotion Transitions & Animations)

- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `slidekit-studio` · `remotion-studio` · `mdx-book-studio` · `@webdocs/studio-shell`
- **Tiền nhiệm (Trước đó):** [rev-087_2026-12-20_hau-kiem-tai-chuan-hoa-5-ngan-plan-070.md](rev-087_2026-12-20_hau-kiem-tai-chuan-hoa-5-ngan-plan-070.md)
- **Kế nhiệm (Tiếp theo):** [plan-071_2026-12-20_dong-bo-studio-lab-va-motion-lab-ba-studio.md](../plans/plan-071_2026-12-20_dong-bo-studio-lab-va-motion-lab-ba-studio.md)

---

## 1. Bức tranh Thực tế: `Studio Lab` ở 3 Studio đang ở 3 đẳng cấp khác nhau

| Tiêu chí | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` |
| :--- | :--- | :--- | :--- |
| **Số mục `labItems` trên Sidebar** | **3 mục thật** (`transitions`, `animations`, `mdx-compiler`) | **1 mục giả** (`player-timeline`) | **1 mục đơn giản** (`reader-a4`) |
| **Tệp điều phối chính** | [CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx#L539-L545) & [L1087-L1093](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx#L1087-L1093) | [App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx#L304-L306) & [L526-L527](../../js-interface-packages/remotion-studio/src/App.tsx#L526-L527) | [BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx#L1158-L1175) & [L1209-L1210](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx#L1209-L1210) |
| **Giao diện thực sự render khi bấm `Studio Lab`** | 1. **[TransitionGalleryStudio](../../js-interface-packages/slidekit-studio/src/app/components/TransitionGallery/TransitionGalleryStudio.tsx)**: **32 preset** Transition Engine v2, A/B Compare, Slow-Mo (0.25x–1.5x), 5 cặp slide, đồ thị Easing SVG, Tuning Panel, Export MDX/JSX/JSON.<br>2. **[AnimationGalleryStudio](../../js-interface-packages/slidekit-studio/src/app/components/AnimationGallery/AnimationGalleryStudio.tsx)**: **42 preset** Object Animation v2, 5 sandbox đối tượng (Typography, KaTeX, 3 Cards, SVG & Code, Full Slide), Build Order Timeline (`<AnimationSequence />`), A/B Compare, Export 4 định dạng.<br>3. **`MdxCompilerLab`**: trình biên dịch MDX → Deck trực tiếp. | **Chưa có view `Studio Lab` riêng.** Khi chọn `pillar === 'lab'`, code chỉ gọi `setScreen('detail')` nên rơi thẳng vào `FocusStageView` của item đang chọn trước đó — chỉ đổi chữ trên sidebar (`Player & Frame Timeline Lab`) và breadcrumb (`Studio Lab / Player & Timeline`). | Chỉ có **1 thẻ cấu hình 17 dòng** gồm 2 hàng nút bấm (`ThemeButtons`: Paper/Sepia/Dark và `DesignButtons`). **Chưa có live preview** trang sách, phân trang hay bản in A4 bên trong Lab. |
| **Nền tảng `transitions` / `animations` sẵn có trong `src/lib/`** | Rất đầy đủ: `core/transitions/` (5 nhóm preset: `magic-move`, `mechanical`, `signature`, `spatial-3d`, `subtle`), `core/animation/` (5 nhóm preset: `entrance`, `emphasis`, `exit`, `motion-paths`, `signature`), `slide/navigation/transitions/` (`SlideTransitionStageRenderer`, `SlideSplitPanelTransition`, `SlideMorphElement`). | **Đã có sẵn lõi nhưng chưa có Lab / Preset Registry:**<br>• `src/lib/core/motion/` có **15 React wrappers** (`Fade`, `SpringSlide`, `ClipWipe`, `ArcMotion`, `BlurFocusReveal`, `FlipCard3D`, `MaskedRise`, `PrismSplitReveal`, `ScalePop`, `EmphasisImpulse`, `MorphContainer`, `MotionChoreography`, `StaggerGroup`, `StrokeDraw`, `SvgMotionGroup`).<br>• `src/lib/core/timeline/` có `motionMath.ts`, `remotionBridge.ts`, `useMotionProgress.ts`.<br>• `src/lib/video/navigation/transitions/` mới chỉ có [VideoTransitionTrack.tsx](../../js-interface-packages/remotion-studio/src/lib/video/navigation/transitions/VideoTransitionTrack.tsx) hỗ trợ **3 kiểu** (`fade`, `slide-up`, `scale`). | Khác bản chất: **sách tĩnh/cuộn** nên không có timeline frame. `src/lib/book/navigation/transitions/` gồm `book-page-turner.tsx`, `book-paging.ts`, `book-resume.ts`, `book-sections.ts` (chuyển trang/mục sách & đọc tiếp). |
| **Mức độ hoàn thiện thực tế** | **9.5 / 10** (Motion Director Workbench hoàn chỉnh) | **1.5 / 10** (chỉ là placeholder trỏ sang `detail`) | **2.5 / 10** (chỉ có 2 nút chỉnh màu giấy) |

---

## 2. Giải thích Bản chất: Vì sao 3 `Studio Lab` lại khác nhau sâu như vậy?

1. **Khác nhau về mô hình thời gian (Time Model):**
   - **`SlideKit`** chạy theo **sự kiện rời rạc (`step` / `slideIndex`)** + CSS/WAAPI (`durationMs`, `easing` cubic-bezier, `auto-loop`).
   - **`Remotion`** chạy theo **frame tất định (`frame` / `fps` / `durationInFrames`)** — mọi chuyển động bắt buộc là hàm thuần `f(frame, fps, config)` để render ra MP4 giống hệt từng pixel mỗi lần xuất file. Không được dùng `setInterval` hay CSS transition trôi tự do.
   - **`MDX-Book`** là **văn bản cuộn / in ấn A4 (`scroll` / `print`)** — trọng tâm là trải nghiệm đọc, lật trang, mục lục, cỡ chữ, chế độ in PDF chứ không phải diễn hoạt keyframe.
2. **Độ trễ phát triển lịch sử:**
   - `SlideKit` được đầu tư sớm **Transition Engine v2 (32 presets)** và **Animation Engine v2 (42 presets)** để thi đấu trực tiếp với Keynote / PowerPoint.
   - `Remotion` đã viết sẵn 15 component chuyển động trong `src/lib/core/motion/`, nhưng **chưa có preset registry thống nhất**, **chưa có `VideoTransitionTrack` đa kiểu**, và **chưa dựng UI Lab riêng** trong `App.tsx`.
   - `MDX-Book` chỉ mới gắn vỏ `StudioShellLayout` để đồng bộ sidebar nên `Studio Lab` còn sơ khai.

---

## 3. 5 Thách thức lớn khi Đồng bộ `Studio Lab` giữa 3 App

1. **Thách thức #1 — Không thể ép 100% cùng một engine chạy thời gian (CSS vs Deterministic Frame):**
   - Copy nguyên `TransitionGalleryStudio` của SlideKit (dùng `window.setInterval` + CSS animation) sang Remotion sẽ **phá vỡ tính tất định (determinism)** khi render video MP4.
   - *Cách giải đúng:* **Đồng bộ hóa mô hình dữ liệu & giao diện (Contract + UX)**, còn **lõi tính toán `t ∈ [0, 1]`** phải tách 2 driver: SlideKit dùng `easing(elapsedMs / durationMs)`, Remotion dùng `spring()/interpolate(frame, [0, durationInFrames])`.
2. **Thách thức #2 — Ép MDX-Book có `Animation Gallery` là sai bản chất sản phẩm:**
   - Sách in A4 không cần 42 hiệu ứng bay nhảy `kinetic-word-blur` hay `cube-rotate`.
   - *Cách giải đúng:* **Đồng bộ khung `Studio Lab` 3 ngăn (2 ngăn Motion cho media động + 1 ngăn Medium-specific Lab)**, nhưng tại `MDX-Book`, ngăn 1–2 nên là **Page Transitions / Reading Flow** (`BookPageTurner`, scroll reveal tinh tế, đọc tiếp) và **Reader & Print A4 Lab** thật (có live preview A4 + margin + font scale + header/footer in).
3. **Thách thức #3 — Khác biệt ngôn ngữ xuất mã (Code Export):**
   - SlideKit xuất `MDX Frontmatter` (`transition: cube-rotate`), Remotion phải xuất JSX Remotion (`<TransitionSeries>` / `<VideoTransitionTrack kind="..." durationInFrames={...} />` + `springConfig`), MDX-Book xuất cấu hình sách/CSS print.
4. **Thách thức #4 — Remotion đang thiếu Preset Registry & số lượng preset chuyển cảnh còn quá mỏng (`3` vs `32`):**
   - `VideoTransitionTrack.tsx` hiện chỉ có `'fade' | 'slide-up' | 'scale'`, trong khi `src/lib/core/motion/` có 15 component rời rạc chưa gắn metadata (`category`, `phase`, `defaultDurationInFrames`, `target`, `preview`).
5. **Thách thức #5 — Rủi ro nặng bundle & `reducedMotion`:**
   - Nạp cùng lúc nhiều `<Player>` Remotion (A/B Compare + Grid thumbnail) rất dễ ngốn CPU/RAM nếu không dùng **`StaticFrameProvider` / scrubbing theo frame** cho thẻ lưới và chỉ chạy `<Player>` sống ở Stage chính (1–2 ô).

---

## 4. Đề xuất Kiến trúc Đồng bộ `Studio Lab` (Phương án Khuyến nghị)

### 4.1. Chuẩn hóa Cấu trúc 3 Tab `Studio Lab` (Giống khung UX `SlideKit`)

| Vị trí trong `Studio Lab` | `slidekit-studio` | `remotion-studio` (**Đề xuất nâng cấp**) | `mdx-book-studio` (**Đề xuất nâng cấp**) |
| :--- | :--- | :--- | :--- |
| **Lab 1: Transitions** | `Transitions Gallery` (**32 presets** — đã có) | **`Video Transitions Lab`** (nâng cấp `VideoTransitionTrack` từ 3 → **16–24 presets** frame-driven thuần: Fade, Slide, Push, Wipe, Iris/Mask, Zoom, Blur, Flip 3D, Prism/Split, Curtain… + A/B Compare + Slow-Mo + Export JSX) | **`Page Turn & Flow Lab`** (Live preview `BookPageTurner` + các kiểu chuyển mục/lật trang sách + tiến độ đọc) |
| **Lab 2: Animations** | `Animation Gallery` (**42 presets** — đã có) | **`Video Motion & Choreography Lab`** (đóng gói **15 component sẵn có** trong `core/motion/` + thêm preset entrance/emphasis/exit → **24–32 presets** frame-driven + 5 sandbox Typography/KaTeX/Cards/SVG/Scene + Build Order bằng `<Sequence>` timeline + Export JSX) | **`Reader & Print A4 Lab`** (Live preview 2 cột Web vs **A4 794px**, Paper/Sepia/Dark, cỡ chữ, lề in, ngắt trang) |
| **Lab 3: Compiler / Studio Tool** | `MDX Deck Compiler` (đã có) | **`Player & Frame Timeline Lab`** (tách riêng đúng vai trò: scrubber frame, `StaticFrameProvider`, safe-area 16:9 / 9:16 / 4:5 / 1:1, export spec) | **`MDX Book Compiler / TOC Lab`** (xem trước cấu trúc chương/bài MDX & validate block sách) |

### 4.2. Kiến trúc Chia sẻ An toàn (Không phá tính tất định của Remotion)
- **Tạo schema metadata dùng chung (ví dụ `motionCatalog` trong `@webdocs/studio-shell` hoặc gói nhỏ riêng):** `id`, `name`, `labelVi`, `category`, `phase` (`entrance` / `emphasis` / `exit` / `transition`), `origin`, `style`, `easingName` / `bezier`, `defaultDurationMs`, `defaultDurationInFrames(fps)`, `target`.
- **Giao diện vỏ Lab thống nhất trong `@webdocs/studio-shell`:** dùng chung khung `FilterBar` + `StageLab` (A/B Compare, Slow-Mo, Auto-Loop/Play) + `Inspector 3 tab` (`Library` / `Tuning` / `Export`).
- **Tách riêng Renderer theo từng medium:**
  - `SlideKit`: CSS/WAAPI runtime hiện có (giữ nguyên 100%).
  - `Remotion`: hàm thuần **frame-driven** (dựa trên `progress ∈ [0, 1]` tính từ `frame / durationInFrames` + `cubicBezier` / `spring`), tuân thủ tuyệt đối `reducedMotion`.

---

## 5. Khuyến nghị Hành động Tiếp theo

Nếu chủ dự án đồng ý hướng này, tôi đề xuất lập **`plan-071`** theo 4 giai đoạn gọn:
1. **GĐ 1 — Lõi Motion Registry & Mở rộng `VideoTransitionTrack` ở `remotion-studio`:** gom 15 wrapper `core/motion/` + mở rộng `VideoTransitionTrack` từ 3 → 16–20 kiểu chuyển cảnh frame-driven thuần (kèm unit test tất định).
2. **GĐ 2 — Xây `VideoTransitionsLab` & `VideoAnimationsLab` trong `remotion-studio`:** thay thế hành vi rơi về `detail` giả hiện tại; tích hợp A/B Compare, 5 sandbox đối tượng, `<Sequence>` Build Order Timeline, Tuning Panel & Export JSX.
3. **GĐ 3 — Nâng cấp `MDX-Book Studio Lab` (`Reader & Print A4 Lab` có live preview thật + `Page Turn & Flow Lab`):** bỏ thẻ 17 dòng sơ khai.
4. **GĐ 4 — Chuẩn hóa vỏ `Studio Lab` 3 mục trên cả 3 studio + CI kiểm định & ảnh chụp thực tế `1440×900`.**
