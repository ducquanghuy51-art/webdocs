# Đánh giá & Tái phân loại Hệ thống Component `@lib/core` (Core Primitives)

**Ngày đánh giá:** 2026-12-03  
**Phạm vi kiểm toán:** Toàn bộ mã nguồn `src/libs/core/` (**62 tệp**: 46 tệp `.tsx`, 14 tệp `.ts`, 1 `katex.css`, 1 `package.json`) và toàn bộ **46 mục Showcase** thuộc `libraryId: 'core'` trong `src/showcase/subgroups.ts` & `src/showcase/registry.tsx`.  
**Mục tiêu:** Đánh giá lại cấu trúc phân loại hiện hành của `@lib/core`, chỉ ra các điểm **lẫn lộn bản chất (ontological conflation)** giữa thư mục vật lý và nhóm hiển thị trên Showcase, từ đó đề xuất hệ thống phân loại mới **đúng bản chất kiến trúc – đúng vai trò sử dụng – giữ tương thích ngược 100%**.

---

## 1. Tóm tắt Kiểm kê & Kết luận Nhanh (Executive Summary)

Qua quá trình mở rộng qua nhiều giai đoạn (từ 6 component nền ban đầu lên hệ sinh thái đầy đủ gồm Runtime/Theme, Timeline M1, Motion v2, Attention, Surfaces, Camera/Depth và Generative Backdrops v2), `@lib/core` hiện đang phình to với **62 tệp nguồn** và **46 mục trên Showcase** (chiếm gần 28% tổng số mục Showcase toàn dự án). Tuy nhiên, cấu trúc phân loại hiện tại đang phản ánh **lịch sử phát triển theo từng đợt** hơn là **bản chất kỹ thuật** của từng thành phần:

| Khía cạnh kiểm toán | Hiện trạng thực tế | Vấn đề cốt lõi |
| :--- | :--- | :--- |
| **Showcase Sidebar (`src/showcase/subgroups.ts`)** | Chỉ có **4 nhóm** (`core-foundation`: 9, `core-motion`: 16, `core-effects`: 13, `core-backdrops`: 8). *(Comment dòng 68 vẫn ghi nhầm là `(23)` thay vì 46 mục thực tế).* | Nhồi nhét và mất cân bằng nghiêm trọng: `core-motion` (16) gộp cả Typography, Odometer số, Morph state và điều phối Timeline; `core-effects` (13) trộn lẫn 4 bản chất hoàn toàn khác nhau. |
| **Thư mục gốc `src/libs/core/`** | **19 tệp** nằm trực tiếp ở root. | Chứa lẫn lộn Kernel toán học (`geometry.ts`, `colorUtils.ts`), Context Providers (`ThemeContext`, `SeedContext`...), Stage UI (`StageLayout`, `SafeAreaBox`), Typography (`Latex`) và 3 component chuyển động cũ (`Fade`, `SpringSlide`, `ClipWipe`). |
| **Thư mục `src/libs/core/effects/depth/`** | **8 tệp `.tsx`** có vai trò rất khác nhau. | Thành "túi chứa đa năng": nhốt chung **Vật liệu bề mặt tĩnh** (`GlassSurface`), **Hiệu ứng quét bóng** (`ShimmerSheen`), **Thẻ 2.5D** (`TiltCard3D`), **Camera & Parallax** (`CameraRig`, `DepthParallaxStack`), **Transition quang sai** (`PrismSplitReveal`) và **Hậu kỳ toàn khung** (`AtmosphericVignette`). |
| **Thư mục `src/libs/core/motion/`** | **13 tệp `.tsx`** + re-export 3 tệp từ root. | Chứa cả `KineticText` (Typography), `AnimatedNumber` (Data/Numeric Display), `MorphContainer` (State Interpolation), `MotionChoreography` (Timeline Orchestrator) bên cạnh các transition đơn. |
| **Subpath Exports (`package.json`)** | Mới tách 4 entry: `.`, `./effects`, `./motion`, `./timeline`, `./katex.css`. | App muốn dùng riêng `StageLayout`, `Latex`, hoặc `GlassSurface` hiện vẫn phải import từ root `.` hoặc kéo theo `./effects`. |

**Kết luận tổng thể:** Chất lượng code bên trong từng component rất cao (seek-safe, theme-aware, dual-runtime Remotion & Static React). Nút thắt duy nhất nằm ở **bản đồ phân loại**: cần tách `@lib/core` theo **2 trục tường minh** — **(1) Tầng Trừu tượng (Architectural Tiers)** cho mã nguồn/package và **(2) 8 Nhóm Bản chất Chức năng (Functional Nature Subgroups)** cho Showcase & tài liệu hướng dẫn.

---

## 2. Phân tích Phê bình Từng Nhóm Hiện tại

### 2.1. Nhóm `core-foundation` ("Nền tảng & Ngữ cảnh" — 9 mục Showcase) & Thư mục gốc `src/libs/core/`

Hiện tại `core-foundation` và thư mục gốc `src/libs/core/` đang gộp **4 bản chất khác hẳn nhau**:

1. **Runtime & Context Providers (Headless Infrastructure — không sinh DOM hình ảnh trực tiếp):**
   - `VideoThemeProvider` (`ThemeContext.tsx`) — cung cấp token màu/font/motion/effects.
   - `StaticFrameProvider` (`TimelineContext.tsx`) — cầu nối timeline Remotion/Static & sub-timeline transform (`offsetFrames`, `playbackRate`, `loopFrames`).
   - `RenderCapabilitiesProvider` (`RenderCapabilitiesContext.tsx`) — điều phối `quality`, `reducedMotion`, `staticBehavior`, `environment`.
   - `SeedProvider` (`SeedContext.tsx`) — cấp phát phạm vi PRNG xác định.
   - `MathBackendProvider` (`MathBackendContext.tsx`) — hoán đổi backend render công thức (`KATEX_DOM_BACKEND` vs pure SVG).
