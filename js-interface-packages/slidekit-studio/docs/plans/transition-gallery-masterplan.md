# Kế hoạch Phát triển Cao cấp: Transition Engine v2 & Transition Gallery Studio

> **Phạm vi:** Nâng cấp toàn diện hệ thống chuyển cảnh của `src/slide-kit/` và không gian **Transition Gallery** trong `src/catalog/` từ bộ 5 preset cơ bản hiện tại lên **32 hiệu ứng chuyển cảnh đẳng cấp điện ảnh & thiết kế** — phủ trọn tinh hoa của **Microsoft PowerPoint**, **Apple Keynote** (kể cả **Magic Move / Morph** & **3D Cube / Doorway**) cùng **9 hiệu ứng Signature thẩm mỹ vượt trội** độc quyền cho 3 phong cách thị giác của SlideKit (`Academic Editorial`, `Obsidian Kinetic`, `Blueprint Studio`).

---

## 1. Phân tích Hiện trạng & Nút thắt Kiến trúc Cần Gỡ bỏ

Hiện tại, `src/slide-kit/engine/transitions.ts` và `SlideDeck.tsx` đang vận hành bằng 5 preset cơ bản (`directional-slide`, `fade-scale`, `vertical-lift`, `zoom-blur`, `none`) dựa trên `<AnimatePresence mode="wait">`. Mô hình này có **3 giới hạn kiến trúc** khiến chúng ta chưa thể đạt tới đẳng cấp của Apple Keynote hay Microsoft PowerPoint:

1. **Hạn chế tuần tự (`mode="wait"`):** Slide đi ra (`exit`) phải kết thúc hoàn toàn rồi slide đi vào (`enter`) mới xuất hiện. Điều này khiến các chuyển cảnh song song kinh điển như **Push**, **Cover / Move In**, **Reveal / Uncover**, **3D Cube**, **Doorway**, **Wipe**, **Iris**, hay **Glass Prism** không thể thực hiện mượt mà vì luôn xuất hiện khoảng trống nền đen ở giữa.
2. **Thiếu ngữ cảnh không gian 3D & lớp phủ hiệu ứng (Overlay FX Layer):** Chưa có `perspective` chuẩn tỷ lệ `1280×720`, chưa có lớp đổ bóng động theo góc xoay 3D (lighting/shading), và chưa có kênh overlay độc lập cho tia quét kỹ thuật (`Blueprint Laser Scan`), lăng kính khúc xạ (`Prismatic Glass`), hay hiệu ứng màn chập tách mảnh (`Slit Shutter`).
3. **Chưa hỗ trợ liên kết vật thể xuyên slide (Object Continuity):** Thiếu cơ chế `layoutId` / `<MorphElement>` để thực hiện **Keynote Magic Move** và **PowerPoint Morph**.

### Nguyên tắc Bất biến (Tuân thủ `AGENTS.md`)
* **Độc lập tuyệt đối:** Toàn bộ lõi chuyển cảnh (`TransitionStageRenderer`, `MorphElement`, 32 preset và helper cấu hình) nằm gọn trong `src/slide-kit/engine/transitions/`, không import bất cứ gì từ `src/catalog/`, tương thích Next.js App Router (`'use client';`).
* **Chuẩn khung hình `1280×720`:** Mọi tọa độ dịch chuyển, bán kính 3D (`translateZ(-640px)` cho khối lập phương ngang, `translateZ(-360px)` cho khối dọc) và `clip-path` đều tính theo tỷ lệ cố định của `SlideStage`.
* **Hiệu năng 60–120fps & An toàn truy cập:** Chỉ animate các thuộc tính GPU-composited (`transform`, `opacity`, `clip-path`, CSS `@property` mask, `filter` nhẹ có giới hạn); tự động hạ cấp về `cross-dissolve` hoặc `none` khi `useReducedMotion()` bật hoặc khi ở chế độ xuất PDF (`?print=1`).

---

## 2. Kiến trúc `Transition Engine v2`

### 2.1. Cấu trúc Thư mục Chuẩn

