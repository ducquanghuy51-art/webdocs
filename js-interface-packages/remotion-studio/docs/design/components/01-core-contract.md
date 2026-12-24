# 01. Core Contract — Quy ước chung cho mọi thư viện

Mọi thư viện component dù thuộc miền Toán/Khoa học hay Đa mục đích đều phải tuân thủ cùng một bộ hợp đồng (contract) dưới đây để ghép nối mượt mà và debug nhanh.

## 1. Timeline Contract (Frame tương đối & Đơn vị kép FPS-Independent)

Component **không được biết mình đứng ở giây thứ mấy của video tổng**.

- Bên trong component dùng `useSafeFrame()`, `useSafeTime()`, và `useSafeVideoConfig()` từ `@lib/core` (được cô lập khỏi `remotion.Internals` thông qua `src/libs/core/timeline/remotionBridge.ts`) để tương thích cả `<Composition>` / `<Player>` lẫn Web App tĩnh (`<StaticFrameProvider>`).
- Việc đặt component tại frame nào trên timeline do Composition cha quyết định bằng `<Sequence from={...} durationInFrames={...}>` hoặc `<Series>`.
- Hỗ trợ **đơn vị kép (`*Frames` ưu tiên tường minh + `*Sec` độc lập FPS)** thông qua `resolveTimingFrames({ frames, seconds, fps, fallbackFrames })`: nếu composition chạy 30fps hoặc 60fps, cùng một `durationSec={1}` giữ nguyên thời lượng thực `1.0s`.

```tsx
// Chuẩn: hỗ trợ cả frame lẫn giây độc lập FPS
export interface MotionTimingProps {
  delayFrames?: number;
  durationFrames?: number;
  /** Delay in seconds (converted via active `fps` when `delayFrames` is omitted). */
  delaySec?: number;
  /** Duration in seconds (converted via active `fps` when `durationFrames` is omitted). */
  durationSec?: number;
}
```

## 2. Deterministic & Purity Contract

- **Cấm `Math.random()`**: Nếu cần ngẫu nhiên (hạt, nhiễu, vị trí), phải dùng `random(seed)` của Remotion với `seed` cố định truyền từ props.
- **Cấm `Date.now()` / timer / CSS animation**: Không dùng `@keyframes`, `transition`, hoặc `requestAnimationFrame`. Mọi giá trị biến thiên theo thời gian phải tính từ `interpolate()` hoặc `spring()`.
- **Precompute ngoài render hoặc trong `useMemo`**: Các tập điểm SVG tĩnh (như polyline đường cong) tính trước một lần theo props, không lặp tính thừa nếu props không đổi.

## 3. Inline Style, Inline SVG & LaTeX Contract

- **Static base styles**: Khai báo object `React.CSSProperties` tĩnh ở ngoài component cho các thuộc tính không đổi theo frame (màu nền, font, layout).
- **Dynamic styles tách riêng**: Chỉ merge các thuộc tính biến thiên theo frame (`opacity`, `transform`, `strokeDashoffset`, `width`) tại chỗ render.
- **Chuẩn hiển thị LaTeX (`<Latex />`)**: Mọi ký hiệu toán học, biến số, phân số, tích phân, vector, chỉ số và đơn vị khoa học phải dùng chuỗi LaTeX chuẩn render qua `<Latex />` (KaTeX `trust: false` + `katex/dist/katex.min.css`), không ghép Unicode thủ công (`∫₀²`, `x²`). Nhãn toán học trong SVG render bằng `<Latex />` bên trong `<foreignObject>`.
- **Mặc định an toàn cho `AbsoluteFill`**: Vì `AbsoluteFill` đặt `position: absolute; inset: 0; display: flex; flexDirection: column;`, mọi component gốc đặt trực tiếp trong `<Sequence>` nên ghi rõ `flexDirection`, `justifyContent`, `alignItems` nếu cần căn chỉnh.

```tsx
// Ví dụ tách static vs dynamic style
const baseTextStyle: React.CSSProperties = {
  fontSize: 72,
  fontWeight: 700,
  color: '#f8fafc',
  margin: 0,
};

// Trong render:
<h1 style={{...baseTextStyle, opacity, transform: `translateY(${y}px)`}} />
```

