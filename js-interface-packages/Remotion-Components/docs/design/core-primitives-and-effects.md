# Kiến trúc Core Primitives & Hệ sinh thái Effects Chuyên nghiệp (`@lib/core`)

**Trạng thái:** Design Discussion & Architecture Specification  
**Phạm vi:** `src/libs/core/` (`@lib/core`) và ảnh hưởng tới 6 thư viện domain (`general`, `math`, `physics`, `chemistry`, `charts`, `code`) + Showcase Web App.  
**Tài liệu liên quan:** `AGENTS.md`, `01-core-contract.md`, `02-lib-primitives.md`, `docs/reviews/reusability-and-integration-review.md`.

---

## 1. Bối cảnh & Kiểm kê `@lib/core` hiện tại

Theo kiến trúc Hub-and-Spoke được quy định trong `AGENTS.md`, toàn bộ 6 thư viện chuyên ngành (`@lib/general`, `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`) **chỉ được phép phụ thuộc vào `@lib/core`** và tuyệt đối không import chéo nhau. Điều này biến `@lib/core` thành **hạt nhân (kernel) duy nhất** quyết định ngôn ngữ chuyển động, khả năng tương thích đa môi trường và chất lượng thị giác của toàn bộ hệ sinh thái.

### 1.1. Kiểm kê thực tế `src/libs/core/`
So với bản đặc tả ban đầu ở `02-lib-primitives.md` (chỉ gồm 7 file), `@lib/core` hiện đã mở rộng lên **12 file**:

| Nhóm hiện có | File trong `src/libs/core/` | Export chính | Vai trò hiện tại |
| :--- | :--- | :--- | :--- |
| **Tokens & Theme** | `tokens.ts`, `ThemeContext.tsx` | `DARK_THEME`, `LIGHT_THEME`, `VideoThemeProvider`, `useVideoTheme` | Bảng màu, typography, `motion` mặc định (`damping`, `stiffness`) |
| **Timeline Adapter** | `TimelineContext.tsx` | `StaticFrameProvider`, `useSafeFrame`, `useSafeVideoConfig` | Tương thích kép Remotion (`Composition`/`Sequence`/`Freeze`) & Web tĩnh |
| **Math / Geometry Kernel** | `geometry.ts` | `mapDomainToSvg`, `sampleCurveSegments`, `projectCavalier3D`, `solveOdeRK4`, `computeHistogramBins`, `computeLinearRegression`... (~20 hàm) | Lõi tính toán hình học, 3D projection, vật lý, hóa học, thống kê |
| **Layout** | `StageLayout.tsx` | `StageLayout` | Wrapper root: `AbsoluteFill` (Remotion) hoặc flex `div` (`isStatic`) |
| **Typography & Math** | `Latex.tsx`, `katex.css` | `Latex`, `SvgLatex` | Render LaTeX qua KaTeX (`trust: false`) và `<foreignObject>` SVG |
| **Motion (Tối giản)** | `Fade.tsx`, `SpringSlide.tsx`, `ClipWipe.tsx` | `Fade`, `SpringSlide`, `ClipWipe` | 3 primitive chuyển động cơ bản duy nhất hiện nay |

### 1.2. Các nút thắt cần giải quyết khi mở rộng
1. **Thiếu phân tầng rõ ràng trong `core`:** Toán học thống kê/ODE (`geometry.ts`), hệ thống theme, adapter timeline và hiệu ứng hình ảnh đang nằm phẳng ngang nhau trong cùng thư mục gốc `src/libs/core/`.
2. **Khoảng trống lớn về Visual & Motion Effects:** Hiện mới chỉ có `Fade`, `SpringSlide`, `ClipWipe`. Khi dựng bài giảng STEM, phân tích dữ liệu hay code walkthrough, các video chưa có:
   - Hiệu ứng **điều hướng sự chú ý** (spotlight vùng quan trọng, bút dạ quang gạch chân công thức/dòng code, sóng nhấn điểm).
   - Hiệu ứng **chiều sâu & camera** (pan/zoom mượt vào điểm cực trị đồ thị, parallax 2.5D, viền kính/sheen).
   - Hiệu ứng **chuyển cảnh & xuất hiện có nhịp điệu** (kinetic text stagger, iris reveal mở từ tâm, blinds wipe, vẽ nét mực phát sáng).
   - Hiệu ứng **khí quyển (atmospheric) & thời gian (temporal)** (nền cực quang aurora deterministic, lưới chấm tương tác radar, hệ hạt vật lý seek-safe, motion blur echo tận dụng chính `StaticFrameProvider`).
3. **Chưa có hợp đồng riêng cho Effects (Effect Contract):** Nếu thiết kế effect tùy tiện bằng CSS keyframes, `Math.random()`, hoặc bộ lọc SVG nặng không kiểm soát, video sẽ mất tính **deterministic** khi render đa tiến trình trên Remotion, bị giật hoặc hỏng khi nhúng ở chế độ tĩnh (`StaticFrameProvider`).

---

## 2. Phân chia Core Primitives theo Đa Tiêu Chí (Multi-Axis Taxonomy)

Thay vì phân loại một chiều theo danh sách file phẳng, `@lib/core` nên được phân rã theo **5 trục tiêu chí trực giao (orthogonal axes)**. Mỗi primitive sẽ có một "tọa độ" rõ ràng trên cả 5 trục này để quyết định vị trí thư mục, cách viết code, ngân sách hiệu năng và API public.

```text
                        ┌───────────────────────────────────────┐
                        │  Level 3: Domain Effect Presets       │
                        ├───────────────────────────────────────┤
                        │  Level 2: Choreographers & Camera Rig │
                        ├───────────────────┬───────────────────┤
                        │  Level 1a: Motion │ Level 1b: Effects │
                        ├───────────────────┴───────────────────┤
                        │  Level 0: Tokens · Timeline · Math    │
                        └───────────────────────────────────────┘
```

### 2.1. Tiêu chí 1: Phân chia theo Chức năng & Miền trách nhiệm (Functional Domain)

