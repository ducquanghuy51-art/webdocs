# Kế hoạch `plan-071`: Đồng bộ `Studio Lab` 3 Mục & Xây dựng `Transitions / Animations Lab` Tất định cho `Remotion` + Nâng cấp `MDX-Book Lab`

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `remotion-studio` · `mdx-book-studio` · `slidekit-studio` · `@webdocs/studio-shell` · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-088_2026-12-20_danh-gia-khac-biet-va-dong-bo-studio-lab-ba-studio.md](../reviews/rev-088_2026-12-20_danh-gia-khac-biet-va-dong-bo-studio-lab-ba-studio.md) · [plan-070_2026-12-20_tai-chuan-hoa-kien-truc-5-ngan-components-ba-studio.md](plan-070_2026-12-20_tai-chuan-hoa-kien-truc-5-ngan-components-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-089_2026-12-20_hau-kiem-dong-bo-studio-lab-plan-071.md](../reviews/rev-089_2026-12-20_hau-kiem-dong-bo-studio-lab-plan-071.md)

---

## 1. Mục tiêu & Nguyên tắc Thiết kế

Dựa trên đánh giá [rev-088](../reviews/rev-088_2026-12-20_danh-gia-khac-biet-va-dong-bo-studio-lab-ba-studio.md), `plan-071` chuẩn hóa **`Studio Lab` thành 3 mục thật trên cả 3 studio**, đồng bộ **khung UX & metadata schema**, đồng thời **tách riêng renderer theo đúng mô hình thời gian** của từng medium:

1. **`SlideKit` (`slidekit-studio`) — Chuẩn tham chiếu:** giữ nguyên 3 Lab hiện có (`Transitions Gallery` 32 presets, `Animation Gallery` 42 presets, `MDX Deck Compiler`).
2. **`Remotion` (`remotion-studio`) — Trọng tâm nâng cấp:**
   - Xóa bỏ hành vi giả `setScreen('detail')` khi bấm `Studio Lab`.
   - Mọi transition & animation **bắt buộc thuần hàm theo frame (`t ∈ [0, 1]` tính từ `frame / durationInFrames`, tuyệt đối không dùng `setInterval` hay CSS transition trôi tự do)** để đảm bảo render MP4 tất định 100% và tôn trọng `reducedMotion`.
   - Grid thumbnail dùng preview tĩnh / scrub theo `progress` cố định (không mount hàng loạt `<Player>` gây nghẽn RAM); chỉ dùng stage sống ở khung xem chính (1–2 ô khi A/B Compare).
3. **`MDX-Book` (`mdx-book-studio`) — Phù hợp bản chất sách đọc & in A4:**
   - Không ép 42 hiệu ứng bay nhảy video vào sách in.
   - Nâng cấp thẻ cấu hình 17 dòng thành 3 Lab thật có Live Preview: **`Page Turn & Flow Lab`**, **`Reader & Print A4 Lab`**, và **`MDX Book TOC / Compiler Lab`**.

### Ma trận `Studio Lab` 3 Mục Mục tiêu

| Ngăn Lab | `slidekit-studio` (Giữ nguyên) | `remotion-studio` (Mới) | `mdx-book-studio` (Nâng cấp) |
| :--- | :--- | :--- | :--- |
| **Lab 1** | `Transitions Gallery` (32 presets) | **`Video Transitions Lab`** (16–20 presets frame-driven thuần) | **`Page Turn & Flow Lab`** (`BookPageTurner` + chuyển mục + tiến độ đọc) |
| **Lab 2** | `Animation Gallery` (42 presets) | **`Video Motion & Choreography Lab`** (24–28 presets: gom 15 wrapper `core/motion/` + entrance/emphasis/exit) | **`Reader & Print A4 Lab`** (Live Preview Web vs A4 `794px`, Paper/Sepia/Dark, cỡ chữ, lề in) |
| **Lab 3** | `MDX Deck Compiler` | **`Player & Frame Timeline Lab`** (tách riêng: frame scrubber, `StaticFrameProvider`, safe-area 4 tỷ lệ) | **`MDX Book TOC / Compiler Lab`** (duyệt cấu trúc chương/bài & kiểm tra block sách) |

