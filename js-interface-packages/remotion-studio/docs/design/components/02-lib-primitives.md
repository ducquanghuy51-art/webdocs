# 02. Thư viện Lõi — `@lib/core` (Primitives & Effects)

Thư viện này chứa các khối nền tảng (tokens, theming, timeline adapter, geometry kernel), motion primitives và hệ thống visual effects nguyên tử cho toàn bộ 6 thư viện domain.

## Phân loại Showcase theo Bản chất (8 nhóm — Đợt 1)

Trên Web App Showcase (`src/showcase/subgroups.ts`), 46 mục của `@lib/core` được phân tách đúng bản chất chức năng thành **8 nhóm con** (chi tiết kiểm toán tại `docs/reviews/core-primitives-classification-review.md`):

1. **Runtime, Theme & Điều khiển Timeline (`core-runtime`, 6):** `VideoThemeProvider`, `StaticFrameProvider`, `RenderCapabilitiesProvider`, `SeedProvider`, `MathBackendProvider` (+ `waitForCoreFonts`/`useWaitForCoreFonts`), `useMotionProgress`.
2. **Sân khấu, Safe-Zone & Vật liệu Kính (`core-stage-surfaces`, 5):** `StageLayout`, `SafeAreaBox`, `GlassSurface`, `ShimmerSheen`, `TiltCard3D`.
3. **Văn bản Khoa học, Chữ Động & Số liệu (`core-typography`, 4):** `Latex` (`SvgLatex`, `colorizeLatex`), `EquationSweep`, `KineticText`, `AnimatedNumber`.
4. **Chuyển động Bộc lộ & Nhấn tại chỗ (`core-transitions`, 10):** `Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `MaskedRise`, `BlurFocusReveal`, `ArcMotion`, `FlipCard3D`, `PrismSplitReveal`, `EmphasisImpulse`.
5. **Điều phối Chuỗi, Morph & Vector SVG (`core-orchestration-svg`, 5):** `StaggerGroup`, `MotionChoreography` (`MotionBeat`), `MorphContainer`, `SvgMotionGroup`, `StrokeDraw`.
6. **Điều hướng Chú ý & Chú thích (`core-attention`, 4):** `SpotlightMask`, `HighlighterSweep`, `PulseWave` (`SvgPulseWave`), `LeaderCallout` (`SvgLeaderCallout`, `LeaderCalloutGroup`).
7. **Camera Không gian 2.5D & Thời gian (`core-camera-temporal`, 3):** `CameraRig` (`CameraContextProvider`), `DepthParallaxStack` (`ParallaxLayer`), `MotionBlurTrail`.
8. **Phông nền Sinh động & Khí quyển Khung (`core-backdrops`, 9):** `AuroraMeshBackdrop`, `DotGridBackdrop`, `ParticleField`, `BlueprintGridBackdrop`, `ContourWaveBackdrop`, `ConstellationBackdrop`, `BackdropStage`, `AtmosphericVignette`, `FilmGrainOverlay`.

## Cấu trúc thư mục hiện tại (Sau Đợt 2)

```text
src/libs/core/
├── package.json                          # Exports ".", "./kernel", "./runtime", "./timeline", "./stage", "./surfaces", "./typography", "./motion", "./effects", "./katex.css"
├── index.ts                              # Root barrel re-export toàn bộ public API (backward-compatible 100%)
├── katex.css                             # Explicit stylesheet entry (@lib/core/katex.css)
├── kernel/                               # [Tier 0] Pure TS & SVG ID utility
│   ├── tokens.ts                         # DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME, MotionTimingProps
│   ├── geometry.ts                       # Pure math/3D/physics/chemistry/statistics helpers
│   ├── colorUtils.ts                     # parseHexRgb, parseRgbColor, toRgba, lerpRgbColor, isBrightColor, WCAG contrast helpers
│   ├── useSvgId.ts                       # Selector-safe SVG <defs> ID hook
│   └── index.ts
├── runtime/                              # [Tier 1] Global Context Providers & Font Readiness
│   ├── ThemeContext.tsx                  # VideoThemeProvider, useVideoTheme
│   ├── SeedContext.tsx                   # SeedProvider, useDeterministicSeed
│   ├── RenderCapabilitiesContext.tsx     # RenderCapabilitiesProvider, useRenderCapabilities
│   ├── MathBackendContext.tsx            # MathBackendProvider, useMathBackend, KATEX_DOM_BACKEND, MathRenderBackend
│   ├── fonts.ts                          # waitForCoreFonts, getThemeFontSpecs, useWaitForCoreFonts (headless FOUT guard)
│   └── index.ts
├── timeline/                             # [Tier 1] Timeline Bridge & M1 Motion Kernel
│   ├── TimelineContext.tsx               # StaticFrameProvider, useSafeFrame, useSafeTime, useSafeVideoConfig, resolveTimingFrames
│   ├── motionMath.ts                     # Perceptual springs, analytical spring ODE + velocity, cubicBezier, RATE_FUNCTIONS
│   ├── remotionBridge.ts                 # Adapter cô lập truy cập remotion.Internals an toàn theo phiên bản
│   ├── useMotionProgress.ts              # Hook tiến độ thống nhất (*Frames/*Sec + springPreset/bounce + dual-phase exit + velocity)
│   └── index.ts
├── stage/                                # [Tier 2] Spatial Canvas & Safe-Zone Framing
│   ├── StageLayout.tsx                   # StageContext, STAGE_Z_LAYERS, useStageContext, showSafeGuides & AbsoluteFill wrapper
│   ├── SafeAreaBox.tsx                   # Container tự co đệm theo broadcast/social safeInsets từ StageContext
│   └── index.ts
├── surfaces/                             # [Tier 2] Material Containers & 2.5D Card Framing
│   ├── GlassSurface.tsx                  # Liquid Glass 5 elevation + viền 45° + contrast-safe fallback
│   ├── ShimmerSheen.tsx                  # Tia quét sáng Tier-1 GPU (loop / impulse, pauseRatio, reducedMotion safe)
│   ├── TiltCard3D.tsx                    # Thẻ nghiêng 2.5D v2 dùng GlassSurface + Fresnel sheen & rim light
│   └── index.ts
├── typography/                           # [Tier 2] Scientific Typesetting, Kinetic Text & Numeric Display
│   ├── Latex.tsx                         # Render công thức chuẩn LaTeX (<Latex>, <SvgLatex>, colorizeLatex, pure-SVG backend)
│   ├── EquationSweep.tsx                 # Tia quét sáng & bộc lộ vế công thức KaTeX (reveal, sweep-highlight, dual-wave)
│   ├── KineticText.tsx                   # Chữ chuyển động chuẩn dấu tiếng Việt (NFC + Intl.Segmenter, 5 preset)
│   ├── AnimatedNumber.tsx                # Đếm số tabular-nums, hỗ trợ <Latex /> và chế độ odometer cơ khí
│   └── index.ts
├── motion/                               # [Tier 3 & 4] Transitions, Impulse, SVG Motion & Timeline Choreography
│   ├── transitions/
│   │   ├── Fade.tsx                      # Hiệu ứng mờ dần vào/ra theo frame hoặc giây tương đối
│   │   ├── SpringSlide.tsx               # Trượt + nảy bằng spring(), tôn trọng reducedMotion
│   │   ├── ClipWipe.tsx                  # Quét hiện nội dung 8 hướng + featherPx
│   │   ├── ScalePop.tsx                  # Phóng to + mờ dần theo spring/easing + squashStretch
│   │   ├── MaskedRise.tsx                # Trồi khởi biên tập chống cắt dấu tiếng Việt + tiltDeg
│   │   ├── BlurFocusReveal.tsx           # Lấy nét quang học thích ứng RenderCapabilities.quality
│   │   ├── ArcMotion.tsx                 # Chuyển động quỹ đạo cong đều cung + autoOrient
│   │   ├── FlipCard3D.tsx                # Lật 3D 1 mặt (unfold) & 2 mặt (front/back 180°)
│   │   └── PrismSplitReveal.tsx          # Bộc lộ tán sắc sắc độ 2 kênh (screen/multiply) tự động ngắt khi settled
│   ├── EmphasisImpulse.tsx               # 7 xung lực nhấn tại chỗ dùng RATE_FUNCTIONS
│   ├── svg/
│   │   ├── SvgMotionGroup.tsx            # Wrapper <g> thuần SVG với ma trận dịch gốc tọa độ origin
│   │   └── StrokeDraw.tsx                # Vẽ nét SVG2 pathLength=1 (forward/reverse/center-out + DrawBorderThenFill)
│   ├── orchestration/
│   │   ├── StaggerGroup.tsx              # Điều phối cascade 1D/2D wave + lagRatio
│   │   ├── MorphContainer.tsx            # Biến hình hình học FLIP xác định đa trạng thái (kèm lerpRgbColor)
│   │   └── MotionChoreography.tsx        # Điều phối chuỗi nhịp chồng lấn không cần <Sequence>
│   └── index.ts
└── effects/                              # [Tier 3 & 4] Attention, Spatial Camera, Temporal, Backdrops & Atmosphere
    ├── opticsMath.ts                     # Pure math: elbow callout routing, 1D label de-overlap, parallax, Fresnel sheen, camera/shake
    ├── attention/
    │   ├── SpotlightMask.tsx             # Lớp phủ SVG <mask> soi sáng đa điểm
    │   ├── HighlighterSweep.tsx          # Bút dạ quang & nét vẽ tay SVG
    │   ├── PulseWave.tsx                 # Sóng xung kích đa hình dáng cho DOM & SVG
    │   └── LeaderCallout.tsx             # Nhãn dẫn tuyến DOM+SVG & LeaderCalloutGroup chống đè dọc
    ├── camera/
    │   ├── CameraContext.tsx             # CameraContextProvider & useCameraContext cầu nối với CameraRig
    │   ├── CameraRig.tsx                 # Dàn máy quay ảo đa keyframe pan/zoom/rotate + shake
    │   └── DepthParallaxStack.tsx        # Ngăn xếp thị sai đa tầng Z-depth + DoF theo quality + CameraContext
    ├── temporal/
    │   └── MotionBlurTrail.tsx           # Dư ảnh đa khung v2 (stepSec, activeEndFrame gating, chromatic tintMode)
    ├── backdrops/
    │   ├── backdropMath.ts               # Pure closed-form math (toroidal fields, Marching Squares, RK2 curl, horizon, quiet zones)
    │   ├── AuroraMeshBackdrop.tsx        # Nền cực quang v2 (orbs/ribbons/spotlight-wash, GPU translate3d, quietCenter)
    │   ├── DotGridBackdrop.tsx           # Lưới điểm v2 (GPU <mask> wave mode <12 nodes, dot/cross/plus/diamond/hex)
    │   ├── ParticleField.tsx             # Hệ hạt O(1) v2 (flow, depthStrata, seamlessLoop, edgeFadePx)
    │   ├── BlueprintGridBackdrop.tsx     # Lưới kỹ thuật 2 cấp, radar tọa độ cực & sàn phối cảnh 3D
    │   ├── ContourWaveBackdrop.tsx       # Đường đồng mức Marching Squares & sóng lụa giao thoa
    │   ├── ConstellationBackdrop.tsx     # Mạng nút tri thức & dải dòng chảy RK2 curl
    │   └── BackdropStage.tsx             # Trình lắp ghép 7 công thức nền STEM chuẩn WCAG cho cả 4 theme
    ├── atmosphere/
    │   ├── AtmosphericVignette.tsx       # Lớp tối/ấm rìa khung hình Tier-1 GPU thích ứng 4 theme
    │   └── FilmGrainOverlay.tsx          # Nhiễu phim v2 (256x256 tiled <pattern> cache, silver-halide/paper-fibers)
    └── index.ts