## 4. Theme & Token Contract (`@lib/core/tokens`)

Mọi thư viện dùng chung một bộ token chuẩn (có thể override qua prop `theme` hoặc `<VideoThemeProvider>`), đi kèm 4 preset sẵn có: `DARK_THEME`, `LIGHT_THEME`, `ACADEMIC_PAPER_THEME`, `HIGH_CONTRAST_THEME`.

```ts
export interface VideoTheme {
  mode: 'dark' | 'light';
  colors: {
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnAccent: string;
    accent: string;
    accentSoft: string;
    grid: string;
    axis: string;
    seriesPalette: string[];
  };
  typography: {
    fontFamily: string;
    monoFamily: string;
    titleSize: number;
    headingSize: number;
    subtitleSize: number;
    bodySize: number;
    labelSize: number;
    captionSize: number;
    codeSize: number;
    lineHeightRatio: number;
    mathScale?: number;
  };
  layout: {
    radiusSm: number;
    radiusMd: number;
    radiusLg: number;
    strokeThin: number;
    strokeBase: number;
    strokeBold: number;
    panelPadding: number;
  };
  motion: {
    defaultDamping: number;
    defaultStiffness: number;
  };
}
```

### Tùy biến & Tải Font Bất Kỳ (Không FOUT khi render Video / SSR)

- **Cân chỉnh tỷ lệ công thức toán (`inlineScale` & `mathScale`)**: Mặc định KaTeX nhân cỡ chữ lên `1.21em`. Component `<Latex>` tự động áp dụng `inlineScale = 0.85` khi `!displayMode` (và hỗ trợ `fontSize="inherit"`) để công thức inline khớp chiều cao văn bản xung quanh, đồng thời nhân theo `theme.typography.mathScale` (mặc định `1`).
- **Đồng bộ tiếng Việt trong `\text{...}`**: Biến CSS `--remotion-ui-font` do `<Latex>` gắn tự động giúp `@lib/core/katex.css` đồng bộ font chữ tiếng Việt bên trong `\text{...}` theo `theme.typography.fontFamily`. Tuy vậy, nên tách riêng văn bản giải thích tiếng Việt ra HTML/SVG `<text>` và chỉ dùng KaTeX cho ký hiệu toán học.
- **Tích hợp trong Remotion Video (tránh FOUT với `@remotion/google-fonts`)**:

```tsx
import {loadFont as loadBeVietnam} from '@remotion/google-fonts/BeVietnamPro';
import {loadFont as loadJetBrains} from '@remotion/google-fonts/JetBrainsMono';
import {VideoThemeProvider, DARK_THEME} from '@lib/core';
import '@lib/core/katex.css';

const {fontFamily: uiFont} = loadBeVietnam('normal', {weights: ['400', '500', '600', '700'], subsets: ['vietnamese']});
const {fontFamily: monoFont} = loadJetBrains('normal', {weights: ['400', '500', '600', '700'], subsets: ['vietnamese']});

export const AppVideo = () => (
  <VideoThemeProvider
    theme={{
      ...DARK_THEME,
      typography: {
        fontFamily: uiFont,
        monoFamily: monoFont,
        mathScale: 1,
      },
    }}
  >
    {/* Các Composition sử dụng @lib/* */}
  </VideoThemeProvider>
);
```

- **Tích hợp trong Next.js / Web (`next/font`)**:

```tsx
import {Be_Vietnam_Pro, JetBrains_Mono} from 'next/font/google';
import '@lib/core/katex.css';
import {LIGHT_THEME, StaticFrameProvider, VideoThemeProvider} from '@lib/core';

const uiFont = Be_Vietnam_Pro({subsets: ['vietnamese'], weight: ['400', '500', '600', '700']});
const monoFont = JetBrains_Mono({subsets: ['vietnamese'], weight: ['400', '500', '600', '700']});

export function MathWidget({children}: {children: React.ReactNode}) {
  return (
    <VideoThemeProvider
      theme={{
        ...LIGHT_THEME,
        typography: {
          fontFamily: uiFont.style.fontFamily,
          monoFamily: monoFont.style.fontFamily,
          bodySize: 24,
          mathScale: 0.95,
        },
      }}
    >
      <StaticFrameProvider frame={120}>{children}</StaticFrameProvider>
    </VideoThemeProvider>
  );
}
```