2. **Headless Kernel Hooks & Pure Functions (Không phải React Component):**
   - `useMotionProgress` (`timeline/useMotionProgress.ts`) là một **React Hook**, không phải Provider hay Component UI, nhưng đang đứng chung hàng với `StageLayout` và `Latex` trong `core-foundation`.
   - Tệp `core-math-backend-provider` trên Showcase đang ghép chung cả `MathBackendProvider` (Context) với `waitForCoreFonts()` / `useWaitForCoreFonts()` (`fonts.ts` — Font Readiness guard cho toàn app, không chỉ riêng toán học!).
   - Toàn bộ hàm thuần (`geometry.ts`, `colorUtils.ts`, `tokens.ts`, `useSvgId.ts`) nằm lẫn cùng UI components ở thư mục gốc.
3. **Stage & Spatial Framing Containers (Component UI quản lý bố cục khung hình):**
   - `StageLayout` (`StageLayout.tsx`) & `SafeAreaBox` (`SafeAreaBox.tsx`) tạo `<AbsoluteFill>` / flex wrapper, quản lý `STAGE_Z_LAYERS`, `scaleFrom1080p`, `orientation` và vùng an toàn `safeInsets`. Về bản chất, chúng là **Spatial Stage Containers** chứ không phải Context headless.
4. **Scientific Typesetting (Component hiển thị nội dung):**
   - `Latex` / `SvgLatex` / `colorizeLatex` (`Latex.tsx`) là **Typography Renderer**, hoàn toàn lạc chỗ khi đứng giữa `SafeAreaBox` và `SeedProvider`.
5. **Di sản cũ nằm kẹt ở thư mục gốc:**
   - `Fade.tsx`, `SpringSlide.tsx`, `ClipWipe.tsx` vẫn nằm ở `src/libs/core/*.tsx` dù đã được re-export qua `src/libs/core/motion/index.ts` và xếp vào `core-motion`.

---

### 2.2. Nhóm `core-motion` ("Chuyển động Cơ bản" — 16 mục Showcase)

Nhóm này đang mang tên *"Chuyển động Cơ bản"*, nhưng thực tế ôm tới **5 bản chất khác nhau** khiến người dùng khó tra cứu:

1. **Atomic Entrance / Exit Transitions (8 mục — đúng nghĩa Chuyển động vào/ra cho 1 node bất kỳ):**
   - `Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `MaskedRise`, `BlurFocusReveal`, `ArcMotion`, `FlipCard3D`.
   - *Bị thất lạc ngoài nhóm:* `PrismSplitReveal` (đang nằm ở `core-effects` và `effects/depth/`) thực chất hoạt động giống hệt nhóm này (bọc `children`, dùng `useMotionProgress`, hội tụ kênh màu từ `t=0 → 1` khi vào cảnh).
2. **In-Place Emphasis & Idle Dynamics (1 mục — không phải transition vào/ra):**
   - `EmphasisImpulse` giữ nguyên vị trí định cư của đối tượng và chỉ tạo xung nhịp tại chỗ (`pop`, `shake-x`, `wiggle`, `jello-squash`, `heartbeat`, `float-ambient`) qua `RATE_FUNCTIONS` hoặc dao động tuần hoàn.
3. **SVG Vector Choreography (2 mục — đặc thù cho cây `<svg>`):**
   - `SvgMotionGroup` (render thẻ `<g>` dùng `origin` tọa độ SVG user-space và squash-stretch theo vận tốc).
   - `StrokeDraw` (can thiệp `pathLength`, `strokeDasharray`, `strokeDashoffset`, `fillFadeRatio` lên `<path>`/`<circle>` SVG hoặc qua render-prop).
   - Hai component này **không bọc được HTML `<div>`**, nên bản chất khác hoàn toàn với `Fade` hay `SpringSlide`.
4. **Dynamic Typography & Numeric Display (2 mục — xử lý nội dung chữ & số):**
   - `KineticText` (tách chuỗi tiếng Việt NFC theo grapheme/word/line qua `Intl.Segmenter`).
   - `AnimatedNumber` (nội suy số học, odometer trống số cơ khí, tích hợp `formatLatex` qua `<Latex>`).
   - Về bản chất, cả hai **tự sở hữu dữ liệu văn bản/số liệu (`text`, `from`, `to`)** chứ không phải wrapper animation chung. Chúng là anh em trực hệ với `Latex` và `EquationSweep`.
5. **State Morphing & Multi-Element Orchestrators (3 mục — điều phối phức hợp):**
   - `StaggerGroup`: điều phối độ trễ tuần tự cho một **danh sách con** (`forward`, `reverse`, `center-out`, `edges-in`, `grid-diagonal`).
   - `MotionChoreography` (+ `MotionBeat`, `useMotionBeat`): bộ **lập lịch sub-timeline** tự động tính `startFrame`, overlap ratio và bọc từng nhịp trong `<StaticFrameProvider>`.
   - `MorphContainer`: bộ **nội suy trạng thái hình học đa keyframe** (`states: MorphGeometryState[]` nội suy `x, y, width, height, radius, color`).

---

### 2.3. Nhóm `core-effects` ("Hiệu ứng Nhấn & Chiều sâu" — 13 mục Showcase)

Đây là nhóm **mất nhất quán về bản chất nhiều nhất** trong toàn bộ `@lib/core`, gộp 4 tầng chức năng không liên quan:

1. **Nhóm Điều hướng Chú ý & Chú thích Sư phạm (`effects/attention/`):**
   - `SpotlightMask` (mặt nạ tối xung quanh, làm nổi đa mục tiêu).
   - `HighlighterSweep` (nét bút dạ quang, gạch chân, khoanh tròn, gạch chéo triệt tiêu đại số).
   - `PulseWave` / `SvgPulseWave` (vòng radar / sóng đồng tâm thu hút thị giác).
   - `LeaderCallout` / `SvgLeaderCallout` / `LeaderCalloutGroup` (đường dẫn góc 45°/vuông góc + nhãn LaTeX tự giãn tránh đè).
   - *Ngoại lệ trong `attention/`:* `EquationSweep` nhận trực tiếp `latex?: string` và bọc `<Latex>` để quét tia sáng bộc lộ/đánh dấu công thức — bản chất là **LaTeX Typography Animation**, đứng giữa Typography và Attention.
2. **Nhóm Vật liệu Bề mặt & Hoàn thiện Quang học (đang nằm nhầm trong `effects/depth/`):**
   - `GlassSurface`: **Không có animation chuyển động, không tạo chiều sâu Z-space.** Nó là **Material Container tĩnh** (Liquid Glass backdrop-blur, 5 cấp `elevationShadows`, viền specular 45°, fallback tương phản cao cho `quality="fast"`). Bằng chứng rõ nhất: `@lib/general` v2 (`SlideFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`) dùng `GlassSurface` như **vật liệu bề mặt chuẩn của khung bố cục**, không phải như một "hiệu ứng".
   - `ShimmerSheen`: Lớp phủ vệt sáng phản quang quét qua bề mặt thẻ (`GlassSurface` tích hợp trực tiếp qua prop `sheen`).
   - `TiltCard3D`: Container thẻ 2.5D bọc `GlassSurface` + ánh sáng Fresnel khi nghiêng.
3. **Nhóm Camera & Hệ tọa độ Z-Depth (`effects/depth/`):**
   - `CameraRig` (+ `CameraContextProvider`, `useCameraContext`): Máy quay ảo 2D/2.5D điều khiển pan/zoom/rotation/shake cho toàn cảnh.
   - `DepthParallaxStack` (+ `ParallaxLayer`): Không gian đa mặt phẳng Z (`perspectivePx`, `focusZ`, `dofBlurMaxPx`, tự đồng bộ với `CameraContext`).
4. **3 Component "Lạc nhà" trong `core-effects`:**
   - `PrismSplitReveal` (`effects/depth/`): Là **Optical Entrance Reveal** (chuyển động vào/ra), cùng bản chất với `BlurFocusReveal` ở `core-motion`.
   - `AtmosphericVignette` (`effects/depth/`): Là **Full-Frame Atmosphere Overlay** (tầng `STAGE_Z_LAYERS.atmosphere = 50`, dùng `radial-gradient` tối viền/glow góc), cùng bản chất và cùng tầng render với `FilmGrainOverlay` (đang nằm ở `core-backdrops`!) và được `BackdropStage` gắn mặc định.
   - `MotionBlurTrail` (`effects/temporal/`): Là **Temporal Frame-Sampling Wrapper** (nhân bản quá khứ qua `StaticFrameProvider`), mang bản chất xử lý trục thời gian, không phải hiệu ứng chiều sâu không gian.

---

### 2.4. Nhóm `core-backdrops` ("Phông nền Sinh động" — 8 mục Showcase)

Nhóm này có độ gắn kết tốt nhất trong 4 nhóm, nhưng vẫn tồn tại 3 vai trò khác tầng:

1. **6 Generative Backdrop Layers (`STAGE_Z_LAYERS.backdrop = 0`):**
   - `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `BlueprintGridBackdrop`, `ContourWaveBackdrop`, `ConstellationBackdrop`.
2. **1 Post-Processing Texture Overlay (`STAGE_Z_LAYERS.atmosphere = 50`):**
   - `FilmGrainOverlay` không tạo phông nền riêng mà phủ lớp nhiễu phim / sợi giấy lên toàn bộ scene (kể cả lên nội dung hoặc lên backdrop). Đúng bản chất, nó là **cặp đôi hậu kỳ khung hình** với `AtmosphericVignette`.
3. **1 Composite Stage Orchestrator:**
   - `BackdropStage` kết hợp 1–2 generative layers + `quietCenter` scrim bảo vệ tương phản WCAG + `AtmosphericVignette` + `FilmGrainOverlay`. Nó đứng ở **tầng Orchestrator** (cao hơn từng layer đơn lẻ).

---

### 2.5. Ranh giới `@lib/core` vs `@lib/general` (Kiểm tra Chồng lấn)