```text
src/
  slide-kit/
    engine/
      transitions/
        types.ts                     # Contract mở rộng: Category, Origin, Config, Direction, Easing
        easing.ts                    # Bộ đường cong vật lý chuẩn Apple Keynote, Cinema Expo, Editorial Quint, Spring
        TransitionStageRenderer.tsx  # Bộ dựng 2 lớp đồng thời (outgoing + incoming) có perspective 3D & FX Overlay
        SplitPanelTransition.tsx     # Bộ tách mảnh đồng bộ (2 cánh Doorway/Curtain, 5 cột Slit Shutter, Origami)
        MorphElement.tsx             # Wrapper <MorphElement morphId="..."> cho Keynote Magic Move / PPT Morph
        presets/
          subtle.ts                  # Nhóm 1: 6 preset tinh tế & biên tập
          mechanical.ts              # Nhóm 2: 7 preset cơ học & không gian (PPT + Keynote core)
          spatial-3d.ts              # Nhóm 3: 7 preset 3D lập thể (Keynote 3D + PPT 3D)
          magic-move.ts              # Nhóm 4: 3 preset liên kết vật thể & camera không gian
          signature.ts               # Nhóm 5: 9 preset Signature thẩm mỹ vượt trội
        index.ts                     # Registry tập trung 32 preset + resolver + fallback reduced-motion
        transitions.test.ts          # Unit tests cho metadata, config clamping, reduced-motion fallback & direction math
  catalog/
    components/
      TransitionGallery/
        TransitionGalleryStudio.tsx  # Giao diện chính kiểu Motion Director Workbench
        TransitionFilterBar.tsx      # Bộ lọc theo Nhóm, Nguồn (Keynote / PowerPoint / Signature), Phong cách phù hợp
        TransitionCardGrid.tsx       # Lưới thẻ trực quan có micro-animation preview ngay khi hover
        TransitionStageLab.tsx       # Sân khấu 1280×720: Play/Loop, Slow-Mo (0.25x–1.5x), A/B Compare, Slide Pair Picker
        TransitionControlsPanel.tsx  # Tinh chỉnh live: Duration, Direction, Easing, Intensity, Accent Color + Bezier Graph
        MagicMoveDemoPair.tsx        # Bộ đôi slide trình diễn riêng cho Magic Move / Morph (chia sẻ tiêu đề, thẻ, công thức)
        TransitionExportDrawer.tsx   # Xuất mã MDX Frontmatter, JSX <SlideDeck />, và JSON config copy 1 chạm
```

### 2.2. Hợp đồng Dữ liệu Mở rộng (`TransitionSpec` & `TransitionRuntimeConfig`)

```ts
export type TransitionCategory =
  | 'subtle'       // Tinh tế & Biên tập
  | 'mechanical'   // Cơ học & Không gian (PPT / Keynote)
  | 'spatial-3d'   // Lập thể 3D (Keynote / PPT 3D)
  | 'continuity'   // Magic Move / Morph / Camera
  | 'signature';   // Thẩm mỹ vượt trội (Độc quyền SlideKit)

export type TransitionOrigin = 'keynote' | 'powerpoint' | 'both' | 'signature';

export type TransitionAxisDirection = 'auto' | 'left' | 'right' | 'up' | 'down';

export type TransitionRenderMode =
  | 'wait'            // Tuần tự (fade-through-black, instant)
  | 'concurrent'      // Song song 2 lớp (push, cover, reveal, wipe, iris, prism)
  | 'concurrent-3d'   // Song song trong không gian 3D (cube, flip, carousel, parallax)
  | 'split-panels'    // Tách mảnh slide cũ/mới (doorway, curtain, slit-shutter, origami)
  | 'magic-move';     // Shared-element layout morphing qua LayoutGroup

export interface TransitionRuntimeConfig {
  durationMs?: number;              // Mặc định theo từng preset (vd: 420–900ms), hỗ trợ scale theo slow-mo
  direction?: TransitionAxisDirection;
  easing?: 'default' | 'apple-quint' | 'cinema-expo' | 'spring-snappy' | 'spring-silky';
  intensity?: number;               // 0.5 -> 1.5 (độ sâu 3D, độ mờ kính, biên độ dịch chuyển)
  accentColor?: string;             // Màu trung gian cho Fade Through Color, Laser Scan, Prism Edge
  playbackRate?: number;            // 0.25 | 0.5 | 1 | 1.5 (dành riêng cho chế độ kiểm tra trong Gallery)
}
```

### 2.3. Cơ chế Dựng 2 Lớp Song Song (`TransitionStageRenderer`)