## 5. Responsive Stage, Safe Zones & Seed Contract (`StageContext` & `SeedContext`)

- **`useStageContext()` & `<StageLayout>`**: Cung cấp `{ width, height, aspectRatio, orientation: 'landscape' | 'portrait' | 'square', isPortrait, scaleFrom1080p, safeArea, safeInsets, zLayers }` (`STAGE_Z_LAYERS`). Hỗ trợ preset `'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'` và tùy chọn `showSafeGuides` khi căn chỉnh bài giảng đa tỷ lệ (`16:9`, `9:16`, `1:1`).
- **`<SafeAreaBox>`**: Tự động áp dụng `safeInsets` từ `StageContext` (hoặc override `safeArea`) cho vùng nội dung tiền cảnh mà vẫn giữ các backdrop phía sau tràn viền.
- **Component bố cục (`SplitFrame`, `TitleCard`, `LowerThird`)**: Đọc `useStageContext()` để tự chuyển từ hàng ngang sang xếp dọc trên `9:16` (`isPortrait`) và tôn trọng vùng an toàn.
- **`<SeedProvider>` & `useDeterministicSeed()`**: Tạo hạt giống phân cấp kết hợp `useSvgId()`, đảm bảo hai `ParticleField` hoặc `HighlighterSweep` cùng cảnh luôn khác nhau nhưng hoàn toàn xác định 100%.

## 6. Render Capabilities & Color Contrast Contract (`Giai đoạn F1`)