| Thành phần | Vị trí hiện tại | Vì sao nên GIỮ ở `@lib/core` (không chuyển sang `@lib/general`) |
| :--- | :--- | :--- |
| **`StageLayout` & `SafeAreaBox`** | `@lib/core` | Định nghĩa hệ quy chiếu nền tảng (`STAGE_Z_LAYERS`, `orientation`, `scaleFrom1080p`, `safeInsets`) mà mọi thư viện khác (`@lib/general`, `BackdropStage`, `BlueprintGridBackdrop`, `CameraRig`) đều đọc trực tiếp. |
| **`GlassSurface`** | `@lib/core` | Là **Material Surface Primitive** dùng chung cho cả `@lib/general` (`BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`), `@lib/core` (`TiltCard3D`, `LeaderCallout`), và tương lai cho `@lib/charts`/`@lib/code`. |
| **`LeaderCallout`** vs **`CalloutBox`** | `@lib/core` vs `@lib/general` | Ranh giới rạch ròi: `LeaderCallout` là **đường chỉ trỏ gắn theo tọa độ `(anchorX, anchorY)`** cho biểu đồ/sơ đồ kỹ thuật; còn `CalloutBox` (`@lib/general`) là **hộp nội dung định nghĩa/chú ý** nằm trong luồng bố cục slide. |
| **`BackdropStage`** | `@lib/core` | Là bộ kết hợp thuần túy các backdrop/vignette/grain nội bộ của `core`, được `@lib/general/SlideFrame` tiêu thụ trực tiếp (tránh đảo chiều phụ thuộc). |

---

## 3. Nguyên tắc & Mô hình Phân loại Mới (Đúng Bản chất)

Để phân loại triệt để mà không gặp lại tình trạng "nhồi túi" khi thư viện tiếp tục mở rộng, mỗi thành phần trong `@lib/core` cần được định danh đồng thời theo **2 tiêu chí bản chất**:

### Trục A — Phân tầng Kiến trúc (Dùng để tổ chức Thư mục & Exports)
1. **Tier 0 — Headless Kernel & Math:** Hàm toán thuần, tokens, màu sắc WCAG, SVG ID, font specs. *Không chứa JSX.*
2. **Tier 1 — Runtime, Context & Timeline Infrastructure:** Các Provider cấu hình môi trường/theme/seed/timeline và hooks. *Không tự vẽ hình ảnh.*
3. **Tier 2 — Spatial Framing, Surfaces & Scientific Typography:** Khung sân khấu, safe-area, vật liệu bề mặt thẻ (`GlassSurface`) và bộ hiển thị chữ/toán/số.
4. **Tier 3 — Motion & Visual Effect Primitives:** Biến đổi đơn lẻ (transitions, impulse, SVG draw), công cụ chú ý (attention), hậu kỳ khung hình (vignette, grain) và lớp phông nền.
5. **Tier 4 — Composite Orchestrators:** Thành phần điều phối nhiều phần tử con hoặc nhiều lớp phối cảnh (`MotionChoreography`, `StaggerGroup`, `MorphContainer`, `CameraRig`, `DepthParallaxStack`, `LeaderCalloutGroup`, `BackdropStage`).

### Trục B — Bản chất Chức năng (Dùng cho Sidebar Showcase & Tài liệu Người dùng)
Thay vì hỏi *"Component này ra đời ở bản update nào?"*, người dùng tìm component theo câu hỏi thực dụng:
- *"Tôi muốn cấu hình Theme, Frame tĩnh, Seed hoặc viết hook chuyển động?"* → **Runtime, Theme & Timeline**
- *"Tôi muốn dựng khung Sân khấu, Safe-Area hay thẻ Kính mờ 2.5D?"* → **Sân khấu, Vùng An toàn & Vật liệu Bề mặt**
- *"Tôi muốn hiển thị Công thức LaTeX, Chữ động hay Số đếm?"* → **Văn bản Khoa học, Chữ động & Số liệu**
- *"Tôi muốn 1 phần tử xuất hiện, biến mất hay nảy/rung tại chỗ?"* → **Chuyển động Đơn & Nhấn tại chỗ**
- *"Tôi muốn điều phối chuỗi nhiều nhịp, Morph hình học hay vẽ nét SVG?"* → **Điều phối Chuỗi, Morph & Vector SVG**
- *"Tôi muốn kéo sự chú ý của người xem tới 1 điểm/công thức/vùng?"* → **Điều hướng Chú ý & Chú thích**
- *"Tôi muốn lia Camera, tạo chiều sâu Parallax hay vết mờ thời gian?"* → **Camera Không gian & Thời gian**
- *"Tôi muốn tạo Phông nền sinh động, Vignette hoặc Grain phủ khung?"* → **Phông nền Sinh động & Lớp phủ Khí quyển**

---

## 4. Đề xuất Tái phân loại Cụ thể

### 4.1. Đề xuất 8 Nhóm Con Showcase Mới (`src/showcase/subgroups.ts`)

Thay thế **4 nhóm cũ** (9 / 16 / 13 / 8 — lệch gấp 2 lần và trộn lẫn bản chất) bằng **8 nhóm con cân đối (3–10 mục/nhóm)** cho toàn bộ **46 mục Showcase**:

| STT | Subgroup ID đề xuất | Tên hiển thị (Label) | Số lượng | Thành phần thuộc nhóm | Ghi chú dịch chuyển từ nhóm cũ |
| :-: | :--- | :--- | :-: | :--- | :--- |
| 1 | `core-runtime` | **Runtime, Theme & Điều khiển Timeline** | **6** | `VideoThemeProvider`, `StaticFrameProvider`, `RenderCapabilitiesProvider`, `SeedProvider`, `MathBackendProvider`, `useMotionProgress` | Tách `StageLayout`, `SafeAreaBox`, `Latex` ra khỏi `core-foundation` cũ. |
| 2 | `core-stage-surfaces` | **Sân khấu, Safe-Zone & Vật liệu Kính** | **5** | `StageLayout`, `SafeAreaBox`, `GlassSurface`, `ShimmerSheen`, `TiltCard3D` | Gom `StageLayout`/`SafeAreaBox` (từ `foundation`) với bộ vật liệu bề mặt/thẻ kính (từ `effects`). |
| 3 | `core-typography` | **Văn bản Khoa học, Chữ Động & Số liệu** | **4** | `Latex` (`SvgLatex`), `EquationSweep`, `KineticText`, `AnimatedNumber` | Hợp nhất 3 anh em bị chia cắt ở `foundation` (`Latex`), `motion` (`KineticText`, `AnimatedNumber`) và `effects` (`EquationSweep`). |
| 4 | `core-transitions` | **Chuyển động Bộc lộ & Nhấn tại chỗ** | **10** | `Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `MaskedRise`, `BlurFocusReveal`, `ArcMotion`, `FlipCard3D`, `PrismSplitReveal`, `EmphasisImpulse` | Thuần khiết hóa: chỉ giữ 9 single-node transitions (kéo `PrismSplitReveal` từ `effects` về) + 1 impulse tại chỗ. |
| 5 | `core-orchestration-svg` | **Điều phối Chuỗi, Morph & Vector SVG** | **5** | `StaggerGroup`, `MotionChoreography` (`MotionBeat`), `MorphContainer`, `SvgMotionGroup`, `StrokeDraw` | Tách khỏi `core-motion` vì là nhóm điều phối đa phần tử, nội suy trạng thái hoặc chuyên biệt SVG user-space. |
| 6 | `core-attention` | **Điều hướng Chú ý & Chú thích** | **4** | `SpotlightMask`, `HighlighterSweep`, `PulseWave` (`SvgPulseWave`), `LeaderCallout` (`SvgLeaderCallout`, `LeaderCalloutGroup`) | Tách nguyên khối sư phạm từ `core-effects` (đưa `EquationSweep` sang Typography). |
| 7 | `core-camera-temporal` | **Camera Không gian 2.5D & Thời gian** | **3** | `CameraRig` (`CameraContextProvider`), `DepthParallaxStack` (`ParallaxLayer`), `MotionBlurTrail` | Tách hệ thống trục tọa độ Z và thao tác trục thời gian khỏi hiệu ứng thẻ/chú ý. |
| 8 | `core-backdrops` | **Phông nền Sinh động & Khí quyển Khung** | **9** | `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `BlueprintGridBackdrop`, `ContourWaveBackdrop`, `ConstellationBackdrop`, `BackdropStage`, `AtmosphericVignette`, `FilmGrainOverlay` | Đưa `AtmosphericVignette` (từ `effects`) về cặp đôi với `FilmGrainOverlay` ở tầng `atmosphere` cùng bộ `BackdropStage`. |

> **Kiểm tra đối chiếu:** `6 + 5 + 4 + 10 + 5 + 4 + 3 + 9 = 46 mục` (khớp 100% số mục `core-*` hiện có trong `src/showcase/subgroups.ts`, không sót mục nào).

---

### 4.2. Đề xuất Tái cấu trúc Thư mục Vật lý (`src/libs/core/`)

Mục tiêu: xóa bỏ tình trạng 19 tệp chất đống ở root và tách `effects/depth/` thành các thư mục đúng tên, đúng việc — **đồng thời giữ nguyên 100% public API tại `src/libs/core/index.ts`, `./motion`, `./effects`, `./timeline`** để không làm gãy bất kỳ thư viện domain nào.

```text
src/libs/core/
├── package.json                 # Giữ nguyên ".", "./motion", "./effects", "./timeline", "./katex.css"
│                                # (Tùy chọn Phase 2: thêm "./kernel", "./stage", "./typography", "./surfaces")
├── index.ts                     # Barrel root re-export toàn bộ public API (backward-compatible 100%)
├── katex.css
│
├── kernel/                      # [Tier 0] Pure TS & SVG ID utility (không phụ thuộc React DOM/CSS layout)
│   ├── tokens.ts                # VideoTheme, 4 presets, MotionTimingProps
│   ├── geometry.ts              # 19 hàm toán/SVG 2D-3D & thống kê
│   ├── colorUtils.ts            # parseHexRgb, toRgba, lerpRgbColor, WCAG contrast helpers
│   ├── fonts.ts                 # waitForCoreFonts, useWaitForCoreFonts, font specs
│   └── useSvgId.ts              # Sanitized React.useId() cho SVG <defs>
│
├── runtime/                     # [Tier 1] Global Context Providers (Runtime, Theme, Seed, Math Backend)
│   ├── ThemeContext.tsx
│   ├── SeedContext.tsx
│   ├── RenderCapabilitiesContext.tsx
│   └── MathBackendContext.tsx
│
├── timeline/                    # [Tier 1] Timeline Bridge & M1 Motion Kernel (giữ cấu trúc tốt hiện có)
│   ├── TimelineContext.tsx      # (Di chuyển từ root vào timeline/ cho đồng bộ với timeline/index.ts)
│   ├── useMotionProgress.ts
│   ├── motionMath.ts
│   ├── remotionBridge.ts
│   └── index.ts
│
├── stage/                       # [Tier 2] Spatial Canvas & Safe-Zone Framing
│   ├── StageLayout.tsx
│   └── SafeAreaBox.tsx
│
├── surfaces/                    # [Tier 2] Material Containers & 2.5D Card Framing (tách từ effects/depth/)
│   ├── GlassSurface.tsx
│   ├── ShimmerSheen.tsx
│   └── TiltCard3D.tsx
│
├── typography/                  # [Tier 2] Scientific Typesetting, Kinetic Text & Numeric Display
│   ├── Latex.tsx                # Latex, SvgLatex, colorizeLatex
│   ├── EquationSweep.tsx        # (Từ effects/attention/)
│   ├── KineticText.tsx          # (Từ motion/)
│   └── AnimatedNumber.tsx       # (Từ motion/)
│
├── motion/                      # [Tier 3 & 4] Transitions, Impulse, SVG Motion & Timeline Choreography
│   ├── transitions/             # Fade, SpringSlide, ClipWipe (từ root), ScalePop, MaskedRise,
│   │                            # BlurFocusReveal, ArcMotion, FlipCard3D, PrismSplitReveal (từ effects/depth/)
│   ├── EmphasisImpulse.tsx
│   ├── svg/                     # SvgMotionGroup, StrokeDraw
│   ├── orchestration/           # StaggerGroup, MorphContainer, MotionChoreography (+ MotionBeat)
│   └── index.ts                 # Re-export đầy đủ + giữ re-export tương thích nếu cần
│
└── effects/                     # [Tier 3 & 4] Attention, Spatial Camera, Temporal & Backdrops
    ├── opticsMath.ts
    ├── attention/               # SpotlightMask, HighlighterSweep, PulseWave, LeaderCallout
    ├── camera/                  # (Đổi tên từ depth/) CameraContext, CameraRig, DepthParallaxStack
    ├── temporal/                # MotionBlurTrail
    ├── backdrops/               # backdropMath, AuroraMesh, DotGrid, ParticleField, BlueprintGrid,
    │                            # ContourWave, Constellation, BackdropStage
    ├── atmosphere/              # (Tách mới) AtmosphericVignette (từ depth/), FilmGrainOverlay (từ backdrops/)
    └── index.ts                 # Re-export backward-compatible cho @lib/core/effects
```

