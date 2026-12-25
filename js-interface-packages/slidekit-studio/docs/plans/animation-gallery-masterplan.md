# Kế hoạch Phát triển Cao cấp: Animation Engine v2 & Animation Gallery Studio

> **Phạm vi:** Xây dựng hệ thống hoạt ảnh cấp đối tượng (**Object / Element Animations**) toàn diện trong `src/slide-kit/engine/animations/` và không gian **Animation Gallery Studio** trong `src/catalog/` với **42 hiệu ứng chuyển động vật thể đẳng cấp điện ảnh & biên tập** — bao phủ trọn vẹn tinh hoa **Apple Keynote** (*Build In*, *Action*, *Build Out*, *Line Draw*, *Anvil*, *Pop*, *Word Blur*) và **Microsoft PowerPoint** (*Entrance*, *Emphasis*, *Exit*, *Motion Paths*, *Animation Pane*), cùng **10 hiệu ứng Signature thẩm mỹ vượt trội** tối ưu riêng cho 3 phong cách thị giác của SlideKit (`Academic Editorial`, `Obsidian Kinetic`, `Blueprint Studio`).
>
> **Tính đồng bộ hệ sinh thái:** Thiết kế vận hành song hành mượt mà với **Transition Engine v2 (32 hiệu ứng chuyển trang)** đã hoàn thành ở `docs/plans/transition-gallery-masterplan.md`, tạo nên bộ đôi **Slide Transitions (32) + Object Animations (42)** hoàn chỉnh cho SlideKit Studio.

---

## 1. Phân tích Hiện trạng & Nút thắt Kiến trúc Cần Gỡ bỏ

Hiện tại, lớp hoạt ảnh vật thể của SlideKit mới dừng ở `src/slide-kit/primitives/StepItem.tsx` với **4 chế độ cơ bản** (`fade-up`, `fade`, `highlight`, `reveal`) gắn vào `StepContext`, kèm các hoạt ảnh viết cứng rải rác trong từng slide component. Cách tiếp cận này đang tồn tại **4 giới hạn kiến trúc**:

1. **Thiếu vòng đời 4 pha của vật thể trình chiếu:** Chưa phân tách rõ **Build In (Entrance)**, **Action (Emphasis)**, **Build Out (Exit)** và **Motion Paths** — vốn là xương sống của cả Apple Keynote lẫn Microsoft PowerPoint.
2. **Thiếu bộ điều phối chuỗi thời gian (*Build Order / Animation Pane*):** Chưa có cơ chế khai báo tuần tự `on-step` (chờ bấm phím), `with-previous` (chạy đồng thời), `after-previous` (chạy nối tiếp sau khi vật thể trước kết thúc), `delayMs` và `staggerMs` theo tỷ lệ vàng.
3. **Chưa có bộ máy hoạt ảnh chuyên sâu cho Typography, Công thức KaTeX, Code & SVG:** Các phần tử sư phạm đặc thù của SlideKit (`MathBlock`, `CodeBlock`, sơ đồ SVG trong `DiagramFrame`, thẻ KPI) chưa có các hiệu ứng chuyên dụng như *Keynote Line Draw*, *Swiss Masked Line Rise*, *Apple Word Blur*, *Highlighter Sweep* hay *Algorithm Line Tracer*.
4. **Chưa có không gian thử nghiệm & xuất mã trực quan:** Người thiết kế chưa có **Animation Gallery Studio** để thử từng hiệu ứng trên nhiều loại đối tượng mẫu (chữ, công thức toán, thẻ, sơ đồ SVG), soi chậm `0.25x`, so sánh A/B và copy ngay mã `<MotionBlock />` / `<StepItem />` / MDX.

### Nguyên tắc Bất biến (Tuân thủ `AGENTS.md`)
* **Độc lập tuyệt đối:** Toàn bộ lõi hoạt ảnh (`MotionBlock`, `KineticText`, `SvgPathDraw`, `AnimationSequence`, 42 preset, bộ tính toán timeline) nằm gọn trong `src/slide-kit/engine/animations/`, **zero import** từ `src/catalog/`, mọi file dùng React hooks / `motion/react` đều khai báo `'use client';` ở dòng đầu tiên.
* **Tương thích ngược 100%:** Giữ nguyên API hiện có của `<StepItem order={1} mode="fade-up" />`, đồng thời mở rộng thêm prop `animation?: AnimationName` và `animationConfig?: AnimationRuntimeConfig` để mọi slide cũ hoạt động nguyên vẹn.
* **Hiệu năng GPU 60–120fps & An toàn In ấn / Truy cập:** Chỉ animate các thuộc tính GPU-composited (`transform`, `opacity`, `clip-path`, SVG `pathLength`, CSS filter có giải phóng ngay khi kết thúc). Khi `?print=1` (`printMode = true`) bật: mọi vật thể *Entrance / Emphasis / Signature* hiển thị tức thì `opacity: 1` ở frame 0 (không bao giờ mất chữ khi in PDF); khi `prefers-reduced-motion: reduce` bật: tự động hạ cấp các hiệu ứng rung/3D/giải mã về `dissolve-in` ngắn `160ms`.

