# Danh mục Chi tiết & Bảng So sánh 6 Ngăn Component trong `js-interface-packages` (`rev-015`)

- **Ngày:** 2026-12-15
- **Phạm vi:** 5 gói `js-interface-packages` (`@webdocs/scene-renderer`, `@webdocs/domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`) và kết nối tới 12 gói `js-compute-packages`
- **Tiền nhiệm (Trước đó):** [rev-014](rev-014_2026-12-15_tai-danh-gia-component-va-tich-hop-js-compute-sau-plan-023.md)
- **Kế nhiệm (Tiếp theo):** [plan-024](../plans/plan-024_2026-12-15_chuan-hoa-triet-de-thanh-phan-tich-hop-js-compute-trong-js-interface-packages.md) · [plan-025](../plans/plan-025_2026-12-15_chuan-hoa-triet-de-ngan-core-js-interface-packages.md) · [plan-026](../plans/plan-026_2026-12-15_chuan-hoa-triet-de-ngan-layouts-js-interface-packages.md) · [plan-027](../plans/plan-027_2026-12-15_chuan-hoa-triet-de-ngan-primitives-js-interface-packages.md) · [plan-028](../plans/plan-028_2026-12-15_chuan-hoa-triet-de-ngan-domains-js-interface-packages.md) · [plan-029](../plans/plan-029_2026-12-15_chuan-hoa-triet-de-ngan-compute-js-interface-packages.md) · [plan-030](../plans/plan-030_2026-12-15_chuan-hoa-triet-de-ngan-slide-video-book-js-interface-packages.md)

