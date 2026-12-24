# Đánh giá `rev-004`: Cơ chế Sử dụng & Hiển thị `js-compute-packages` trong `js-interface-packages`

**Ngày lập:** 2026-12-14  
**Phạm vi:** `js-interface-packages/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio` và 12 gói `js-compute-packages`  
**Liên quan:** [rev-001](rev-001_2026-12-12_danh-gia-thong-nhat-va-lech-pha-js-interface-packages.md) · [rev-003](rev-003_2026-12-13_danh-gia-thong-nhat-va-lech-pha-js-compute-packages.md) · [plan-014](../plans/plan-014_2026-12-14_tich-hop-4-goi-hoa-hoc-vao-interface-va-fastdocs.md)

---

## 1. Cơ chế Sử dụng `js-compute-packages` ở Từng Gói `js-interface-packages`

| Gói `js-interface-packages` | Cơ chế nạp & gọi `js-compute-packages` | Thành phần hiển thị | Vai trò của `SceneIR` vs SVG tĩnh |
| :--- | :--- | :--- | :--- |
| **`@webdocs/scene-renderer`** | Không gọi trực tiếp compute (chỉ import type `fastcalc/types` + theme bridge); nhận `SceneIR` làm đầu vào chuẩn. | `UnifiedSceneView` (`viewport.ts`, `theme-bridge.ts`, `playback.ts`, `latex-overlay.ts`, `hit-test.ts`). | Đóng vai trò **lõi hiển thị chung** cho cả 3 studio; hỗ trợ `fallbackSvg` khi `allPrimitives.length === 0`. |
| **`slidekit-studio`** (`:3002`) | Import trực tiếp qua Vite regex alias `^fast(...)$` trong `src/slide-kit/compute/adapters.ts` và các file `*.compute.ts` của Live Deck. | 2 nhánh song song:<br>1) `FastSceneSvg` → gọi `UnifiedSceneView`<br>2) `FastSceneInteractive` → tự render SVG riêng bằng `motion/react` + `fastcalc/ir` (`toViewportPoint`, `hitTestScene`). | `FastSceneSvg` dùng `UnifiedSceneView`; `FastSceneInteractive` tự vẽ lại nên chỉ nhận 5 primitive cơ bản (`line`, `polyline`, `circle`, `rect`, `text`). |
| **`remotion-studio`** (`:3003`) | Import trực tiếp qua Vite regex alias trong `src/adapters/jsCompute.tsx` và các composition `src/examples/*.tsx`. | 2 nhánh song song:<br>1) `SceneIRCanvas` → bọc `UnifiedSceneView` (`mode: 'svg-foreign-object'`, `progress` theo `useSafeFrame()`)<br>2) Adapter dữ liệu (`fromFastCalcVariation`, `fromFastStatsBoxGroup`, ...) → truyền props cho `@lib/math`, `@lib/charts`, `@lib/physics`, `@lib/chemistry`. | `SceneIRCanvas` hiển thị mọi `SceneIR` theo tiến trình frame; `@lib/*` vẽ component React/SVG riêng theo ngôn ngữ motion của Remotion. |
| **`mdx-book-studio`** (`:3100`) & `fastdocs` (`:3000`) | Chạy **build-time** trong tiến trình Node con (`run-figure.ts` → `FAST_RUNNER` / `PRESET_RUNNER`), sinh ra `{ scene, fallbackSvg, steps }`. | `FastSceneView` (`src/reader/fast-scene-view.tsx`) → gọi `UnifiedSceneView` (`mode: 'dom-overlay'`, `interactive`, `stepIndex`) + giữ `div[data-part="fast-scene-print-fallback"]` cho bản in `paged.css`. | **Cả hai cùng tồn tại:** `UnifiedSceneView` cho tương tác trên web, `fallbackSvg` (từ `renderSvg` của chính gói compute) cho in ấn/PDF và SSR. |

---

## 2. Điểm Đồng nhất & Bất nhất (Lệch pha) Hiện tại