---

## 2. Kiến trúc `Animation Engine v2`

### 2.1. Cấu trúc Thư mục Chuẩn

```text
src/
  slide-kit/
    engine/
      animations/
        types.ts                       # Contract chuẩn: Phase, Origin, Trigger, TargetKind, Config, Preset
        physics.ts                     # Thư viện đường cong vật lý & spring (tái sử dụng + mở rộng cho vật thể)
        timeline.ts                    # Pure Build Order Sequencer: tính startMs/endMs cho on-step, with/after-previous
        MotionBlock.tsx                # Khối bọc hoạt ảnh tổng quát kết nối StepContext, Trigger, Slow-Mo & Print fallback
        KineticText.tsx                # Bộ tách từ / dòng / ký tự (Masked Line Rise, Word Blur, Typewriter, Cipher)
        SvgPathDraw.tsx                # Bộ vẽ nét SVG (Keynote Line Draw, CAD Wireframe Trace, Sumi-e Ink Underline)
        MotionPathTrack.tsx            # Bộ di chuyển vật thể dọc quỹ đạo SVG/Bezier (Arc, Orbit, Waypoint Magnet)
        AnimationSequence.tsx          # Container điều phối Build Order (giống Keynote Build Order / PPT Animation Pane)
        presets/
          entrance.ts                  # Nhóm 1: 12 hiệu ứng Build In / Entrance (Keynote & PPT core)
          emphasis.ts                  # Nhóm 2: 8 hiệu ứng Action / Emphasis (nhấn mạnh tại chỗ)
          exit.ts                      # Nhóm 3: 6 hiệu ứng Build Out / Exit (rút lui mượt mà)
          motion-paths.ts              # Nhóm 4: 6 hiệu ứng Motion Paths & SVG / Data Choreography
          signature.ts                 # Nhóm 5: 10 hiệu ứng Signature thẩm mỹ vượt trội
        resolver.ts                    # Registry tập trung 42 preset + fallback Reduced Motion / Print + grouping
        index.ts                       # Public exports cho src/slide-kit/index.ts
        animations.test.ts             # Unit tests: 42 ID duy nhất, timeline math, clamping, print & reduced-motion
  catalog/
    components/
      AnimationGallery/
        galleryUtils.ts                # Pure filter (phase, origin, subject, style, search) & code export generator
        galleryUtils.test.ts           # Unit tests cho bộ lọc & sinh mã JSX/MDX/JSON
        AnimationGalleryStudio.tsx     # Giao diện chính kiểu Motion Choreography Workbench
        AnimationFilterBar.tsx         # Tìm kiếm + lọc Nguồn (Keynote / PPT / Signature) + Đối tượng + Phong cách
        AnimationCardGrid.tsx          # Lưới 42 thẻ có hover micro-preview vật thể & gán nhanh Stage B
        AnimationStageLab.tsx          # Sân khấu 1280×720: Subject Sandbox (5 mẫu), Build Order Timeline, A/B Compare, Slow-Mo
        AnimationControlsPanel.tsx     # Tinh chỉnh live: Duration, Delay, Stagger, Direction, Easing + SVG Graph, Intensity, Accent
        AnimationExportDrawer.tsx      # Xuất mã 1 chạm: <MotionBlock />, <StepItem />, <KineticText />, MDX & JSON
```

### 2.2. Hợp đồng Dữ liệu Mở rộng (`AnimationPreset` & `AnimationRuntimeConfig`)

```ts
export type AnimationPhase =
  | 'entrance'     // Build In (Keynote) / Entrance (PowerPoint)
  | 'emphasis'     // Action (Keynote) / Emphasis (PowerPoint)
  | 'exit'         // Build Out (Keynote) / Exit (PowerPoint)
  | 'motion-path'  // Quỹ đạo chuyển động, SVG Line Draw & Data Choreography
  | 'signature';   // Thẩm mỹ vượt trội độc quyền SlideKit

export type AnimationOrigin = 'keynote' | 'powerpoint' | 'both' | 'signature' | 'universal';

export type AnimationDirection = 'auto' | 'up' | 'down' | 'left' | 'right' | 'center';

export type AnimationTrigger =
  | 'on-mount'        // Chạy ngay khi slide xuất hiện
  | 'on-step'         // Kích hoạt theo StepContext (bấm → / Space)
  | 'with-previous'   // Chạy đồng thời cùng mục trước trong AnimationSequence
  | 'after-previous'  // Tự động chạy nối tiếp ngay khi mục trước kết thúc
  | 'hover'           // Chạy khi di chuột (dùng cho sơ đồ tương tác)
  | 'loop';           // Lặp liên tục tiết chế (Ambient Levitation, Orbit)

export type AnimationTargetKind = 'any' | 'text' | 'math' | 'card' | 'svg-diagram' | 'code';

export interface AnimationRuntimeConfig {
  durationMs?: number;              // Mặc định theo preset (180–1200ms), clamp [100, 3000]
  delayMs?: number;                 // Độ trễ khởi chạy [0, 3000ms]
  staggerMs?: number;               // Khoảng cách nhịp giữa các phần tử con / dòng / từ [0, 240ms]
  direction?: AnimationDirection;   // Hướng bay / quét / mở bản lề
  distancePx?: number;              // Biên độ dịch chuyển px (mặc định 28px, nhân theo intensity)
  easing?: 'default' | 'apple-quint' | 'cinema-expo' | 'spring-snappy' | 'spring-silky';
  intensity?: number;               // Hệ số cường độ [0.5, 1.5]
  accentColor?: string;             // Màu nhấn cho Highlighter Sweep, Border Trace, Ink Brush, CAD Trace
  repeat?: number | 'infinite';     // Số lần lặp cho Emphasis / Motion Path
  playbackRate?: number;            // 0.25 | 0.5 | 1 | 1.5 (soi chậm trong Gallery)
}
```