Đây là trục chính để **tổ chức cấu trúc thư mục** và subpath exports của `@lib/core`:

| Phân hệ (Module) | Trách nhiệm cốt lõi | Thành phần hiện có | Thành phần đề xuất mở rộng |
| :--- | :--- | :--- | :--- |
| **1. `tokens` & `theming`** | Ngôn ngữ thiết kế, màu sắc, font, hằng số vật lý motion & token hiệu ứng | `VideoTheme`, `DARK_THEME`, `LIGHT_THEME`, `VideoThemeProvider`, `useVideoTheme` | `VideoTheme.effects` (glow, glass, spotlight, palette), `resolveThemeColor()` |
| **2. `timeline`** | Trừu tượng hóa thời gian, seek-safety, RNG xác định, easing chuẩn | `StaticFrameProvider`, `useSafeFrame`, `useSafeVideoConfig` | `useMotionProgress()`, `usePulseProgress()`, `seededRandom()`, `EASING_PRESETS` |
| **3. `geometry`** | Toán thuần túy (0 React, 0 DOM) cho đồ thị, 3D, vật lý, thống kê, đường cong | `geometry.ts` (20+ hàm) | Tách nội bộ `math2d.ts`, `space3d.ts`, `stats.ts`, `curves.ts` (Bezier, spring paths) |
| **4. `layout`** | Khung chứa, an toàn khung hình (safe-zone), phân lớp Z-index | `StageLayout` | `SafeAreaBox` (chống tràn 16:9 & 9:16), `LayerStack`, `GlassCard` |
| **5. `typography`** | Hiển thị văn bản khoa học, công thức KaTeX, số liệu & chữ động | `Latex`, `SvgLatex` | `KineticText`, `NumberCounter`, `EquationFocus` |
| **6. `motion`** | Các phép biến đổi hình học cơ bản (opacity, translate, scale, clip, stagger) | `Fade`, `SpringSlide`, `ClipWipe` | `ScalePop`, `RotateIn`, `StaggerGroup`, `MotionSequence` |
| **7. `effects`** | Hiệu ứng thị giác, ánh sáng, chú thích tay vẽ, nền động, hạt, bóng thời gian | *(Chưa có)* | `SpotlightMask`, `HighlighterSweep`, `PulseWave`, `ShimmerSheen`, `TiltCard3D`, `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay`, `MotionBlurTrail` |
| **8. `transitions` & `camera`** | Chuyển cảnh toàn khung và điều phối góc nhìn không gian (Pan/Zoom/Shake) | *(Chưa có)* | `CameraRig`, `IrisReveal`, `BlindsWipe`, `PrismSplitReveal`, `CurvedCurtain` |

### 2.2. Tiêu chí 2: Phân chia theo Môi trường Kết xuất (Rendering Medium)

Trong một ứng dụng Remotion + Web tĩnh, cách phần tử được vẽ lên màn hình ảnh hưởng trực tiếp tới CSS isolation, `<defs>` ID collision và khả năng xuất vector:

1. **DOM / CSS-Composited Primitives (`div` + inline `React.CSSProperties`)**
   - *Ví dụ:* `Fade`, `SpringSlide`, `ScalePop`, `ShimmerSheen`, `TiltCard3D`, `PrismSplitReveal`, `GlassCard`.
   - *Đặc điểm:* Dùng `transform: translate3d/scale/rotate`, `opacity`, `clip-path`, `backdrop-filter`, `linear-gradient`. Không cần `<svg>` bao ngoài, giữ nguyên layout flow của Flexbox/Grid.
2. **Inline SVG Vector & Filter Primitives (`<svg>` + `<defs>` + `useId()`)**
   - *Ví dụ:* `HighlighterSweep`, `IrisReveal`, `SpotlightMask`, `InkStrokeReveal`, `PulseWave`, `DotGridBackdrop`, `FilmGrainOverlay`.
   - *Đặc điểm:* Khai báo `viewBox`, sử dụng `React.useId()` (loại bỏ ký tự `:`) cho mọi `<mask>`, `<clipPath>`, `<linearGradient>`, `<filter>` để tránh ghi đè ID khi nhiều instance chạy song song trên cùng một slide hoặc trong Showcase Web App.
3. **Hybrid Layer / `<foreignObject>` Primitives**
   - *Ví dụ:* `SvgLatex`, `CameraRig` (bọc cả DOM lẫn SVG), `MotionBlurTrail` (nhân bản React subtree trong `StaticFrameProvider`).
   - *Lưu ý tương thích:* Nếu một ứng dụng ngoài muốn export thuần file `.svg` cho Figma/Illustrator, các component SVG thuần phải tránh lạm dụng `<foreignObject>`; riêng `<SvgLatex>` cần ghi rõ giới hạn này trong metadata tài liệu.

### 2.3. Tiêu chí 3: Phân chia theo Vòng đời Thời gian (Temporal Lifecycle)

Không phải primitive nào cũng chỉ chạy 1 lần lúc xuất hiện (`0 -> 1`). Thiết kế chuẩn cần phân biệt **5 mô hình vòng đời thời gian**:

| Mô hình vòng đời | Hàm thời gian đặc trưng | Ví dụ thành phần | Hành vi ở chế độ tĩnh (`isStatic = true`) |
| :--- | :--- | :--- | :--- |
| **1. Entrance / Exit (Hữu hạn)** | `frame - delayFrames` kẹp `[0, durationFrames]` | `Fade`, `SpringSlide`, `IrisReveal`, `KineticText` | Hiển thị trạng thái hoàn tất (`progress = 1`), bỏ qua `outFrames` trừ khi `StaticFrameProvider` truyền frame cụ thể |
| **2. Impulse / Event (Theo mốc sự kiện)** | Kích hoạt tại `atFrame`, kéo dài `durationFrames` | `PulseWave`, `HighlighterSweep`, `CameraRig` (shake/zoom cue), `ConfettiBurst` | Cho phép cấu hình `staticState: 'rest' \| 'peak' \| 'end'` |
| **3. Ambient / Continuous Loop (Tuần hoàn)** | `phase = (frame % periodFrames) / periodFrames` hoặc `sin(2π * frame / period)` | `AuroraMeshBackdrop`, `ShimmerSheen`, `FloatingDrift`, `ParticleField` | Dừng tại pha thẩm mỹ cân bằng (`phase = 0.25` hoặc theo `frame` của `StaticFrameProvider`) |
| **4. Keyframed Choreography (Đa chặng)** | Nội suy mảnh ghép (piecewise) qua danh sách `keyframes: {frame, ...}[]` | `CameraRig`, `SpotlightMask` (chuyển điểm chiếu từ A sang B) | Snap tới keyframe cuối hoặc keyframe gần `staticFrame` nhất |
| **5. Temporal Echo (Lấy mẫu quá khứ)** | Đánh giá lại children tại `t_k = max(0, frame - k * stepFrames)` | `MotionBlurTrail`, `GhostEcho` | Mặc định tắt (`ghostCount = 0`) nếu `isStatic` ở trạng thái nghỉ, hoặc render đầy đủ nếu có `StaticFrameProvider` động |