Để đạt độ mượt ngang ngửa Apple Keynote trên nền Web:
* **Lớp nền sân khấu (`perspective: 1600px`):** Bao bọc cặp `(outgoingSlide, incomingSlide)` đặt tuyệt đối (`position: absolute; inset: 0`) trên cùng bề mặt `1280×720`.
* **Điều phối `z-index` thông minh:**
  * Với `cover` (*Move In*), `wipe`, `iris`, `glass-prism`, `blueprint-scanline`: `incoming` nằm trên (`z-20`), `outgoing` nằm dưới (`z-10`).
  * Với `reveal` (*Uncover*), `doorway`, `drape-curtain`, `page-curl-peel`: `outgoing` nằm trên (`z-20`) và tách mở/trượt đi để lộ `incoming` (`z-10`) đang chờ sẵn phía dưới.
* **Ánh sáng & Đổ bóng Động (Dynamic Shading Layer):** Trong các chuyển cảnh 3D (`cube-rotate`, `flip-card`, `doorway`, `page-curl-peel`), gắn một lớp pseudo-overlay `bg-black` animate `opacity: 0 -> 0.42` cho mặt quay vào bóng tối và `0.35 -> 0` cho mặt quay ra ánh sáng — chính chi tiết ánh sáng vật lý này tạo nên cảm giác "đắt tiền" đặc trưng của Apple Keynote.

---

## 3. Danh mục Đầy đủ 32 Transition Cao cấp (5 Nhóm)

Mỗi hiệu ứng được thiết kế tỉ mỉ về vật lý chuyển động, nhịp điệu và khuyến nghị ghép cặp với 3 phong cách của SlideKit.

### Nhóm 1: Subtle & Editorial Essentials (6 hiệu ứng — Nền tảng chuẩn mực)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `none` | **Instant Cut** | Universal | Cắt tức thì `0ms`, dùng cho tốc độ tối đa & Reduced Motion | Mọi phong cách |
| `cross-dissolve` | **Cross Dissolve** | Keynote *Dissolve* / PPT *Fade* | Hòa tan song song 2 lớp (`concurrent`) không hở nền đen ở khung giữa | `Academic Editorial` |
| `fade-through-black` | **Fade Through Color** | Keynote *Fade Through Color* / PPT *Fade Smoothly* | Mờ dần về màu trung gian tùy biến (`#07090F` hoặc `#FAF8F4`) rồi mở sáng trang mới tạo nhịp nghỉ chương | `Section Divider`, `Key Takeaway` |
| `fade-scale` | **Editorial Depth Fade** | SlideKit Core | Hòa tan kết hợp tiến nhẹ `0.965 -> 1` và rút lui `1 -> 1.02` đầy tiết chế | `Academic Editorial` |
| `directional-slide` | **Directional Slide** | SlideKit Core | Trượt ngang sắc nét theo chiều tiến/lùi `72px` cùng đường cong quintic | Toàn bộ bài giảng |
| `vertical-lift` | **Vertical Lift** | SlideKit Core | Nâng trang theo trục dọc giàu nhịp điệu biên tập tạp chí | `Academic Editorial` |

### Nhóm 2: Classic Mechanical & Spatial (7 hiệu ứng — Tinh hoa MS PowerPoint & Apple Keynote)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `push` | **Seamless Push** | Keynote *Push* / PPT *Push* | Khóa cạnh 100% không khe hở: slide cũ bị đẩy `0% -> -100%` đồng bộ slide mới `100% -> 0%` theo 4 hướng | Mọi phong cách |
| `cover` | **Move In (Cover)** | Keynote *Move In* / PPT *Cover* | Slide mới lướt đè lên slide cũ kèm bóng đổ cạnh mềm (`box-shadow`); slide cũ lùi nhẹ `scale: 0.96` & dịu sáng 15% | `Obsidian Kinetic`, `Blueprint` |
| `reveal` | **Uncover (Reveal)** | PPT *Uncover* / Keynote *Reveal* | Slide cũ trượt rời sân khấu (có đổ bóng cạnh) để lộ slide mới đang phóng nhẹ từ `0.97 -> 1` phía sau | `Academic Editorial` |
| `wipe-linear` | **Directional Wipe** | PPT *Wipe* / Keynote *Wipe* | Quét `clip-path: inset(...)` mượt mà theo 4 hướng với tùy chọn biên sắc nét hoặc biên mềm feathered | `Blueprint Studio` |
| `split-curtain` | **Center Split** | PPT *Split* (Out / In) | Tách đôi khung hình từ trục giữa bung sang hai bên (ngang hoặc dọc) bằng `clip-path` đối xứng | `Split Comparison` |
| `clock-sweep` | **Clock Radial Sweep** | PPT *Clock* / Keynote *Radial* | Quét vòng tròn kim đồng hồ 360° cực sắc nét bằng CSS Houdini `@property --angle` kết hợp `conic-gradient` mask | `Timeline Evolution` |
| `blinds-louvers` | **Architectural Blinds** | PPT *Blinds* / Keynote *Grid* | Chia sân khấu thành 8–10 dải màn sáo xoay mở tuần tự theo độ trễ vi mô (`18ms/dải`) | `Blueprint Studio` |