### 2.3. Bộ Điều phối Chuỗi Thời gian (*Build Order Sequencer*)

Mô phỏng chính xác bảng **Build Order** của Apple Keynote và **Animation Pane** của Microsoft PowerPoint bằng một thuật toán thuần túy (`timeline.ts`) dễ kiểm thử bằng `node:test`:

* Mỗi mục trong `<AnimationSequence>` nhận `id`, `trigger` (`on-step` | `with-previous` | `after-previous`), `durationMs`, `delayMs`, và `order`.
* Thuật toán tính toán bảng lịch thời gian `(stepGroup, startMs, endMs)` cho từng mục:
  * `on-step`: mở một nhóm bước mới gắn với `StepContext` (`order = n`), `startMs = delayMs`.
  * `with-previous`: dùng chung `stepGroup` với mục liền trước, `startMs = prev.startMs + delayMs`.
  * `after-previous`: dùng chung `stepGroup` với mục liền trước, `startMs = prev.endMs + delayMs`.
* Nhờ hàm thuần túy này, **cả `SlideDeck` lúc trình chiếu lẫn thanh Timeline trực quan trong `AnimationStageLab`** đều đọc chung một nguồn chân lý duy nhất, không lệch nhịp dù đang bật Slow-Mo `0.25x`.

---

## 3. Danh mục Đầy đủ 42 Object Animations Cao cấp (5 Nhóm)

Mỗi hiệu ứng được thiết kế tỉ mỉ về vật lý chuyển động, nhóm đối tượng phù hợp và gợi ý ghép cặp với 3 phong cách thị giác của SlideKit.

### Nhóm 1: Build In / Entrance — Chuẩn Apple Keynote & MS PowerPoint (12 hiệu ứng)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `appear` | **Instant Appear** | PPT *Appear* / Keynote *Appear* | Xuất hiện tức thì `0ms`, tốc độ tối đa cho chứng minh dài & Reduced Motion | Mọi đối tượng |
| `dissolve-in` | **Soft Dissolve** | Keynote *Dissolve* / PPT *Fade* | Tăng độ rõ mượt `opacity: 0 -> 1` với đường cong quintic êm mắt | `Academic Editorial` |
| `fly-in` | **Directional Fly In** | PPT *Fly In* / Keynote *Move In* | Bay vào sắc nét từ 4 biên (trái/phải/lên/xuống) kèm giảm tốc mượt ở 30% cuối không giật cứng | Thẻ, biểu đồ, tiêu đề |
| `float-in` | **Editorial Float Up** | PPT *Float In* / Keynote *Drift* | Trượt nhẹ `24px` kết hợp hòa tan tinh tế, tạo nhịp đọc tự nhiên không gây phân tâm | `Academic Editorial` |
| `keynote-pop` | **Keynote Elastic Pop** | Apple Keynote *Pop* / PPT *Zoom* | Phóng đàn hồi `scale: 0.72 -> 1.03 -> 1` chuẩn spring Apple, cực đã mắt cho KPI & huy hiệu | `Obsidian Kinetic`, Thẻ KPI |
| `scale-expand` | **Grow & Turn** | PPT *Grow & Turn* / Keynote *Scale* | Mở rộng kích thước `0.8 -> 1` kèm xoay nhẹ `-6deg -> 0` rồi khóa trục chuẩn xác | Thẻ hình ảnh, Diagram |
| `wipe-reveal` | **Clip Wipe In** | PPT *Wipe* / Keynote *Wipe* | Quét `clip-path: inset(...)` theo 4 hướng không làm xô lệch bố cục xung quanh | `Blueprint Studio`, Biểu đồ |
| `split-open` | **Center Split Reveal** | PPT *Split* (Out) | Mở bung từ trục trung tâm sang hai phía ngang/dọc bằng `clip-path` đối xứng | Khung công thức, Banner |
| `blur-focus-in` | **Keynote Blur Focus** | Apple Keynote *Blur* | Chuyển từ trường ảnh mờ `blur(12px)` + `scale: 1.04` về độ nét tuyệt đối `blur(0px)` | `Obsidian Kinetic`, Quote |
| `drop-bounce` | **Gravity Drop & Settle** | Keynote *Drop* / PPT *Bounce* | Rơi theo trọng lực với đúng 1 nhịp nảy ngắn có tiết chế (đã tinh chỉnh tránh cảm giác hoạt hình sến) | Thẻ cột, Mốc Timeline |
| `anvil-impact` | **Keynote Anvil Slam** | Apple Keynote *Anvil* | Rơi dứt khoát từ trên cao (`scale: 1.18 -> 1`) kèm vi chấn động micro-shake `3px` & quầng sáng đáy | `Keynote`, Luận điểm mạnh |
| `flip-3d-in` | **3D Perspective Flip In** | Keynote *Flip* / PPT *Swivel* | Xoay vào từ góc `rotateX/Y(-82deg) -> 0` trong `perspective: 1200px` kèm shading sáng dần | Thẻ định nghĩa, Comparison |