```

> **`geometry.ts`**: Cung cấp các hàm thuần `mapDomainToSvg(val, domain, range)`, `computePolylineLength(points)`, thống kê, giải ODE và phép chiếu 3D để `@lib/math`, `@lib/physics`, `@lib/chemistry` và `@lib/charts` dùng chung mà không import chéo lẫn nhau.

## Đặc tả từng Primitive & Effect (Gồm bổ sung P0 & P2)

### 1. `Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `StaggerGroup` (Nhóm Motion — Nâng cấp M1)
- **`Fade`**: Hỗ trợ `easing` (mặc định `'emphasizedDecelerate'`), `fromOpacity`/`toOpacity`, `blurPx` (giảm độ mờ đồng bộ `quality !== 'fast'`) và pha thoát bất đối xứng (`exit='auto'`).
- **`SpringSlide`**: Chỉ tác động `transform: translate3d(...)`, hỗ trợ `springPreset`/`bounce`, `fromOpacity`, quỹ đạo cong parabol `arcHeight` theo nguyên lý Disney Arcs và pha thoát `outFrames`/`exitX`/`exitY`.
- **`ClipWipe`**: Quét hiện mặc định `'editorialOut'` với 8 hướng (`ltr | rtl | ttb | btt | center-x | center-y | circle | diagonal`), `featherPx` làm mềm mép cắt và pha đóng `outFrames`.
- **`ScalePop`**: Kết hợp `scale(...)` + `opacity`, hỗ trợ `springPreset`/`bounce`, biến dạng `squashStretch` bảo toàn thể tích ($s_x s_y = s^2$) theo vận tốc giải tích $v(t)$, và pha Exit.
- **`StaggerGroup`**: Bọc `React.Children` theo bố cục `column | row | grid`, hỗ trợ `totalStagger*` + `lagRatio` (Manim `LaggedStart` chống tràn timeline), `distribution` (`linear | easeOut | easeIn`), thứ tự `forward | reverse | center-out | edges-in | grid-radial | seeded-random`, và 6 effect (`fade-slide | scale-pop | fade | clip-ltr | blur-fade | masked-rise`).