---

## 2. Kế hoạch Triển khai theo 4 Giai đoạn

### Giai đoạn 1 — Mở rộng Lõi Transition & Motion Registry Tất định cho `remotion-studio` ✅
- [x] **1.1** **Mở rộng [VideoTransitionTrack.tsx](../../js-interface-packages/remotion-studio/src/lib/video/navigation/transitions/VideoTransitionTrack.tsx)** từ `3` kiểu (`fade`, `slide-up`, `scale`) lên **`20` kiểu chuyển cảnh frame-driven thuần** (giữ 100% tương thích ngược với prop `kind` cũ):
  - Nhóm cơ bản (`subtle`): `fade`, `cross-dissolve`, `blur-dissolve`, `scale`, `zoom-out`.
  - Nhóm trượt/đẩy (`directional`): `slide-up`, `slide-down`, `slide-left`, `slide-right`, `push-left`, `push-up`.
  - Nhóm che phủ (`wipe/mask`): `wipe-left`, `wipe-right`, `wipe-up`, `iris-circle`, `split-vertical`, `curtain-open`.
  - Nhóm 3D / chữ ký (`spatial`): `flip-x`, `flip-y`, `prism-shift`.
- [x] **1.2** **Tạo Motion & Transition Preset Registry** tại [motionRegistry.ts](../../js-interface-packages/remotion-studio/src/app/lab/motionRegistry.ts):
  - Gắn metadata chuẩn cho toàn bộ `20` transition presets và `15` wrapper sẵn có trong `src/lib/core/motion/` + `6` preset biên soạn thêm (`entrance` / `emphasis` / `exit` → **21** motion presets, `buildEasingCurvePath`).
- [x] **1.3** **Kiểm thử tất định (Determinism Unit Test):** thêm [transitionAndMotionRegistry.test.tsx](../../js-interface-packages/remotion-studio/tests/lib/video/transitionAndMotionRegistry.test.tsx) xác nhận 20/20 transitions ở `progress = 0, 0.5, 1` và `reducedMotion = true` không sinh `NaN`, render tất định 100%.
- **Tiêu chí xong GĐ 1:** ✅ `npx.cmd tsc --noEmit` tại `remotion-studio` **0 lỗi**, Vitest **10/10 PASS** (`transitionAndMotionRegistry.test.tsx` + `videoCatalog.test.tsx`).

### Giai đoạn 2 — Xây dựng `Studio Lab` 3 Mục Thật trong `remotion-studio` ✅
- [x] **2.1** **Tạo [VideoTransitionsLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/VideoTransitionsLab.tsx):**
  - Bộ lọc Category + Search + **A/B Compare** đồng bộ theo thanh scrub `progress (0 → 1)` / `frame`.
  - Nút Play/Pause + tốc độ **Slow-Mo (0.25x, 0.5x, 1x, 1.5x)** chạy bằng `requestAnimationFrame` ở lớp UI app.
  - Tuning panel (`durationInFrames`, `fps`, `easing`, `reducedMotion`) + đồ thị Easing SVG + nút copy **JSX `<VideoTransitionTrack />`**.
  - Grid thumbnail tĩnh tại `progress = 0.55` (không mount thêm `<Player>`).
- [x] **2.2** **Tạo [VideoAnimationsLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/VideoAnimationsLab.tsx):**
  - Bộ lọc Phase (`all` / `entrance` / `emphasis` / `exit`) + Search + **5 Sandbox đối tượng** (Typography, KaTeX Math, 3 Cards, SVG & Code, Video Beat).
  - **Build Order Timeline** mini theo `startFrame` / `durationInFrames` cho 3 layer nối tiếp + A/B Compare + copy **JSX import từ `@lib/core`**.
- [x] **2.3** **Tạo [PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx):**
  - Frame scrubber, toggle `Player` / `StaticFrameProvider`, safe-area overlay `16:9` / `9:16` / `4:5` / `1:1` và thông số export spec (`fps`, `durationInFrames`, kích thước pixel).