### Nhóm 2: Action / Emphasis — Nhấn mạnh Trọng tâm Khi Đang Giảng (8 hiệu ứng)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `pulse-glow` | **Keynote Pulse** | Keynote *Pulse* / PPT *Pulse* | Phóng nhẹ `1 -> 1.05 -> 1` đồng bộ vòng hào quang `box-shadow` dịu mắt thu hút chú ý tức thì | Nút chốt, Thẻ KPI, Công thức |
| `scale-spotlight` | **Spotlight Focus** | Keynote *Scale* + Focus Dim | Đẩy vật thể trọng tâm tiến lên `scale: 1.045` kèm bóng đổ sâu trong khi làm dịu các khối anh em còn lại | `Pillar Grid`, `Split Comparison` |
| `jiggle-attention` | **Keynote Jiggle / Teeter** | Keynote *Jiggle* / PPT *Teeter* | Nghiêng lắc vi mô `[-2.5deg, 2.5deg, -1.5deg, 0]` nhanh gọn nhắc người xem vào chi tiết biên/lỗi sai | Cảnh báo điều kiện biên |
| `highlighter-sweep` | **Editorial Marker Sweep** | Bút dạ quang học thuật | Quét một dải màu nhấn bán trong suốt (`scaleX: 0 -> 1`) mượt mà phía sau câu định lý hoặc vế công thức | `Academic Editorial`, `MathBlock` |
| `border-beam-trace` | **Luminous Border Trace** | UI Kỹ thuật & VisionOS | Một vệt sáng quang học chạy dọc quanh chu vi viền thẻ (`conic-gradient` mask) đánh dấu khối đang kích hoạt | `Obsidian Kinetic`, `Blueprint` |
| `color-shift-accent` | **Chromatic Accent Shift** | PPT *Object Color* / Keynote *Opacity* | Chuyển mượt màu viền và màu nhấn tiêu đề sang `accentColor` khi tiến tới bước giải tương ứng | `Step Derivation`, `Checklist` |
| `levitate-float` | **Ambient Levitation** | Spatial Motion Design | Chuyển động sin chậm `y: [-4px, 4px]` lặp êm ái ở biên độ siêu nhỏ cho hình minh họa hoặc badge nổi | `Visual Spotlight`, `Obsidian` |
| `number-counter-roll` | **Odometer KPI Roll** | Apple Keynote Metrics | Lăn tăng số liệu mượt mà theo hàm ease-out với `tabular-nums` giữ cố định độ rộng không rung chữ | Số liệu, Độ phức tạp, Thống kê |

### Nhóm 3: Build Out / Exit — Rút lui Gọn gàng Nhường Không gian (6 hiệu ứng)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `dissolve-out` | **Soft Dissolve Out** | Keynote *Dissolve* / PPT *Fade Out* | Tan mờ êm ái `opacity: 1 -> 0` không để lại vệt cứng | Mọi phong cách |
| `fly-out` | **Directional Fly Out** | PPT *Fly Out* / Keynote *Move Out* | Tăng tốc lướt gọn ra khỏi biên theo 4 hướng để nhường sân khấu cho khối kế tiếp | Thẻ so sánh, Bước trung gian |
| `scale-vanish` | **Shrink & Vanish** | Keynote *Scale Out* / PPT *Shrink* | Thu nhỏ `1 -> 0.82` kèm mờ dần mượt mà về tâm điểm | Thẻ phụ, Hộp chú giải |
| `blur-vaporize` | **Optical Blur Out** | Apple Keynote *Blur Out* | Nhòa dần vào hậu cảnh (`blur(0 -> 12px)`, `scale: 1 -> 1.05`, `opacity -> 0`) | `Obsidian Kinetic` |
| `wipe-dismiss` | **Clean Wipe Out** | PPT *Wipe Out* / Keynote *Wipe* | Thu gọn `clip-path` sắc nét theo chiều tiến để xóa sạch giả thiết cũ trước khi thay thế | `Blueprint Studio` |
| `collapse-fold-out` | **3D Fold Away** | Keynote *Flip Out* | Gập bản lề `rotateX(75deg)` kèm tối dần bề mặt rút lui có chiều sâu 3D | Thẻ kiến thức, Diagram |