- **Ngữ cảnh Năng lực Kết xuất (`RenderCapabilitiesProvider` & `useRenderCapabilities()`)**: Cho phép cấu hình tập trung `{ quality: 'fast' | 'balanced' | 'high', reducedMotion: boolean, staticBehavior: 'final' | 'rest' | 'disabled', environment: 'remotion' | 'player' | 'static' }` ở gốc hoặc lồng từng phân cảnh.
  - Khi `reducedMotion === true`, `useMotionProgress()`, các motion primitives (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup`) và hiệu ứng (`ParticleField`, `FilmGrainOverlay`, `MotionBlurTrail`, `TiltCard3D`, `PulseWave`, `AuroraMeshBackdrop`, `DotGridBackdrop`, `SpotlightMask`, `HighlighterSweep`) tự động bỏ qua dao động/blur/echo và settle rõ ràng ở trạng thái đọc.
- **Kiểm chuẩn Tương phản WCAG 2.1 (`colorUtils.ts`)**: Cung cấp `parseRgbColor(color)`, `getRelativeLuminance(color)`, `getContrastRatio(fg, bg)` và `pickReadableTextColor(bg, lightText, darkText)` theo chuẩn tuyến tính sRGB WCAG 2.1.

## 7. Scientific Math Backend, Headless Font Guard & Sub-Timeline Contract (`Giai đoạn F3`)

- **Tô màu hạng tử đồng bộ Theme (`colorizeLatex` & `colorMap`)**: Helper `colorizeLatex(latex, tokenColors, theme)` và prop `colorMap` trên `<Latex>` / `<SvgLatex>` cho phép tô màu từng biến số/hạng tử bằng `\textcolor{...}{...}` hoàn toàn an toàn với KaTeX `trust: false`, nhận trực tiếp mã màu hoặc chỉ số `seriesPalette` (`0`, `1`, `'series:2'`, `'accent'`, `'success'`, `'warning'`, `'danger'`).
- **Tiếp cận cho Công thức (`spokenLabel` & `aria-label`)**: Cả `<Latex>` (`role="math"`) lẫn `<SvgLatex>` (`role="img"`) đều hỗ trợ `spokenLabel?: string` và tự gắn `aria-label={spokenLabel ?? latex}` cho trình đọc màn hình.
- **Kiến trúc Đa Backend Toán học (`MathRenderBackend` & `<MathBackendProvider>`)**: Mặc định dùng `KATEX_DOM_BACKEND`, đồng thời cho phép ứng dụng tiêu thụ cắm plugin backend SVG thuần (`supportsPureSvg: true`, ví dụ MathJax SVG hoặc Typst WASM) để `<SvgLatex>` dựng vector thuần không chứa `<foreignObject>`.
- **Chống FOUT Headless (`waitForCoreFonts()` & `useWaitForCoreFonts()`)**: Xác nhận tải đủ font KaTeX + font tiếng Việt theo `VideoTheme` trước khi chụp frame 0 (tự kết nối `delayRender`/`continueRender` trong Remotion và an toàn tuyệt đối khi chạy SSR/Node).
- **Sub-Timeline độc lập (`offsetFrames`, `playbackRate`, `loopFrames`)**: `<StaticFrameProvider>` và hàm thuần `computeSubTimelineFrame()` hỗ trợ dịch mốc, tua chậm/nhanh và lặp vòng ngay cả ngoài `<Sequence>` của Remotion, vẫn bảo toàn ghost frames độc lập cho `<MotionBlurTrail>`.

## 8. Motion Grammar, Perceptual Springs & Closed-Form Motion Math (`Giai đoạn M1`)

- **Motion Personality Tokens (`VideoTheme.motion`)**: Ngoài `defaultDamping`/`defaultStiffness`, mỗi theme preset (`DARK_THEME`, `LIGHT_THEME`, `ACADEMIC_PAPER_THEME`, `HIGH_CONTRAST_THEME`) định nghĩa `exitSpeedMultiplier` và 6 perceptual spring presets (`spatial`, `effects`, `snappy`, `gentle`, `bouncy`, `editorial`) qua `{ durationSec, bounce }`, hỗ trợ deep-merge qua `<VideoThemeProvider>`.
- **Closed-Form Motion Math (`motionMath.ts` & `geometry.ts`)**:
  - `resolvePerceptualSpring()` & `evaluateAnalyticalSpring()`: Quy đổi `durationSec`/`bounce` sang lò xo vật lý và tính nghiệm giải tích đóng $O(1)$ kèm vận tốc tức thời `velocity`.
  - `cubicBezier()`, `EASING_PRESETS` (`editorialOut`, `emphasizedDecelerate`, `emphasizedAccelerate`, `easeOutBack`, `anticipate`) & `RATE_FUNCTIONS` phi-đơn-điệu (`thereAndBack`, `thereAndBackWithPause`, `wiggle`, `runningStart`, `doubleSmooth`, `lingering`).
  - `sampleArcLengthQuadraticBezier()` / `evaluateQuadraticBezierArc()`: Tham số hóa độ dài cung cho quỹ đạo cong đều tốc độ.
- **`useMotionProgress` v2 & 5 Motion Primitives nâng cấp**:
  - `useMotionProgress` hỗ trợ `springPreset`, `bounce`, `rateFunction`, hàm easing tùy chỉnh và dual-phase exit (`outFrames`/`outSec`, `totalFrames`/`totalSec`, `exit='auto'`), trả về thêm `{ inProgress, outProgress, velocity, phase }`.
  - `Fade` (`easing`, `fromOpacity`/`toOpacity`, `blurPx`), `SpringSlide` (`springPreset`, `bounce`, `fromOpacity`, `arcHeight`, exit), `ClipWipe` (`editorialOut`, `center-x`/`center-y`/`circle`/`diagonal`, `featherPx`, exit), `ScalePop` (`springPreset`, `bounce`, `squashStretch` bảo toàn thể tích $s_x s_y = s^2$, exit), và `StaggerGroup` (`totalStagger*` + `lagRatio` kiểu Manim, `distribution`, `edges-in`, `grid-radial`, `seeded-random`, `blur-fade`, `masked-rise`).

## 9. Expressive, 3D & SVG-Native Motion Primitives (`Giai đoạn M2`)

- **DOM Expressive & Spatial Primitives**:
  - `MaskedRise`: Trồi khởi biên tập qua khung `overflow: hidden` với `overflowPadding` mặc định `'0.16em'` chống cắt dấu tiếng Việt, `tiltDeg`, 4 hướng và dual-phase exit.
  - `BlurFocusReveal`: Lấy nét quang học (`filter: blur()`, `scale`, `translateY`, `opacity`), tự động hạ cấp bỏ `blur` khi `quality === 'fast'` hoặc `reducedMotion === true`.
  - `ArcMotion`: Quỹ đạo cong Quadratic Bézier đều cung (dùng `sampleArcLengthQuadraticBezier()`), hỗ trợ `autoOrient` xoay theo tiếp tuyến và `showGhostPath` dẫn hướng.
  - `FlipCard3D`: Thẻ không gian 3D hỗ trợ cả chế độ mở gập 1 mặt (`unfold`) lẫn lật 2 mặt `front`/`back` $180^\circ$ kèm `dynamicShading`, chuyển thành cross-fade phẳng khi `reducedMotion === true`.
  - `EmphasisImpulse`: 7 xung lực nhấn tại chỗ xác định (`pop`, `shake-x`, `nod-y`, `wiggle`, `jello-squash` bảo toàn diện tích, `heartbeat`, `float-ambient`), hỗ trợ lặp chu kỳ và viền nhấn tĩnh khi `reducedMotion === true`.
- **SVG-Native Motion Primitives (Zero `<div>`, SSR-Safe)**:
  - `SvgMotionGroup`: Wrapper `<g>` thuần SVG dùng ma trận dịch gốc tọa độ `origin: [ox, oy]` loại bỏ hoàn toàn lỗi `transform-origin` trên trình duyệt/exporter.
  - `StrokeDraw`: Vẽ nét path SVG2 chuẩn `pathLength={1}` (không cần DOM `getTotalLength()`), hỗ trợ 3 hướng (`forward`, `reverse`, `center-out`), `fillFadeRatio` kiểu Manim `DrawBorderThenFill`, và tự động đặt `strokeOpacity = 0` khi `progress <= 0.002` tránh đọng chấm `strokeLinecap="round"`.

## 10. Typography Motion, Layout Morphing & Declarative Choreography (`Giai đoạn M3`)

- **`KineticText`**: Tách văn bản tiếng Việt chuẩn xác bằng `text.normalize('NFC')` kết hợp `Intl.Segmenter` (`word` / `grapheme` / `line`) bảo toàn 100% dấu thanh phức hợp trên cả NFC lẫn NFD input, cung cấp 5 preset (`mask-up`, `blur-fade`, `spring-pop`, `wave-rise`, `typewriter`), `totalReveal*` chống tràn timeline, và gắn `aria-label` chuẩn WCAG.
- **`AnimatedNumber`**: Ép buộc `fontVariantNumeric: 'tabular-nums'`, chống `NaN`, hỗ trợ nội suy số thực (`formatValue`, `formatLatex` qua `<Latex />`) và chế độ trống quay `odometer` (tự hạ về `interpolate` khi `reducedMotion === true`), dừng chính xác tại `to` khi `isStatic && !hasExplicitFrame`.
- **`MorphContainer`**: Thực hiện FLIP hình học xác định qua mảng trạng thái `states: MorphGeometryState[]` (`x`, `y`, `width`, `height`, `borderRadius`, `rotationDeg`, `scale`, `opacity`, `backgroundColor`, `borderColor` nội suy qua `lerpRgbColor()`), hỗ trợ cả spring lẫn cubic easing và render-prop `(current) => ...`.
- **`MotionChoreography` & `MotionBeat`**: Điều phối chuỗi nhịp điệu có chồng lấn (`defaultOverlapRatio` / `overlapRatio`, `gapFrames` / `gapSec`) dựa trên `<StaticFrameProvider offsetFrames={...}>`, chạy đồng bộ chính xác `0` sai lệch khung hình giữa Remotion (`<Composition>`/`<Thumbnail>`) và Web tĩnh (`<StaticFrameProvider>`).

## 11. Optical Effect Tokens, Callout Labels & Upgraded Attention (`Giai đoạn E1`)

- **`VideoTheme.effects v2`**: Bổ sung `glassFallbackBg`, `glassRimTopLeft`, `glassRimBottomRight`, `elevationShadows` (`sm`, `md`, `lg`, `floating`), `calloutLineColor`, `calloutHaloColor`, `vignetteColor` và `prismColors` đồng bộ cho cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`) kèm deep-merge qua `<VideoThemeProvider>`.
- **Thuần toán quang học & dẫn tuyến (`opticsMath.ts`)**: Cung cấp `computeElbowCalloutPath()` (`elbow-45`, `orthogonal`, `straight`), `resolveAutoCalloutLabelPoint()`, `relaxVerticalCalloutPositions()` chống đè nhãn 1D xác định, `computeParallaxLayerTransform()`, `computeDofBlurPx()`, `computeFresnelSheenParams()`, `computeCameraViewportTransform()` và `evaluateCameraShake()`.
- **`LeaderCallout`, `SvgLeaderCallout` & `LeaderCalloutGroup`**: Hệ thống nhãn dẫn tuyến sư phạm 3 nhịp (anchor marker $\to$ dây dẫn kèm *halo* tách nền $\to$ nhãn `<Latex />`), tự động tránh đè dọc khi nhóm nhiều chú thích trên cùng đồ thị.
- **`EquationSweep`**: Quét sáng & bộc lộ từng vế công thức KaTeX (`reveal`, `sweep-highlight`, `dual-wave`) qua `clipPath` và dải tia sáng an toàn tuyệt đối với `trust: false`.
- **Nâng cấp Bộ 3 Attention**: `SpotlightMask v2` (multi-target `group`, `atSec`, `blurMode="gradient"` zero-blur cho `circle`, nhãn `label`), `HighlighterSweep v2` (thêm `strikethrough`, `cross` triệt tiêu đại số, `box`, `underline-wave`, và dual-phase `exit`), `PulseWave v2` (`shape: 'circle' | 'rect' | 'pill' | 'crosshair'`).