> **Nguyên tắc vàng (Seek-Invariance Law):** Mọi effect trong cả 5 mô hình bắt buộc phải là **hàm toán học đóng của `frame`** ($E = f(\text{frame}, \text{props})$). Cấm tuyệt đối cập nhật trạng thái tích lũy theo kiểu `position += velocity` qua `useState`/`useRef`, vì Remotion render song song các frame ngẫu nhiên và người dùng tua Player tự do.

### 2.4. Tiêu chí 4: Phân chia theo Chi phí Hiệu năng & GPU Compositing (Performance Tiers)

Khi Remotion render video 1080p/4K ở 30–60fps bằng Headless Chromium, mỗi frame đều được chụp ảnh bitmap. Chi phí rasterize và filter ảnh hưởng trực tiếp tới tốc độ render:

| Hạng hiệu năng | Thuộc tính CSS / SVG sử dụng | Đại diện Primitives | Chính sách tối ưu & Safeguard |
| :--- | :--- | :--- | :--- |
| **Tier 1: Composite-Only (Nhẹ nhất)** | `transform (translate3d, scale, rotate)`, `opacity`, `clip-path: inset/circle/polygon` | `Fade`, `SpringSlide`, `ScalePop`, `BlindsWipe`, `PrismSplitReveal`, `CameraRig` | Ưu tiên tối đa; an toàn dùng đại trà cho hàng chục phần tử cùng lúc |
| **Tier 2: Paint / SVG Geometry (Trung bình)** | `stroke-dashoffset`, gradient động, `mask`, `box-shadow` tĩnh, lưới SVG `< 400` node | `HighlighterSweep`, `SpotlightMask`, `IrisReveal`, `ShimmerSheen`, `DotGridBackdrop`, `PulseWave` | Giới hạn số node SVG sinh ra (ví dụ `DotGridBackdrop` tối đa `24×14` hoặc dùng SVG `<pattern>` thay vì lặp 1000 `<circle>`) |
| **Tier 3: Heavy Filter / Multi-Pass (Nặng)** | SVG `<feGaussianBlur>`, `<feTurbulence>`, `backdrop-filter: blur()`, `MotionBlurTrail` (nhân bản DOM), `ParticleField > 80` | `AuroraMeshBackdrop` (dạng blur), `FilmGrainOverlay`, `GlassCard`, `MotionBlurTrail` | Cung cấp prop `quality?: 'fast' \| 'balanced' \| 'high'`; tự động hạ cấp blur/hạt khi `quality='fast'`; `AuroraMeshBackdrop` ưu tiên **radial-gradient mềm chồng lớp** thay vì `filter: blur(80px)` trên div lớn |

### 2.5. Tiêu chí 5: Phân chia theo Mức độ Trừu tượng & API Surface

1. **Level 0 — Kernel & Hooks (`@lib/core` base):** `useSafeFrame`, `useMotionProgress`, `seededRandom`, `geometry.*`, `VideoTheme`. Không render UI.
2. **Level 1 — Atomic Primitives & Effect Wrappers:** Bọc quanh `children` hoặc render lớp overlay/backdrop độc lập (`SpotlightMask`, `ShimmerSheen`, `HighlighterSweep`). Thiết kế **composable** (lồng vào nhau được).
3. **Level 2 — Orchestrators & Spatial Rigs:** Điều phối nhiều con cùng lúc (`StaggerGroup`, `CameraRig`, `ChoreographedSpotlight`).
4. **Level 3 — Editorial / STEM Presets:** Tổ hợp sẵn cấu hình tinh tế cho từng kịch bản (`TheoremCalloutEffect`, `CodeFocusFrame`, `VictoryConfetti`), có thể đặt trong `@lib/core/presets` hoặc để `@lib/general` lắp ghép lại.

---

## 3. Thiết kế Hệ sinh thái Effects Chuyên nghiệp & Độc đáo

Toàn bộ các effect dưới đây được thiết kế riêng cho đặc thù của repository: **Giáo dục STEM (Toán, Lý, Hóa), Trình diễn Dữ liệu (Charts), Giải thích Mã nguồn (Code) và Thuyết trình Slide**, lấy cảm hứng từ chuẩn đồ họa *3Blue1Brown, Apple Keynote, Linear* và *Stripe Press*.

### 3.1. Nhóm A — Attention, Spotlight & Editorial Callout (Điều hướng sự chú ý)

Đây là nhóm effect mang lại giá trị thực chiến cao nhất cho video giảng dạy, vì người xem thường bị choáng ngợp nếu cả slide đồ thị hoặc khối code 25 dòng hiện ra cùng lúc.