### Nhóm 4: Motion Paths & SVG / Data Choreography (6 hiệu ứng)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `line-draw-stroke` | **Keynote Line Draw** | Apple Keynote *Line Draw* | Vẽ từng nét đường cong, mũi tên và đồ thị SVG theo `pathLength: 0 -> 1` kèm đầu bút sáng nhẹ | `DiagramFrame`, Hình học, Đồ thị |
| `path-arc-glide` | **Curved Arc Motion Path** | PPT *Arcs* / Keynote *Action Move* | Di chuyển vật thể dọc theo đường cong Bezier parabol mềm mại thay vì đường thẳng khô cứng | Chuyển đổi trạng thái, Biểu đồ |
| `path-orbit-loop` | **Orbital Loop Path** | PPT *Shapes Loop* | Di chuyển theo quỹ đạo tròn/elip khép kín quanh tâm điểm minh họa chu trình lặp hoặc hệ hành tinh | `Intuition Analogy`, Kiến trúc |
| `spring-magnet-snap` | **Elastic Waypoint Snap** | Spatial Keynote Action | Bật vật thể qua các điểm neo tọa độ `(A → B → C)` có quán tính đàn hồi spring tự nhiên | Minh họa thuật toán sắp xếp/con trỏ |
| `stagger-cascade-grid` | **Architectural Grid Cascade** | Motion Choreography | Khởi chạy đồng bộ nhóm 3–6 thẻ theo làn sóng chéo 2D với khoảng cách nhịp tỷ lệ vàng `55ms` | `Pillar Grid`, `Agenda Roadmap` |
| `code-line-spotlight` | **Algorithm Line Tracer** | Live Coding Presentation | Thanh trượt sáng `layoutId` lướt dọc qua các khối dòng mã trong `CodeBlock` đồng bộ trực tiếp `StepContext` | `Code Walkthrough` |

### Nhóm 5: Ultra-Aesthetic Signature Animations — Thẩm mỹ Vượt trội (10 hiệu ứng độc quyền)

Đây là nhóm hoạt ảnh tạo nên đẳng cấp thị giác vượt xa các bộ preset trình chiếu thông thường, được chế tác riêng cho **Typography**, **Toán học KaTeX**, **Sơ đồ Kỹ thuật** và **3 phong cách của SlideKit**:

| ID | Tên hiển thị | Cảm hứng Nghệ thuật | Kỹ thuật dựng & Trải nghiệm Thị giác | Ghép cặp Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `editorial-mask-rise` | **Swiss Masked Line Rise** | Tạp chí Kiến trúc Thụy Sĩ | Từng dòng chữ trượt êm từ dưới đường cắt vô hình (`overflow-hidden`, `y: 110% -> 0%`) lệch nhau `70ms` không lộ khung biên | `Academic Editorial` (Signature!) |
| `kinetic-word-blur` | **Apple Keynote Word Blur** | Apple Product Launch Video | Từng từ trong tiêu đề tách nhịp xuất hiện với `blur(10px) -> 0px`, `y: 10px -> 0` và `opacity: 0 -> 1` tạo cảm giác điện ảnh cao cấp | `Obsidian Kinetic` (Signature!) |
| `typewriter-cursor-cad` | **Precision Terminal Type** | Thiết bị đầu cuối & CAD | Gõ từng ký tự sắc nét kèm con trỏ khối màu nhấn nhấp nháy đúng nhịp và tự ẩn gọn sau khi hoàn tất | `Blueprint Studio` (Signature!) |
| `cipher-decode-reveal` | **Cryptographic Scramble** | Sci-Fi / Keynote Công nghệ | Chuỗi ký tự giải mã nhanh từ tập glyph kỹ thuật (`01ΔΣλ`) rồi khóa từng ký tự từ trái sang phải thành tiêu đề chính xác | `Obsidian Kinetic`, `Blueprint` |
| `math-term-unfold` | **KaTeX Formula Choreography** | 3Blue1Brown / Manim cảm hứng | Khung công thức `MathBlock` mở bằng đường kẻ mảnh rồi quét ánh sáng tiết lộ mượt từng vế công thức từ trái sang phải | `Concept Definition`, `Step Derivation` |
| `liquid-glass-shimmer` | **Liquid Glass Specular Sweep** | Apple Liquid Glass | Thẻ kính mờ xuất hiện kèm một tia phản quang nghiêng 18° lướt qua bề mặt và làm rực viền `1px` tinh tế | `Obsidian Kinetic` (Signature!) |
| `blueprint-draft-trace` | **CAD Wireframe-to-Solid** | Bản vẽ Kỹ thuật CAD | Vẽ đường viền khung nét đứt + 4 dấu chữ thập tọa độ góc trước (`0 -> 45%`), sau đó mới đổ nền thẻ và hiện nội dung (`45 -> 100%`) | `Blueprint Studio` (Signature!) |
| `ink-brush-underline` | **Sumi-e Hand-Drawn Stroke** | Bút mực trên giấy mỹ thuật | Nét vẽ SVG hữu cơ biến thiên độ dày tự vẽ mượt gạch chân hoặc khoanh nhấn cụm từ khóa trọng tâm | `Academic Editorial` (Signature!) |
| `origami-card-unfold` | **3D Architectural Card Unfold** | Nghệ thuật gấp giấy Kiến trúc | Thẻ mở bản lề 3D quanh gáy trên/trái (`rotateX(-78deg) -> 0`) với bóng đổ động đáp mềm xuống mặt nền | `Academic Editorial`, `Blueprint` |
| `magnetic-card-tilt-in` | **Spatial VisionOS Float-In** | Apple VisionOS Spatial UI | Thẻ lướt từ chiều sâu không gian kèm góc nghiêng phối cảnh 3D nhẹ (`rotateX(12deg) rotateY(-8deg) -> 0`) và viền bắt sáng | `Obsidian Kinetic`, `Pillar Grid` |