## 12. Liquid Glass, Specular Shimmer, 2.5D Parallax & Atmospheric Vignette (`Giai đoạn E2`)

- **`GlassSurface`**: Vật liệu Liquid Glass tái sử dụng với 5 bậc chiều sâu `elevation` (`flat | sm | md | lg | floating`) ánh xạ thẳng tới `theme.effects.elevationShadows`, viền sáng cạnh $45^\circ$ (`glassRimTopLeft` / `glassRimBottomRight`), hạt thủy tinh chỉ kích hoạt khi `quality === 'high'` (`frostNoiseOpacity`), và cơ chế hạ cấp **contrast-safe** sang `theme.effects.glassFallbackBg` (không `backdropFilter`) ở `quality === 'fast'` đảm bảo WCAG $\ge 4.5:1$ trên cả 4 theme.
- **`ShimmerSheen`**: Tia quét specular GPU Tier-1 (`transform: translate3d` + `linear-gradient`) hỗ trợ chế độ `loop` (kèm `pauseRatio`) và `impulse`, tự động tắt vệt lướt khi `reducedMotion === true`.
- **`TiltCard3D v2`**: Tái sử dụng `GlassSurface` + `theme.effects.elevationShadows` (không còn hardcode shadow) kết hợp `computeFresnelSheenParams()` điều chế điểm chói specular và viền Fresnel theo góc nghiêng 3D, bổ sung `elevation`, `rimLight`, `shimmer` và `frostNoiseOpacity`.
- **`DepthParallaxStack` & `ParallaxLayer`**: Hệ phân tầng thị sai 2.5D bảo toàn kích thước gốc (`preserveSize`) ở trạng thái nghỉ, tính dịch chuyển $\frac{f}{f-z}$ theo `cameraOffset`/`driftPx` (và tự nối `CameraContext` khi `linkCamera={true}`), áp dụng DoF blur theo `focusZ` (giới hạn $\le 3\text{px}$ ở `balanced`, `0` ở `fast`) và khóa offset về `0` khi `reducedMotion === true`.
- **`AtmosphericVignette`**: Lớp khung khí quyển Tier-1 GPU thuần `radial-gradient` (`focusCenter` linh hoạt, tùy chọn `cornerGlowColor`), tự thích ứng sắc độ tối (`DARK`/`HIGH_CONTRAST`) và viền giấy ấm (`LIGHT`/`ACADEMIC_PAPER`) không dùng `<svg>` filter.