#### A1. `SpotlightMask` — Đèn rọi đa điểm có thể di chuyển theo Keyframes
- **Ý tưởng độc đáo:** Dùng lớp phủ `<svg>` toàn màn hình với `<mask>` (nền trắng = che tối, hình đen = trong suốt hoàn toàn) kết hợp `feGaussianBlur` nhẹ (hoặc `radialGradient` mềm không tốn filter) để làm tối phần nền xung quanh (`dimOpacity = 0.72`) và **soi sáng đúng vùng trọng tâm** (một công thức, một cột biểu đồ, hoặc một cụm dòng code). Hỗ trợ mảng `targets` theo timeline để ánh đèn **trượt mượt (morph + glide)** từ đối tượng 1 sang đối tượng 2!
- **Tích hợp & An toàn:** Dùng `useId()` cho `<mask id={...}>`, `pointerEvents: 'none'` để không cản tương tác Web App tĩnh.
```ts
export interface SpotlightTarget {
  atFrame: number;
  x: number;          // Tọa độ tâm hoặc góc theo px hoặc % (unit: 'px' | 'percent')
  y: number;
  width: number;
  height: number;
  shape?: 'rect' | 'circle' | 'pill';
  borderRadius?: number;
}

export interface SpotlightMaskProps {
  targets: SpotlightTarget[];
  unit?: 'px' | 'percent';
  dimColor?: string;         // Mặc định đọc từ theme.effects.spotlightBackdrop
  dimOpacity?: number;       // 0..1 (mặc định 0.68)
  featherPx?: number;        // Độ mềm viền sáng (0 = sắc nét, 16 = mềm)
  ringColor?: string;        // Viền phát sáng nhẹ quanh vùng spotlight
  transitionFrames?: number; // Thời gian trượt mượt giữa 2 target
  inFrames?: number;
  outFrames?: number;
  totalFrames?: number;
  style?: React.CSSProperties;
}
```

#### A2. `HighlighterSweep` — Bút dạ quang & Nét vẽ tay hữu cơ
- **Ý tưởng độc đáo:** Khi cần nhấn mạnh một bước biến đổi trong `StepDerivation` hoặc một hàm trong `CodeWindow`, thay vì khung chữ nhật cứng nhắc, `HighlighterSweep` vẽ ra:
  - `variant="marker"`: Dải mực dạ quang bán trong suốt hơi nghiêng (`-1.5deg`), mép bo hữu cơ quét từ trái sang phải (nằm dưới chữ nhờ `mixBlendMode` hoặc `zIndex`).
  - `variant="underline" | "double-underline" | "circle" | "bracket"`: Nét mực SVG vẽ theo `stroke-dashoffset`, sử dụng **Cubic Bézier nhiễu deterministic (`random(seed)`)** để tạo cảm giác người giảng đang cầm bút khoanh tay ngay trên bảng!
```ts
export type HighlightVariant = 'marker' | 'underline' | 'double-underline' | 'circle' | 'bracket';

export interface HighlighterSweepProps {
  children: React.ReactNode;
  variant?: HighlightVariant;
  color?: string;              // Mặc định theme.colors.warning hoặc accent
  strokeWidth?: number;
  organicRoughness?: number;   // 0 = nét thẳng kỹ thuật, 0.3..1 = nét tay tự nhiên
  seed?: string;
  delayFrames?: number;
  durationFrames?: number;     // Mặc định 18 frames
  padding?: number;
  style?: React.CSSProperties;
}
```

#### A3. `PulseWave` — Sóng xung kích điểm nhấn (Vector & DOM)
- **Ý tưởng:** Phát ra 1–3 vòng tròn đồng tâm lan rộng (`scale: 1 -> 2.4`), `strokeWidth` thu hẹp dần và `opacity -> 0` tại một tọa độ xác định (ví dụ tại điểm cực trị $(x_0, y_0)$ trên `CoordinatePlane` hoặc nút bất thường trên `LineChart`).
- **Hỗ trợ kép:** Export cả phiên bản HTML overlay (`PulseWave`) và phiên bản `<g>` SVG thuần (`SvgPulseWave`) để nhúng thẳng vào bên trong `<CoordinatePlane>` / `<PhysicsStage>`.

---

### 3.2. Nhóm B — Kinetic Typography & Scientific Notation Effects

#### B1. `KineticText` — Chữ chuyển động theo nhịp điệu (Word / Char / Line Stagger)
- **Kỹ thuật:** Chia chuỗi text theo `splitBy: 'word' | 'char' | 'line'`, mỗi token bọc trong `inline-block` có `overflow: hidden` ở chế độ `mask-up` (trượt từ dưới mặt nạ lên — hiệu ứng đặc trưng của Apple/Linear) hoặc kết hợp `opacity` + `translate3d` + `scale` + tùy chọn `blurPx` (Tier 2).
- **Bảo toàn ngữ nghĩa & Accessibility:** Phần tử cha mang `aria-label={text}`, các span con gắn `aria-hidden="true"` để screen reader đọc liền mạch. Khoảng trắng (`\u00A0` / `marginRight`) giữ đúng kerning, không bị dính chữ.
```ts
export interface KineticTextProps {
  text: string;
  splitBy?: 'word' | 'char' | 'line';
  preset?: 'mask-up' | 'spring-pop' | 'fade-blur' | 'slide-left';
  staggerFrames?: number;      // Độ trễ giữa các từ/ký tự (mặc định 2–4 frames)
  durationFrames?: number;
  delayFrames?: number;
  blurPx?: number;             // Cho preset 'fade-blur' (mặc định 8 -> 0)
  style?: React.CSSProperties;
}
```

#### B2. `DeterministicScramble` — Giải mã ký tự dữ liệu / Cybernetic Reveal
- **Kỹ thuật:** Với mỗi vị trí ký tự $i$ và khung hình `frame`:
  - Tính ngưỡng hội tụ $T_i = \text{delayFrames} + (i / N) \cdot \text{durationFrames}$.
  - Nếu $\text{frame} \ge T_i$: hiển thị ký tự thật `text[i]`.
  - Nếu $\text{frame} < T_i$ và $\text{frame} \ge \text{delayFrames}$: chọn ký tự nhiễu từ `charset` dựa trên `Math.floor(random(\`${seed}-${i}-${Math.floor(frame / holdFrames)}\`) * charset.length)`.
- **Ứng dụng:** Tiêu đề thuật toán trong `@lib/code`, mã hiệu nguyên tố trong `@lib/chemistry`, số liệu mở màn trong `@lib/charts`. Khoảng trắng và dấu câu giữ nguyên để khung chữ không bị nhảy dòng (layout shift).