### 1b. `MaskedRise`, `BlurFocusReveal`, `ArcMotion`, `FlipCard3D`, `EmphasisImpulse`, `SvgMotionGroup`, `StrokeDraw` (Nhóm Motion — Bổ sung M2)
- **`MaskedRise`**: Tạo khung cắt `overflow: hidden` với `overflowPadding` mặc định `'0.16em'` (bảo toàn dấu tiếng Việt như `Ấ`, `Ệ`, `Ữ` và chân chữ `g`/`p`/`y`), kết hợp trượt theo 4 hướng, góc nghiêng biên tập `tiltDeg` và dual-phase exit.
- **`BlurFocusReveal`**: Nội suy đồng thời `blur` + `scale` + `translateY` + `opacity`; tự động tắt `blur` khi `quality === 'fast'` hoặc chuyển sang fade phẳng khi `reducedMotion === true`.
- **`ArcMotion`**: Di chuyển vật thể dọc đường cong Quadratic Bézier tham số hóa độ dài cung (`sampleArcLengthQuadraticBezier()`), hỗ trợ `autoOrient` xoay theo góc tiếp tuyến và `showGhostPath` dẫn hướng.
- **`FlipCard3D`**: Thẻ 3D có chiều sâu `perspectivePx` với 2 chế độ: mở gập 1 mặt (`fromAngleDeg`) hoặc lật 2 mặt `front` $\to$ `back` $180^\circ$ kèm `dynamicShading`; chuyển thành cross-fade phẳng khi `reducedMotion === true`.
- **`EmphasisImpulse`**: 7 kiểu xung lực đóng tại chỗ (`pop`, `shake-x`, `nod-y`, `wiggle`, `jello-squash` bảo toàn diện tích $s_x \cdot s_y = 1$, `heartbeat`, `float-ambient`) với hỗ trợ lặp `repeatEveryFrames`/`repeatEverySec` và viền nhấn tĩnh khi `reducedMotion === true`.
- **`SvgMotionGroup`**: Component `<g>` thuần SVG áp dụng biến đổi `translate → rotate → scale → translate(-origin)` chuẩn xác trong hệ tọa độ SVG mà không phụ thuộc CSS `transform-origin`.
- **`StrokeDraw`**: Hỗ trợ vẽ nét đường dẫn SVG (`<path>`, `<circle>`, `<polygon>`, `<rect>`, `<line>` hoặc render-prop) bằng `pathLength={1}` (tương thích SSR/Node 100%), 3 hướng (`forward | reverse | center-out`), `fillFadeRatio` tô màu sau khi vẽ nét, và ẩn hoàn toàn nét (`strokeOpacity = 0`) khi `progress <= 0.002`.