## 13. Virtual Camera Rig, Prism Chromatic Reveal & Active-Gated Trail (`Giai đoạn E3`)

- **`CameraRig`**: Dàn máy quay ảo xác định cho toàn cảnh STEM hỗ trợ `keyframes` (`atFrame`/`atSec`, `unit="px" | "percent"`, `zoom`, `rotationDeg`, `tiltXDeg`/`tiltYDeg`, `easing`) với công thức biến đổi `transformOrigin: '0 0'` đưa điểm tâm `(x, y)` về chính giữa viewport sai số $< 0.5\text{px}$ trên mọi tỷ lệ (`16:9`, `9:16`, `1:1`), hỗ trợ `shakes` tắt dần hàm mũ xác định theo `SeedProvider` + vector hướng, tự kết nối ngược qua `CameraContextProvider` vào `DepthParallaxStack (linkCamera={true})`, và tắt $100\%$ rung/xoay/nghiêng dưới `reducedMotion === true`.
- **`PrismSplitReveal`**: Hiệu ứng tán sắc sắc độ Tier-1 GPU (`translate3d` + `mixBlendMode`) hội tụ từ hai kênh `theme.effects.prismColors` về điểm nét $0\text{px}$ (ngắt node ghost khi đã settled và hạ cấp sang cross-fade phẳng khi `reducedMotion === true`).
- **`MotionBlurTrail v2`**: Bổ sung `stepSec`, cửa sổ hoạt động `activeStartFrame`/`activeStartSec` và `activeEndFrame`/`activeEndSec` (ngắt nhân bản ghost về `0` khi hết chuyển động) cùng `tintMode: 'neutral' | 'chromatic' | 'accent'`.