#### B3. `NumberCounter` — Đếm số mượt & Odometer Khoa học
- **Điểm chuyên nghiệp:** Bắt buộc ép `fontVariantNumeric: 'tabular-nums'` để cột số không bị rung lắc ngang khi giá trị thay đổi từng frame! Hỗ trợ:
  - `mode="interpolate"`: Nội suy số thực từ `from` đến `to` qua easing `easeOutExpo` hoặc `easeOutCubic` kèm `formatValue?: (n: number) => string` hoặc render kết quả bằng `<Latex />` (ví dụ `formatLatex={(v) => \`${v.toFixed(2)}\\%\`}`).
  - `mode="odometer"`: Cuộn dọc dải chữ số `0..9` trong khung `overflow: hidden` cho `KpiStatCard`.

#### B4. `EquationSweep` — Quét sáng & Nhấn tầng cho Công thức KaTeX
- **Thách thức:** Không được sửa nội bộ DOM KaTeX hoặc phá vỡ quy tắc `trust: false` của `Latex.tsx`.
- **Giải pháp sạch:** `EquationSweep` bọc `<Latex />` trong container có lớp phủ ánh sáng hoặc `clipPath` mở dần theo vế phương trình (trái $\rightarrow$ phải), kèm một vệt sáng mỏng (`beamWidth`, `accent` từ theme) chạy ở mép phải mặt nạ giống như tia laser đang viết công thức lên bảng kính!

---

### 3.3. Nhóm C — Cinematic Transitions & Vector Reveals (Chuyển cảnh & Mở màn)

| Component | Cơ chế kỹ thuật | Điểm độc đáo & Ứng dụng |
| :--- | :--- | :--- |
| **`IrisReveal`** | SVG `<mask>` hoặc `clipPath: circle(r at cx% cy%)` mở rộng từ `0` tới bán kính đường chéo khung hình (`hypot(w, h)`). Có tùy chọn vẽ thêm vòng nhẫn phát sáng dọc theo mép cắt (`ringColor`, `ringWidth`). | Mở slide đồ thị bắt đầu đúng từ gốc tọa độ `(0, 0)` hoặc từ tâm nguyên tử `BohrAtom`. |
| **`BlindsWipe`** | Tạo `count` (mặc định `6..12`) dải chữ nhật song song xoay theo góc `angleDeg` bằng SVG `<mask>` hoặc grid `div`. Mỗi dải mở lệch nhau `staggerFrames`. | Chuyển slide thuyết trình hiện đại, dứt khoát hơn `ClipWipe` đơn giản. |
| **`PrismSplitReveal`** | Nhân bản 3 lớp (lớp chính + 2 lớp bóng sắc độ `cyan` / `magenta` hoặc `accent` / `warning` với `opacity` giảm dần về `0`), dịch chuyển lệch nhau theo vector `(dx, dy)` thu dần về `(0, 0)` bằng spring. | Hiệu ứng high-tech cho màn hình giới thiệu Code Walkthrough hoặc chủ đề Vật lý Quang học. |
| **`InkStrokeReveal`** | Wrapper cho `<svg>` hoặc `<path>` có sẵn `pathLength`: điều khiển `strokeDasharray` + `strokeDashoffset` và tự động đặt 1 điểm sáng (`TipGlow` = radial circle) di chuyển đúng theo `getPointAtLength` hoặc theo tọa độ tham số truyền vào. | Làm nổi bật đầu bút khi vẽ đồ thị hàm số, quỹ đạo ném xiên, hay sơ đồ mạch điện. |

---

### 3.4. Nhóm D — Lighting, Depth & Camera Rig (Chiều sâu & Quay phim)

#### D1. `CameraRig` — Dàn máy quay ảo 2D/2.5D Deterministic
- **Vai trò:** Giải quyết bài toán kinh điển khi giảng dạy: có một hình vẽ lớn (bảng biến thiên, sơ đồ mạch điện, hay khối code 30 dòng) và cần **toàn cảnh $\rightarrow$ zoom vào góc phần tư I $\rightarrow$ lia sang nhánh vô cực $\rightarrow$ thu về toàn cảnh**, thậm chí thêm rung chấn nhẹ khi hai vật va chạm trong `CollisionTrack`!
- **Cơ chế:**
  - Nhận `keyframes: CameraKeyframe[]` (`atFrame`, `x`, `y` theo tọa độ tâm chuẩn hóa hoặc pixel từ tâm, `zoom`, `rotationDeg`, `easing`).
  - Nội suy trơn (Hermite / Cubic Bezier / Spring) giữa các keyframe bằng `interpolate`.
  - Hỗ trợ `shake?: { atFrame: number; durationFrames: number; amplitudePx: number; frequencyHz?: number; seed?: string }`: cộng thêm độ lệch tắt dần $A \cdot e^{-\lambda t} \cdot \sin(\omega t + \phi)$ (không dùng `Math.random`).
  - Xuất ra `transform: translate3d(...) scale(...) rotate(...)` với `transformOrigin: 'center center'`.

#### D2. `TiltCard3D` & `GlassSurface`
- **`GlassSurface`:** Khối chứa có nền bán trong suốt (`theme.effects.glassBg`), `backdropFilter: blur(...)` (tự fallback về nền đục nhẹ nếu `quality='fast'`), viền trên/trái sáng hơn viền dưới/phải (giả lập ánh sáng từ góc trên trái $-45^\circ$), và tùy chọn dải `noise` siêu mịn.
- **`TiltCard3D`:** Áp dụng `perspective: 1200px` + `rotateX` / `rotateY` theo timeline (hoặc góc tĩnh ở chế độ Web App), đồng thời tự tính vị trí vệt phản chiếu ánh sáng (`specularX`, `specularY`) tỷ lệ nghịch với góc nghiêng để tạo cảm giác thẻ vật lý thật.