---

## 4. Thiết kế Trải nghiệm **Animation Gallery Studio** (`src/catalog/`)

Giao diện **Animation Gallery Studio** tuân thủ nhất quán ngôn ngữ thiết kế *neutral developer workbench* (`#FAFAFA` / `#FFFFFF` / `#F2F2F5` / `zinc-900`) của **Transition Gallery Studio** để người dùng cảm thấy đây là cùng một hệ sinh thái công cụ chuyên nghiệp:

### 4.1. Bố cục 3 Vùng Tối ưu cho Màn hình `1440×900`

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Header: Slide Engine / Animation Gallery Studio [42 hiệu ứng]              │
│   [Tất cả (42) | Build In (12) | Action (8) | Build Out (6) | Paths | ✨]   │
│                                                  [Timeline]  [So sánh A/B] │
├─────────────────────────────────────────────────────┬──────────────────────┤
│                                                     │ Workbench Inspector  │
│   SÂN KHẤU THỬ NGHIỆM 1280×720 (SlideStage)         │                      │
│   ┌─────────────────────────────────────────────┐   │ [Thư viện (42)]      │
│   │  Subject Sandbox:                           │   │ [Tinh chỉnh]         │
│   │  [Typography | KaTeX Math | 3 Cards | SVG]  │   │ [Mã nhúng]           │
│   │                                             │   │                      │
│   │         Live Object Animation Stage         │   │ - Search & Origin:   │
│   │        (hoặc A/B Side-by-Side Stage)        │   │   Keynote / PPT / ✨ │
│   └─────────────────────────────────────────────┘   │ - Lọc Đối tượng &    │
│                                                     │   Phong cách         │
│   [▶ Chạy lại] [⏭ Bước tiếp] [⟳ Auto-Loop]          │ - Thẻ hiệu ứng có    │
│   Tốc độ: [0.25x] [0.5x] [1x] [1.5x]                │   hover micro-preview│
│   Nền sân khấu: [Editorial | Kinetic | Blueprint]   │                      │
│   ── Mini Build Order Timeline (0ms ── 1200ms) ──   │                      │
└─────────────────────────────────────────────────────┴──────────────────────┘
```

### 4.2. Các Tính năng Nổi bật của Animation Studio

1. **Bộ chọn Đối tượng Mẫu Thực chiến (*Subject Sandbox — 5 Chế độ*):**
   * **Typography Hero:** Tiêu đề Serif/Sans + phụ đề + nhãn chương (kiểm tra cực rõ *Swiss Masked Line Rise*, *Apple Word Blur*, *Cipher Decode*, *Typewriter*).
   * **KaTeX Formula Card:** Công thức toán học thật render bằng `MathBlock` (kiểm tra *KaTeX Formula Choreography*, *Highlighter Sweep*, *Keynote Pop*).
   * **Pillar Cards Trio:** 3 thẻ nội dung ngang (kiểm tra *Stagger Cascade*, *Origami Unfold*, *Spotlight Focus*, *VisionOS Float-In*).
   * **SVG Geometry & DAG Diagram:** Đồ thị vectơ thật trong `DiagramFrame` (kiểm tra *Keynote Line Draw*, *CAD Wireframe-to-Solid*, *Motion Path Arc/Orbit*).
   * **Full Slide Context:** Chạy trực tiếp trên nền thật của 3 phong cách (`Academic Editorial` sáng ấm, `Obsidian Kinetic` tối sâu, `Blueprint Studio` lưới kỹ thuật) có thể đổi nhanh 1 chạm ngay dưới sân khấu.
2. **Thanh Build Order Timeline Trực quan (Keynote Build Order / PPT Animation Pane):**
   * Cho phép xem và chạy thử một **kịch bản đa vật thể 4 bước** (ví dụ: Tiêu đề `editorial-mask-rise` → Công thức `math-term-unfold` *After Previous* → Điểm nhấn `highlighter-sweep` *On Step* → Chú giải `blueprint-draft-trace` *With Previous*) với thanh tiến trình chạy thực tế theo thời gian (đồng bộ cả ở `0.25x` Slow-Mo).
3. **So sánh Song song A/B (*Side-by-Side Compare Mode*):**
   * Chia sân khấu thành 2 khung `Stage A` và `Stage B` kích hoạt đồng thời trên cùng một đối tượng mẫu — ví dụ so trực tiếp **Keynote `Pop`** bên trái với **Signature `Origami Unfold`** bên phải, hoặc **PPT `Fly In`** với **Signature `Apple Word Blur`**.
4. **Bảng Tinh chỉnh Vật lý Trực tiếp (`Tuning Panel`):**
   * Thanh trượt **Duration** (`100ms – 2000ms`), **Delay** (`0ms – 1000ms`), **Stagger** (`0ms – 200ms`), **Direction** (`Auto / Lên / Xuống / Trái / Phải / Tâm`), **Easing Curve** kèm biểu đồ SVG cubic-bezier/spring trực quan, **Intensity** (`50% – 150%`), **Trigger Mode** (`On Mount / On Step / After Previous / Loop`), và **Accent Tint**.
5. **Xuất Mã Đa Định Dạng (1 chạm):**
   * Sinh tức thì 4 định dạng copy dùng ngay trong dự án: **JSX `<MotionBlock />`**, **Step-Synced `<StepItem />`**, **Typography / SVG Helper** (`<KineticText />` hoặc `<SvgPathDraw />`), và **MDX / JSON Preset Config**.

---

## 5. Lộ trình Triển khai Chi tiết (5 Giai đoạn — 10 Ngày)

### Giai đoạn A1: Nâng cấp Core `Animation Engine v2` & Build Order Sequencer (Ngày 1 – Ngày 2) — ✅ Hoàn thành
* **Mục tiêu:** Xây dựng nền tảng lõi hoạt ảnh vật thể độc lập trong `src/slide-kit/engine/animations/` và nâng cấp tương thích ngược cho `StepItem`.
* **Hạng mục công việc:**
  - [x] Tạo `src/slide-kit/engine/animations/` với `types.ts`, `physics.ts`, `timeline.ts` (thuật toán thuần túy tính lịch `on-step` / `with-previous` / `after-previous`), và `resolver.ts`.
  - [x] Xây dựng `<MotionBlock />` và `<AnimationSequence />` tích hợp `StepContext`, `playbackRate` (Slow-Mo), tự động hạ cấp khi `useReducedMotion()` bật và hiển thị tức thì `opacity: 1` khi `printMode = true`.
  - [x] Mở rộng `StepItem.tsx` hỗ trợ prop `animation?: AnimationName` và `animationConfig?: AnimationRuntimeConfig` trong khi giữ tương thích ngược 100% cho `mode="fade-up" | "fade" | "highlight" | "reveal"`.
  - [x] Viết bộ unit test đầu tiên `src/slide-kit/engine/animations/animations.test.ts` kiểm chứng `timeline.ts`, clamping tham số và fallback Print / Reduced Motion.

### Giai đoạn A2: Trọn bộ 26 Hiệu ứng Chuẩn MS PowerPoint & Apple Keynote (Ngày 3 – Ngày 4) — ✅ Hoàn thành
* **Mục tiêu:** Hoàn thiện đủ 3 pha kinh điển (*12 Entrance*, *8 Emphasis*, *6 Exit*) đạt độ mượt 60fps và tinh chỉnh vật lý không sến.
* **Hạng mục công việc:**
  - [x] Triển khai `presets/entrance.ts` (12 preset: `appear`, `dissolve-in`, `fly-in`, `float-in`, `keynote-pop`, `scale-expand`, `wipe-reveal`, `split-open`, `blur-focus-in`, `drop-bounce`, `anvil-impact`, `flip-3d-in`).
  - [x] Triển khai `presets/emphasis.ts` (8 preset: `pulse-glow`, `scale-spotlight`, `jiggle-attention`, `highlighter-sweep`, `border-beam-trace`, `color-shift-accent`, `levitate-float`, `number-counter-roll`).
  - [x] Triển khai `presets/exit.ts` (6 preset: `dissolve-out`, `fly-out`, `scale-vanish`, `blur-vaporize`, `wipe-dismiss`, `collapse-fold-out`).
  - [x] Kiểm thử hành vi ẩn/hiện chuẩn xác của cả 3 pha trên `SlideDeck` khi nhấn phím `→` tiến và `←` lùi nhiều lần liên tiếp.

### Giai đoạn A3: Hệ thống Motion Paths, SVG Line Draw & Data Choreography (Ngày 5 – Ngày 6) — ✅ Hoàn thành
* **Mục tiêu:** Đưa khả năng vẽ nét SVG (*Keynote Line Draw*), chuyển động theo quỹ đạo cong (*PPT Motion Paths*) và đồng bộ lưới/mã nguồn vào `slide-kit`.
* **Hạng mục công việc:**
  - [x] Xây dựng `<SvgPathDraw />` và `<MotionPathTrack />` chuẩn tọa độ `1280×720` hỗ trợ `pathLength`, đường cong Bezier, quỹ đạo elip và điểm neo spring.
  - [x] Triển khai `presets/motion-paths.ts` (6 preset: `line-draw-stroke`, `path-arc-glide`, `path-orbit-loop`, `spring-magnet-snap`, `stagger-cascade-grid`, `code-line-spotlight`).
  - [x] Nâng cấp kết nối giữa `code-line-spotlight` với `CodeBlock` để con trỏ highlight trượt mượt giữa các dòng khi nhấn `→` trong `CodeWalkthrough*`.

### Giai đoạn A4: 10 Hiệu ứng Signature Thẩm mỹ Vượt trội & Kinetic Typography (Ngày 7 – Ngày 8) — ✅ Hoàn thành
* **Mục tiêu:** Chế tác bộ 10 hiệu ứng nghệ thuật độc quyền mang bản sắc riêng của 3 phong cách SlideKit.
* **Hạng mục công việc:**
  - [x] Xây dựng `<KineticText />` hỗ trợ tách dòng/từ/ký tự an toàn ngữ nghĩa (giữ nguyên `aria-label` cho trình đọc màn hình, không làm vỡ xuống dòng tiếng Việt có dấu) phục vụ `editorial-mask-rise`, `kinetic-word-blur`, `typewriter-cursor-cad`, `cipher-decode-reveal`.
  - [x] Triển khai nhóm Toán học, Kính quang học & Kiến trúc trong `presets/signature.ts`: `math-term-unfold`, `liquid-glass-shimmer`, `blueprint-draft-trace`, `ink-brush-underline`, `origami-card-unfold`, `magnetic-card-tilt-in`.
  - [x] Đảm bảo giải phóng hoàn toàn mọi `filter` / lớp phủ hiệu ứng sau khi hoạt ảnh hoàn tất để tối ưu VRAM.

### Giai đoạn A5: Giao diện **Animation Gallery Studio**, Build Order Timeline & Kiểm thử Toàn diện (Ngày 9 – Ngày 10) — ✅ Hoàn thành
* **Mục tiêu:** Xây dựng studio trình diễn & điều phối hoạt ảnh chuyên nghiệp trong `src/catalog/` và kiểm thử hồi quy toàn hệ thống.
* **Hạng mục công việc:**
  - [x] Xây dựng trọn bộ module `src/catalog/components/AnimationGallery/`: `AnimationGalleryStudio.tsx`, `AnimationFilterBar.tsx`, `AnimationCardGrid.tsx` (hover micro-preview), `AnimationStageLab.tsx` (5 Subject Sandboxes, Mini Build Order Timeline, A/B Compare, Slow-Mo `0.25x–1.5x`, Auto-Loop, 3 Theme Backdrops), `AnimationControlsPanel.tsx` và `AnimationExportDrawer.tsx`.
  - [x] Bổ sung mục **Animation Gallery** vào `CatalogSidebar.tsx` (nhóm *Slide Engine*, đặt ngay cạnh *Transitions Gallery*) và tích hợp định tuyến trong `CatalogApp.tsx`.
  - [x] Kiểm thử hồi quy toàn diện: `tsc --noEmit`, `animations.test.ts` (xác minh đủ 42 preset, ID duy nhất, timeline math, clamping), `galleryUtils.test.ts`, kiểm tra biên giới `src/slide-kit/` zero import từ `src/catalog/`, và kiểm thử trình duyệt thực tế (`playwright-cli`) xác nhận 0 lỗi console, render sắc nét ở khung giữa `0.25x` (`kinetic-word-blur`, `line-draw-stroke`, `blueprint-draft-trace`, `origami-card-unfold`, `A/B Compare`) và toàn vẹn 100% nội dung trong chế độ `?print=1`.

---

## 6. Tiêu chí Nghiệm thu & Chuẩn Chất lượng Motion

| Tiêu chí | Ngưỡng bắt buộc | Cách kiểm chứng |
| :--- | :--- | :--- |
| **Độ phủ hệ sinh thái** | Đủ **42 object animations** trải đều 5 nhóm (bao phủ đầy đủ Keynote, PowerPoint, Motion Paths và 10 hiệu ứng Signature) | Unit test `animations.test.ts` xác minh đủ 42 ID duy nhất, phase & metadata hợp lệ |
| **Độ chính xác Tiếng Việt & KaTeX** | `<KineticText />` không tách rời dấu thanh tiếng Việt, không cắt cụt chân chữ (descender) khi dùng `editorial-mask-rise`; `MathBlock` giữ sắc nét tuyệt đối | Kiểm thử trực quan trên trình duyệt ở tốc độ `0.25x` trên tiêu đề tiếng Việt & công thức KaTeX |
| **Chuẩn Build Order & Điều hướng** | Nhấn `→` / `←` trong `SlideDeck` chạy đúng thứ tự `on-step`, `with-previous`, `after-previous` không kẹt hoặc sót bước | Unit test `timeline.ts` + kiểm thử tương tác thực tế trên trình duyệt |
| **An toàn In PDF & Truy cập** | `?print=1` hiển thị 100% vật thể ở `opacity: 1` ngay frame 0; `prefers-reduced-motion: reduce` tự hạ cấp sạch về fade ngắn `160ms` hoặc tức thì | Unit test + kiểm thử trình duyệt tại URL `?print=1` và chế độ `reducedMotion: 'reduce'` |
| **Tính độc lập thư viện** | 100% engine hoạt ảnh nằm trong `src/slide-kit/engine/animations/`; zero import từ `src/catalog/` | Kiểm tra bằng `grep` biên giới thư viện và `tsc --noEmit` |