> Tài liệu này lập danh mục chi tiết từng ngăn (`core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, `slide/ | video/ | book/`) và thành phần tích hợp `js-compute-packages` của toàn bộ `js-interface-packages` dưới dạng bảng so sánh đối xứng.

---

## 1. Danh mục Component Tích hợp `js-compute` của `js-interface`

### 1A. Hai gói lõi dùng chung (`@webdocs/scene-renderer` & `@webdocs/domain-visuals`)

| Gói lõi | Số file `src/` | Thành phần / API chính | Vai trò trong hệ thống |
| --- | :---: | --- | --- |
| **`@webdocs/scene-renderer`** | **9** | `UnifiedSceneView`, `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage`, `hitTestUnifiedScene`, `latex-overlay.ts`, `playback.ts`, `theme-bridge.ts`, `viewport.ts`, `types.ts` | Render `SceneIR` thống nhất (SVG + DOM LaTeX overlay + playback bước dựng hình), map theme, hit-test tương tác, và error boundary dùng chung. |
| **`@webdocs/domain-visuals`** | **10** | 26 component hiển thị theo miền (`math/`, `physics/`, `chemistry/`, `charts/`, `code/`), `COMPUTE_VISUAL_CONTRACT`, `DOMAIN_VISUAL_SCHEMAS`, `validateDomainVisualData`, 15 hàm `adapt*ToProps` (`adapters/index.ts`), `math-label.tsx`, `theme.ts` | Bộ hiển thị đối tượng khoa học chuẩn hóa đa phương tiện, schema kiểm tra payload build-time, và 15 adapter chuyển đổi trực tiếp từ `js-compute-packages`. |

### 1B. Bảng so sánh thành phần tích hợp `js-compute` trên 3 Studio

| Tiêu chí / Component | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` |
| --- | --- | --- | --- |
| **Component hiển thị `SceneIR` chuẩn** | `FastSceneView` *(alias từ `FastSceneInteractive` → `UnifiedSceneView`)* | `FastSceneView` *(alias từ `SceneIRCanvas` `@deprecated` → `UnifiedSceneView`)* | `FastSceneView` *(dùng `UnifiedSceneView` cho cả bản tương tác & bản in khi có `SceneIR`)* |
| **Biến thể render `SceneIR` phụ** | `FastSceneSvg` (`UnifiedSceneView`), `FastSceneCanvas` (`fastcalc/canvas` / `fast*/canvas`) | — *(dùng thống nhất `FastSceneView` / `SceneIRCanvas`)* | Fallback SVG tĩnh khi không có `SceneIR` |
| **Error Boundary cho `compute/`** | `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` *(từ `@webdocs/scene-renderer`)* | `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` *(từ `@webdocs/scene-renderer`)* | `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` *(từ `@webdocs/scene-renderer`)* |
| **Hiển thị bảng `faststats`** | `FastTableView` (`DataTableBlock`) | Dùng `DataTable` / `Domain*` | Render qua `DomainFigureView` / `Table` block |
| **Hiển thị đối tượng miền (26/26)** | 26 `Slide*` wrapper (`src/lib/domains/`) | 26 `Domain*` wrapper (`src/lib/domains/domainVisuals.tsx`) | `DomainFigureView` điều phối 26 `View` (`src/lib/domains/domain-figure-view.tsx`) |
| **15 `adapt*ToProps` dùng chung** | Re-export ở `src/lib/compute/index.ts` + gom thành `SLIDE_DOMAIN_ADAPTERS` & `buildSlideDomainProps` | Re-export từ `@webdocs/domain-visuals/adapters` trong `src/lib/compute/jsCompute.tsx` | Re-export ở `src/compiler/index.ts` + gọi trực tiếp qua `runFastDomainFigure` |
| **Độ phủ 12 gói `fast*` (`compute/`/`compiler/`)** | **12/12** (`adapters.ts`) | **12/12** (`jsCompute.tsx`) | **12/12** (`src/compiler/run-figure.ts`) |
| **Độ phủ 12 gói `fast*` (`examples/`)** | **12/12** (11 thư mục live-deck mẫu) | **12/12** (Toán, 4 Lý, 4 Hóa) | **12/12** (`examples/books/fast-compute-showcase` & sách mẫu) |

### 1C. Giải thích Sự Lệch pha trên 3 Studio & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha trong Bảng 1B

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. Thời điểm thực thi (`Client` vs `Build-time`)** | `slidekit` & `remotion` gọi `fast*` ở client runtime; `mdx-book` chạy `fast*` lúc biên dịch Node trong `src/compiler/run-figure.ts` rồi nhúng JSON `SceneIR`/props tĩnh vào sách. | **Có chủ đích** *(do yêu cầu đọc tĩnh, bảo mật DRM và tốc độ lật trang của sách)*. | **Giữ nguyên** nơi chạy, nhưng dùng chung một hợp đồng dữ liệu đầu vào/đầu ra. |
| **2. Biến thể component hiển thị `SceneIR`** | `slidekit` có tới 4 component (`FastSceneInteractive`, `FastSceneSvg`, `FastSceneCanvas`, `FastTableView`); `remotion` & `mdx-book` chỉ có 1 (`FastSceneView`). | **Lệch pha bán chủ đích** *(Slide cần thêm chế độ Canvas cho đồ thị nặng, nhưng tên tách rời gây phân mảnh)*. | **Gom về 1 điểm vào `<FastSceneView />`** nhận prop `mode?: 'interactive' \| 'svg' \| 'canvas'` (giữ các tên cũ làm alias tương thích). |
| **3. Cách gọi 26 đối tượng miền** | `slidekit` (`Slide*`) & `remotion` (`Domain*`) xuất 26 React wrapper; `mdx-book` dùng 1 dispatcher `DomainFigureView` nhận `DomainFigureBlock` JSON. | **Có chủ đích ở cú pháp gọi** *(MDX sách cần serialize thành JSON block, Slide/Video viết trực tiếp JSX)*. | **Giữ khác nhau ở vỏ gọi**, nhưng bắt buộc dùng chung 1 payload schema (`DOMAIN_VISUAL_SCHEMAS`) và 15 `adapt*ToProps`. |
| **4. Đặt tên & viết lặp cầu nối `fast*`** | `slidekit` đặt `computeFast*`; `remotion` đặt `fromFast*` (`@deprecated` 5 hàm); `mdx-book` đặt `runFastFigure` / `runFastDomainFigure`. | **Lệch pha kỹ thuật cần chuẩn hóa** *(tạo cảm giác 3 hệ API khác nhau dù cùng gọi 12 gói `js-compute-packages`)*. | **Chuẩn hóa về 1 đường ống dùng chung** (xem mô hình dưới đây). |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao (*Mô hình 1 Đường ống — 3 Vỏ Phương tiện*)

1. **Tập trung tầng cầu nối 12 gói `fast*` về gói lõi dùng chung:**
   - Thay vì mỗi Studio tự viết lại hàm dựng scene/props mẫu (`computeFast*` ở `slidekit`, `fromFast*` ở `remotion`, `switch (engine)` ở `mdx-book`), đưa toàn bộ bộ chuyển đổi thuần (pure builders + 15 `adapt*ToProps`) về `@webdocs/domain-visuals/adapters` (hoặc `@webdocs/compute-bridge`).
   - 3 Studio chỉ giữ **lớp mỏng** quyết định *thời điểm chạy* (runtime vs compiler) và *theme phương tiện* (`slidekit-*`, `remotion-*`, `book-*`).
2. **Quy về đúng 3 Component Chuẩn thống nhất ở cả 3 Studio:**
   - `<FastSceneView />`: 1 cửa vào duy nhất cho `SceneIR` (hỗ trợ `mode="interactive" | "svg" | "canvas"` ở Slide, `frame/progress` ở Video, `static/print` ở Book).
   - `<Slide* />` / `<Domain* />` / `<DomainFigureView />`: dùng chung 1 bộ props chuẩn từ `DOMAIN_VISUAL_SCHEMAS`.
   - `<FastComputeErrorBox />`: 1 giao diện báo lỗi duy nhất từ `@webdocs/scene-renderer`.
3. **Thống nhất khuôn dữ liệu `ComputeResultEnvelope`:**
   - Quy chuẩn kết quả của mọi bài toán `*.compute.ts` về cùng một cấu trúc `{ engine, scene?, domainBlock?, metrics, svg? }`. Khi đó, **cùng một file logic `*.compute.ts`** có thể đưa thẳng vào Slide (`slidekit`), Video (`remotion`), hoặc Sách (`mdx-book`) mà không cần viết lại adapter riêng.
4. **Siết `COMPUTE_VISUAL_CONTRACT` v2 trong `scripts/verify-interface-symmetry.mjs`:**
   - Bổ sung kiểm tra: (i) không còn sử dụng hàm `@deprecated` (`fromFast*` cũ, `SceneIRCanvas`, `stem-geometry.ts`) trong `examples/`, và (ii) mọi `compute/`/`compiler/` đều trả/nhận đúng chuẩn `ComputeResultEnvelope` & 15 `adapt*ToProps`.

### 1D. Phản biện Kiến trúc Sâu & Yêu cầu Chuẩn hóa Triệt để cho Thành phần Tích hợp `js-compute`

> Mục này ghi nhận thẳng thắn **6 bất cập thực chất** của Bảng 1B để làm đầu vào trực tiếp cho kế hoạch chuẩn hóa triệt để sau này (không giữ alias chắp vá).

#### 1. Component hiển thị `SceneIR` chuẩn — Xóa bỏ hoàn toàn cơ chế Alias
- **Bất cập hiện tại:** `slidekit-studio` đang dùng `FastSceneInteractive as FastSceneView`, còn `remotion-studio` dùng `const FastSceneView = SceneIRCanvas`. Cách làm alias này chỉ che mắt công cụ kiểm tra, còn bên trong mã nguồn vẫn tồn tại hai tên gọi khác nhau (`FastSceneInteractive` và `SceneIRCanvas`).
- **Yêu cầu chuẩn hóa:** Đổi tên trực tiếp tệp và component gốc thành **`FastSceneView.tsx` (`export function FastSceneView`)** trên cả 3 Studio; xóa sạch tên cũ (`FastSceneInteractive`, `SceneIRCanvas`) và mọi alias chuyển tiếp sau khi cập nhật caller.

#### 2. Có cần hay không cần Biến thể `SceneIR` phụ (`FastSceneSvg`, `FastSceneCanvas`)?
- **`FastSceneSvg` → KHÔNG CẦN:** Bản chất `UnifiedSceneView` đã render bằng SVG + DOM LaTeX overlay. Khi truyền `<FastSceneView interactive={false} />`, kết quả tương đương 100% với `FastSceneSvg`. Việc tách thêm `FastSceneSvg` gây dư thừa API.
- **`FastSceneCanvas` → KHÔNG CẦN làm component ngang hàng:** >95% hình vẽ học thuật (hình học, bảng biến thiên, mạch điện, phân tử) cần SVG sắc nét ở mọi độ phóng đại và hỗ trợ KaTeX overlay. Trường hợp duy nhất cần `<canvas>` (đồ thị mật độ điểm cực lớn ở Slide) chỉ nên là một tùy chọn **`renderer?: 'svg' | 'canvas'`** (mặc định `'svg'`) bên trong `<FastSceneView />`, hoặc bỏ hẳn khỏi bộ API công khai nếu chưa thực sự dùng.
- **Kết luận:** **0 biến thể `SceneIR` phụ** — cả 3 Studio chỉ công bố duy nhất `<FastSceneView />`.

#### 3. Hiển thị bảng `faststats` — Thiếu chuẩn hóa tên gọi & component phụ trách
- **Bất cập hiện tại:** Tên và component phụ trách hoàn toàn lộn xộn: `slidekit` đặt `FastTableView` (dựa trên `DataTableBlock`); `remotion` không có `FastTableView`, dùng lẫn lộn `DataTable` (trong `domains/charts/`) với `DomainTraceTable`; `mdx-book` dùng khối `Table` của MDX.
- **Yêu cầu chuẩn hóa:** Chuẩn hóa **1 component duy nhất mang tên `FastTableView`** (đọc 1 schema thống nhất `{ headers, rows, alignments, caption }` định nghĩa trong `@webdocs/domain-visuals/schemas` và liệt kê trong `COMPUTE_VISUAL_CONTRACT`), hiện diện đồng bộ tại `src/lib/compute/` của cả 3 Studio.

#### 4. Hiển thị đối tượng miền (`domains/`) — Lệch lạc tên gọi & component phụ trách
- **Bất cập hiện tại:** 3 Studio đang dùng 3 hệ tên gọi khác nhau (`Slide*` ở `slidekit`, `Domain*` + ~130 component native không tiền tố ở `remotion`, và `DomainFigureView` JSON dispatcher ở `mdx-book`).
- **Yêu cầu chuẩn hóa:**
  - Thống nhất **1 hệ tên chuẩn duy nhất** theo đúng 26 tên gốc của `@webdocs/domain-visuals` (ví dụ `VariationTableView`, `BohrAtomView`, `ForceVectorView`...), tự động đọc theme phương tiện qua Context của từng Studio (thay vì nhân bản 26 wrapper `Slide*` và `Domain*` khác tên).
  - Riêng `mdx-book` giữ thêm `DomainFigureView` làm bộ điều phối JSON block nội bộ gọi đúng 26 component chuẩn đó.
  - Tách dứt khoát ~130 component native cũ của `remotion-studio` sang không gian `legacy/` hoặc `native/` tách biệt hoàn toàn với bộ chuẩn.

#### 5. `adapt*ToProps` — Tại sao đang vừa re-export vừa gọi trực tiếp, và có cần re-export không?
- **Giải thích hiện trạng:** Việc re-export 15 hàm `adapt*ToProps` tại `slidekit/src/lib/compute/index.ts`, `remotion/src/lib/compute/jsCompute.tsx`, và `mdx-book/src/compiler/index.ts` chỉ là **bước đệm tạm thời** để giúp caller import từ một nơi của Studio. Tuy nhiên, nó tạo ra **sự nhập nhằng**: bề ngoài thì re-export 15 hàm chuẩn, nhưng bên trong mỗi Studio lại vẫn giữ bộ hàm tính toán/map riêng (`computeFast*` ở `slidekit`, `fromFast*` ở `remotion`, `runFastFigure` ở `mdx-book`), dẫn đến vừa re-export vừa tự viết lặp.
- **Yêu cầu chuẩn hóa:** **Không re-export tràn lan `adapt*ToProps` ở 3 Studio.** Quy về **1 nguồn chân lý duy nhất** tại `@webdocs/domain-visuals/adapters` (hoặc `@webdocs/compute-bridge`). Các Studio chỉ cung cấp component hiển thị nhận props đã adapt, còn logic gọi `fast*` + `adapt*ToProps` nằm tập trung ở một tầng cầu nối chung duy nhất.

#### 6. Độ phủ 12 gói `fast*` & Cấu trúc `examples/` — Lộn xộn tên tệp, hàm và cách tổ chức ví dụ
- **Bất cập ở tầng kết nối (`compute/` / `compiler/`):**
  - `slidekit` đặt tệp `adapters.ts` với nhóm hàm `computeFast*` + `SLIDE_DOMAIN_ADAPTERS`.
  - `remotion` đặt tệp `jsCompute.tsx` với nhóm hàm `fromFast*` + `buildFastGraphDijkstraScene`.
  - `mdx-book` đặt tệp `src/compiler/run-figure.ts` với `runFastFigure` + `runFastDomainFigure`.
  - Không có quy ước đặt tên chung nào giữa 3 nơi dù cùng bọc 12 gói `js-compute-packages`.
- **Bất cập ở `examples/`:**
  - `mdx-book-studio` có `examples/books/fast-compute-showcase/` (1 sách mẫu tổng hợp đủ 12 gói) kèm các sách mẫu khác.
  - `slidekit-studio` có 11 thư mục đơn lẻ (`tich-phan-gauss/`, `nem-xien-co-hoc/`...) nằm rời rạc ở gốc `examples/`, chưa có bộ showcase tổng hợp.
  - `remotion-studio` có >80 file ví dụ trải rộng lẫn lộn cả bài giảng cũ lẫn ví dụ Lý/Hóa mới, chưa có thư mục showcase chuẩn tách bạch.
- **Yêu cầu chuẩn hóa:**
  - **Tên tệp & API chuẩn:** Mọi Studio dùng cùng bộ tên tệp trong `src/lib/compute/` (`fast-scene-view.tsx`, `fast-table-view.tsx`, `fast-error-box.tsx`, `fast-engines.ts`, `index.ts`) và cùng quy ước đặt tên hàm cầu nối (tập trung ở gói lõi dùng chung).
  - **Cấu trúc `examples/` đối xứng 2 tầng trên cả 3 Studio:**
    1. `examples/fast-compute-showcase/`: **1 bộ showcase chuẩn duy nhất** phủ đủ 12/12 gói `fast*` theo đúng thứ tự (4 Toán → 4 Lý → 4 Hóa) và cùng một tập bài toán chuẩn để đối chiếu chéo 1-1 giữa Slide, Video và Sách.
    2. `examples/<decks | videos | books>/`: thư mục chứa các bộ ví dụ mở rộng đặc thù của từng phương tiện.

---

## 2. Danh mục `core/` của từng `js-interface`

| Hạng mục | Vai trò / Định nghĩa | `slidekit-studio` (36 file) | `remotion-studio` (66 file) | `mdx-book-studio` (13 file) |
| --- | --- | --- | --- | --- |
| **Runtime** | Môi trường chạy lõi (lifecycle, context tổng, cầu nối engine/render, đăng ký & điều phối thực thi) | *(tích hợp trong `SlideDeck.tsx`)* | `runtime/` (`ThemeContext`, `SeedContext`, `RenderCapabilitiesContext`, `MathBackendContext`, `fonts` — 6 file) | *(tích hợp trong `book/` shell)* |
| **Tokens & Utils (`kernel/`)** | Design tokens (bảng màu/theme) và tiện ích toán hình học, màu sắc, SVG thuần | *(rải rác ở `primitives/` & `animations/`)* | `kernel/` (`tokens.ts`, `geometry.ts`, `colorUtils.ts`, `useSvgId.ts`, `index.ts` — 5 file) | *(đặt ở `book/themes/`)* |
| **Stage** | Sân khấu hiển thị chuẩn hóa tỷ lệ khung hình, tọa độ, vùng an toàn (`safe area`) và tỷ lệ co giãn viewport | `SlideStage.tsx` | `stage/` (`StageLayout`, `SafeAreaBox`, `platformProfiles` — 4 file) | — *(đọc cuộn/trang tự nhiên, không khóa khung 16:9)* |
| **Deck** | Vỏ điều phối bộ slide (danh sách slide, phím tắt điều hướng, chế độ trình chiếu/overview/presenter) | `SlideDeck.tsx` | — *(dùng composition/sequence của Remotion)* | — *(dùng cấu trúc sách/chương)* |
| **Paging** | Phân trang, chia đoạn/mục lục chương, lật trang và khôi phục vị trí đọc | — *(chuyển theo slide index & step)* | — *(chuyển theo frame/timeline)* | `page-turner.tsx`, `paging.ts`, `sections.ts`, `resume.ts` |
| **Animation** | Hoạt ảnh phần tử bên trong 1 slide (xuất hiện/nhấn mạnh theo step, kinetic text, vẽ nét SVG, chuỗi animation) | `animations/` (`AnimationSequence`, `AnimationOverlays`, `KineticText`, `MotionPathTrack`, `SvgPathDraw`, `paths`, `resolver`, `textUtils`, `types`, 5 `presets/` — 15 file) | — *(gộp vào `motion/` theo frame)* | — *(sách đọc tĩnh)* |
| **Motion** | Động học vật lý & nội suy chuyển động (spring, physics, quỹ đạo, easing cho chuyển động mượt theo thời gian/frame) | `animations/MotionBlock.tsx`, `animations/physics.ts` | `motion/` (16 file) | — *(sách đọc tĩnh)* |
| **Timeline** | Trục thời gian điều phối thứ tự, độ trễ, khoảng thời lượng (`start`, `duration`, `stagger`, đồng bộ frame/nhịp) | `animations/timeline.ts` | `timeline/` (5 file) | — *(sách đọc tĩnh)* |
| **Transitions** | Hiệu ứng chuyển cảnh giữa 2 slide hoặc 2 phân cảnh (morph, split panel, wipe/fade overlays, transition resolver) | `transitions/` (`MorphElement`, `SignatureOverlays`, `SplitPanelTransition`, `TransitionStageRenderer`, `easing`, `resolver`, `types`, 5 `presets/` — 13 file) | *(nằm trong `video/transitions/` hoặc `motion/`)* | — *(chuyển trang tức thời hoặc `page-turner`)* |
| **Typography** | Hệ thống kiểu chữ lõi (cỡ chữ, tỷ lệ tiêu đề/thân bài, hiệu ứng chữ, căn chỉnh đọc theo độ phân giải) | — *(đặt ở `primitives/`)* | `typography/` (5 file) | — *(đặt ở `book/themes/`)* |
| **Surfaces** | Vật liệu bề mặt thị giác (kính mờ glassmorphism, ánh lấp lánh shimmer, thẻ nghiêng 3D, lớp nền có chiều sâu) | — *(đặt ở `primitives/`)* | `surfaces/` (`GlassSurface`, `ShimmerSheen`, `TiltCard3D` — 4 file) | — *(đặt ở `book/themes/`)* |
| **Effects** | Hiệu ứng thị giác hậu kỳ/trang trí (hạt particles, ánh sáng glow, nhiễu grain, nền động, vignette, lens effects) | — *(đặt ở `primitives/` hoặc `animations/AnimationOverlays`)* | `effects/` (20 file) | — *(sách ưu tiên độ rõ khi đọc)* |
| **State** | Trạng thái phiên làm việc/hiển thị tạm thời (bước trình chiếu hiện tại `step`, context dùng chung trong phiên) | `StepContext.tsx` | Contexts trong `runtime/` (`Theme`, `Seed`, `Capabilities`, `MathBackend`) | `progress-state.ts` |
| **Preferences** | Tùy chọn cá nhân hóa của người đọc/người dùng (cỡ chữ, theme sáng/tối, mật độ hiển thị) và lưu bền vững | — *(chưa tách store tùy chọn)* | — *(render video cố định theo props/theme)* | `preferences.ts`, `preferences-store.ts` |
| **Progress** | Theo dõi & hiển thị tiến độ tiêu thụ nội dung (phần trăm đã đọc, chương hoàn thành, lưu lịch sử tiến độ) | *(tính trực tiếp slide/step trong `SlideDeck`)* | *(tính theo `frame / durationInFrames`)* | `progress.tsx`, `progress-state.ts`, `progress-store.ts` |
| **Links** | Xử lý liên kết nội bộ, neo mục (`#anchor`), tham chiếu chéo (`ref target`) và điều hướng an toàn giữa các phần | — *(điều hướng theo số slide)* | — *(video tuyến tính, không bấm liên kết)* | `links.ts`, `use-ref-target.ts` |
| **Text** | Tiện ích trích xuất, làm sạch và chuẩn hóa văn bản thuần (`plain text`) cho tìm kiếm, mục lục hoặc đo độ dài | *(tiện ích nhỏ trong `animations/textUtils.ts`)* | *(xử lý trong `typography/`)* | `plain-text.ts` |
| **Types** | Định nghĩa kiểu dữ liệu TypeScript lõi dùng chung cho toàn ngăn `core/` và các ngăn phụ thuộc | `types.ts` (kèm `animations/types.ts`, `transitions/types.ts`) | *(đặt rải rác trong `kernel/`, `motion/`, `timeline/`)* | *(khai báo đồng vị trong từng module `.ts`)* |
| **Barrel** | Tệp cổng xuất khẩu công khai (`index.ts`) gom và kiểm soát API bề mặt của toàn bộ ngăn `core/` | `index.ts` | `index.ts` | `index.ts` |

### 2B. Giải thích Sự Lệch pha ở `core/` & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha ở Ngăn `core/`

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. Đặt nhầm UI hiển thị vào `core/`** | `remotion` đặt 29/66 file UI (`typography/`, `surfaces/`, `effects/`) trong `core/` rồi re-export ra `primitives/`; `slidekit` đặt phần này ở `primitives/`; `mdx-book` đặt ở `book/themes/`. | **Lệch pha kỹ thuật** *(khiến `core/` của `remotion` phình to và đảo chiều phụ thuộc với `primitives/`)*. | **Chuyển các module UI hiển thị về `primitives/`**, chỉ giữ alias re-export `@deprecated` ở `core/` nếu cần tương thích ngược. |
| **2. Ranh giới `core/` ↔ `slide/ \| video/ \| book/`** | `remotion` đặt `stage/` & `timeline/` ở `core/` rồi re-export qua `video/`; `slidekit` đặt `SlideDeck`/`SlideStage` ở `core/`; `mdx-book` đặt `page-turner`/`paging` ở `core/`. | **Lệch pha bán chủ đích** *(đều là khung điều phối phương tiện, nhưng đặt rải rác giữa Ngăn 1 và Ngăn 6)*. | **Chốt tiêu chí ranh giới:** `core/` chỉ giữ *Context + Engine thuần*; mọi vỏ khung sân khấu/trang đọc đưa hẳn về `slide/`, `video/`, `book/`. |
| **3. Trộn lẫn Pure Engine vs UI Component** | `mdx-book` tách rạch ròi pure `.ts` (`paging`, `progress-state`, `preferences-store`) và UI `.tsx`; `slidekit` & `remotion` để lẫn nhiều UI component (`KineticText`, `GlassSurface`, `SignatureOverlays`) trong `core/`. | **Lệch pha kỹ thuật** *(làm `core/` phụ thuộc nặng vào DOM/CSS, khó test thuần trên Node)*. | **Tách pure logic (`.ts`) trong `core/`**, đẩy phần render UI (`.tsx` có chrome/hiệu ứng) ra `primitives/` hoặc Ngăn 6. |
| **4. Quy ước tổ chức thư mục con** | `mdx-book` phẳng (13 file); `slidekit` gốc phẳng + 2 thư mục (`animations/`, `transitions/`); `remotion` chia sâu 8 thư mục con. | **Lệch pha cấu trúc nội bộ** *(do quy mô lịch sử của từng gói khác nhau)*. | **Chuẩn hóa 4 nhóm vai trò chuẩn trong `core/`** (không bắt buộc giống số file, nhưng giống cấu trúc vai trò). |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao cho `core/`

1. **Áp dụng nguyên tắc *"Zero-Visual-Chrome Core"*:**
   - Ngăn `core/` chỉ được chứa 4 nhóm: **(a) `runtime/`** (Context, Provider, Hooks điều phối), **(b) `engine/`** (Pure math/timing/paging/easing/progress state không phụ thuộc UI chrome), **(c) `contracts/`** (Types, Interfaces, Constants), và **(d) `utils/`** (Links, plain-text, resolver thuần).
   - Mọi thành phần mang tính *trang trí, thẻ bề mặt, chữ hiển thị, hiệu ứng thị giác* phải nằm ở `primitives/`; mọi *vỏ khung đặc thù phương tiện* nằm ở `slide/ | video/ | book/`.
2. **Lộ trình di trú an toàn cho `remotion-studio` & `slidekit-studio`:**
   - Ở `remotion-studio`: di chuyển mã nguồn `typography/`, `surfaces/`, `effects/` từ `core/` sang `primitives/`, và `stage/`, `timeline/` sang `video/` (giữ re-export `@deprecated` trong `core/` để không gãy các video cũ).
   - Ở `slidekit-studio`: tách phần pure math/resolver trong `animations/` & `transitions/` ở `core/`, còn các overlay hiển thị (`AnimationOverlays`, `SignatureOverlays`, `KineticText`) chuyển sang `primitives/` hoặc `slide/`.
3. **Khóa kiến trúc phụ thuộc 1 chiều trong `scripts/verify-interface-symmetry.mjs`:**
   - Bổ sung rule kiểm tra `src/lib/core/` import ngược từ `layouts/`, `primitives/`, `domains/`, `compute/`, hoặc `slide/ | video/ | book/` — bảo đảm `core/` luôn là tầng nền sạch nhất của cả 3 Studio.

### 2C. Đề nghị Chuẩn hóa Cấu trúc Thư mục cho từng Hạng mục trong `core/` (Tách rõ, không gộp lẫn)

Nguyên tắc thiết kế: **Mỗi khái niệm có vai trò riêng phải có thư mục riêng đặt cùng tên ở cả 3 Studio**, không tích hợp chìm vào một file lớn (như `SlideDeck.tsx`) và không đặt tên mơ hồ gom chung nhiều thứ khác bản chất (như `kernel/`). Nếu một chức năng không thuộc bản chất phương tiện của Studio nào thì Studio đó không tạo thư mục rỗng; ngược lại, nếu có thì **bắt buộc dùng đúng đường dẫn chuẩn**.

#### 1. Giải phẫu `runtime/` vs `kernel/` ở `remotion-studio` — Tại sao không nhân bản `kernel/`?

Qua kiểm tra trực tiếp mã nguồn `remotion-studio/src/lib/core/`:

- **`runtime/` (6 file)** chứa môi trường thực thi & React Context: `ThemeContext.tsx`, `SeedContext.tsx`, `RenderCapabilitiesContext.tsx`, `MathBackendContext.tsx`, `fonts.ts`, `index.ts`.
- **`kernel/` (5 file)** **không phải runtime**; đây là tên gọi lịch sử đang gom chung **2 nhóm khác bản chất**:
  1. `tokens.ts` — Design tokens & các preset theme (`DEFAULT_THEME`, `DARK_THEME`, `LIGHT_THEME`, `ACADEMIC_PAPER_THEME`, `HIGH_CONTRAST_THEME`).
  2. `geometry.ts`, `colorUtils.ts`, `useSvgId.ts` — Các hàm tiện ích thuần về toán hình học, xử lý màu và sinh SVG ID.

**Kết luận đồng nhất:** **KHÔNG đưa `kernel/` sang `slidekit-studio` và `mdx-book-studio`** vì tên `kernel` mơ hồ (dễ trùng nghĩa với chính `core` và dễ nhầm với `runtime`). Thay vào đó, **giải thể `kernel/` ở `remotion-studio`** và tách thành 2 thư mục rõ nghĩa dùng chung cho cả 3 Studio: `core/tokens/` và `core/utils/`.

#### 2. Bảng lập luận & đề xuất đường dẫn chuẩn cho tất cả 19 hạng mục

| Hạng mục | Vấn đề hiện tại (gộp lẫn / lệch vị trí) | Đường dẫn chuẩn đề xuất | Phạm vi áp dụng (3 Studio) | Lập luận tách rõ |
| --- | --- | --- | --- | --- |
| **Runtime** | `slidekit` nhúng vào `SlideDeck.tsx`; `mdx-book` đặt `BookStyleProvider` trong `book/themes/`; `remotion` để ở `core/runtime/`. | `src/lib/core/runtime/` | **Cả 3 Studio** | Runtime là nơi cung cấp Provider/Context/Capabilities cho toàn gói; để chung trong `SlideDeck` hay `book/themes` khiến mọi thành phần khác phải phụ thuộc ngược vào Ngăn 6. |
| **Kernel → Tokens & Utils** | `remotion` gom `tokens.ts` + `geometry.ts` + `colorUtils.ts` + `useSvgId.ts` vào `kernel/`; `slidekit` & `mdx-book` rải rác. | `src/lib/core/tokens/` và `src/lib/core/utils/` | **Cả 3 Studio** | Giải thể tên `kernel/` để tránh mơ hồ; `tokens/` giữ biến theme/bảng màu chuẩn, `utils/` giữ hàm thuần toán/màu/SVG ID không phụ thuộc UI. |
| **Stage** | `slidekit` đặt `SlideStage.tsx` ở `core/`; `remotion` đặt `stage/` ở `core/`. | `src/lib/slide/stage/` và `src/lib/video/stage/` | `slidekit`, `remotion` *(bỏ ở `mdx-book`)* | Stage quy định khung hình 16:9/9:16, safe area và tỷ lệ viewport — là đặc thù hiển thị của Slide/Video (Ngăn 6), không phải lõi thuần. |
| **Deck** | `slidekit` đặt `SlideDeck.tsx` ở `core/`, gộp cả điều hướng deck lẫn runtime. | `src/lib/slide/deck/` | `slidekit` *(bỏ ở `remotion`, `mdx-book`)* | Deck là vỏ trình chiếu bộ slide (Ngăn 6). Cần tách phần runtime/step ra `core/runtime/` & `core/state/`, chỉ giữ shell deck ở `slide/deck/`. |
| **Paging** | `mdx-book` đặt `page-turner.tsx`, `paging.ts`, `sections.ts`, `resume.ts` ở `core/`. | `src/lib/book/paging/` | `mdx-book` *(bỏ ở `slidekit`, `remotion`)* | Phân trang, lật trang, mục lục chương và khôi phục vị trí đọc là đặc thù của Sách (Ngăn 6), không thuộc `core/` dùng chung. |
| **Animation** | `slidekit` gom cả pure logic (`resolver`, `paths`, `presets`) lẫn UI (`KineticText`, `AnimationOverlays`, `SvgPathDraw`) và cả `MotionBlock`, `timeline.ts` vào `core/animations/`. | Pure logic: `src/lib/core/animation/`<br>UI hiển thị: `src/lib/primitives/animation/` *(hoặc `slide/animation/`)* | `slidekit`, `remotion` *(bỏ ở `mdx-book`)* | Tên số ít `animation/` đồng bộ với `motion/`, `timeline/`. Tách riêng bộ giải mã/preset thuần khỏi các component vẽ hiệu ứng chữ/SVG. |
| **Motion** | `slidekit` nhốt `MotionBlock.tsx` và `physics.ts` bên trong `animations/`; `remotion` đặt ở `core/motion/`. | `src/lib/core/motion/` | `slidekit`, `remotion` *(bỏ ở `mdx-book`)* | Motion là động học vật lý (spring, physics, easing), dùng chung cho cả animation lẫn transitions, nên cần đứng ngang hàng với `animation/`. |
| **Timeline** | `slidekit` để `timeline.ts` bên trong `animations/`; `remotion` đặt ở `core/timeline/`. | `src/lib/core/timeline/` | `slidekit`, `remotion` *(bỏ ở `mdx-book`)* | Timeline điều phối trục thời gian/nhịp (`start`, `duration`, `stagger`) độc lập với từng hiệu ứng đơn lẻ, cần tách ngang hàng ở `core/timeline/`. |
| **Transitions** | `slidekit` gom cả pure (`easing`, `resolver`, `presets`) lẫn UI (`MorphElement`, `SignatureOverlays`, `SplitPanelTransition`) ở `core/transitions/`. | Pure logic: `src/lib/core/transitions/`<br>UI chuyển cảnh: `src/lib/slide/transitions/` & `src/lib/video/transitions/` | `slidekit`, `remotion` *(bỏ ở `mdx-book`)* | Giữ nguyên bộ tính toán/easing/resolver ở `core/transitions/`; đưa các component render lớp chuyển cảnh giữa 2 slide/cảnh về Ngăn 6. |
| **Typography** | `remotion` đặt trong `core/typography/`; `slidekit` đặt trong `primitives/`; `mdx-book` đặt trong `book/themes/`. | `src/lib/primitives/typography/` | **Cả 3 Studio** | Typography là thành phần hiển thị chữ (UI), không phải runtime/engine. Đặt thống nhất tại Ngăn 3 `primitives/typography/`. |
| **Surfaces** | `remotion` đặt trong `core/surfaces/`; `slidekit` đặt trong `primitives/`; `mdx-book` đặt trong `book/themes/`. | `src/lib/primitives/surfaces/` | **Cả 3 Studio** | Glass, Shimmer, TiltCard là vật liệu bề mặt thị giác (UI chrome), thuộc Ngăn 3 `primitives/surfaces/`. |
| **Effects** | `remotion` đặt 20 file trong `core/effects/`; `slidekit` đặt rải ở `primitives/` & `animations/AnimationOverlays`. | `src/lib/primitives/effects/` | `slidekit`, `remotion` *(bỏ ở `mdx-book`)* | Particles, glow, grain, vignette là hiệu ứng trang trí thị giác, thuộc Ngăn 3 `primitives/effects/`. |
| **State** | `slidekit` để `StepContext.tsx` phẳng ở `core/`; `remotion` gộp trong `runtime/`; `mdx-book` để `progress-state.ts` ở `core/`. | `src/lib/core/state/` | **Cả 3 Studio** | Tách rõ trạng thái phiên chạy động (`step`, vị trí hiện tại, trạng thái tương tác) khỏi cấu hình môi trường tĩnh trong `runtime/`. |
| **Preferences** | `mdx-book` để `preferences.ts`, `preferences-store.ts` phẳng ở gốc `core/`. | `src/lib/core/preferences/` | `mdx-book` *(mở rộng cho `slidekit` khi cần; `remotion` không cần)* | Gom logic và store lưu tùy chọn cá nhân (cỡ chữ, theme, mật độ) vào thư mục riêng thay vì để phẳng ở gốc `core/`. |
| **Progress** | `mdx-book` trộn UI (`DoneCount`, `DoneMark`, `LessonDone`, `StartReading`) với store/state ở `core/progress*`; `slidekit` tính trong `SlideDeck`. | Pure state/store: `src/lib/core/progress/`<br>UI badge/nút: `src/lib/book/progress/` | `mdx-book`, `slidekit` *(nếu tách tracking khỏi `SlideDeck`; `remotion` dùng helper nếu cần)* | Tách phần dữ liệu/lưu trữ tiến độ thuần (`core/progress/`) khỏi các nút/nhãn hiển thị tiến độ của giao diện Sách (`book/progress/`). |
| **Links** | `mdx-book` để `links.ts`, `use-ref-target.ts` phẳng ở gốc `core/`. | `src/lib/core/links/` | `mdx-book` *(tạo ở `slidekit`/`remotion` khi hỗ trợ cross-ref)* | Gom cơ chế xử lý neo `#anchor` và tham chiếu chéo vào thư mục riêng để dễ kiểm soát và tái sử dụng. |
| **Text** | `mdx-book` để `plain-text.ts` ở gốc `core/`; `slidekit` để `textUtils.ts` trong `animations/`; `remotion` để lẫn trong `typography/`. | `src/lib/core/text/` | **Cả 3 Studio** | Tách tiện ích xử lý chuỗi thuần (trích plain text, đếm từ, tách token chữ) khỏi animation và UI typography. |
| **Types** | `slidekit` có `types.ts` + nhiều `types.ts` con; `remotion` và `mdx-book` rải rác trong từng file. | `src/lib/core/types/` | **Cả 3 Studio** | Gom hợp đồng kiểu TypeScript lõi dùng chung về một thư mục `types/` thay vì rải rác hoặc tạo file đơn lẻ ở gốc. |
| **Barrel** | `mdx-book/src/lib/core/index.ts` đang import ngược 6 module từ `../book/*` (`book-page`, `book-toc`, `lesson-nav`, `locked-lesson`, `themes/*`). | `src/lib/core/index.ts` | **Cả 3 Studio** | Chỉ export các module nằm trong `src/lib/core/*`, **cấm tuyệt đối** re-export ngược từ `book/`, `slide/`, `video/` hay `primitives/`. |

#### 3. Sơ đồ cây thư mục chuẩn cho `src/lib/core/`

```text
src/lib/core/
├── index.ts          # Barrel: chỉ export nội bộ core/, cấm import ngược Ngăn 2–6
├── runtime/          # Cả 3 Studio: Provider, Context môi trường, Capabilities, Fonts
├── tokens/           # Cả 3 Studio: Design tokens, theme presets (tách từ kernel/)
├── utils/            # Cả 3 Studio: Pure geometry, colorUtils, useSvgId (tách từ kernel/)
├── state/            # Cả 3 Studio: Trạng thái phiên động (StepContext, session state)
├── text/             # Cả 3 Studio: Pure plain-text, text tokenization/measurement
├── types/            # Cả 3 Studio: Hợp đồng kiểu TypeScript lõi của core/
├── animation/        # slidekit, remotion: Pure animation resolver, paths, presets
├── motion/           # slidekit, remotion: Physics, spring, easing kinematics
├── timeline/         # slidekit, remotion: Trục thời gian, stagger, frame/beat sync
├── transitions/      # slidekit, remotion: Pure transition resolver & easing presets
├── preferences/      # mdx-book (+ slidekit nếu cần): User preferences & persistent store
├── progress/         # mdx-book (+ slidekit nếu cần): Pure progress state & store
└── links/            # mdx-book (+ slidekit nếu cần): Anchor, cross-ref target helpers
```

> **Quy tắc không tạo thư mục rỗng:** Ba Studio dùng chung **cùng từ vựng và vị trí thư mục** trên, nhưng mỗi Studio chỉ tạo những thư mục mà phương tiện của nó thực sự cần (ví dụ `mdx-book-studio` không tạo `motion/`, `timeline/`, `transitions/` vì là sách đọc tĩnh; `remotion-studio` không tạo `preferences/`, `links/` vì render video tuyến tính). Ngược lại, mọi **vỏ khung hiển thị phương tiện** (`stage/`, `deck/`, `paging/`) và **UI hiển thị** (`typography/`, `surfaces/`, `effects/`) phải rời khỏi `core/` để về đúng `slide/ | video/ | book/` và `primitives/`.

---

## 3. Danh mục `layouts/` của từng `js-interface`

| Hạng mục | Vai trò / Định nghĩa | `slidekit-studio` (4 file) | `remotion-studio` (18 file) | `mdx-book-studio` (7 file) |
| --- | --- | --- | --- | --- |
| **Shell** | Khung vỏ chứa tổng thể của 1 slide/frame/chương (header, vùng nội dung, footer, padding chuẩn, thanh tiến độ) | `SlideLayoutShell.tsx` | `frames/SlideFrame.tsx` | — *(đang gộp trong `book/book-page.tsx`, cần bổ sung `BookSectionShell`)* |
| **Split** | Chia không gian thành 2 vùng song song (trái–phải hoặc trên–dưới) theo tỷ lệ linh hoạt (`50/50`, `60/40`, `70/30`) | `SplitSlideLayout.tsx` | `frames/SplitFrame.tsx` | — *(cần bổ sung `SplitBlockLayout`)* |
| **Grid / Bento** | Bố cục lưới đa ô đều nhau hoặc Bento bất đối xứng (nhiều cột/hàng, tự reflow theo tỷ lệ màn hình) | `GridSlideLayout.tsx` | `frames/BentoGridFrame.tsx` | — *(cần bổ sung `GridBlockLayout`)* |
| **Comparison** | Bố cục đối chiếu 2–3 cột song song có nhãn ngữ nghĩa và mũi tên/đầu nối so sánh | — *(đang re-export template `split-comparison`, cần bổ sung `ComparisonSlideLayout`)* | `frames/ComparisonFrame.tsx` | — *(cần bổ sung `ComparisonBlockLayout`)* |
| **Focus / Inset** | Bố cục 1 tâm điểm lớn chiếm chủ đạo kèm vùng chú thích biên (*marginalia*) hoặc ô lồng *PiP* | — *(đang re-export `MarginaliaLayout`/`FocusSpotlightLens`, cần bổ sung `FocusSlideLayout`)* | `frames/FocusInsetFrame.tsx` | — *(cần bổ sung `FocusBlockLayout`)* |
| **Flow (Luồng khối dọc)** | Bộ điều phối sắp xếp và render tuần tự các khối nội dung học thuật theo luồng đọc dọc | — *(slide không cuộn dọc)* | — *(video cố định khung hình)* | `block-view.tsx`, `render-blocks.tsx`, `statement-list.tsx` |
| **Layout Math** | Tiện ích toán học thuần tính tỷ lệ co giãn, optical center, span lưới Bento, kích thước chữ theo khung hình | — *(dùng cố định 1280×720)* | `layoutMath.ts` | — *(dùng CSS flow)* |
| **Overlays (Lớp phủ hiển thị)** | Thẻ tiêu đề mở đầu (`TitleCard`), thanh hạ tiêu đề (`LowerThird`), hộp chú thích (`CalloutBox`), huy hiệu bước (`StepBadge`) | *(re-export 14 primitives từ `../primitives` trong `index.ts` — sai hướng phụ thuộc)* | `overlays/` (`CalloutBox.tsx`, `LowerThird.tsx`, `StepBadge.tsx`, `TitleCard.tsx`, `index.ts`) | — *(đặt ở `book/preview*` & `block-view`)* |
| **Khối nghiệp vụ chuyên biệt** | Khối bài tập tương tác, ẩn/hiện gợi ý, tab nhiều lời giải và các khối nghiệp vụ học liệu đặc thù | — *(nằm ở `slide/templates/worked-example`)* | — *(nằm ở `domains/math/StepDerivation`)* | `exercise-view.tsx`, `exercise-reveal.tsx`, `solutions-tabs.tsx` |
| **Platform Stages** | Khung sân khấu chuẩn tỷ lệ theo từng nền tảng phát hành video (16:9 YouTube, 9:16 Shorts/Reels, 1:1/4:5 Social Feed) | — *(slide cố định 16:9 tại `slide/stage/`)* | `platforms/` (`YoutubeLandscapeStage.tsx`, `VerticalShortStage.tsx`, `SocialFeedStage.tsx`, `index.ts`) | — *(trang sách responsive tự nhiên)* |
| **Template Re-exports** | Xuất khẩu lại 16 slide template hoàn chỉnh từ Ngăn 6 (`../slide/templates/*`) vào Ngăn 2 | 16 dòng `export * from '../slide/templates/*'` trong `index.ts` *(vi phạm 1 chiều)* | — | — |
| **Barrel** | Cổng xuất khẩu công khai của Ngăn `layouts/` | `index.ts` *(đang chứa 16 template + 14 primitive re-export)* | `index.ts` (+ `package.json`) | `index.ts` |

### 3B. Giải thích Sự Lệch pha ở `layouts/` & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha ở Ngăn `layouts/`

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. Khái niệm "Layout" chưa đồng nhất** | `remotion` là *khung không gian + overlay + platform stage*; `slidekit` là 3 khung thuần + re-export ngược 16 template & 14 primitive; `mdx-book` là *luồng khối học thuật dọc* (`block-view`, `render-blocks`, `exercise-*`, `solutions-tabs`). | **Lệch pha bán chủ đích** *(phản ánh khác biệt giữa khung hình 16:9/9:16 và trang sách cuộn dọc, nhưng ranh giới vai trò bị pha tạp)*. | **Chốt định nghĩa chung:** `layouts/` chỉ là *Pure Spatial & Flow Containers* (sắp đặt vị trí/khung chứa, không mang nghiệp vụ riêng của bài tập hay slide template). |
| **2. Đặt nhầm thành phần giữa `layouts/` với `primitives/` & Ngăn 6** | `remotion` đặt `overlays/CalloutBox`·`StepBadge` (nội dung) và `platforms/*Stage` (sân khấu video) vào `layouts/`; `mdx-book` đặt `exercise-view`·`exercise-reveal`·`solutions-tabs` (đặc thù sách) vào `layouts/`; `slidekit` re-export 16 `slide/templates/` và 14 `primitives/` vào `layouts/index.ts`. | **Lệch pha kỹ thuật** *(làm `layouts/` kiêm nhiệm luôn vai trò của Ngăn 3 và Ngăn 6)*. | **Trả đúng thành phần về đúng ngăn** (giữ alias `@deprecated` ở nơi gọi cũ trong giai đoạn chuyển tiếp). |
| **3. Chưa đồng nhất bộ khung bố cục cốt lõi** | `slidekit` dùng `SlideLayoutShell` / `SplitSlideLayout` / `GridSlideLayout`; `remotion` dùng `SlideFrame` / `SplitFrame` / `ComparisonFrame` / `BentoGridFrame` / `FocusInsetFrame`; `mdx-book` chưa tách `Split`/`Grid` độc lập. | **Lệch pha đặt tên & độ phủ** *(cùng một nhu cầu chia cột/lưới/tập trung nhưng tên và số lượng khác nhau)*. | **Chuẩn hóa 5 Khung Bố cục Cốt lõi tương đương** trên cả 3 Studio. |
| **4. Vi phạm chiều phụ thuộc 1 chiều** | `slidekit/src/lib/layouts/index.ts` import ngược từ `../slide/templates/*` và `../primitives`. | **Lệch pha kiến trúc** *(Ngăn 2 phụ thuộc ngược vào Ngăn 3 và Ngăn 6)*. | **Cấm import ngược** từ `layouts/` lên Ngăn 3–6. |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao cho `layouts/`

1. **Chuẩn hóa 5 Khung Bố cục Cốt lõi tương đương trên cả 3 Studio:**
   - **Shell:** `SlideLayoutShell` (`slidekit`), `SlideFrame` (`remotion`), `BookSectionShell` (`mdx-book` — bổ sung bên cạnh `block-view`).
   - **Split:** `SplitSlideLayout` (`slidekit`), `SplitFrame` (`remotion`), `SplitBlockLayout` (`mdx-book`).
   - **Comparison:** `ComparisonSlideLayout` (`slidekit`), `ComparisonFrame` (`remotion`), `ComparisonBlockLayout` (`mdx-book`).
   - **Grid / Bento:** `GridSlideLayout` (`slidekit`), `BentoGridFrame` (`remotion`), `GridBlockLayout` (`mdx-book`).
   - **Focus / Callout:** `FocusSlideLayout` (`slidekit`), `FocusInsetFrame` (`remotion`), `FocusBlockLayout` (`mdx-book`).
2. **Sắp xếp lại ranh giới 3 Studio (không gãy caller cũ):**
   - `slidekit-studio`: tách dần 16 re-export từ `slide/templates/*` và 14 re-export từ `primitives/` ra khỏi `layouts/index.ts` (giữ ở `slide/` và `primitives/`); bổ sung `ComparisonSlideLayout` & `FocusSlideLayout` ngay trong `layouts/`.
   - `remotion-studio`: chuyển `overlays/CalloutBox`·`StepBadge`·`LowerThird`·`TitleCard` về `primitives/` (hoặc `video/`) và chuyển `platforms/*Stage` về `video/`.
   - `mdx-book-studio`: giữ `block-view`, `render-blocks`, `statement-list` (khối cấu trúc chung) ở `layouts/`; đưa cụm đặc thù sách (`exercise-view`, `exercise-reveal`, `solutions-tabs`) về `book/`.
3. **Khóa chiều phụ thuộc trong `scripts/verify-interface-symmetry.mjs`:**
   - Bổ sung rule kiểm tra `src/lib/layouts/` chỉ được import từ `core/` (hoặc chính `layouts/`), **cấm** import từ `primitives/`, `domains/`, `compute/`, và `slide/ | video/ | book/`.

### 3C. Đề nghị Chuẩn hóa Cấu trúc Thư mục cho từng Hạng mục trong `layouts/` (Tách rõ, không gộp lẫn & Loại bỏ hoàn toàn Re-export)

Nguyên tắc thiết kế: **Ngăn `layouts/` chỉ chứa các bộ sắp đặt không gian & luồng hiển thị thuần (*Pure Spatial & Flow Containers*)**, tuyệt đối không kiêm nhiệm trang trí nội dung (Ngăn 3 `primitives/`) hay vỏ khung phương tiện / template thành phẩm (Ngăn 6 `slide/ | video/ | book/`), và **cấm hoàn toàn mọi `re-export` ngược**.

#### 1. So sánh 3 nhóm "Overlay / Khối nội dung chuyên biệt" & Cách loại bỏ Re-export

| Studio | Thành phần hiện có | Bản chất thực sự & Sự khác biệt | Điểm thiếu cần bổ sung | Nơi phải đặt & Cách bỏ Re-export |
| --- | --- | --- | --- | --- |
| **`slidekit-studio`** | Re-export 14 chrome primitives (`CalloutBox`, `QuotePullBlock`, `MarginaliaLayout`, ...) & 16 `slide/templates/*` trong `layouts/index.ts` | Không phải layout thuần: 14 primitive là *khối trang trí nội dung* (Ngăn 3); 16 template là *slide hoàn chỉnh* (Ngăn 6). | Thiếu `ComparisonSlideLayout` và `FocusSlideLayout` ngay trong `layouts/`. | **Xóa sạch 14 + 16 re-export** khỏi `layouts/index.ts`. Callers lấy từ `src/lib/index.ts` (barrel gốc), `primitives/` hoặc `slide/`. |
| **`remotion-studio`** | `overlays/` (`CalloutBox`, `LowerThird`, `StepBadge`, `TitleCard`) + `platforms/` (`YoutubeLandscapeStage`, `VerticalShortStage`, `SocialFeedStage`) | `CalloutBox` là *primitive chú thích chung* (Ngăn 3); `LowerThird`, `TitleCard`, `StepBadge` và 3 `platforms/*Stage` là *lớp phủ/sân khấu đặc thù video* (Ngăn 6). | Đủ 5/5 khung không gian trong `frames/`, nhưng đang bọc lẫn vào `layouts/`. | Chuyển `CalloutBox` sang `primitives/overlays/`; chuyển `LowerThird`, `TitleCard`, `StepBadge` sang `video/overlays/` và `platforms/` sang `video/platforms/`. |
| **`mdx-book-studio`** | `exercise-view.tsx`, `exercise-reveal.tsx`, `solutions-tabs.tsx`, `statement-list.tsx` | `statement-list` là *khối cấu trúc chung*; 3 file `exercise-*`/`solutions-tabs` là *nghiệp vụ bài tập đặc thù của Sách* (Ngăn 6). | Thiếu cả 5 khung bố cục thuần (`BookSectionShell`, `SplitBlockLayout`, `ComparisonBlockLayout`, `GridBlockLayout`, `FocusBlockLayout`). | Đưa `exercise-*` & `solutions-tabs` về `book/exercises/`; bổ sung đủ 5 khung bố cục thuần ngay trong `layouts/`. |

**Tại sao không cần re-export trong `layouts/index.ts`?**
- Trước đây `slidekit-studio/src/lib/layouts/index.ts` phải re-export 16 `slide/templates/*` và 14 `primitives/` chỉ để giữ thói quen import cũ từ Ngăn 2. Thực tế, barrel gốc [src/lib/index.ts](../../js-interface-packages/slidekit-studio/src/lib/index.ts) đã export phẳng toàn bộ chúng, đồng thời có namespace riêng `SlidePrimitives` và `Slide`. Khi tách bỏ hoàn toàn re-export khỏi `layouts/index.ts` và bổ sung đủ 5 khung bố cục cốt lõi ở mỗi Studio, mỗi ngăn chỉ export đúng thứ nó sở hữu — **0 phụ thuộc ngược, 0 trùng lặp API**.

#### 2. Bảng lập luận & đề xuất đường dẫn chuẩn cho tất cả 12 hạng mục

| Hạng mục | Đường dẫn chuẩn đề xuất | Phạm vi áp dụng (3 Studio) | Lập luận tách rõ |
| --- | --- | --- | --- |
| **Shell** | `src/lib/layouts/shell/` | **Cả 3 Studio** | Vỏ khung chung 1 màn hình/chương (`SlideLayoutShell`, `SlideFrame`, `BookSectionShell`) đứng độc lập ở `layouts/shell/`. |
| **Split** | `src/lib/layouts/split/` | **Cả 3 Studio** | Chia 2 vùng song song (`SplitSlideLayout`, `SplitFrame`, `SplitBlockLayout`) tách riêng thành thư mục con chuẩn. |
| **Grid / Bento** | `src/lib/layouts/grid/` | **Cả 3 Studio** | Bố cục lưới đa ô (`GridSlideLayout`, `BentoGridFrame`, `GridBlockLayout`) tách riêng, không trộn vào `frames/` chung. |
| **Comparison** | `src/lib/layouts/comparison/` | **Cả 3 Studio** | Bố cục đối chiếu 2–3 cột (`ComparisonSlideLayout`, `ComparisonFrame`, `ComparisonBlockLayout`) — bổ sung cho `slidekit` & `mdx-book`. |
| **Focus / Inset** | `src/lib/layouts/focus/` | **Cả 3 Studio** | Bố cục tâm điểm + biên/PiP (`FocusSlideLayout`, `FocusInsetFrame`, `FocusBlockLayout`) — bổ sung cho `slidekit` & `mdx-book`. |
| **Flow (Luồng khối dọc)** | `src/lib/layouts/flow/` | `mdx-book` *(slide/video không dùng cuộn dọc)* | Chứa `block-view.tsx`, `render-blocks.tsx`, `statement-list.tsx` — bộ điều phối luồng khối đặc trưng của sách dọc. |
| **Layout Math** | `src/lib/layouts/math/` | `remotion` *(slidekit/mdx-book tạo khi cần tính toán động)* | Tách `layoutMath.ts` vào thư mục con riêng để đối xứng và dễ unit test thuần. |
| **Overlays** | `src/lib/primitives/overlays/` (`CalloutBox`) & `src/lib/video/overlays/` (`TitleCard`, `LowerThird`, `StepBadge`) | `slidekit`, `remotion` *(chuyển khỏi `layouts/`)* | Lớp phủ có nội dung/trang trí/timeline video thuộc Ngăn 3 hoặc Ngăn 6, không thuộc Ngăn 2 `layouts/`. |
| **Khối nghiệp vụ chuyên biệt** | `src/lib/book/exercises/` | `mdx-book` *(chuyển khỏi `layouts/`)* | `exercise-view.tsx`, `exercise-reveal.tsx`, `solutions-tabs.tsx` mang nghiệp vụ học liệu đặc thù Sách, đặt ở Ngăn 6 `book/`. |
| **Platform Stages** | `src/lib/video/platforms/` | `remotion` *(chuyển khỏi `layouts/`)* | `YoutubeLandscapeStage`, `VerticalShortStage`, `SocialFeedStage` là sân khấu tỷ lệ phát hành video (Ngăn 6). |
| **Template Re-exports** | **Xóa bỏ hoàn toàn** | `slidekit` | Cấm Ngăn 2 re-export ngược 16 `slide/templates/*`; callers dùng trực tiếp từ `slide/` hoặc barrel gốc `src/lib/index.ts`. |
| **Barrel** | `src/lib/layouts/index.ts` | **Cả 3 Studio** | Chỉ export nội bộ `layouts/{shell,split,grid,comparison,focus,flow,math}`; **cấm** import/re-export từ Ngăn 3–6. |

#### 3. Sơ đồ cây thư mục chuẩn cho `src/lib/layouts/`

```text
src/lib/layouts/
├── index.ts          # Barrel: chỉ export nội bộ layouts/, cấm import ngược Ngăn 3–6
├── shell/            # Cả 3 Studio: SlideLayoutShell / SlideFrame / BookSectionShell
├── split/            # Cả 3 Studio: SplitSlideLayout / SplitFrame / SplitBlockLayout
├── grid/             # Cả 3 Studio: GridSlideLayout / BentoGridFrame / GridBlockLayout
├── comparison/       # Cả 3 Studio: ComparisonSlideLayout / ComparisonFrame / ComparisonBlockLayout
├── focus/            # Cả 3 Studio: FocusSlideLayout / FocusInsetFrame / FocusBlockLayout
├── flow/             # mdx-book: block-view, render-blocks, statement-list
└── math/             # remotion (+ slidekit nếu cần): layoutMath
```

> **Quy tắc nhất quán với `core/`:** Áp dụng đồng thời **Zero-Reverse-Import** (`layouts/` chỉ được import từ `core/`) và **không tạo thư mục rỗng** (`slidekit`/`remotion` không tạo `flow/`; `mdx-book` không tạo `math/` nếu chỉ dùng CSS flow).

---

## 4. Danh mục `primitives/` của từng `js-interface`

| Nhóm primitive | `slidekit-studio` (50 file · 36 primitives) | `remotion-studio` (4 file + re-export `core/`) | `mdx-book-studio` (8 file) |
| --- | --- | --- | --- |
| **Văn bản / Toán / Mã nguồn (`core/`)** | `core/`: `CodeBlock`, `DiagramFrame`, `DiffCodeBlock`, `EquationDerivation`, `MathBlock`, `StepItem`, `TerminalBlock` (+ bản root `CodeBlock`, `DiagramFrame`, `MathBlock`, `StepItem`) | `VideoTypography.tsx` (`VideoHeading`, `VideoKicker`, `VideoCaption`) + re-export `core/typography` | `render-inline.tsx`, `code-view.tsx` |
| **Dữ liệu & Biểu đồ (`data/`)** | `data/`: `BarChartBlock`, `DataTableBlock`, `DonutGaugeRing`, `KpiMetricTile`, `LineAreaChart`, `ProgressBenchmarkBar`, `ScatterPlotMatrix` | — *(dùng `domains/charts/`)* | — *(dùng `DomainFigureView`)* |
| **Sơ đồ (`diagrams/`)** | `diagrams/`: `ConnectorAnnotation`, `CycleRadialDiagram`, `HierarchyTreeGraph`, `MatrixQuadrant2x2`, `ProcessChevronFlow`, `TimelineRail`, `VennOverlapDiagram` | — | — |
| **Media & Tương tác (`media/`)** | `media/`: `BeforeAfterCompare`, `CalloutBox`, `DeviceMockupFrame`, `FootnoteReferenceBar`, `MediaMaskFrame`, `QuotePullBlock` | `VideoCallout.tsx` | `book-image.tsx`, `audio-view.tsx`, `video-view.tsx`, `video-player.tsx`, `simulation-view.tsx` |
| **Surfaces & Signatures (`signatures/`)** | `signatures/`: `ArchitectureNodeCanvas`, `BentoShowcaseGrid`, `BlueprintSpecSheet`, `EditorialTheoremCard`, `FocusSpotlightLens`, `LiquidGlassPanel`, `LiveFormulaInspector`, `MarginaliaLayout`, `SumiInkAnnotation` | `VideoSurfaceCard.tsx` + re-export `core/{motion,surfaces,effects}` | — |
| **Metadata & Barrel** | `index.ts`, `registry.ts`, `tokens.ts`, `types.ts`, `utils.ts` | `index.ts` | `index.ts` |

### 4B. Giải thích Sự Lệch pha ở `primitives/` & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha ở Ngăn `primitives/`

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. `slidekit` phình to (50 file) & lấn sân sang `domains/` và `layouts/`** | `primitives/data/*` (7 file biểu đồ) trùng vai trò với `domains/charts/`; `signatures/BentoShowcaseGrid` & `MarginaliaLayout` thực chất là bố cục trang (`layouts/`); `signatures/` chứa cả `EditorialTheoremCard` & `LiveFormulaInspector`. | **Lệch pha kỹ thuật** *(lịch sử phát triển tập trung vào 36 primitives trước khi tách 6 ngăn chuẩn)*. | **Phân định lại ranh giới:** biểu đồ dữ liệu giữ ở `domains/charts/` (hoặc `@webdocs/domain-visuals`), bố cục trang đưa về `layouts/`. |
| **2. `remotion` phân tán ngược vào `core/` & `layouts/`** | 29 file hiển thị (`typography/`, `surfaces/`, `effects/`) nằm trong `core/` và `CalloutBox`/`StepBadge` nằm trong `layouts/overlays/`, nên `primitives/` chỉ còn 4 file. | **Lệch pha kỹ thuật** *(khiến `primitives/` của `remotion` mỏng hơn hẳn `slidekit` dù chức năng tương đương)*. | **Gom phần hiển thị nguyên tử về `primitives/`**, giữ alias `@deprecated` tại nơi cũ. |
| **3. Tập Primitive Cơ sở chưa tương đương** | `mdx-book` mạnh về Media/Inline (`audio`, `video`, `simulation`, `book-image`, `code-view`, `render-inline`); `slidekit` mạnh về visual blocks (36 primitives) nhưng thiếu media tương tác; `remotion` mới có 3 component cơ bản (`VideoTypography`, `VideoSurfaceCard`, `VideoCallout`). | **Lệch pha bán chủ đích** *(Sách cần `audio`/`simulation`, Video cần `surface`/`callout`, Slide cần `diagram`/`KPI`)*. | **Chuẩn hóa 5 nhóm Primitive Cốt lõi** trên cả 3 Studio, đồng thời cho phép mỗi Studio có nhóm mở rộng đặc thù riêng. |
| **4. Trùng lặp nội bộ trong `slidekit-studio`** | Cùng tồn tại 4 file ở gốc `primitives/` (`CodeBlock.tsx`, `DiagramFrame.tsx`, `MathBlock.tsx`, `StepItem.tsx`) song song với `primitives/core/*.tsx`. | **Lệch pha nội bộ (nợ kỹ thuật)** *(tồn tại từ đợt tái cấu trúc cũ)*. | **Hợp nhất về `primitives/core/`** (hoặc chuyển 4 file gốc thành re-export 1 dòng rồi xóa dần). |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao cho `primitives/`

1. **Áp dụng nguyên tắc *"Atomic, Domain-Agnostic Content Primitives"*:**
   - Ngăn `primitives/` chỉ chứa các **khối nội dung nguyên tử không gắn môn học** (không chứa biểu đồ thống kê/hàm số theo miền và không chứa layout chia cột toàn trang).
2. **Chuẩn hóa 5 Nhóm Primitive Cốt lõi trên cả 3 Studio:**
   - **Text & Math:** `MathBlock` / `EquationDerivation` (`slidekit`), `VideoTypography` / `Latex` (`remotion`), `render-inline` (`mdx-book`).
   - **Code & Terminal:** `CodeBlock` / `DiffCodeBlock` / `TerminalBlock` (`slidekit`), `CodeWindow` (`remotion`), `code-view` (`mdx-book`).
   - **Callout & Surface:** `CalloutBox` / `QuotePullBlock` / `LiquidGlassPanel` (`slidekit`), `VideoCallout` / `VideoSurfaceCard` (`remotion`), `statement-list` / callout (`mdx-book`).
   - **Media & Embed:** `MediaMaskFrame` / `DeviceMockupFrame` (`slidekit`), `VideoClip` / `ImageFrame` (`remotion`), `book-image` / `audio-view` / `video-view` / `simulation-view` (`mdx-book`).
   - **Annotation & Step:** `StepItem` / `DiagramFrame` / `ConnectorAnnotation` (`slidekit`), `StepBadge` (`remotion`), chú thích hình/bước (`mdx-book`).
3. **Hướng chuẩn hóa sâu (tùy chọn cho giai đoạn tiếp theo):**
   - Tương tự cách đã tách `@webdocs/domain-visuals` cho Ngăn 4 (`domains/`), các primitive thuần React ít phụ thuộc phương tiện (`MathBlock`, `CodeView`, `CalloutBox`, `BeforeAfterCompare`) có thể gom về một gói lõi dùng chung **`@webdocs/ui-primitives`** để 3 Studio chỉ việc bọc theme và motion/step riêng.

---

## 5. Danh mục `domains/` của từng `js-interface`

### 5A. Ma trận 26 Component Miền Chuẩn (`COMPUTE_VISUAL_CONTRACT`)

| Lĩnh vực | Component chuẩn (`@webdocs/domain-visuals`) | `slidekit-studio` (`src/lib/domains/`) | `remotion-studio` (`domainVisuals.tsx`) | `mdx-book-studio` (`DomainFigureView`) |
| --- | --- | --- | --- | --- |
| **Toán (6)** | `VariationTableView` | `SlideVariationTable` | `DomainVariationTable` | `component="VariationTableView"` |
| **Toán** | `SignTableView` | `SlideSignTable` | `DomainSignTable` | `component="SignTableView"` |
| **Toán** | `NumberLineView` | `SlideNumberLine` | `DomainNumberLine` | `component="NumberLineView"` |
| **Toán** | `CoordinatePlaneView` | `SlideCoordinatePlane` | `DomainCoordinatePlane` | `component="CoordinatePlaneView"` |
| **Toán** | `GeometryCanvasView` | `SlideGeometryCanvas` | `DomainGeometryCanvas` | `component="GeometryCanvasView"` |
| **Toán** | `GraphCanvasView` | `SlideGraphCanvas` | `DomainGraphCanvas` | `component="GraphCanvasView"` |
| **Vật lý (5)** | `ForceVectorView` | `SlideForceVector` | `DomainForceVector` | `component="ForceVectorView"` |
| **Vật lý** | `ElectricCircuitView` | `SlideElectricCircuit` | `DomainElectricCircuit` | `component="ElectricCircuitView"` |
| **Vật lý** | `EnergyLevelView` | `SlideEnergyLevel` | `DomainEnergyLevel` | `component="EnergyLevelView"` |
| **Vật lý** | `RayOpticsBenchView` | `SlideRayOpticsBench` | `DomainRayOpticsBench` | `component="RayOpticsBenchView"` |
| **Vật lý** | `ThermoCycleDiagramView` | `SlideThermoCycleDiagram` | `DomainThermoCycleDiagram` | `component="ThermoCycleDiagramView"` |
| **Hóa học (7)** | `BohrAtomView` | `SlideBohrAtom` | `DomainBohrAtom` | `component="BohrAtomView"` |
| **Hóa học** | `OrbitalBoxView` | `SlideOrbitalBox` | `DomainOrbitalBox` | `component="OrbitalBoxView"` |
| **Hóa học** | `EnergyProfileView` | `SlideEnergyProfile` | `DomainEnergyProfile` | `component="EnergyProfileView"` |
| **Hóa học** | `PeriodicTableHighlightView` | `SlidePeriodicTableHighlight` | `DomainPeriodicTableHighlight` | `component="PeriodicTableHighlightView"` |
| **Hóa học** | `MoleculeDiagramView` | `SlideMoleculeDiagram` | `DomainMoleculeDiagram` | `component="MoleculeDiagramView"` |
| **Hóa học** | `TitrationBenchView` | `SlideTitrationBench` | `DomainTitrationBench` | `component="TitrationBenchView"` |
| **Hóa học** | `ElectrochemicalCellView` | `SlideElectrochemicalCell` | `DomainElectrochemicalCell` | `component="ElectrochemicalCellView"` |
| **Biểu đồ (5)** | `BoxPlotView` | `SlideBoxPlot` | `DomainBoxPlot` | `component="BoxPlotView"` |
| **Biểu đồ** | `HistogramView` | `SlideHistogram` | `DomainHistogram` | `component="HistogramView"` |
| **Biểu đồ** | `ScatterRegressionView` | `SlideScatterRegression` | `DomainScatterRegression` | `component="ScatterRegressionView"` |
| **Biểu đồ** | `BarChartView` | `SlideBarChart` | `DomainBarChart` | `component="BarChartView"` |
| **Biểu đồ** | `LineChartView` | `SlideLineChart` | `DomainLineChart` | `component="LineChartView"` |
| **Mã nguồn (3)** | `CodeWindowView` | `SlideCodeWindow` | `DomainCodeWindow` | `component="CodeWindowView"` |
| **Mã nguồn** | `CodeDiffView` | `SlideCodeDiff` | `DomainCodeDiff` | `component="CodeDiffView"` |
| **Mã nguồn** | `TraceTableView` | `SlideTraceTable` | `DomainTraceTable` | `component="TraceTableView"` |

### 5B. So sánh cấu trúc thư mục `src/lib/domains/` trên 3 Studio

| Thư mục con | `slidekit-studio` (7 file) | `remotion-studio` (158 file) | `mdx-book-studio` (7 file) |
| --- | --- | --- | --- |
| Gốc `domains/` | `index.ts`, `theme.ts` | `index.ts`, `domainVisuals.tsx` | `index.ts`, `domain-figure-view.tsx` |
| `domains/math/` | `index.tsx` (6 `Slide*`) | 70 file (`MathDomain` — native animations + context + bounds) | `index.ts` |
| `domains/physics/` | `index.tsx` (5 `Slide*`) | 29 file (`PhysicsDomain` — native simulations & stage) | `index.ts` |
| `domains/chemistry/` | `index.tsx` (7 `Slide*`) | 18 file (`ChemistryDomain` — native THPT/HSG/VChO) | `index.ts` |
| `domains/charts/` | `index.tsx` (5 `Slide*`) | 24 file (`ChartsDomain` — native animated charts) | `index.ts` |
| `domains/code/` | `index.tsx` (3 `Slide*`) | 15 file (`CodeDomain` — native walkthroughs & traces) | `index.ts` |

### 5C. Giải thích Sự Lệch pha ở `domains/` & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha ở Ngăn `domains/`

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. Chênh lệch quy mô gấp >22 lần (`158` vs `7` vs `7`)** | `slidekit` & `mdx-book` chỉ là *Thin Wrapper* cho 26 `@webdocs/domain-visuals`; `remotion` giữ song song 26 `Domain*` cùng ~130+ component native theo frame (`math` 70, `physics` 29, `chemistry` 18, `charts` 24, `code` 15). | **Hỗn hợp** *(nhóm trùng 1-1 như `VariationTable`, `BohrAtom`, `ForceVector` là nợ kỹ thuật; nhóm chuyên sâu HSG/3D như `PhaseDiagramPT`, `CrystalLattice3D`, `HessCycleDiagram` là tài sản mở rộng quý)*. | **Tách 2 lớp rõ ràng:** thu gọn dần nhóm trùng 1-1 về `Domain*`, còn nhóm chuyên sâu thăng hạng lên `@webdocs/domain-visuals` (Wave 3). |
| **2. Cách phân bổ file trong 5 thư mục con** | `slidekit` đặt 26 `Slide*` rải đều vào 5 thư mục con; `remotion` gom 26 `Domain*` vào 1 file `domainVisuals.tsx` còn 5 thư mục con chứa 156 file native; `mdx-book` gom vào 1 dispatcher `domain-figure-view.tsx` và 5 thư mục con là barrel mỏng. | **Lệch pha tổ chức nội bộ** *(khiến cấu trúc bên trong `domains/{math,physics,chemistry,charts,code}/` không tương đồng về vai trò)*. | **Chuẩn hóa vai trò 5 thư mục con:** luôn là nơi chứa bộ wrapper chuẩn theo từng môn, phần mở rộng native tách riêng vào `extensions/` hoặc `native/`. |
| **3. Cơ chế truyền dữ liệu & kích hoạt** | `slidekit` truyền JSX props + `style` (`SlideTheme`); `remotion` truyền JSX props + `progress` (`useMotionProgress`); `mdx-book` truyền `DomainFigureBlock` JSON đã kiểm tra schema build-time. | **Có chủ đích theo đặc thù phương tiện** *(MDX sách bắt buộc phải serialize được thành JSON tĩnh, Slide/Video truyền props trực tiếp)*. | **Giữ nguyên cơ chế gọi**, chỉ đảm bảo cùng 1 bộ `DOMAIN_VISUAL_SCHEMAS` và 15 `adapt*ToProps`. |
| **4. Đổi mới học thuật bị cô lập ở `remotion`** | Nhiều component khoa học bậc cao chỉ tồn tại trong `remotion/domains/` (`ReactionKineticsView`, `EquilibriumShiftLab`, `SpectrumAnalyzer`, `OpticsWave`...) mà Slide và Sách chưa dùng được. | **Lệch pha năng lực dài hạn** *(cản trở việc tái sử dụng bài giảng đa kênh cho khối THPT/HSG)*. | **Thiết lập quy trình thăng hạng lên `@webdocs/domain-visuals`** theo từng đợt Wave. |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao cho `domains/`

1. **Tách rạch ròi 2 lớp (*Canonical Domain Views* vs *Studio Extensions*):**
   - **Lớp 1 (Chuẩn bắt buộc, đồng bộ 100%):** 26 component từ `@webdocs/domain-visuals` (và các Wave kế tiếp), được đặt đúng vào 5 thư mục con `domains/{math,physics,chemistry,charts,code}/` ở cả 3 Studio. (Ở `remotion-studio`, tách 26 `Domain*` từ `domainVisuals.tsx` về đúng 5 thư mục con và giữ `domainVisuals.tsx` làm barrel).
   - **Lớp 2 (Mở rộng đặc thù phương tiện):** Phần native riêng của `remotion` (animation vật lý liên tục, 3D frame-by-frame) đưa vào thư mục con `native/` hoặc `extensions/`, tách biệt hẳn khỏi 26 chuẩn chung.
2. **Quy trình "Thăng hạng lên `@webdocs/domain-visuals`" (Promotion Pipeline):**
   - Rút phần dựng SVG/toán học thuần của các component chuyên sâu giá trị cao từ `remotion` (`PhaseDiagramPT`, `HessCycleDiagram`, `ReactionKineticsView`, `CrystalLattice3D`, `SpectrumAnalyzer`) đưa vào `@webdocs/domain-visuals` + `COMPUTE_VISUAL_CONTRACT`, từ đó tự động mở khóa cho cả `slidekit-studio` và `mdx-book-studio`.
3. **Lộ trình dọn trùng lặp 1-1:**
   - Gắn `@deprecated` có lộ trình cho các component native ở `remotion` trùng 1-1 với 26 `Domain*`, chuyển dần các video mẫu sang `Domain*` rồi gỡ bỏ bản trùng.

### 5D. Đề nghị Chuẩn hóa Đặt tên (`Slide*` / `Video*` / `Book*`) & Cấu trúc Đồng nhất `src/lib/domains/`

Theo yêu cầu đồng bộ trực quan và đặt tên theo hướng của `slidekit-studio`, toàn bộ 26 component miền trên cả 3 Studio được chuẩn hóa về **cùng quy ước tiền tố phương tiện** và **cùng cấu trúc thư mục `src/lib/domains/`**:

#### 1. Quy ước đặt tên thống nhất (bỏ `Domain*` & bỏ cách gọi chỉ qua `component="...View"`)

- **Lõi dùng chung (`@webdocs/domain-visuals`):** giữ tên chuẩn `<Name>View` (ví dụ `VariationTableView`).
- **`slidekit-studio`:** **`Slide<Name>`** (ví dụ `SlideVariationTable`, `SlideForceVector`, `SlideBohrAtom`, `SlideBoxPlot`, `SlideCodeWindow`).
- **`remotion-studio`:** **`Video<Name>`** (ví dụ `VideoVariationTable`, `VideoForceVector`, `VideoBohrAtom`, `VideoBoxPlot`, `VideoCodeWindow` — **thay thế hoàn toàn tiền tố `Domain*`**).
- **`mdx-book-studio`:** **`Book<Name>`** (ví dụ `BookVariationTable`, `BookForceVector`, `BookBohrAtom`, `BookBoxPlot`, `BookCodeWindow` — xuất khẩu thành **26 component React độc lập** tương đương `Slide*` và `Video*`; còn `DomainFigureView` chỉ giữ vai trò bộ điều phối JSON cho compiler MDX đọc thẻ `<DomainFigure>`, đặt gọn trong `domains/dispatcher/`).

#### 2. Bảng đối xứng 26 Component Miền theo quy ước mới (`Slide*` | `Video*` | `Book*`)

| Thư mục (`src/lib/domains/`) | `@webdocs/domain-visuals` | `slidekit-studio` (`Slide*`) | `remotion-studio` (`Video*`) | `mdx-book-studio` (`Book*`) |
| --- | --- | --- | --- | --- |
| `math/` (6) | `VariationTableView` | `SlideVariationTable` | `VideoVariationTable` | `BookVariationTable` |
| `math/` | `SignTableView` | `SlideSignTable` | `VideoSignTable` | `BookSignTable` |
| `math/` | `NumberLineView` | `SlideNumberLine` | `VideoNumberLine` | `BookNumberLine` |
| `math/` | `CoordinatePlaneView` | `SlideCoordinatePlane` | `VideoCoordinatePlane` | `BookCoordinatePlane` |
| `math/` | `GeometryCanvasView` | `SlideGeometryCanvas` | `VideoGeometryCanvas` | `BookGeometryCanvas` |
| `math/` | `GraphCanvasView` | `SlideGraphCanvas` | `VideoGraphCanvas` | `BookGraphCanvas` |
| `physics/` (5) | `ForceVectorView` | `SlideForceVector` | `VideoForceVector` | `BookForceVector` |
| `physics/` | `ElectricCircuitView` | `SlideElectricCircuit` | `VideoElectricCircuit` | `BookElectricCircuit` |
| `physics/` | `EnergyLevelView` | `SlideEnergyLevel` | `VideoEnergyLevel` | `BookEnergyLevel` |
| `physics/` | `RayOpticsBenchView` | `SlideRayOpticsBench` | `VideoRayOpticsBench` | `BookRayOpticsBench` |
| `physics/` | `ThermoCycleDiagramView` | `SlideThermoCycleDiagram` | `VideoThermoCycleDiagram` | `BookThermoCycleDiagram` |
| `chemistry/` (7) | `BohrAtomView` | `SlideBohrAtom` | `VideoBohrAtom` | `BookBohrAtom` |
| `chemistry/` | `OrbitalBoxView` | `SlideOrbitalBox` | `VideoOrbitalBox` | `BookOrbitalBox` |
| `chemistry/` | `EnergyProfileView` | `SlideEnergyProfile` | `VideoEnergyProfile` | `BookEnergyProfile` |
| `chemistry/` | `PeriodicTableHighlightView` | `SlidePeriodicTableHighlight` | `VideoPeriodicTableHighlight` | `BookPeriodicTableHighlight` |
| `chemistry/` | `MoleculeDiagramView` | `SlideMoleculeDiagram` | `VideoMoleculeDiagram` | `BookMoleculeDiagram` |
| `chemistry/` | `TitrationBenchView` | `SlideTitrationBench` | `VideoTitrationBench` | `BookTitrationBench` |
| `chemistry/` | `ElectrochemicalCellView` | `SlideElectrochemicalCell` | `VideoElectrochemicalCell` | `BookElectrochemicalCell` |
| `charts/` (5) | `BoxPlotView` | `SlideBoxPlot` | `VideoBoxPlot` | `BookBoxPlot` |
| `charts/` | `HistogramView` | `SlideHistogram` | `VideoHistogram` | `BookHistogram` |
| `charts/` | `ScatterRegressionView` | `SlideScatterRegression` | `VideoScatterRegression` | `BookScatterRegression` |
| `charts/` | `BarChartView` | `SlideBarChart` | `VideoBarChart` | `BookBarChart` |
| `charts/` | `LineChartView` | `SlideLineChart` | `VideoLineChart` | `BookLineChart` |
| `code/` (3) | `CodeWindowView` | `SlideCodeWindow` | `VideoCodeWindow` | `BookCodeWindow` |
| `code/` | `CodeDiffView` | `SlideCodeDiff` | `VideoCodeDiff` | `BookCodeDiff` |
| `code/` | `TraceTableView` | `SlideTraceTable` | `VideoTraceTable` | `BookTraceTable` |

#### 3. Cấu trúc thư mục chuẩn `src/lib/domains/` trên cả 3 Studio

- **Đưa toàn bộ về cùng `src/lib/domains/`:** gốc `src/lib/domains/` trên cả 3 Studio chỉ còn duy nhất `index.ts` *(cộng `dist/` nếu build workspace)* và các thư mục con chuẩn:
  - **5 thư mục môn học bắt buộc (`math/`, `physics/`, `chemistry/`, `charts/`, `code/`):** trực tiếp chứa và xuất khẩu đúng 26 component `Slide*` / `Video*` / `Book*` tương ứng.
  - **`remotion-studio`:** xóa bỏ tệp nguyên khối `domainVisuals.tsx` ở gốc `domains/` (phân tán 26 `Video*` về đúng 5 thư mục môn học); toàn bộ component native theo frame giữ gọn trong `src/lib/domains/native/`.
  - **`mdx-book-studio`:** trực tiếp chứa 26 `Book*` trong 5 thư mục môn học; chuyển `domain-figure-view.tsx` vào `src/lib/domains/dispatcher/`.
  - **`slidekit-studio`:** chuyển `theme.ts` vào `src/lib/domains/shared/` để gốc `domains/` sạch 100%.

```text
src/lib/domains/
├── index.ts          # Barrel: xuất khẩu 5 namespace môn học (+ dispatcher/native nếu có)
├── math/             # BẮT BUỘC (6): *VariationTable, *SignTable, *NumberLine, *CoordinatePlane, *GeometryCanvas, *GraphCanvas
├── physics/          # BẮT BUỘC (5): *ForceVector, *ElectricCircuit, *EnergyLevel, *RayOpticsBench, *ThermoCycleDiagram
├── chemistry/        # BẮT BUỘC (7): *BohrAtom, *OrbitalBox, *EnergyProfile, *PeriodicTableHighlight, *MoleculeDiagram, *TitrationBench, *ElectrochemicalCell
├── charts/           # BẮT BUỘC (5): *BoxPlot, *Histogram, *ScatterRegression, *BarChart, *LineChart
├── code/             # BẮT BUỘC (3): *CodeWindow, *CodeDiff, *TraceTable
├── shared/           # Tùy chọn (slidekit): theme.ts
├── dispatcher/       # Tùy chọn (mdx-book): domain-figure-view.tsx (bộ điều phối JSON cho MDX)
└── native/           # Tùy chọn (remotion): các component animation frame-by-frame đặc thù video
```

---

## 6. Danh mục `compute/` của từng `js-interface`

| Thành phần | `slidekit-studio` (`src/lib/compute/` · 9 file) | `remotion-studio` (`src/lib/compute/` · 2 file) | `mdx-book-studio` (`src/lib/compute/` · 2 file + `src/compiler/`) |
| --- | --- | --- | --- |
| **Barrel** | `index.ts` | `index.ts` | `index.ts` (`src/lib/compute/`) & `src/compiler/index.ts` |
| **Component `SceneIR`** | `FastSceneInteractive.tsx` (xuất kèm alias `FastSceneView`), `FastSceneSvg.tsx`, `FastSceneCanvas.tsx`, `FastTableView.tsx` | `jsCompute.tsx`: `FastSceneView` (`SceneIRCanvas` `@deprecated`) | `fast-scene-view.tsx`: `FastSceneView` (`UnifiedSceneView` cho interactive + print) |
| **Error Boundary** | `error-boundary.tsx` (re-export `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage`) | Re-export `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` trong `jsCompute.tsx` | Re-export `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` trong `index.ts` |
| **Adapters 12 gói `fast*`** | `adapters.ts` (`computeFastCalcPlot`, `computeFastCalcIntegralVisual`, `computeFastGeoFigure`, `computeFastGeo3dCube`, `computeFastGraphTrace`, `computeFastStatsSummary`, `computeFastMechanicsProjectile`, `computeFastThermoCarnot`, `computeFastEmWave`, `computeFastNuclearBohr`, `computeFastGeneralBohr`, `computeFastInorganicComplex`, `computeFastOrganicMolecule`, `computeFastAppliedCft` + `SLIDE_DOMAIN_ADAPTERS` & `buildSlideDomainProps` nối 15 `adapt*ToProps`) | `jsCompute.tsx`: 12/12 gói `fast*` (`buildFastGraphDijkstraScene`, `fromFastGeneralBohrConfig`, `fromFastNuclearBohrLevels`, `fromFastCalcVariationToDomain`, `fromFastStatsBoxToDomain`, `fromFastStatsRegressionToDomain`, các helper `fromFast*` + 5 hàm legacy đánh dấu `@deprecated` + re-export 15 `adapt*ToProps`) | `src/compiler/run-figure.ts`: `runFastFigure` (chạy 12/12 gói `fast*` lúc build sách), `runDomainFigure`, `runFastDomainFigure` (nối 15 `adapt*ToProps` + `validateDomainVisualData`) |
| **Theme & Helpers** | `theme-mapper.ts`, `scene-helpers.ts` | Map theme qua `UnifiedSceneView` | `src/compiler/figure-palette.ts`, `check-svg.ts`, `disk-cache.ts` |

### 6B. Giải thích Sự Lệch pha ở `compute/` & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha nội bộ ở Ngăn `compute/`

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. Độ phân rã module cực đoan** | `slidekit` tách 9 file (nhưng `adapters.ts` gần 1.000 dòng); `remotion` dồn tất cả vào 1 file nguyên khối `jsCompute.tsx` (>1.100 dòng); `mdx-book` giữ `compute/` 2 file và đặt logic chạy `fast*` ở `src/compiler/run-figure.ts` (>600 dòng). | **Lệch pha cấu trúc nội bộ** *(file nguyên khối lớn khó tree-shaking, khó đọc và dễ xung đột khi sửa song song)*. | **Chia nhỏ theo chuẩn module 5 thành phần**, tách adapter theo 3 nhóm môn (`math`, `physics`, `chemistry`). |
| **2. Nhân bản logic Theme & kiểm tương phản** | `slidekit` tự viết `theme-mapper.ts` (kiểm WCAG AA); `mdx-book` tự viết `compiler/figure-palette.ts` + `check-svg.ts`; `remotion` map trực tiếp qua `UnifiedSceneView`. | **Lệch pha kỹ thuật** *(lặp lại cùng một nghiệp vụ kiểm tra tương phản và chuyển đổi bảng màu cho `fast*`)*. | **Tập trung vào `@webdocs/scene-renderer/theme-bridge`**, 3 Studio chỉ truyền `InterfaceThemeName`. |
| **3. Độ bền runtime & cách ly lỗi không đồng đều** | `mdx-book` chạy `fast*` trong tiến trình con có timeout 20s + `withDiskCache`; `slidekit` & `remotion` gọi đồng bộ trực tiếp trong React render (mới bọc hiển thị bằng `FastComputeErrorBox`). | **Lệch pha độ bền** *(nếu một gói `fast*` ném lỗi hoặc dữ liệu đầu vào biên bị NaN, Slide/Video dễ văng khỏi render nếu không bọc `try/catch` chuẩn)*. | **Bổ sung wrapper `safeRunFastCompute`** ở tầng dùng chung để chuẩn hóa bắt lỗi, đo thời gian và trả kết quả an toàn cho `FastComputeErrorBox`. |
| **4. Trộn lẫn mã mới và mã legacy trong cùng một file** | `remotion/jsCompute.tsx` trộn 20+ hàm `fromFast*` cũ (có 5 hàm `@deprecated`) chung với `FastSceneView` & 15 `adapt*ToProps`; `slidekit/adapters.ts` trộn 14 `computeFast*` với `SLIDE_DOMAIN_ADAPTERS`. | **Lệch pha bảo trì** *(người mới khó phân biệt API nào là chuẩn hiện hành, API nào sắp bỏ)*. | **Tách riêng `legacy.ts`** cho mọi hàm `@deprecated`, giữ lõi chính chỉ xuất API chuẩn. |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao cho `compute/`

1. **Chuẩn hóa cấu trúc 5 thành phần bên trong `src/lib/compute/`** *(với `mdx-book` áp dụng tương ứng cho `src/compiler/` phần chạy `fast*`)*:
   - `index.ts`: barrel duy nhất, chỉ xuất `FastSceneView`, `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage`, và bộ adapter chuẩn.
   - `fast-scene-view.tsx`: 1 component hiển thị `SceneIR` duy nhất (hỗ trợ `mode` / `playback` / `print` theo phương tiện).
   - `error-boundary.tsx`: tái xuất trực tiếp từ `@webdocs/scene-renderer`.
   - `adapters/{math,physics,chemistry}.ts`: chia nhỏ theo 3 nhóm môn thay cho file >1.000 dòng, ưu tiên gọi 15 `adapt*ToProps` + `safeRunFastCompute`.
   - `legacy.ts`: cô lập toàn bộ hàm `@deprecated` (`fromFast*` cũ, `SceneIRCanvas`, `FastSceneSvg`/`FastSceneCanvas` alias) để dễ xóa sạch khi hết caller.
2. **Đưa `validateThemeContrast` & `safeRunFastCompute` về `@webdocs/scene-renderer`:**
   - Mọi Studio dùng chung một bộ chuyển đổi theme và hàm thực thi an toàn, không viết lại `theme-mapper.ts` hay `figure-palette.ts` riêng lẻ.

### 6C. Yêu cầu Chuẩn hóa Triệt để Ngăn `compute/` (0 Re-export, 0 Legacy/`@deprecated`, Bỏ `src/compiler/` ở `mdx-book`)

Bổ sung chỉ đạo chuẩn hóa triệt để cho Ngăn 5 (`src/lib/compute/`), **thay thế** phương án giữ `legacy.ts` nêu ở `6B`:

#### 1. Hiện trạng đo được cần xử lý dứt điểm (sau `plan-024`)

| Studio | Hiện trạng `src/lib/compute/` & ngoài `src/lib/` | Tồn đọng vi phạm cần xóa |
| --- | --- | --- |
| **`slidekit-studio`** | 7 tệp (`fast-engines.ts` 970 dòng, `fast-error-box.tsx` 7 dòng, `fast-scene-view.tsx` 206 dòng, `fast-table-view.tsx` 82 dòng, `scene-helpers.ts` 64 dòng, `theme-mapper.ts` 50 dòng, `index.ts` 67 dòng) | `fast-error-box.tsx` (7 dòng) chỉ re-export `@webdocs/scene-renderer`; `fast-engines.ts` còn 1 re-export; `scene-helpers.ts` và `theme-mapper.ts` nằm rời ở gốc. |
| **`remotion-studio`** | 5 tệp (`fast-engines.ts` 902 dòng, `fast-error-box.tsx` 7 dòng, `fast-scene-view.tsx` 75 dòng, `fast-table-view.tsx` 41 dòng, `index.ts` 16 dòng) | `fast-engines.ts` **còn 5 hàm `@deprecated`**; `fast-error-box.tsx` (7 dòng) chỉ re-export `@webdocs/scene-renderer`. |
| **`mdx-book-studio`** | 5 tệp trong `compute/` (`fast-engines.ts` 7 dòng, `fast-error-box.tsx` 7 dòng, `fast-scene-view.tsx` 194 dòng, `fast-table-view.tsx` 42 dòng, `index.ts` 11 dòng) + **22 tệp trong `src/compiler/`** | `fast-engines.ts` (7 dòng) **re-export rỗng từ `../../compiler/run-figure.ts`**; `fast-error-box.tsx` (7 dòng) re-export rỗng; toàn bộ lõi chạy `fast*` (`run-figure.ts` 626 dòng, `check-svg.ts` 167 dòng, `figure-palette.ts` 56 dòng, `disk-cache.ts` 122 dòng) nằm ngoài `src/lib/` trong `src/compiler/`. |

#### 2. Bốn nguyên tắc chuẩn hóa triệt để

1. **Không chấp nhận re-export:**
   - Xóa bỏ toàn bộ tệp/khối re-export rỗng (`fast-error-box.tsx` chỉ re-export `FastComputeErrorBox` / `isAnyFastError` / `formatFastErrorMessage`, `mdx-book/compute/fast-engines.ts` re-export từ `src/compiler/`, re-export trong `slidekit/compute/fast-engines.ts`).
   - Caller cần `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` thì nhập trực tiếp từ `@webdocs/scene-renderer`, hoặc dùng wrapper có giá trị phương tiện thực sự (áp theme/surface của Studio).
2. **Loại bỏ triệt để legacy & `@deprecated`:**
   - Không tạo `legacy.ts`. Xóa sạch **5 hàm `@deprecated`** trong `remotion-studio/src/lib/compute/fast-engines.ts` và mọi hàm chuyển đổi cũ trùng lặp với 15 `adapt*ToProps`; cập nhật toàn bộ caller/test về API chuẩn.
3. **Đồng bộ hẳn `mdx-book-studio` về `src/lib/compute/` và bỏ `src/compiler/`:**
   - Chuyển toàn bộ phần thực thi `fast*` (`run-figure.ts`, `check-svg.ts`, `figure-palette.ts`, `disk-cache.ts`) vào hẳn **`src/lib/compute/`** (để `mdx-book` sở hữu trọn vẹn tầng compute trong `src/lib/compute/` giống `slidekit` và `remotion`).
   - Chuyển 18 tệp biên dịch MDX sách (`parse-lesson.ts`, `read-book.ts`, `number-book.ts`, `cli.ts`, ...) vào **`src/lib/book/compiler/`** (đối xứng với `slidekit-studio/src/lib/slide/mdx/`), **xóa bỏ thư mục `src/compiler/`** ngoài `src/lib/`, và cập nhật `package.json` (`exports["./compiler"]`, `bin["mdx-books"]`) + `scripts/build-lib.mjs` để `fastdocs` không đứt gãy.
4. **Phân tách rạch ròi phần "Bắt buộc đồng bộ 100%" và phần "Bắt buộc khác nhau theo đặc thù phương tiện":**

| Nhóm | Bắt buộc đồng bộ 100% giữa 3 Studio | Bắt buộc khác nhau theo đặc thù phương tiện (giữ có chủ đích) |
| --- | --- | --- |
| **Cấu trúc `src/lib/compute/`** | Gốc `compute/` chỉ có `index.ts` và 4 thư mục chuẩn: `views/`, `engines/{math,physics,chemistry}.ts`, `theme/`, `runtime/` (0 tệp rời, 0 re-export). | Bên trong `views/`: `slidekit` tích hợp `SlideStage`/tương tác; `remotion` tích hợp `useSafeFrame` playback; `mdx-book` tích hợp print/SVG tĩnh & `runFastFigure` lúc build sách (`disk-cache`). |
| **Tên component & API công khai** | `FastSceneView`, `FastTableView` (cùng `Fast*ViewProps`), nhóm hàm `engines/` phân theo 3 môn `math`, `physics`, `chemistry`. | Cách truyền theme phương tiện (`SlideComputeStyleId` vs `VideoTheme` vs `BookThemeId`). |
| **Chất lượng & hợp đồng** | 0 re-export rỗng, 0 hàm `@deprecated`/legacy, 100% lỗi qua `safeRunFastCompute` & `FastComputeErrorBox` của `@webdocs/scene-renderer`. | `mdx-book` chạy `fast*` trong worker timeout 20s lúc build; `slidekit` & `remotion` chạy đồng bộ khi render. |

```text
src/lib/compute/
├── index.ts                  # Barrel: export trực tiếp từ nội bộ compute/ (0 re-export ngoài)
├── views/
│   ├── fast-scene-view.tsx   # FastSceneView (bọc UnifiedSceneView theo phương tiện)
│   └── fast-table-view.tsx   # FastTableView (bọc FastTableData theo phương tiện)
├── engines/
│   ├── math.ts               # Bộ thực thi 4 gói Toán (fastcalc, fastgeo, fastgraph, faststats)
│   ├── physics.ts            # Bộ thực thi 4 gói Vật lý (fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum)
│   └── chemistry.ts          # Bộ thực thi 4 gói Hóa học (fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry)
├── theme/                    # Map theme Studio -> theme SceneIR/SVG + kiểm tương phản
└── runtime/                  # safeRunFastCompute / scene-helpers / (disk-cache, check-svg ở mdx-book)
```

---

## 7. Danh mục `slide/ | video/ | book/` (Ngăn thứ 6 Đặc thù)

| Khía cạnh | `slidekit-studio`: `slide/` (217 file) | `remotion-studio`: `video/` (4 file + re-export `core/`) | `mdx-book-studio`: `book/` (16 file) |
| --- | --- | --- | --- |
| **Vỏ trình diễn đặc thù** | `templates/` (26 nhóm mục đích × 3 phong cách `academic-editorial`, `obsidian-kinetic`, `blueprint-studio` = 78 template hoàn chỉnh; 211 file) | `VideoSceneShell.tsx`, `VideoBeatOverlay.tsx`, `VideoTransitionTrack.tsx` | `book-page.tsx`, `book-toc.tsx`, `lesson-view.tsx`, `lesson-header.tsx`, `lesson-nav.tsx`, `locked-lesson.tsx` |
| **Công cụ biên soạn / Đọc / Điều khiển** | `mdx/` (3 file: `compileMdxDeck`, `splitMdxSlides`, ...), `registry.ts`, `registry-v2.ts` | Re-export `core/timeline`, `core/stage`, `core/runtime` | `preview.tsx`, `preview-content.tsx`, `preview-position.ts`, `reader-toolbar.tsx`, `reader-options.tsx`, `search.tsx` |
| **Hệ theme đặc thù phương tiện** | 3 phong cách tích hợp ngay trong `templates/` (`academic-editorial`, `obsidian-kinetic`, `blueprint-studio`) | Cấu hình nền & safe-area qua `VideoSceneShell` / `StageLayout` | `themes/`: `book-style-context.tsx`, `book-theme.tsx`, `classic/theme-root.tsx` + 3 stylesheet (`classic`, `modern`, `notebook`) |
| **Mã legacy / ghi chú di trú** | `templates/stem-geometry.ts` (`@deprecated`, kèm `STEM_GEOMETRY_MIGRATION_MAP`) | — | — |

### 7B. Giải thích Sự Lệch pha ở `slide/ | video/ | book/` & Cách thức Chuẩn hóa Đồng bộ Cao

#### Phân loại 4 điểm lệch pha ở Ngăn thứ 6 Đặc thù

| Khía cạnh lệch pha | Hiện trạng khác nhau giữa 3 Studio | Bản chất | Hướng xử lý |
| --- | --- | --- | --- |
| **1. Chênh lệch quy mô cực lớn (`217` vs `4` vs `16`)** | `slidekit/slide/` quá dày (217 file); `mdx-book/book/` cân đối (16 file); `remotion/video/` quá mỏng (4 file) vì toàn bộ khung Video (`stage/`, `timeline/`, `runtime/`, `platforms/*Stage`) đang nằm ở `core/` và `layouts/`. | **Lệch pha kỹ thuật** *(do phân bổ tài sản đặc thù phương tiện chưa đúng ngăn)*. | **Tái cân bằng Ngăn 6:** trả phần sân khấu/timeline video về `video/` và tách/rút gọn phần nhân bản ở `slide/`. |
| **2. Chiến lược Theming trái ngược hoàn toàn** | `mdx-book` dùng **1 bộ component + 3 file CSS theme** (`classic`, `modern`, `notebook`); `slidekit` tách cứng **3 file TSX độc lập** cho mỗi mục đích (26 × 3 = 78 template, 211 file); `remotion` chưa có `themes/` riêng trong `video/`. | **Lệch pha kiến trúc UI** *(cách nhân bản 3 file TSX ở `slidekit` làm chi phí bảo trì tăng gấp 3 lần)*. | **Chuyển dần sang mô hình `Theme Context + Token/CSS` giống `mdx-book`** cho các template mới. |
| **3. Pha trộn vai trò biên dịch / registry / nội dung** | `slidekit/slide/` chứa cả `mdx/` compiler + song song `registry.ts` & `registry-v2.ts` + `stem-geometry.ts` (`@deprecated`); `remotion/video/` chưa có `templates/` cảnh video; `mdx-book` để `exercise-*`/`solutions-tabs` ở `layouts/`. | **Lệch pha tổ chức nội bộ** *(mỗi Studio tự phát sinh cấu trúc con riêng trong Ngăn 6)*. | **Chuẩn hóa 4 tiểu-ngăn đồng bộ** bên trong Ngăn 6 (giống cấu trúc, khác nội dung). |
| **4. Khác biệt chức năng cốt lõi phương tiện** | Slide cần *Step/Deck/Print*; Video cần *Timeline/Beat/Aspect Ratio*; Sách cần *TOC/Progress/Paywall/Search/Reading Themes*. | **Có chủ đích** *(đây chính là lý do tồn tại Ngăn thứ 6 tách biệt)*. | **Giữ nguyên bản sắc riêng**, không ép giống về hành vi. |

#### Cách thức chuẩn hóa để đạt độ đồng bộ cao cho Ngăn 6

1. **Chuẩn hóa 4 tiểu-ngăn giống nhau bên trong `slide/ | video/ | book/`** *(cấu trúc giống nhau, nội dung đặc thù)*:
   - `shell/`: vỏ trình diễn chính (`SlideDeck`/`SlideStage`, `VideoSceneShell`/`PlatformStages`, `BookPage`/`LessonView`/`BookToc`).
   - `controls/`: điều hướng & tương tác phương tiện (`mdx/` compiler & step controls ở Slide; `timeline/` & `VideoBeatOverlay` ở Video; `reader-toolbar`, `reader-options`, `preview`, `search` ở Book).
   - `themes/`: cơ chế đổi giao diện tập trung (`SlideTheme` context, `VideoTheme` tokens, `BookTheme` + 3 CSS).
   - `templates/` *(hoặc `blocks/`)*: thư viện mẫu sẵn dùng theo phương tiện (78 slide templates, video scene templates, book exercise/locked-lesson blocks).
2. **Lộ trình tái cân bằng cụ thể cho từng Studio:**
   - **`remotion-studio/video/`:** Di chuyển `stage/`, `timeline/`, `runtime/` (từ `core/`) và `platforms/*Stage` (từ `layouts/`) vào `video/`; bổ sung bộ `video/templates/` cơ bản (Intro, Theorem, SplitCompare, Outro) để có thư viện mẫu tương đương `slidekit`.
   - **`slidekit-studio/slide/`:** Hợp nhất `registry.ts` & `registry-v2.ts`; với template mới dùng chung 1 component đọc `SlideTheme` thay vì nhân bản 3 file TSX; hoàn tất di trú 5 nhóm trong `STEM_GEOMETRY_MIGRATION_MAP` để xóa `stem-geometry.ts`.
   - **`mdx-book-studio/book/`:** Giữ làm chuẩn tham chiếu cho cơ chế `themes/` gọn sạch; chuyển `exercise-view`, `exercise-reveal`, `solutions-tabs` từ `layouts/` về `book/blocks/`.

### 7C. Kiến trúc Mục tiêu Thống nhất cho Ngăn 6 (`5 Tiểu-ngăn MECE + 4 Canonical Themes + 26/26 Templates`)

Thay thế đề xuất `4 tiểu-ngăn` có `controls/` hỗn tạp ở `7B`, Ngăn thứ 6 đặc thù (`src/lib/slide/` | `src/lib/video/` | `src/lib/book/`) được chuẩn hóa theo **3 trụ cột rõ vai trò, không trùng lặp**:

#### 1. Năm tiểu-ngăn MECE phân nhóm sâu đồng bộ & tiền tố nhận diện gói (`Slide*` | `Video*` | `Book*`)

Mọi component trong Ngăn 6 đều mang tiền tố **`Slide*`** (`slidekit`), **`Video*`** (`remotion`), hoặc **`Book*`** (`mdx-book`), và tổ chức theo **cùng cây phân nhóm con chi tiết** để dễ mở rộng từng nhóm độc lập về sau:

| Tiểu-ngăn & Nhóm con (`src/lib/<output>/`) | Vai trò duy nhất | Ví dụ `Slide*` | Ví dụ `Video*` | Ví dụ `Book*` |
| :--- | :--- | :--- | :--- | :--- |
| **`stage/`** (`shell/`, `view/`, `flow/`) | Vỏ sân khấu/sách, khung đơn vị & luồng nội dung | `SlideDeck`, `SlideStage`, `SlideFlowContainer` | `VideoSceneShell`, `VideoSafeAreaBox`, `VideoYoutubeStage` | `BookPage`, `BookLessonView`, `BookBlockView` |
| **`navigation/`** (`transitions/`, `overlays/`, `controls/`, `progress/`, `search/`) | Chuyển cảnh, lớp phủ, thanh điều khiển, tiến độ & tìm kiếm | `SlideMorphProvider`, `SlidePresenterControls`, `SlideStepProgress` | `VideoTransitionTrack`, `VideoBeatOverlay`, `VideoLowerThird` | `BookPageTurner`, `BookReaderToolbar`, `BookLessonDone`, `BookSearchForm` |
| **`compiler/`** (`parser/`, `assets/`, `cli/`) | Phân tích nguồn, xử lý tài nguyên & lệnh CLI | `compileSlideMdxDeck`, `slideMdxComponents` | `compileVideoScript`, `parseVideoSceneTimeline` | `parseBookLesson`, `compileBook`, `BookCompileError` |
| **`themes/`** (`editorial/`, `modern/`, `blueprint/`, `chalkboard/`) | 4 `CanonicalThemeId` đồng tên 100% | `SlideThemeProvider` + 4 theme | `VideoThemeProvider` + 4 theme | `BookTheme` + 4 CSS theme |
| **`templates/`** (`opening/`, `theory/`, `analysis/`, `practice/`, `stem/`, `shared/`, `registry.ts`) | 26/26 mục đích sư phạm chuẩn (1 component/mục đích đọc `CanonicalTheme`) | 26 `Slide*Template` (gộp từ 78 file nhân bản) | 26 `Video*Scene` | 26 `Book*Section` + `BookExerciseView` |

#### 2. Bộ 4 Theme chung (`CanonicalThemeId`) — Đồng bộ 100% tên gọi & cấu trúc tệp

Định nghĩa tại `@webdocs/scene-renderer` và `@webdocs/domain-visuals/theme`, dùng **cùng 4 tên chuẩn** trên cả 3 Studio (không giữ tên cũ `classic`/`notebook`/`academic-editorial`/`obsidian-kinetic`/`blueprint-studio` làm tên chính):
- `editorial` — Học thuật tinh gọn, nền giấy ấm.
- `modern` — Hiện đại, tương phản cao.
- `blueprint` — Kỹ thuật, lưới tọa độ rõ nét.
- `chalkboard` — Bảng phấn giảng dạy STEM.

#### 3. Bộ 26 Mục đích Sư phạm Chuẩn (`CANONICAL_TEMPLATE_PURPOSES`)

Đối xứng **26/26** trên cả 3 Studio (chia 5 nhóm: **Mở đầu 4**, **Lý thuyết 4**, **Phân tích 6**, **Thực hành 6**, **STEM 6**):
- **Mở đầu (4):** `lesson-intro`, `agenda-roadmap`, `section-divider`, `narrative-hook`.
- **Lý thuyết (4):** `concept-definition`, `intuition-analogy`, `key-takeaway-quote`, `theorem-proof`.
- **Phân tích (6):** `split-comparison`, `pillar-grid`, `visual-spotlight`, `timeline-evolution`, `data-story-chart`, `process-framework`.
- **Thực hành (6):** `step-derivation`, `code-walkthrough`, `worked-example`, `summary-checklist`, `closing-qa`, `system-architecture`.
- **STEM (6):** `function-analysis`, `physics-force-diagram`, `physics-experiment-lab`, `chemistry-reaction`, `chemistry-molecular`, `algorithm-trace`.