### 1c. `KineticText`, `AnimatedNumber`, `MorphContainer`, `MotionChoreography` (Nhóm Motion — Hoàn thiện M3)
- **`KineticText`**: Tách từ / cụm ký tự / dòng trên chuỗi chuẩn hóa `NFC` kết hợp `Intl.Segmenter` để không bao giờ xé rời dấu tiếng Việt (`Đ`, `ạ`, `ế`, `ệ`, `ư`, `ờ`), cung cấp 5 preset (`mask-up`, `blur-fade`, `spring-pop`, `wave-rise`, `typewriter`), `totalReveal*` + `lagRatio` chống tràn timeline và `aria-label` chuẩn WCAG.
- **`AnimatedNumber`**: Chống `NaN`, luôn gắn `fontVariantNumeric: 'tabular-nums'`, hỗ trợ chế độ `interpolate` (kể cả `formatLatex` qua `<Latex />`) và `odometer` cuộn trống từng chữ số (tự hạ cấp về `interpolate` khi `reducedMotion === true`), tự chốt giá trị `to` ở chế độ tĩnh không ghim frame.
- **`MorphContainer`**: Biến đổi hình học xác định qua chuỗi `states: MorphGeometryState[]` (`x`, `y`, `width`, `height`, `borderRadius`, `rotationDeg`, `scale`, `opacity`, `backgroundColor`, `borderColor` qua `lerpRgbColor`), hỗ trợ chuyển cảnh spring/easing và render-prop `(current) => ReactNode`.
- **`MotionChoreography` & `MotionBeat`**: Sắp xếp chuỗi nhịp chuyển động có chồng lấn (`defaultOverlapRatio`, `overlapRatio`, `gapFrames`/`gapSec`) thông qua `<StaticFrameProvider offsetFrames={...}>`, cho kết quả khớp tuyệt đối từng khung hình trên cả Remotion lẫn React tĩnh.