> **Lưu ý kiến trúc quan trọng:** Do `src/libs/core/package.json` đang export `./motion` và `./effects`, và `AGENTS.md` quy định giữ API ổn định không phá vỡ thư viện tiêu thụ, `src/libs/core/motion/index.ts` và `src/libs/core/effects/index.ts` trong giai đoạn chuyển tiếp vẫn nên tiếp tục re-export các symbol cũ (ví dụ `KineticText`, `GlassSurface`, `AtmosphericVignette`) hoặc gắn `@deprecated` nhẹ trên subpath cũ trước khi cắt hẳn ở v0.2.0.

---

## 5. Bảng Ánh xạ Chi tiết Toàn bộ Thành phần trong `@lib/core`

### 5.1. Bảng ánh xạ 46 Mục Showcase (`src/showcase/`)

| Showcase ID | Tên hiện tại | Nhóm Showcase cũ | Nhóm Showcase mới | Đường dẫn tệp đề xuất | Quyết định |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `core-theme-provider` | `VideoThemeProvider` | `core-foundation` | `core-runtime` | `runtime/ThemeContext.tsx` | Tách thư mục |
| `core-static-frame-provider` | `StaticFrameProvider` | `core-foundation` | `core-runtime` | `timeline/TimelineContext.tsx` | Tách thư mục |
| `core-render-capabilities-provider` | `RenderCapabilitiesProvider` | `core-foundation` | `core-runtime` | `runtime/RenderCapabilitiesContext.tsx` | Tách thư mục |
| `core-seed-provider` | `SeedProvider` | `core-foundation` | `core-runtime` | `runtime/SeedContext.tsx` | Tách thư mục |
| `core-math-backend-provider` | `MathBackendProvider & Fonts` | `core-foundation` | `core-runtime` | `runtime/MathBackendContext.tsx` + `kernel/fonts.ts` | Tách mục Font hoặc giữ ghi rõ |
| `core-use-motion-progress` | `useMotionProgress` | `core-foundation` | `core-runtime` | `timeline/useMotionProgress.ts` | Đúng nhóm Runtime/Timeline |
| `core-stage-layout` | `StageLayout` | `core-foundation` | `core-stage-surfaces` | `stage/StageLayout.tsx` | Chuyển nhóm & thư mục |
| `core-safe-area-box` | `SafeAreaBox` | `core-foundation` | `core-stage-surfaces` | `stage/SafeAreaBox.tsx` | Chuyển nhóm & thư mục |
| `core-glass-surface` | `GlassSurface` | `core-effects` | `core-stage-surfaces` | `surfaces/GlassSurface.tsx` | **Chuyển nhóm** (vật liệu, không phải effect) |
| `core-shimmer-sheen` | `ShimmerSheen` | `core-effects` | `core-stage-surfaces` | `surfaces/ShimmerSheen.tsx` | **Chuyển nhóm** (lớp phủ bề mặt thẻ) |
| `core-tilt-card-3d` | `TiltCard3D` | `core-effects` | `core-stage-surfaces` | `surfaces/TiltCard3D.tsx` | **Chuyển nhóm** (container thẻ 2.5D) |
| `core-latex` | `Latex` (+ `SvgLatex`) | `core-foundation` | `core-typography` | `typography/Latex.tsx` | **Chuyển nhóm** & thư mục |
| `core-equation-sweep` | `EquationSweep` | `core-effects` | `core-typography` | `typography/EquationSweep.tsx` | **Chuyển nhóm** & thư mục |
| `core-kinetic-text` | `KineticText` | `core-motion` | `core-typography` | `typography/KineticText.tsx` | **Chuyển nhóm** & thư mục |
| `core-animated-number` | `AnimatedNumber` | `core-motion` | `core-typography` | `typography/AnimatedNumber.tsx` | **Chuyển nhóm** & thư mục |
| `core-fade` | `Fade` | `core-motion` | `core-transitions` | `motion/transitions/Fade.tsx` | Chuyển file từ root vào `motion/` |
| `core-spring-slide` | `SpringSlide` | `core-motion` | `core-transitions` | `motion/transitions/SpringSlide.tsx` | Chuyển file từ root vào `motion/` |
| `core-clip-wipe` | `ClipWipe` | `core-motion` | `core-transitions` | `motion/transitions/ClipWipe.tsx` | Chuyển file từ root vào `motion/` |
| `core-scale-pop` | `ScalePop` | `core-motion` | `core-transitions` | `motion/transitions/ScalePop.tsx` | Chuẩn hóa tên nhóm |
| `core-masked-rise` | `MaskedRise` | `core-motion` | `core-transitions` | `motion/transitions/MaskedRise.tsx` | Chuẩn hóa tên nhóm |
| `core-blur-focus-reveal` | `BlurFocusReveal` | `core-motion` | `core-transitions` | `motion/transitions/BlurFocusReveal.tsx` | Chuẩn hóa tên nhóm |
| `core-arc-motion` | `ArcMotion` | `core-motion` | `core-transitions` | `motion/transitions/ArcMotion.tsx` | Chuẩn hóa tên nhóm |
| `core-flip-card-3d` | `FlipCard3D` | `core-motion` | `core-transitions` | `motion/transitions/FlipCard3D.tsx` | Chuẩn hóa tên nhóm |
| `core-prism-split-reveal` | `PrismSplitReveal` | `core-effects` | `core-transitions` | `motion/transitions/PrismSplitReveal.tsx` | **Chuyển nhóm** (transition quang sai) |
| `core-emphasis-impulse` | `EmphasisImpulse` | `core-motion` | `core-transitions` | `motion/EmphasisImpulse.tsx` | Giữ trong nhóm Motion đơn |
| `core-stagger-group` | `StaggerGroup` | `core-motion` | `core-orchestration-svg` | `motion/orchestration/StaggerGroup.tsx` | **Tách nhóm** điều phối đa phần tử |
| `core-motion-choreography` | `MotionChoreography` | `core-motion` | `core-orchestration-svg` | `motion/orchestration/MotionChoreography.tsx` | **Tách nhóm** điều phối nhịp |
| `core-morph-container` | `MorphContainer` | `core-motion` | `core-orchestration-svg` | `motion/orchestration/MorphContainer.tsx` | **Tách nhóm** nội suy hình học |
| `core-svg-motion-group` | `SvgMotionGroup` | `core-motion` | `core-orchestration-svg` | `motion/svg/SvgMotionGroup.tsx` | **Tách nhóm** Vector SVG |
| `core-stroke-draw` | `StrokeDraw` | `core-motion` | `core-orchestration-svg` | `motion/svg/StrokeDraw.tsx` | **Tách nhóm** Vector SVG |
| `core-spotlight-mask` | `SpotlightMask` | `core-effects` | `core-attention` | `effects/attention/SpotlightMask.tsx` | Giữ đúng bản chất Attention |
| `core-highlighter-sweep` | `HighlighterSweep` | `core-effects` | `core-attention` | `effects/attention/HighlighterSweep.tsx` | Giữ đúng bản chất Attention |
| `core-pulse-wave` | `PulseWave` | `core-effects` | `core-attention` | `effects/attention/PulseWave.tsx` | Giữ đúng bản chất Attention |
| `core-leader-callout` | `LeaderCallout` | `core-effects` | `core-attention` | `effects/attention/LeaderCallout.tsx` | Giữ đúng bản chất Attention |
| `core-camera-rig` | `CameraRig` | `core-effects` | `core-camera-temporal` | `effects/camera/CameraRig.tsx` | Đổi thư mục `depth/` → `camera/` |
| `core-depth-parallax-stack` | `DepthParallaxStack` | `core-effects` | `core-camera-temporal` | `effects/camera/DepthParallaxStack.tsx` | Đổi thư mục `depth/` → `camera/` |
| `core-motion-blur-trail` | `MotionBlurTrail` | `core-effects` | `core-camera-temporal` | `effects/temporal/MotionBlurTrail.tsx` | Gom vào nhóm Camera & Thời gian |
| `core-aurora-mesh-backdrop` | `AuroraMeshBackdrop` | `core-backdrops` | `core-backdrops` | `effects/backdrops/AuroraMeshBackdrop.tsx` | Giữ nguyên |
| `core-dot-grid-backdrop` | `DotGridBackdrop` | `core-backdrops` | `core-backdrops` | `effects/backdrops/DotGridBackdrop.tsx` | Giữ nguyên |
| `core-particle-field` | `ParticleField` | `core-backdrops` | `core-backdrops` | `effects/backdrops/ParticleField.tsx` | Giữ nguyên |
| `core-blueprint-grid-backdrop` | `BlueprintGridBackdrop` | `core-backdrops` | `core-backdrops` | `effects/backdrops/BlueprintGridBackdrop.tsx` | Giữ nguyên |
| `core-contour-wave-backdrop` | `ContourWaveBackdrop` | `core-backdrops` | `core-backdrops` | `effects/backdrops/ContourWaveBackdrop.tsx` | Giữ nguyên |
| `core-constellation-backdrop` | `ConstellationBackdrop` | `core-backdrops` | `core-backdrops` | `effects/backdrops/ConstellationBackdrop.tsx` | Giữ nguyên |
| `core-backdrop-stage` | `BackdropStage` | `core-backdrops` | `core-backdrops` | `effects/backdrops/BackdropStage.tsx` | Giữ nguyên (Preset Orchestrator) |
| `core-atmospheric-vignette` | `AtmosphericVignette` | `core-effects` | `core-backdrops` | `effects/atmosphere/AtmosphericVignette.tsx` | **Chuyển nhóm** (cặp hậu kỳ với Grain) |
| `core-film-grain-overlay` | `FilmGrainOverlay` | `core-backdrops` | `core-backdrops` | `effects/atmosphere/FilmGrainOverlay.tsx` | Tách thư mục `atmosphere/` cho sạch |