#### D3. `ShimmerSheen` — Vệt sáng lướt bề mặt (Keynote Sweep)
- Tạo vệt `linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)` lướt qua thẻ `KpiStatCard`, `StepBadge`, hoặc nút CTA theo chu kỳ (`periodFrames`, `pauseFrames`), sử dụng `overflow: hidden` + `transform: translateX(...)` (Tier 1 GPU).

---

### 3.5. Nhóm E — Atmospheric & Generative Deterministic Backdrops (Nền động)

Mọi backdrop phải có `position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden'` và tự động đọc bảng màu hài hòa theo `mode: 'dark' | 'light'` từ `useVideoTheme()` (tránh làm chìm chữ ở Light Mode!).

1. **`AuroraMeshBackdrop`:**
   - Gồm 3–4 quầng sáng radial-gradient cực lớn (`width: 70%`, `height: 70%`) chồng lớp, di chuyển theo quỹ đạo Lissajous chậm $(x_0 + A\sin(\omega_1 t + \phi), y_0 + B\cos(\omega_2 t))$.
   - **Tối ưu hiệu năng:** Dùng gradient mềm chuyển mượt ra `transparent` ở `70%` thay vì dùng `filter: blur(100px)` để tránh Tier 3 GPU bottleneck mà vẫn mịn tuyệt đối trên 1080p/4K!
2. **`DotGridBackdrop`:**
   - Vẽ lưới chấm hoặc dấu cộng (`+`) kỹ thuật. Chế độ nâng cao `rippleOrigin` / `radarSweep`: mỗi chấm tính khoảng cách tới đường quét sóng ở `frame` hiện tại để tăng nhẹ bán kính ($r \to 1.8r$) và độ sáng màu `accent`.
   - Với chế độ tĩnh không sóng (`variant="pattern"`), tự động dùng SVG `<pattern>` (1 node duy nhất cho toàn màn hình 4K!).
3. **`ParticleField` (Seek-Safe Closed-Form Physics):**
   - Hỗ trợ `preset`: `'dust'` (hạt bụi trôi chậm), `'sparks'` (tia sáng bay lên), `'confetti'` (giấy màu xoay 3D lật mặt `scaleY(cos(θ))` khi chúc mừng đáp án đúng), `'electrons'` (hạt quỹ đạo).
   - **Công thức đóng O(1):** Với hạt thứ $i$, mọi thuộc tính ban đầu $(x_{i,0}, y_{i,0}, v_{x,i}, v_{y,i}, \text{size}_i, \text{phase}_i)$ sinh từ `random(\`${seed}-${i}\`)`. Vị trí tại khung hình $t = \text{frame} / \text{fps}$ tính trực tiếp:
     $$x_i(t) = (x_{i,0} + v_{x,i} \cdot t + A_i \sin(\omega_i t + \phi_i)) \bmod W$$
     (hoặc công thức ném xiên $y_i(t) = y_{i,0} + v_{y,i} t + \frac{1}{2} g t^2$ đối với confetti). Không cần vòng lặp tích lũy từ frame 0!
4. **`FilmGrainOverlay`:**
   - Dùng inline SVG `<filter id={uid}><feTurbulence type="fractalNoise" baseFrequency={0.8} numOctaves={2} seed={grainSeed} /></filter>` kết hợp `opacity` rất nhỏ (`0.03–0.05`). Khuyên dùng `animated={false}` (hoặc `holdFrames={4}`) làm mặc định để tránh vỡ nén video H.264/MP4.

---

### 3.6. Nhóm F — Temporal Echo & Micro-Physics (Hiệu ứng đặc hữu của Video)

#### F1. `MotionBlurTrail` — Dư ảnh chuyển động tận dụng `StaticFrameProvider`
Đây là **thiết kế kiến trúc đột phá** khai thác trực tiếp hạ tầng `TimelineContext.tsx` vừa hoàn thiện:
- Bất kỳ component nào trong hệ sinh thái (`ForceVector`, `TrajectoryMotion`, `BohrAtom`, `SpringSlide`, `PointMarker`) đều đọc thời gian qua `useSafeFrame()`.
- Khi bọc component đó trong `<MotionBlurTrail ghostCount={4} stepFrames={2}>`:
  - `MotionBlurTrail` lấy `currentFrame = useSafeFrame()`.
  - Render `ghostCount` lớp bóng mờ phía dưới theo thứ tự từ cũ đến mới (`k = ghostCount .. 1`), mỗi lớp được bọc trong:
    ```tsx
    <StaticFrameProvider frame={Math.max(0, currentFrame - k * stepFrames)} videoConfig={config}>
      <div style={{position: 'absolute', inset: 0, opacity: ghostOpacity(k), pointerEvents: 'none'}}>
        {children}
      </div>
    </StaticFrameProvider>
    ```
  - Và lớp trên cùng (`k = 0`) render `children` ở `currentFrame` thật!
- **Kết quả:** Tạo được hiệu ứng *motion trail / strobe photography* (chụp hoạt nghiệm vật lý trong SGK Vật lý!) cho **bất kỳ** animation chuyển động nào trong `@lib/physics`, `@lib/math` mà **không cần viết thêm một dòng code trail nào trong thư viện domain**!
- **Cảnh báo an toàn:** Chỉ áp dụng cho các phần tử nhẹ (1–2 hình khối/đồ thị), khuyến cáo `ghostCount <= 6` và `quality="fast"` tự động giảm về `0` hoặc `2` khi cần render siêu tốc.

---

## 4. Mở rộng Theme Tokens, Hợp đồng Kỹ thuật & Cấu trúc Thư mục

### 4.1. Mở rộng `VideoTheme` trong `tokens.ts` (Tương thích ngược 100%)
Bổ sung nhánh `effects` vào `VideoTheme` và `PartialVideoTheme` để các effect tự thích nghi giữa `DARK_THEME` và `LIGHT_THEME`:

```ts
export interface VideoThemeEffects {
  spotlightBackdrop: string;    // Dark: 'rgba(2, 6, 23, 0.78)' | Light: 'rgba(15, 23, 42, 0.52)'
  glassBg: string;              // Dark: 'rgba(30, 41, 59, 0.62)' | Light: 'rgba(255, 255, 255, 0.74)'
  glassBorder: string;          // Viền specular cho GlassSurface
  glassBlurPx: number;          // Mặc định 14
  sheenColor: string;           // Dark: 'rgba(255, 255, 255, 0.20)' | Light: 'rgba(255, 255, 255, 0.55)'
  highlightMarker: string;      // Màu bút dạ quang mặc định (vàng/cyan dịu, đảm bảo độ tương phản chữ)
  glowStrength: number;         // Hệ số glow (Dark: 1.0 | Light: 0.45 — Light mode tránh glow loang bẩn)
  grainOpacity: number;         // 0.035
  auroraPalette: [string, string, string]; // 3 màu hài hòa cho AuroraMeshBackdrop
}
```

### 4.2. Hợp đồng Props chuẩn hóa cho mọi Effect (`EffectContract`)
Mọi component thuộc nhóm Effects & Transitions nên tuân thủ chuẩn đặt tên props thống nhất:

```ts
export type EasingPreset =
  | 'linear'
  | 'easeInOut'
  | 'easeOutCubic'
  | 'easeOutExpo'
  | 'spring';

export type EffectQuality = 'fast' | 'balanced' | 'high';
export type StaticBehavior = 'final' | 'rest' | 'disabled';

export interface BaseEffectProps {
  /** Trễ khởi chạy (tính theo frame tương đối 0-based của Sequence hiện tại) */
  delayFrames?: number;
  /** Thời lượng hiệu ứng (frame) */
  durationFrames?: number;
  /** Mức độ/cường độ (0..1), thay đổi biên độ dịch chuyển, độ sáng, opacity */
  intensity?: number;
  /** Mức chi phí rasterize; 'fast' tự tắt blur nặng & giảm số hạt */
  quality?: EffectQuality;
  /** Hành vi khi render ngoài Remotion Player ở trạng thái tĩnh (isStatic = true) */
  staticBehavior?: StaticBehavior;
  /** Tắt hoàn toàn hiệu ứng, render nguyên children */
  disabled?: boolean;
  /** Seed cố định cho mọi hiệu ứng có yếu tố ngẫu nhiên (deterministic) */
  seed?: string;
  style?: React.CSSProperties;
}
```

### 4.3. Tổ chức thư mục đề xuất trong `src/libs/core/`
Giữ nguyên `src/libs/core/index.ts` làm điểm nhập duy nhất mặc định (đảm bảo không phá vỡ bất kỳ import `@lib/core` nào hiện có), đồng thời tổ chức mã nguồn bên trong thành các thư mục con rành mạch và hỗ trợ **subpath exports** để tối ưu tree-shaking cho Web App:

```text
src/libs/core/
├── package.json                 # Thêm exports: ".", "./katex.css", "./effects", "./motion", "./geometry"
├── index.ts                     # Re-export toàn bộ public API (100% backward-compatible)
├── katex.css
├── tokens/
│   ├── theme.ts                 # VideoTheme (bổ sung VideoThemeEffects), DARK_THEME, LIGHT_THEME
│   ├── ThemeContext.tsx         # VideoThemeProvider, useVideoTheme
│   └── index.ts
├── timeline/
│   ├── TimelineContext.tsx      # StaticFrameProvider, useSafeFrame, useSafeVideoConfig
│   ├── hooks.ts                 # useMotionProgress, usePulseProgress, Easing presets
│   └── index.ts
├── geometry/
│   ├── index.ts                 # Re-export đầy đủ các hàm hiện có của geometry.ts
│   ├── math2d.ts                # mapDomainToSvg, sampleCurveSegments, clipLineToBox...
│   ├── space3d.ts               # projectCavalier3D, projectOrbit3D
│   ├── physics.ts               # buildSpringCoilPath, traceStreamline2D, solveOdeRK4
│   ├── stats.ts                 # computeHistogramBins, computeQuartiles, regressions
│   └── curves.ts                # (Mới) cubicBezierPoint, organicStrokePath, lissajousPoint
├── layout/
│   ├── StageLayout.tsx
│   ├── SafeAreaBox.tsx          # (Mới) Bảo vệ lề an toàn cho cả 16:9 và 9:16
│   ├── GlassSurface.tsx         # (Mới)
│   └── index.ts
├── typography/
│   ├── Latex.tsx                # Latex, SvgLatex
│   ├── KineticText.tsx          # (Mới)
│   ├── DeterministicScramble.tsx# (Mới)
│   ├── NumberCounter.tsx        # (Mới)
│   ├── EquationSweep.tsx        # (Mới)
│   └── index.ts
├── motion/
│   ├── Fade.tsx
│   ├── SpringSlide.tsx
│   ├── ClipWipe.tsx
│   ├── ScalePop.tsx             # (Mới)
│   ├── StaggerGroup.tsx         # (Mới)
│   └── index.ts
├── effects/
│   ├── index.ts
│   ├── attention/               # SpotlightMask, HighlighterSweep, PulseWave
│   ├── depth/                   # CameraRig, TiltCard3D, ShimmerSheen
│   ├── backdrops/               # AuroraMeshBackdrop, DotGridBackdrop, ParticleField, FilmGrainOverlay
│   ├── transitions/             # IrisReveal, BlindsWipe, PrismSplitReveal, InkStrokeReveal
│   └── temporal/                # MotionBlurTrail
```

#### Lưu ý về đóng gói (`scripts/build-libs.mjs` & `package.json`)
- Khi thêm subpath exports (`./effects`, `./motion`, `./geometry`), `scripts/build-libs.mjs` cần mở rộng `entryPoints` để build riêng các bundle ESM tương ứng (ví dụ `dist/effects/index.js`, `dist/effects/index.d.ts`) thay vì chỉ build 1 file `src/libs/core/index.ts`.
- Mọi module trong `effects/` chỉ được import từ `../tokens`, `../timeline`, `../geometry`, `react` và `remotion` — không tạo vòng lặp phụ thuộc (circular dependency) với `motion/` hay `layout/`.

---

## 5. Rủi ro Kỹ thuật & Cơ chế Kiểm soát (Guardrails)