### 2. `useMotionProgress`, `motionMath`, `useSafeTime` & `RenderCapabilitiesProvider` (Nhóm Timeline & Ngữ cảnh Thực thi)
- **`motionMath.ts`**: Cung cấp `resolvePerceptualSpring({ durationSec, bounce })`, `evaluateAnalyticalSpring()` (trả về `{ value, velocity }` $O(1)$), `cubicBezier()`, 10 easing presets (`editorialOut`, `emphasizedDecelerate`, `emphasizedAccelerate`, `easeOutBack`, `anticipate`...) và 6 hàm tỷ lệ `RATE_FUNCTIONS` phi-đơn-điệu (`thereAndBack`, `thereAndBackWithPause`, `wiggle`, `runningStart`, `doubleSmooth`, `lingering`).
- **`remotionBridge.ts`**: Cô lập toàn bộ truy cập `remotion.Internals` khỏi `TimelineContext.tsx` và các component người dùng.
- **`useSafeTime()` & `resolveTimingFrames()`**: Trả về đồng thời `{ frame, seconds, fps, durationFrames, durationSec, isStatic, hasExplicitFrame }` và quy đổi thống nhất đơn vị giây (`delaySec`, `durationSec`) theo `fps` thực tế.
- **`RenderCapabilitiesProvider` & `useRenderCapabilities()`**: Điều phối tập trung `{ quality, reducedMotion, staticBehavior, environment }` (hỗ trợ override lồng nhau). Khi `reducedMotion === true`, các transition/impulse tự settle sạch và tắt dao động nền, rung lắc, motion blur ghost hoặc nhiễu hạt động.
- **`useMotionProgress()`**: Hợp nhất `useSafeFrame()`, `useSafeVideoConfig()`, `useVideoTheme()`, `useRenderCapabilities()`, perceptual springs (`springPreset`, `bounce`), dual-phase exit (`outFrames`/`totalFrames`/`exit='auto'`) và trả về `{ progress, inProgress, outProgress, velocity, phase, ... }`.