### 5.2. Kiểm kê các Public Symbols Phụ trợ & Kernel (Không tách card Showcase riêng)

| Nhóm Symbol | Các export chính trong `src/libs/core/index.ts` | Cách gắn với Showcase hiện tại | Đề xuất |
| :--- | :--- | :--- | :--- |
| **Sub-components đi kèm** | `SvgLatex`, `colorizeLatex`; `MotionBeat`, `useMotionBeat`; `SvgPulseWave`; `SvgLeaderCallout`, `LeaderCalloutGroup`; `ParallaxLayer`, `useDepthParallaxContext`; `CameraContext`, `CameraContextProvider`, `useCameraContext` | Đã được minh họa chung bên trong card cha (`Latex`, `MotionChoreography`, `PulseWave`, `LeaderCallout`, `DepthParallaxStack`, `CameraRig`). | Giữ nguyên chiến lược ghép cặp để tránh phình sidebar; hiển thị badge `"Includes sub-exports"` trong chi tiết Showcase. |
| **Font Readiness** | `waitForCoreFonts`, `useWaitForCoreFonts`, `DEFAULT_KATEX_FONT_SPECS`, `getThemeFontSpecs` | Đang ghép vào `core-math-backend-provider` (tên `MathBackendProvider & Fonts`). | Đổi tên/tách rõ trong phần mô tả: Font Readiness thuộc **Runtime Infrastructure** chung cho toàn app, không phụ thuộc `MathBackendProvider`. |
| **Timeline & Stage Hooks** | `useSafeFrame`, `useSafeVideoConfig`, `useSafeTime`, `resolveTimingFrames`, `computeSubTimelineFrame`, `useStageContext`, `STAGE_Z_LAYERS`, `computeStageSafeInsets`, `deriveStageContextValue` | Gắn với `StaticFrameProvider` và `StageLayout`. | Giữ nguyên; liên kết trong tài liệu `core-runtime` và `core-stage-surfaces`. |
| **Tier 0 Pure Math Kernel** | `tokens.ts` (5 theme presets), `geometry.ts` (19 hàm), `colorUtils.ts` (8 hàm), `motionMath.ts` (`EASING_PRESETS`, `RATE_FUNCTIONS`, `resolvePerceptualSpring`, `evaluateAnalyticalSpring`), `opticsMath.ts` (8 hàm), `backdropMath.ts` (11 hàm), `useSvgId` | Không có card Showcase riêng (đúng bản chất vì đây là hàm thuần nội bộ / cho tác giả viết component mới). | Tiếp tục **không tạo card Showcase**, nhưng tài liệu hóa thành một mục tham khảo **Kernel Reference** riêng hoặc bảng API trong `docs/design/components/02-lib-primitives.md`. |