### 2.1. Điểm đồng nhất đã đạt được
1. **Hợp đồng dữ liệu `SceneIR` & 8 subpath chuẩn:** Toàn bộ 12 gói (Toán – Vật lý – Hóa học) đều xuất `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types`.
2. **Cầu nối Theme WCAG AA (`theme-bridge.ts`):** 8 theme giao diện (`slidekit-*`, `remotion-*`, `book-*`) đều ánh xạ về 12 theme chuẩn của `js-compute-packages` và kiểm định tương phản `>= 4.5`.
3. **Điểm vào chung `UnifiedSceneView`:** `FastSceneSvg` (`slidekit-studio`), `SceneIRCanvas` (`remotion-studio`) và `FastSceneView` (`mdx-book-studio`) đều đã đi qua `UnifiedSceneView`.

### 2.2. Các điểm bất nhất quan trọng (Nguyên nhân làm hình vẽ bị lệch hoặc mất nét giữa các app)
1. **`FastSceneInteractive.tsx` (`slidekit-studio`) chưa dùng `UnifiedSceneView`:**
   - File này tự viết `switch (prim.kind)` riêng chỉ hỗ trợ **5 primitive** (`line`, `polyline`, `circle`, `rect`, `text`) và gọi thẳng `toViewportPoint` / `hitTestScene` của `fastcalc/ir`.
   - Hệ quả: Mọi hình chứa `arrow`, `polygon`, `arc`, `symbol`, `ellipse`, `path`, `curved-arrow` (rất phổ biến ở 4 gói Vật lý và 4 gói Hóa học) khi đưa vào `FastSceneInteractive` sẽ **bị mất nét** hoặc lỗi chiếu tọa độ nếu `padding` dạng tuple/object.
2. **`UnifiedSceneView.tsx` (`@webdocs/scene-renderer`) mới hỗ trợ 9/12 primitive:**
   - Hiện `UnifiedSceneView` xử lý: `line`, `polyline` (`closed`), `circle`, `rect`, `text`, `polygon`, `arrow`, `arc`, `symbol`.
   - Qua kiểm tra `drivers/svg/index.ts` của 8 gói Vật lý & Hóa học, các gói mới còn sinh thêm:
     - **`ellipse`** (`fastinorganicchemistry`, `fastappliedchemistry`)
     - **`path`** (`fastinorganicchemistry`)
     - **`curved-arrow`** (`fastappliedchemistry`)
   - Hiện 3 loại này rơi vào `return null` trong `UnifiedSceneView.tsx`, khiến hình render qua `UnifiedSceneView` có thể thiếu đường cong/mũi tên so với `renderSvg()` gốc của gói compute!
3. **Sự khác biệt hệ tọa độ & `padding` giữa các gói compute:**
   - Một số gói dùng `viewport.padding` dạng `{ top, right, bottom, left }` (`fastgeneralchemistry`, `fastinorganicchemistry`, `fastappliedchemistry`, `fastelectromagnetics`), dạng tuple `[t, r, b, l]` (`fastorganicchemistry`), hoặc `number`.
   - Một số primitive có `coordinateSpace: 'screen'` (tọa độ pixel sẵn) xen kẽ `world` (tọa độ toán học), nhưng nhánh `line` / `polyline` / `circle` cơ bản trong `UnifiedSceneView` mặc định luôn gọi `projectScenePoint(...)` nếu không kiểm tra `coordinateSpace`.
4. **Hai phong cách hiển thị song song trong `remotion-studio` và `slidekit-studio`:**
   - Khi dùng `SceneIRCanvas` / `FastSceneSvg` / `FastSceneView`: hình có phong cách **SGK / kỹ thuật chuẩn** từ `SceneIR`.
   - Khi dùng `@lib/math`, `@lib/charts`, `@lib/physics`, `@lib/chemistry` (trong `remotion-studio`) hoặc `FunctionAnalysisEditorial` / `AlgorithmTraceEditorial` (trong `slidekit-studio`): biểu đồ/bảng biến thiên/mô hình được vẽ lại bằng React component riêng của studio với typography, animation và layout khác `SceneIR`.

---

## 3. Đối tượng & Phong cách Hiển thị của Từng Studio