### 3. `SpotlightMask`, `HighlighterSweep`, `PulseWave`, `LeaderCallout`, `EquationSweep` (Nhóm Attention & Nhãn — Nâng cấp E1)
- **`SpotlightMask` v2**: Tạo ID `<mask>`/`<filter>`/`<radialGradient>` duy nhất bằng `useId()`, hỗ trợ **chiếu sáng đồng thời nhiều mục tiêu** (`group` hoặc cùng mốc `atFrame`/`atSec`), đường dẫn zero-blur bằng `<radialGradient>` (`blurMode: 'auto' | 'gradient' | 'filter'`), chuyển động `editorialOut`/`rateFunction` và nhãn `label` kèm theo từng vùng sáng.
- **`HighlighterSweep` v2**: Hỗ trợ 9 biến thể (`marker`, `underline`, `double-underline`, `circle`, `bracket`, `strikethrough`, `cross` triệt tiêu đại số, `box`, `underline-wave`) với nét cong deterministic từ `random(seed)` và dual-phase `exit` (`outFrames`/`totalFrames`).
- **`PulseWave` & `SvgPulseWave` v2**: Phát sóng xung kích với 4 hình học (`circle`, `rect`, `pill`, `crosshair`) ở chế độ `loop` hoặc `impulse` cho thẻ DOM lẫn `<CoordinatePlane>` / `<PhysicsStage>`.
- **`LeaderCallout`, `SvgLeaderCallout` & `LeaderCalloutGroup`**: Vẽ dây dẫn tuyến (`elbow-45`, `orthogonal`, `straight`) kèm lớp *halo* tách lưới, điểm neo (`dot`, `ring`, `arrow`, `crosshair`) và nhãn `<Latex />` / văn bản; `LeaderCalloutGroup` tự giãn khoảng cách dọc (`relaxVerticalCalloutPositions`) tránh chồng chữ.
- **`EquationSweep`**: Quét sáng & bộc lộ từng vế công thức KaTeX (`reveal`, `sweep-highlight`, `dual-wave`) bảo toàn tuyệt đối `trust: false`.