1. **Xung đột `<defs>` ID trong SVG:**
   - *Rủi ro:* Hai `SpotlightMask` hoặc hai `IrisReveal` hiển thị cùng lúc (hoặc trên Showcase trang tổng quan) dùng ID tĩnh `#spotlight-mask` sẽ làm hỏng vùng cắt của nhau.
   - *Bắt buộc:* Mọi SVG `<mask>`, `<clipPath>`, `<filter>`, `<linearGradient>` phải tạo ID bằng `React.useId().replace(/:/g, '')` kèm tiền tố tên component.
2. **Rủi ro vỡ hiệu ứng ở chế độ Static React (`isStatic = true`):**
   - *Rủi ro:* `SpotlightMask` làm tối toàn trang ở khung hình tĩnh mặc định (`frame = 120`) hoặc `KineticText` kẹt ở `opacity: 0` nếu `delayFrames > 120`.
   - *Bắt buộc:*
     - Các effect chuyển động vào (`KineticText`, `IrisReveal`, `BlindsWipe`) khi `isStatic && !hasExplicitStaticFrame` nên coi như đã hoàn tất (`progress = 1`), hoặc tuân theo prop `staticBehavior`.
     - `StaticFrameProvider` đã hỗ trợ truyền `frame` cụ thể (như thanh trượt *Static Frame* trên Showcase App); khi có `StaticFrameProvider` tường minh, effect vẫn tính toán theo `frame` đó để preview chính xác từng giai đoạn.
3. **Tính Seek-Safe & Cấm CSS Animation:**
   - *Rủi ro:* Dùng `transition: 'all 0.3s'` hoặc `@keyframes` sẽ khiến video render ra bằng Remotion bị đứng hình (chụp đúng frame 0 của CSS transition) và khác với `@remotion/player`.
   - *Kiểm soát:* ESLint / Contract Test quét mã nguồn `src/libs/core/effects/**` đảm bảo không chứa `Math.random`, `Date.now`, `requestAnimationFrame`, `transition`, `animation`.
4. **Tính tương phản ở Light Mode:**
   - *Rủi ro:* Các hiệu ứng phát sáng (`glow`), vệt sáng (`ShimmerSheen`), hay `AuroraMeshBackdrop` thiết kế trên nền tối dễ bị "biến mất" hoặc làm bẩn nền trắng ở `LIGHT_THEME`.
   - *Giải pháp:* Dùng token `theme.effects.glowStrength` (tự giảm xuống `0.45` ở Light Mode), `mixBlendMode` thích hợp (`multiply` cho bút dạ quang ở Light Mode, `screen`/`plus-lighter` cho vệt sáng ở Dark Mode) và kiểm thử đối chiếu cả 2 theme.
5. **Tác động tới hiệu năng nén Video (Bitrate & Codec):**
   - `FilmGrainOverlay` thay đổi `seed` mỗi frame sẽ làm bộ mã hóa H.264 tốn rất nhiều bitrate để giữ nhiễu và dễ gây nhòe chữ mảnh. Mặc định đặt `animated={false}` (tạo texture phim tĩnh) hoặc `holdFrames={4}`.

---

## 6. Lộ trình Triển khai & Kiểm thử Đề xuất (Roadmap)

### Giai đoạn P0 — Nền tảng & Nhóm Attention (Tác động cao nhất cho bài giảng)
1. Chuẩn hóa phân rã module nội bộ trong `src/libs/core/` (giữ nguyên `index.ts` public API).
2. Mở rộng `VideoTheme` với nhánh `effects` cho cả `DARK_THEME` và `LIGHT_THEME`.
3. Xây dựng `useMotionProgress`, `SpotlightMask`, `HighlighterSweep`, `PulseWave`, `ScalePop`, `StaggerGroup`.
4. Nâng cấp thử nghiệm ngay trên `ProbabilityStatisticsPresentation` hoặc tạo Showcase scene minh họa cho từng effect.

### Giai đoạn P1 — Typography, Camera & Transitions
5. Xây dựng `KineticText`, `NumberCounter`, `DeterministicScramble`, `EquationSweep`.
6. Xây dựng `CameraRig`, `IrisReveal`, `BlindsWipe`, `PrismSplitReveal`, `ShimmerSheen`, `GlassSurface`.

### Giai đoạn P2 — Generative Backdrops & Temporal Echo
7. Xây dựng `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `FilmGrainOverlay`, `TiltCard3D`, `MotionBlurTrail`.
8. Cập nhật `scripts/build-libs.mjs` hỗ trợ subpath exports (`@lib/core/effects`, `@lib/core/motion`).

### Bộ Contract Tests bắt buộc bổ sung (`src/libs/__tests__/contracts.test.tsx`)
Mỗi effect mới thêm vào `src/libs/core` phải vượt qua 5 bài test tự động trước khi được merge:
1. **Determinism Test:** Render 2 lần độc lập cùng một `frame` (ví dụ `frame = 47`) phải sinh ra chuỗi HTML/SVG giống hệt nhau từng byte (trừ giá trị `useId()` ổn định trong cùng cây React).
2. **Seek-Invariance Test:** Render trực tiếp `<Thumbnail frameToDisplay={90} ... />` và render tuần tự từ frame `0..90` không lệch trạng thái.
3. **ID Collision Safety Test:** Render 2 instance của `SpotlightMask` / `IrisReveal` / `FilmGrainOverlay` trong cùng một cây DOM phải tạo ra 2 SVG ID khác nhau.
4. **Dual-Theme & Static-Mode Parity Test:** Render không lỗi dưới `DARK_THEME`, `LIGHT_THEME`, bên trong `<Player>`/`<Thumbnail>` và bên ngoài Remotion (cả có và không có `<StaticFrameProvider>`).
5. **Zero Cross-Import & Dependency Hygiene Test:** `src/libs/core/**` không import từ bất kỳ thư viện domain nào (`general`, `math`, `physics`, `chemistry`, `charts`, `code`) và không chứa CSS class Tailwind hay API bất định (`Math.random`, `Date.now`).