---

## 6. Lộ trình Thực thi Khuyến nghị (Không gãy Tương thích Ngược)

Nếu quyết định triển khai tái phân loại thành mã nguồn thực tế, nên chia làm **2 đợt an toàn**:

### Đợt 1 — Cập nhật Taxonomy Showcase & Tài liệu (Zero Breaking Change) — **ĐÃ HOÀN TẤT**
1. [x] Cập nhật `src/showcase/subgroups.ts`: thay 4 `core-*` subgroup cũ bằng **8 subgroup mới**, cập nhật `ITEM_SUBGROUP_ID_MAP` cho đủ 46 mục, sửa comment sai `(23)` thành `(46)`.
2. [x] Đối chiếu thứ tự và mô tả trong `src/showcase/registry.tsx` để đồng bộ với 8 nhóm mới.
3. [x] Cập nhật mục ví dụ cấu trúc `core` trong `AGENTS.md` và `docs/design/components/02-lib-primitives.md` theo 8 nhóm mới.
4. [x] Xác minh lại contract tests Showcase (`src/showcase/subgroups.test.ts`), `npm test`, `npm run lint` và `npm run build`.

### Đợt 2 — Dọn Thư mục Vật lý & Mở rộng Subpath Exports (`src/libs/core/`) — **ĐÃ HOÀN TẤT**
1. [x] Di chuyển toàn bộ 38 tệp theo sơ đồ Mục 4.2 (`kernel/`, `runtime/`, `timeline/`, `stage/`, `surfaces/`, `typography/`, `motion/transitions|svg|orchestration/`, `effects/attention|camera|temporal|backdrops|atmosphere/`; riêng `fonts.ts` đặt tại `runtime/fonts.ts` do sử dụng hooks `useVideoTheme`/`useSafeVideoConfig`).
2. [x] Cập nhật `src/libs/core/index.ts`, `motion/index.ts`, `effects/index.ts` (giữ backward-compatible 100%) cùng `src/showcase/registry.tsx` (`filePath` mới).
3. [x] Mở thêm subpath exports `./kernel`, `./runtime`, `./stage`, `./surfaces`, `./typography` trong `src/libs/core/package.json`, `tsconfig.json`, `vite.config.ts` và `scripts/build-libs.mjs`.
4. [x] Chạy `npm run build:libs`, `npm test` (contract tests), `npm run lint` và `npm run build` thành công 100%.