### 4. `AuroraMeshBackdrop v2`, `DotGridBackdrop v2`, `ParticleField v2`, `FilmGrainOverlay v2` & `backdropMath` (Nhóm Generative Backdrops — Giai đoạn B1)
- **`backdropMath.ts`**: Thư viện thuần toán không React (`evaluateToroidalHarmonicField`, `sampleHarmonicRibbonPath`, `sampleContourIsolines`, `traceAmbientFlowStreams`, `buildConstellationNetwork`, `projectHorizonFloorGrid`, `computeEdgeFadeOpacity`, `computeQuietZoneAttenuation`).
- **`AuroraMeshBackdrop v2`**: Quầng sáng GPU `translate3d` thuần (không đổi `left/top`), hỗ trợ `variant: 'orbs' | 'ribbons' | 'spotlight-wash'`, `angleDeg`, `quietCenter` làm dịu tâm, và 5 stop gradient hiệu chỉnh độ chói tự động cho mọi theme.
- **`DotGridBackdrop v2`**: Chế độ `pattern`, `ripple`, `radar` và `wave-mask` với động cơ GPU `<mask>` giữ số node SVG cực nhỏ ($\le 12$), thêm hình dạng `plus | diamond | hex`, `edgeFadePct` và `quietCenter`.
- **`ParticleField v2`**: 5 preset (`dust`, `sparks`, `confetti`, `electrons`, `flow`), hình dạng `circle | rect | streak | star | hexagon`, phân tầng `depthStrata: 1..3`, chống lóe rìa `edgeFadePx`, tránh đè chữ `avoidCenterPct` và `seamlessLoop` khép kín theo `durationInFrames`.
- **`FilmGrainOverlay v2`**: Lớp texture `<feTurbulence>` bổ sung `variant: 'silver-halide' | 'paper-fibers'`, chế độ cache gạch `tiled` ($256\times 256$ mặc định ở `balanced`) và `blendMode` thích ứng nền tối/giấy.
- **`BlueprintGridBackdrop` (`Giai đoạn B2`)**: 3 biến thể `'graph-paper'` (2 `<pattern>` lồng nhau $< 15$ node + crosshairs), `'polar'` (đồng tâm + radar sweep), và `'horizon-3d'` (sàn phối cảnh chân trời tự điều chỉnh theo `StageContext`), đóng băng sạch dưới `reducedMotion`.
- **`ContourWaveBackdrop` (`Giai đoạn B2`)**: 2 biến thể `'topographic'` (Marching Squares qua `sampleContourIsolines`) và `'silks'` (sóng lụa `sampleHarmonicRibbonPath` + `lerpRgbColor`), khép kín chu kỳ $2\pi$ và hỗ trợ `quietCenter`.
- **`ConstellationBackdrop` (`Giai đoạn B3`)**: 2 biến thể `'network'` (nút kết nối động theo ngưỡng `connectRadiusPx`, giới hạn theo `quality`) và `'flow-streams'` (dòng chảy RK2 curl + xung sáng xác định), tự đóng băng dưới `reducedMotion`.
- **`BackdropStage` (`Giai đoạn B3`)**: Trình điều phối 7 công thức nền (`studio-aurora`, `engineering-blueprint`, `academic-notebook`, `quantum-mesh`, `topographic-zen`, `cyber-constellation`, `horizon-stage`) tích hợp `AtmosphericVignette`, `FilmGrainOverlay` và cân bằng tương phản `quietCenter` trên cả 4 theme.