## 14. Pure Backdrop Math Kernel & Upgraded Generative Backdrops v2 (`Giai đoạn B1`)

- **`backdropMath.ts` (0 React, 0 DOM)**: Đóng gói toàn bộ thuật toán hình học/trường sóng cho phông nền: `smoothstep01()`, `backdropSmoothstep()`, `seededBackdropUnit()`, `computeQuietZoneAttenuation()`, `computeEdgeFadeOpacity()`, `evaluateToroidalHarmonicField()` (tuần hoàn chính xác $2\pi$ trên mặt xuyến 4D), `sampleHarmonicRibbonPath()`, `sampleContourIsolines()` (Marching Squares + nối đoạn lượng tử hóa đỉnh), `traceAmbientFlowStreams()` (RK2 curl streamlines), `buildConstellationNetwork()` và `projectHorizonFloorGrid()`.
- **`AuroraMeshBackdrop v2`**: Chuyển toàn bộ vị trí quỹ đạo từ layout `left/top` sang `left: 0; top: 0` kết hợp GPU `transform: translate3d(...)`, bổ sung `variant: 'orbs' | 'ribbons' | 'spotlight-wash'`, góc nghiêng `angleDeg`, vùng tĩnh tâm khung hình `quietCenter`, và hiệu chỉnh dải sáng 5 điểm theo độ chói nền (`getRelativeLuminance`).
- **`DotGridBackdrop v2`**: Bổ sung động cơ GPU `<mask>` cho `ripple` / `radar` / `wave-mask` (`renderMode="auto" | "mask" | "nodes"`), giữ tổng số node DOM $\le 16$ ở `quality="balanced"` và không đổi trên lưới mật độ cao (`spacing={32}`), bổ sung hình dạng `plus | diamond | hex`, làm mềm rìa `edgeFadePct` và `quietCenter`.
- **`ParticleField v2`**: Bổ sung `edgeFadePx` (triệt tiêu đường cắt wrap-around), `avoidCenterPct`, `depthStrata: 1 | 2 | 3`, vòng lặp khép kín chính xác `seamlessLoop` qua pha chuẩn hóa trên `durationInFrames`, hình hạt `streak | star | hexagon` và preset `flow`.
- **`FilmGrainOverlay v2`**: Bổ sung bộ đệm `<pattern>` $256\times 256$ mặc định ở `quality="balanced"` (`tiled` / `tileSizePx`) tăng tốc raster Chromium, hai thẩm mỹ `variant: 'silver-halide' | 'paper-fibers'` (tự phối `mix-blend-mode: multiply` trên nền sáng/giấy), và `blendMode`.