### Nhóm 3: 3D Perspective & Keynote Signature (7 hiệu ứng — Sân khấu lập thể)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `cube-rotate` | **3D Cube** | Apple Keynote *Cube* / PPT *Cube* | Xoay lập phương 90° chuẩn hình học quanh tâm `translateZ(-640px)` (ngang) hoặc `-360px` (dọc) kèm hiệu ứng đổ bóng mặt tối vật lý | `Obsidian Kinetic`, `Keynote` |
| `flip-card` | **3D Studio Flip** | Keynote *Flip* / PPT *Flip* | Lật thẻ 180° trục Y/X có nhịp lùi nhẹ lấy đà (`scale: 0.88`), `backface-visibility: hidden` và ánh sáng specular khi đi qua góc 90° | `Concept Definition`, `Comparison` |
| `doorway` | **3D Doorway** | Apple Keynote *Doorway* / PPT *Doors* | Slide cũ tách làm hai cánh cửa mở bản lề 3D ra hai bên (`rotateY(±78deg)`) trong khi slide mới tiến thẳng từ chiều sâu `translateZ(-320px) -> 0` | `Section Divider`, Mở chương lớn |
| `page-curl-peel` | **Editorial Page Curl** | Keynote *Page Flip* / PPT *Page Curl* | Lật trang sách/tài liệu theo gáy trái với độ uốn ánh sáng gradient cong và bóng đổ trượt ngang trang sau | `Academic Editorial` |
| `revolve-swing` | **Corner Pivot** | Keynote *Pivot* / PPT *Rotate* | Xoay quả lắc quanh chốt góc trên-trái hoặc đáy-phải với quán tính spring tự nhiên | `Agenda Roadmap`, `Timeline` |
| `carousel-orbit` | **3D Gallery Carousel** | PPT *Gallery* / Keynote *Clothesline* | Slide cũ xoay nghiêng lùi về góc trưng bày bên trái (`rotateY(24deg)`) trong khi slide mới lướt vòng cung vào chính diện | `Visual Spotlight`, Showcase |
| `drape-curtain` | **Theatrical Curtains** | PPT *Curtains* (tinh chỉnh cao cấp) | Màn nhung tách đôi hai bên kèm độ nén phối cảnh 3D nhẹ mô phỏng nếp rèm mở màn buổi thuyết trình lớn | `Lesson Intro` |

### Nhóm 4: Dynamic Continuity & Object Morphing (3 hiệu ứng — Đỉnh cao liên kết nội dung)

| ID | Tên hiển thị | Nguồn cảm hứng | Kỹ thuật dựng & Đặc trưng thẩm mỹ | Phù hợp nhất |
| :--- | :--- | :--- | :--- | :--- |
| `magic-move` | **Magic Move / Morph** | Apple Keynote *Magic Move* / PPT *Morph* | Powered by `motion/react` `<LayoutGroup>` + `<MorphElement morphId="...">`: các phần tử cùng `morphId` (tiêu đề, công thức KaTeX, biểu đồ, thẻ số) tự biến hình mượt mà vị trí, kích thước, bo góc giữa 2 slide | `Step Derivation`, `Worked Example`, `Visual Spotlight` |
| `pan-canvas` | **Infinite Canvas Pan** | Prezi / Spatial Keynote | Di chuyển máy quay liền mạch trên một mặt phẳng vô tận (kết hợp thu phóng nhẹ `0.85 -> 1` tại giữa quãng đường) | `Agenda Roadmap`, `Timeline` |
| `match-zoom-portal` | **Focal Zoom Portal** | Apple Product Keynote | Phóng sâu xuyên qua vùng tâm của slide hiện tại (`scale: 1 -> 1.35`, `opacity -> 0`) đồng thời slide mới mở ra từ tâm (`0.72 -> 1`) | `Visual Spotlight`, `Concept Definition` |