| Studio | Đối tượng hiển thị chính | Phong cách (Visual Style) |
| :--- | :--- | :--- |
| **`slidekit-studio`** | Slide `1280×720` (`VisualSpotlightEditorial`, `FunctionAnalysisEditorial`, `AlgorithmTraceEditorial`, bảng `FastTableView`). | Editorial / Blueprint / Kinetic tối giản, chú thích đánh số `B1/H1` bên cạnh khung hình, ưu tiên nét mảnh sạch và motion nhẹ. |
| **`remotion-studio`** | Video `1920×1080` / `1080×1920` (`SplitFrame`, `TitleCard`, `SceneIRCanvas` + `@lib/*`). | Diễn hoạt theo `frame` (`progress 0..1` vẽ từng nét tuần tự), KaTeX render bằng `svg-foreign-object`, độ tương phản cao trên nền `cinema-dark` hoặc `sgk-vietnam`. |
| **`mdx-book-studio` & `fastdocs`** | Trang sách đọc dài & in ấn PDF (`FastSceneView`, `paged.css`). | Sách giáo khoa / chuyên khảo (`book-classic`, `book-modern`, `book-notebook`), có nút xem từng lớp dựng hình trên web và bản `fallbackSvg` tĩnh khi in ấn. |

---

## 4. Phương án Để Tất cả Cùng Hiển thị Hình / Biểu đồ Giống hệt Nhau

Nếu mục tiêu ưu tiên là **"vẽ ở `js-compute-packages` ra sao thì cả 3 studio & sách hiển thị y hệt như vậy"**, cần áp dụng kiến trúc **1 Nguồn Vẽ Duy Nhất (Single Visual Renderer)**:

### Phương án A — Hoàn thiện `UnifiedSceneView` đạt 100% Parity với `SvgDriver` (Khuyến nghị cho Web + Tương tác + Playback)
1. **Bổ sung đủ 12/12 primitive vào `UnifiedSceneView.tsx`:**
   - Thêm nhánh `ellipse`, `path` (`d`), `curved-arrow` (quadratic/cubic Bezier + đầu mũi tên) và tôn trọng `coordinateSpace === 'screen'` trên **tất cả** primitive (kể cả `line`, `polyline`, `circle`, `text`).
2. **Hợp nhất `FastSceneInteractive.tsx` (`slidekit-studio`) về `UnifiedSceneView`:**
   - Bỏ bộ `switch (prim.kind)` tự viết trong `FastSceneInteractive.tsx`, để `FastSceneInteractive` chỉ làm lớp vỏ đọc `useSlideStep()` rồi truyền `playback={{ stepIndex, animatePaths }}` và `interactive` xuống `UnifiedSceneView`.
   - Khi đó `slidekit-studio`, `remotion-studio` (`SceneIRCanvas`) và `mdx-book-studio` (`FastSceneView`) dùng **cùng 1 bộ vẽ SVG duy nhất**.
3. **Chuẩn hóa `renderSvg` như kênh đối chứng tự động (Visual Parity Test):**
   - Trong `@webdocs/scene-renderer`, viết test so sánh cấu trúc phần tử SVG sinh bởi `UnifiedSceneView` với `renderSvg()` của cả 12 gói để bảo đảm không bỏ sót primitive nào.

### Phương án B — Chế độ `svg-first` (Dùng trực tiếp `renderSvg()` từ gói compute khi chỉ cần hiển thị tĩnh)
- Khi không cần diễn hoạt từng nét (`animatePaths`) hay hover từng phần tử (`hitTest`), mọi app có thể render trực tiếp chuỗi SVG từ `renderSvg(scene, { theme, includeBackground })` (đây chính là cách `fallbackSvg` của `mdx-book-studio` đang đảm bảo 100% trung thực khi in ấn).
- **Nhược điểm nếu dùng thuần túy:** mất khả năng vẽ nét tuần tự theo frame ở `remotion-studio` và mất `hitTest` tương tác ở `slidekit-studio` / `mdx-book-studio`. Vì vậy **Phương án A** (dùng `UnifiedSceneView` đã đủ 12/12 primitive, kèm `fallbackSvg` cho in ấn) là giải pháp tối ưu nhất để vừa **đẹp và giống nhau 100%**, vừa **giữ được tương tác và animation**.