- [x] **2.4** **Nối vào [App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx):** thay `labItems` 1 mục giả thành **3 mục thật** (`transitions`, `animations`, `player-timeline`), thêm state `labId`, bỏ rơi về `setScreen('detail')` giả, cập nhật breadcrumb và render đúng view khi `pillar === 'lab'`.
- **Tiêu chí xong GĐ 2:** ✅ `tsc --noEmit` **0 lỗi**, Vitest **3/3 test files, 11/11 tests PASS** (`studio-shell-integration.test.tsx`, `transitionAndMotionRegistry.test.tsx`, `videoCatalog.test.tsx`).

### Giai đoạn 3 — Nâng cấp `MDX-Book Studio Lab` 3 Mục Có Live Preview Thật ✅
- [x] **3.1** **Tạo [PageTurnFlowLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/PageTurnFlowLab.tsx):**
  - Live preview lật trang & chuyển mục sách (chế độ Lật từng trang vs Cuộn liên tục), thanh tiến độ đọc, 3 kiểu chuyển trang (`paper-fade`, `slide-turn`, `instant`) và toggle `reducedMotion`.
- [x] **3.2** **Tạo [ReaderPrintA4Lab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/ReaderPrintA4Lab.tsx):**
  - Thay thế thẻ cấu hình 17 dòng bằng khung **2 cột Live Preview** đối chiếu **Web Reading** và **Print A4 (`794px`)** song song với `ThemeButtons`, `DesignButtons`, thanh trượt cỡ chữ (`13–20px`), giãn dòng (`1.3–2.1`) và lề in (`20–64px`).
- [x] **3.3** **Tạo [BookTocCompilerLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx):**
  - Hiển thị cấu trúc chương/bài từ `entries` (`book.chapters`) đang nạp và cung cấp mẫu chương MDX chuẩn có nút Copy.
- [x] **3.4** **Nối vào [BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx):** nâng `labItems` từ 1 → **3 mục thật** (`page-flow`, `reader-a4`, `toc-compiler`) và cập nhật breadcrumb tương ứng.
- **Tiêu chí xong GĐ 3:** ✅ `tsc --noEmit` **0 lỗi**, Vitest **2/2 test files, 4/4 tests PASS**.

### Giai đoạn 4 — Chuẩn hóa Khóa CI Mục 24, Kiểm định `16/16` & Hậu kiểm `rev-089` ✅
- [x] **4.1** Bổ sung **Mục 24** trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs):
  - Khóa cả 3 studio đều có **`labItems` ≥ 3 mục thật** và có nhánh render thực sự cho `pillar === 'lab'`.
  - Khóa `remotion-studio` không còn rơi về `setScreen('detail')` khi chọn `Studio Lab`, và `VideoTransitionTrack` có **`20`** (≥ 16) kiểu chuyển cảnh.
  - Khóa `mdx-book-studio` có `ReaderPrintA4Lab` (live preview A4 `794px`).
- [x] **4.2** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS** (`remotion-studio` 23/23 files · 201/201 tests, `mdx-book-studio` 5/5 files · 7/7 tests).
- [x] **4.3** Ghi báo cáo hậu kiểm [rev-089](../reviews/rev-089_2026-12-20_hau-kiem-dong-bo-studio-lab-plan-071.md), đánh dấu `[x]` toàn bộ `plan-071` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Rủi ro & Biện pháp Kiểm soát

- **Tính tất định Remotion:** Không dùng `setInterval` hoặc CSS transition tự chạy trong `src/lib/`; mọi preview thời gian chỉ nằm ở lớp UI `src/app/lab/` và truyền `progress` / `frame` tường minh xuống component thuần.
- **Hiệu năng trình duyệt:** Không mount nhiều `<Player>` Remotion trên lưới thẻ preset; lưới dùng card preview SVG/DOM tĩnh theo `progress = 0.45` hoặc hover scrub.
- **Không phá vỡ API cũ:** Giữ nguyên toàn bộ export và type hiện tại của `VideoTransitionTrack` (`'fade' | 'slide-up' | 'scale'` là tập con hợp lệ) và các wrapper `src/lib/core/motion/`.
- **Git:** không commit, không push.