### Nhóm 5: Ultra-Aesthetic Signature & Avant-Garde (9 hiệu ứng — Thẩm mỹ vượt trội)

Đây là nhóm hiệu ứng làm nên bản sắc khác biệt vượt tầm các phần mềm trình chiếu truyền thống, được tinh chỉnh riêng cho gu thẩm mỹ **Editorial / Cinema / High-Tech**:

| ID | Tên hiển thị | Cảm hứng Nghệ thuật | Kỹ thuật dựng & Trải nghiệm Thị giác | Ghép cặp Phong cách |
| :--- | :--- | :--- | :--- | :--- |
| `iris-aperture` | **Cinema Iris Aperture** | Ống kính điện ảnh & Leica | Mở khẩu độ tròn `clip-path: circle(0% -> 150%)` có thể đổi tâm (giữa / 4 góc) kèm đường viền sáng quang học cực mảnh | `Obsidian Kinetic`, `Key Takeaway` |
| `zoom-blur` | **Optical Focus Pull** | Đảo nét máy quay Anamorphic | Nâng cấp từ bản v1: kết hợp thay đổi tiêu cự (`scale`), làm mờ trường ảnh động (`blur(12px)`) và nhẹ độ tương phản | `Obsidian Kinetic` |
| `glass-prism-refract` | **Prismatic Glass Wipe** | Apple Liquid Glass / Kính quang học | Một dải lăng kính mờ rộng `180px` (`backdrop-filter: blur(20px) saturate(170%)` + viền phản quang sắc cầu vồng tinh tế) quét chéo góc 14° qua sân khấu, để lộ slide mới phía sau | `Obsidian Kinetic`, `Editorial` |
| `editorial-slit-shutter` | **Editorial Slit Shutter** | Tạp chí Kiến trúc & Thời trang Thụy Sĩ | 5 cột dọc mở so le theo chuỗi nhịp tỷ lệ vàng (`delay: 0, 45, 90, 135, 180ms`) với đường kẻ tóc `1px` sắc lạnh không phô trương | `Academic Editorial` (Signature!) |
| `liquid-ink-bloom` | **Organic Ink Bloom** | Mực tàu lan trên giấy mỹ thuật | Mặt nạ hữu cơ dùng bộ lọc SVG `<feTurbulence>` + `<feDisplacementMap>` kết hợp mở rộng bán kính mượt, tạo biên loang tự nhiên đầy chất nghệ thuật | `Academic Editorial`, `Key Takeaway` |
| `kinetic-chromatic-warp` | **Chromatic Velocity Warp** | Keynote Công nghệ / Motion Design | Gia tốc ngang mạnh kèm xung tách kênh màu RGB (Cyan/Magenta) vi tế chỉ trong `120ms` ở đỉnh vận tốc rồi hội tụ sắc nét lập tức | `Obsidian Kinetic` (Signature!) |
| `blueprint-scanline` | **Blueprint Laser Scan** | Máy quét CAD & Bản vẽ Kỹ thuật | Tia laser mảnh màu cam kỹ thuật (`#EA580C`) hoặc xanh (`#0284C7`) kèm dải ánh sáng đuôi quét qua lưới tọa độ, "vẽ" trực tiếp slide mới ngay sau đường quét | `Blueprint Studio` (Signature!) |
| `parallax-depth-deck` | **Spatial Depth Stack** | Apple VisionOS / Thẻ xếp tầng | Slide cũ lùi sâu, thu nhỏ `0.9` và nghiêng nhẹ `rotateX(6deg)` xuống lớp dưới; slide mới trượt lên với lực đàn hồi spring chắc tay | Mọi phong cách |
| `origami-fold` | **Origami Accordion** | Nghệ thuật gấp giấy Kiến trúc | Slide cũ gập đôi theo nếp gấp 3D hình chữ V với bóng đổ bên trong khe gấp, rồi mở bung ra thành slide mới | `Academic Editorial`, `Blueprint` |

---

## 4. Thiết kế Trải nghiệm **Transition Gallery Studio** (`src/catalog/`)

Nâng cấp giao diện **Transition Gallery** từ danh sách 5 nút hiện tại thành một **Motion Director Workbench** hoàn chỉnh, nhất quán với phong cách neutral developer workbench (`#FAFAFA` / `#FFFFFF` / `zinc-900`) của SlideKit Studio:

### 4.1. Bố cục 3 Vùng Tối ưu cho Màn hình `1440×900`

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Header: Slide Engine / Transition Gallery   [32 hiệu ứng]   [A/B Compare]  │
│         [Filter: Tất cả | Subtle | Mechanical | 3D | Magic Move | ✨]      │
├─────────────────────────────────────────────────────┬──────────────────────┤
│                                                     │ Inspector & Presets  │
│   SÂN KHẤU THỬ NGHIỆM 1280×720 (SlideStage)         │                      │
│   ┌─────────────────────────────────────────────┐   │ [Tab: Thư viện 32]   │
│   │                                             │   │ [Tab: Tinh chỉnh]    │
│   │         Live Transition Preview             │   │ [Tab: Mã nhúng]      │
│   │      (hoặc chế độ A/B Split Compare)        │   │                      │
│   └─────────────────────────────────────────────┘   │ - Search & Nguồn:    │
│                                                     │   Keynote / PPT / ✨ │
│   [← Lùi] [▶ Auto-Loop] [Chuyển tiếp →]             │ - Thẻ hiệu ứng có    │
│   Tốc độ: [0.25x] [0.5x] [1x] [1.5x]                │   micro-preview khi  │
│   Cặp Slide: [Editorial ↔ Kinetic ▾] [Magic Move]   │   di chuột           │
│                                                     │                      │
└─────────────────────────────────────────────────────┴──────────────────────┘
```

### 4.2. Các Tính năng Đắt giá Của Studio

1. **Chế độ Quay chậm & Lặp tự động (`Slow-Mo 0.25x / 0.5x` & `Auto-Loop`):**
   * Cho phép người thiết kế soi kỹ từng chi tiết đổ bóng 3D, biên `clip-path`, hay độ loang lăng kính ở tốc độ `0.25x` và `0.5x`.
   * Nút `Auto-Loop` tự động đảo qua lại giữa Slide A và Slide B mỗi `1.8s` để cảm nhận nhịp điệu tổng thể mà không cần bấm liên tục.
2. **So sánh Trực tiếp A/B (`Side-by-Side Compare Mode`):**
   * Chia sân khấu thành 2 khung `SlideStage` thu nhỏ chạy **đồng bộ trên cùng một nút kích hoạt**, giúp so sánh trực tiếp ví dụ **Keynote `3D Cube`** bên trái với **Signature `Prismatic Glass`** bên phải trên cùng cặp slide thật.
3. **Bộ chọn Cặp Slide Thực chiến (`Slide Pair Presets`):**
   * **Light ↔ Dark Contrast:** `LessonIntroEditorial` ↔ `LessonIntroKinetic` (thử thách cực tốt cho độ mượt khi đổi tông màu đối lập).
   * **Same-Tone Technical:** `VisualSpotlightBlueprint` ↔ `CodeWalkthroughBlueprint` (thử nghiệm nhịp kỹ thuật).
   * **Magic Move Dedicated Pair:** Cặp slide thiết kế riêng gắn `<MorphElement morphId="...">` trên tiêu đề, thẻ công thức KaTeX và khung sơ đồ để trình diễn rõ hiệu ứng **Magic Move / Morph**.
   * **Custom Pair:** Cho phép chọn bất kỳ 2 slide nào trong 42 slide của thư viện.
4. **Bảng Tinh chỉnh Tham số Trực tiếp & Biểu đồ Easing (`Tuning Panel`):**
   * Thanh trượt **Duration** (`150ms – 1400ms`), bộ chọn **Direction** (`Auto / Trái / Phải / Lên / Xuống`), bộ chọn **Easing Curve** kèm hình vẽ SVG đường cong cubic-bezier trực quan, thanh trượt **Intensity** (`50% – 150%`), và bảng màu nhanh **Accent Tint** (đổi màu cho `Fade Through Color`, `Blueprint Laser Scan`, `Prismatic Glass`).
5. **Thẻ Hiệu ứng Có Micro-Preview Khi Hover:**
   * Mỗi thẻ trong thư viện hiển thị nhãn nguồn (`Keynote`, `PowerPoint`, `Signature`), huy hiệu tương thích phong cách, và một khối thu nhỏ `A → B` tự chạy hoạt ảnh mô phỏng quỹ đạo ngay khi rê chuột.
6. **Xuất Mã Đa Định Dạng (1 chạm):**
   * Tự động sinh mã **MDX Frontmatter** (`transition: "cube-rotate"`), **JSX `<SlideDeck />`** kèm `transitionConfig={{ durationMs, direction, easing }}`, và **Per-slide override** để copy dùng ngay trong dự án Next.js.

---

## 5. Lộ trình Triển khai Chi tiết (5 Giai đoạn — 10 Ngày)

### Giai đoạn T1: Nâng cấp Core `Transition Engine v2` (Ngày 1 – Ngày 2) — ✅ Hoàn thành
* **Mục tiêu:** Thay thế kiến trúc `mode="wait"` đơn giản bằng `TransitionStageRenderer` hỗ trợ dựng song song 2 lớp và không gian 3D mà không phá vỡ API cũ.
* **Hạng mục công việc:**
  - [x] Tạo thư mục `src/slide-kit/engine/transitions/` với `types.ts`, `easing.ts`, `resolver.ts`, `presets/core.ts`, `TransitionStageRenderer.tsx`.
  - [x] Giữ tương thích ngược 100% cho 5 ID hiện có (`directional-slide`, `fade-scale`, `vertical-lift`, `zoom-blur`, `none`), bổ sung `cross-dissolve` và mở rộng props `transitionConfig?: TransitionRuntimeConfig` trên `SlideDeck`.
  - [x] Cài đặt cơ chế `playbackRate` (slow-motion) và tự động fallback về `cross-dissolve` / `none` khi `useReducedMotion()` hoặc `printMode = true`.
  - [x] Viết bộ unit test `src/slide-kit/engine/transitions/transitions.test.ts` kiểm chứng tốc độ, chuẩn hóa hướng (`direction`), và fallback reduced-motion.

### Giai đoạn T2: Trọn bộ Hiệu ứng Chuẩn MS PowerPoint & Apple Keynote (Ngày 3 – Ngày 4) — ✅ Hoàn thành
* **Mục tiêu:** Xây dựng 14 hiệu ứng kinh điển của PowerPoint & Keynote đạt độ mượt chuẩn 60fps.
* **Hạng mục công việc:**
  - [x] Triển khai `presets/subtle.ts`: `cross-dissolve`, `fade-through-black` (+ nâng cấp 4 preset gốc).
  - [x] Triển khai `presets/mechanical.ts`: `push`, `cover`, `reveal`, `wipe-linear`, `split-curtain`, `clock-sweep` (khai báo `@property --slide-sweep-angle` trong `src/index.css`), `blinds-louvers`.
  - [x] Triển khai `presets/spatial-3d.ts` phần 1: `cube-rotate` (kèm shading mặt tối), `flip-card`, `revolve-swing`, `carousel-orbit`.
  - [x] Xây dựng `SplitPanelTransition.tsx` phục vụ các hiệu ứng tách cánh/tách cột và hoàn thiện `doorway`.

### Giai đoạn T3: Hệ thống `Magic Move / Morph` & 3D Nâng cao (Ngày 5 – Ngày 6) — ✅ Hoàn thành
* **Mục tiêu:** Đưa tính năng đắt giá nhất của Keynote (*Magic Move*) và PowerPoint (*Morph*) vào `slide-kit` cùng 2 hiệu ứng vật lý phức tạp (`page-curl-peel`, `drape-curtain`).
* **Hạng mục công việc:**
  - [x] Xây dựng `<MorphElement morphId="..." />` dựa trên `motion/react` `layoutId` + `<LayoutGroup>` bên trong `SlideDeck` & `TransitionStageRenderer`, bảo đảm chạy sạch khi chuyển trang tiến/lùi.
  - [x] Triển khai `presets/magic-move.ts`: `magic-move`, `pan-canvas`, `match-zoom-portal`.
  - [x] Hoàn thiện `page-curl-peel` (độ uốn trang & bóng trượt) và `drape-curtain` (màn sân khấu tách đôi có phối cảnh 3D).
  - [x] Tạo `MagicMoveDemoPair.tsx` trong Catalog minh họa chuyển hóa mượt mà tiêu đề, thẻ dữ liệu và biểu thức toán học KaTeX giữa hai slide.

### Giai đoạn T4: 9 Hiệu ứng Signature Thẩm mỹ Vượt trội (Ngày 7 – Ngày 8) — ✅ Hoàn thành
* **Mục tiêu:** Hoàn thiện bộ chuyển cảnh nghệ thuật cao cấp mang dấu ấn riêng của SlideKit.
* **Hạng mục công việc:**
  - [x] Triển khai nhóm quang học & điện ảnh: `iris-aperture`, `zoom-blur` (nâng cấp anamorphic), `glass-prism-refract` (dải lăng kính `backdrop-filter` + viền khúc xạ), `kinetic-chromatic-warp`.
  - [x] Triển khai nhóm biên tập & kiến trúc: `editorial-slit-shutter` (5 cột so le tỷ lệ vàng), `blueprint-scanline` (tia laser quét lưới bản vẽ), `origami-fold` (nếp gấp 3D), `parallax-depth-deck`.
  - [x] Triển khai `liquid-ink-bloom` bằng SVG filter (`feTurbulence` + `feDisplacementMap`) có cơ chế cache GPU gọn nhẹ, tắt filter ngay sau khi kết thúc để tránh tiêu tốn VRAM.

### Giai đoạn T5: Giao diện **Transition Gallery Studio**, A/B Compare & Kiểm thử Toàn diện (Ngày 9 – Ngày 10) — ✅ Hoàn thành
* **Mục tiêu:** Nâng cấp `Transition Gallery` trong `src/catalog/` thành studio trình diễn chuyên nghiệp và kiểm thử toàn diện.
* **Hạng mục công việc:**
  - [x] Dựng `TransitionGalleryStudio.tsx`, `TransitionFilterBar.tsx`, `TransitionCardGrid.tsx` (có hover micro-preview), `TransitionStageLab.tsx` (Auto-Loop, Slow-Mo `0.25x–1.5x`, A/B Side-by-Side Compare, Slide Pair Picker).
  - [x] Dựng `TransitionControlsPanel.tsx` (Duration, Direction, Easing + biểu đồ SVG cubic-bezier, Intensity, Accent Color) và `TransitionExportDrawer.tsx` (copy MDX / JSX / JSON).
  - [x] Cập nhật dropdown chọn Transition trong `StagePreview` và `Live Deck Demo` chia nhóm `<optgroup>` theo 5 danh mục.
  - [x] Kiểm thử hồi quy: `tsc --noEmit`, `transitions.test.ts` (xác minh đủ 32 preset, ID duy nhất, config clamping), kiểm tra ranh giới `src/slide-kit/` không import `src/catalog/`, và chạy kiểm thử trình duyệt thực tế (`playwright-cli`) xác nhận 0 lỗi console, render sắc nét ở giữa chuyển cảnh 3D (`cube-rotate`, `doorway`, `glass-prism-refract`, `magic-move`, `blueprint-scanline`) và hoạt động hoàn hảo của chế độ A/B Compare & `?print=1`.

---

## 6. Tiêu chí Nghiệm thu & Chuẩn Chất lượng Motion

| Tiêu chí | Ngưỡng bắt buộc | Cách kiểm chứng |
| :--- | :--- | :--- |
| **Độ phủ hệ sinh thái** | Đủ **32 presets** trải đều 5 nhóm (bao phủ đầy đủ PPT, Keynote, Magic Move và 9 hiệu ứng Signature) | Unit test `transitions.test.ts` kiểm tra đủ 32 ID duy nhất & metadata đầy đủ |
| **Chất lượng khung hình** | Không nháy đen ở khung giữa các hiệu ứng `concurrent`; không vỡ phối cảnh `1280×720` khi scale mọi kích thước cửa sổ | Kiểm thử trực quan trên trình duyệt ở chế độ Slow-Mo `0.25x` giữa Light ↔ Dark slides |
| **Hiệu năng GPU** | Duy trì 60fps mượt trên Chrome/Safari/Firefox; không để sót `filter`/`will-change` sau khi chuyển cảnh xong | Kiểm tra DOM & thuộc tính style sau khi hoàn tất animation |
| **An toàn Truy cập & In ấn** | `prefers-reduced-motion: reduce` tự hạ cấp về `cross-dissolve` / `none`; `?print=1` bỏ qua toàn bộ transition | Unit test + kiểm thử trình duyệt với `reducedMotion: 'reduce'` và URL `?print=1` |
| **Tính độc lập thư viện** | 100% logic transition nằm trong `src/slide-kit/engine/transitions/`; zero import từ `src/catalog/` | Kiểm tra bằng `grep` biên giới thư viện và `tsc --noEmit` |