## 15. Drafting Blueprints, Polar Radars, Horizon 2.5D & Topographic Contour Waves (`Giai đoạn B2`)

- **`BlueprintGridBackdrop`**: Phông nền kỹ thuật thích ứng `StageContext` (`16:9` / `9:16` / `1:1` / `4K` qua `scaleFrom1080p` và `isPortrait`) trên cả 4 theme với 3 biến thể:
  - `'graph-paper'`: Giấy kẻ ô kỹ thuật 2 cấp dùng 2 `<pattern>` lồng nhau (`minor` $0.75\text{px}$ + `major` $1.25\text{px}$ + `showCrosshairs`) kèm mặt nạ `radialFade` (tổng số node SVG $< 15$).
  - `'polar'`: Vòng tròn đồng tâm, tia chia góc `radialDivisions` (giới hạn theo `quality`), và dải quét radar tuần hoàn khép kín `theta`.
  - `'horizon-3d'`: Mặt phẳng sàn phối cảnh tụ chân trời qua `projectHorizonFloorGrid()` trong `backdropMath.ts`, tự nâng cao đường chân trời trên bố cục dọc `9:16` để chừa vùng phụ đề dưới đáy.
- **`ContourWaveBackdrop`**: Phông nền sóng vector & đường đẳng mức đóng chu kỳ $2\pi$:
  - `'topographic'`: Giải đường đồng mức từ `sampleContourIsolines()` (Marching Squares + nối đoạn lượng tử hóa đỉnh) bảo đảm zero-`NaN` và lặp khép kín hoàn hảo tại `periodFrames`.
  - `'silks'`: Xếp tầng dải sóng giao thoa từ `sampleHarmonicRibbonPath()`, nội suy sắc độ qua `lerpRgbColor()`, tùy chọn dải gradient `filledBands`, và bảo vệ độ đọc trung tâm bằng mặt nạ `quietCenter`.
- Cả hai component tự động đóng băng tại pha tĩnh thẩm mỹ khi `capabilities.reducedMotion === true` hoặc ở trạng thái tĩnh không ghim frame.

## 16. Constellation Networks, Curl Flow Streams & WCAG BackdropStage (`Giai đoạn B3`)

- **`ConstellationBackdrop`**: Hỗ trợ 2 biến thể đóng chu kỳ $2\pi$ kèm tự co giãn mật độ theo diện tích sân khấu ($\sqrt{W \cdot H / (1920 \cdot 1080)}$):
  - `'network'`: Mạng nút tri thức qua `buildConstellationNetwork()` trong `backdropMath.ts`, giới hạn số nút theo `quality` (`fast <= 14`, `balanced <= 26`, `high <= 42`), chỉ vẽ cạnh liên kết khi $d < \text{connectRadiusPx}$ với độ mờ bậc hai $(1 - d/R)^2$, và đóng băng toàn bộ tọa độ khi `reducedMotion === true`.
  - `'flow-streams'`: Dải dòng chảy không phân kỳ qua `traceAmbientFlowStreams()` (RK2 curl streamlines) kèm mặt nạ `quietCenter` và xung ánh sáng tuần hoàn xác định (`showPulse`, tự tắt ở `fast` hoặc `reducedMotion`).
- **`BackdropStage`**: Trình lắp ghép 7 preset hoàn chỉnh (`studio-aurora`, `engineering-blueprint`, `academic-notebook`, `quantum-mesh`, `topographic-zen`, `cyber-constellation`, `horizon-stage`) đồng bộ `AtmosphericVignette`, `FilmGrainOverlay` (`paper-fibers` / `silver-halide`), lớp làm dịu trung tâm `quietCenter` (`none | subtle | strong`), và ngưỡng alpha tự động trên cả 4 theme (`DARK`, `LIGHT`, `ACADEMIC_PAPER`, `HIGH_CONTRAST`).