### 5. `GlassSurface`, `ShimmerSheen`, `TiltCard3D v2`, `DepthParallaxStack`, `CameraRig`, `PrismSplitReveal`, `AtmosphericVignette` & `MotionBlurTrail v2` (Nhóm Depth & Temporal — Hoàn thiện E2/E3)
- **`GlassSurface`**: Thẻ vật liệu kính mờ Liquid Glass với 5 mức `elevation` (`flat | sm | md | lg | floating`) lấy từ `theme.effects.elevationShadows`, viền nổi $45^\circ$ (`rimLight`), hạt kính `frostNoiseOpacity` ở `quality="high"`, tùy chọn `sheen` (`ShimmerSheen`) và tự chuyển sang `glassFallbackBg` giữ chuẩn WCAG khi `quality="fast"`.
- **`ShimmerSheen`**: Lớp lướt sáng chéo `angleDeg` chuẩn Tier-1 GPU (`loop` hoặc `impulse`), có `pauseRatio` nghỉ giữa chu kỳ và tự tắt khi `reducedMotion === true`.
- **`TiltCard3D` v2**: Thẻ 2.5D (`perspective`, `rotateX`, `rotateY`) tích hợp `GlassSurface`, bóng đổ theme và hiệu ứng Fresnel (`computeFresnelSheenParams`) cập nhật vị trí điểm sáng & độ sắc nét viền theo góc nghiêng.
- **`DepthParallaxStack` & `ParallaxLayer`**: Sắp xếp các lớp theo cao độ `z` âm/dương (`preserveSize`, `atmosphericFade`, `driftPx`, `focusZ` / `dofBlurMaxPx` và liên kết `CameraContext`), khóa tĩnh an toàn dưới `reducedMotion`.
- **`CameraRig`**: Điều khiển góc quay toàn cảnh (`keyframes` hỗ trợ `px`/`percent`, `zoom`, `rotationDeg`, `tiltXDeg`/`tiltYDeg`), xung chấn tắt dần (`shakes` với vector `direction`), đồng bộ ngược vào `DepthParallaxStack` và triệt tiêu rung/xoay dưới `reducedMotion`.
- **`PrismSplitReveal`**: Tán sắc quang học 2 kênh (`theme.effects.prismColors`) hội tụ bằng lò xo `snappy`, giải phóng 100% node phụ sau khi settled và hạ cấp thành fade an toàn dưới `reducedMotion`.
- **`AtmosphericVignette`**: Viền khí quyển `radial-gradient` tâm hội tụ linh hoạt `focusCenter` + ánh sáng góc `cornerGlowColor` tương thích mượt cả nền tối lẫn nền giấy học thuật.
- **`MotionBlurTrail` v2**: Nhân bản các khung hình quá khứ `currentFrame - k * step` qua `<StaticFrameProvider>` lồng nhau kèm `stepSec`, cửa sổ `activeStart*`/`activeEnd*` tự ngắt nhân bản khi hết chuyển động, và `tintMode` (`neutral | chromatic | accent`).

### 6. `StageLayout`, `useStageContext`, `SafeAreaBox` & `SeedProvider` (`Giai đoạn F2`)
- **`StageLayout` & `useStageContext()`**: Cung cấp ngữ cảnh kích thước, `orientation` (`landscape | portrait | square`), `scaleFrom1080p`, chuẩn tầng `STAGE_Z_LAYERS`, và `safeInsets` cho `'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'` kèm `showSafeGuides`.
- **`SafeAreaBox`**: Bọc nội dung tiền cảnh để tránh mép cắt TV/giao diện Shorts/TikTok/Reels.
- **`SeedProvider` & `useDeterministicSeed()`**: Phân tách seed tự động theo phân cấp cây React khi nhiều `ParticleField`, `AuroraMeshBackdrop`, `FilmGrainOverlay`, hoặc `HighlighterSweep` dùng chung trang.

### 7. `MathBackendProvider`, `colorizeLatex`, `waitForCoreFonts` & Sub-Timeline (`Giai đoạn F3`)
- **`colorizeLatex(latex, tokenColors, theme)` & `colorMap`**: Tô màu từng hạng tử trong công thức đồng bộ với `theme.colors.seriesPalette` qua `\textcolor` (an toàn `trust: false`).
- **`MathBackendProvider` & `MathRenderBackend`**: Giao diện trừu tượng mặc định dùng `KATEX_DOM_BACKEND` và hỗ trợ backend vector thuần (`supportsPureSvg: true`) giúp `<SvgLatex>` xuất SVG không cần `<foreignObject>`.
- **`waitForCoreFonts()` & `useWaitForCoreFonts()`**: Đảm bảo sẵn sàng font KaTeX + tiếng Việt trên Linux headless / Lambda để không xảy ra FOUT ở frame đầu tiên.
- **`StaticFrameProvider` Sub-Timeline (`offsetFrames`, `playbackRate`, `loopFrames`)**: Hỗ trợ dịch thời gian, tua chậm/nhanh và lặp vòng cục bộ trong cả React tĩnh lẫn Remotion `<Player>`.


