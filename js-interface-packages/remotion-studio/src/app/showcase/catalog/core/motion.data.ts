import type {RawShowcaseItem} from '../../types';

const demos = () => import('./motion.demos');

export const CORE_MOTION_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-fade',
    order: 30,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'Fade',
    filePath: 'src/lib/core/motion/transitions/Fade.tsx',
    summary: 'Asymmetric opacity transition with configurable M3/Keynote easing, fromOpacity/toOpacity partial dimming, optional optical blurPx, and dual-phase exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.FadeDemo),
    usageCode: `import {Fade} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <Fade inFrames={22} outFrames={14} totalFrames={90} easing="editorialOut" blurPx={8}>
      <h1 style={{fontSize: 72, margin: 0}}>Editorial Fade + Blur</h1>
    </Fade>
  </VideoStageLayout>
);`,
    props: [
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Element to fade.'},
      {name: 'inFrames / inSec', type: 'number', defaultValue: '15 frames', description: 'Entrance fade duration in frames or FPS-independent seconds.'},
      {name: 'fromOpacity / toOpacity', type: 'number', defaultValue: '0 / 1', description: 'Initial and settled opacity bounds (useful for partial dimming).'},
      {name: 'easing / exitEasing', type: 'EasingPreset', defaultValue: "'emphasizedDecelerate' / 'emphasizedAccelerate'", description: 'Material 3 / Keynote easing presets for entrance and exit.'},
      {name: 'blurPx', type: 'number', defaultValue: '0', description: 'Optional optical blur fading to 0px (auto-disabled under quality="fast" or reducedMotion).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: '0', description: 'Exit timing or automatic 0.7x asymmetric exit via theme.motion.exitSpeedMultiplier.'},
    ],
  },
  {
    id: 'core-spring-slide',
    order: 40,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SpringSlide',
    filePath: 'src/lib/core/motion/transitions/SpringSlide.tsx',
    summary: 'GPU-composited translate3d spring entrance & exit with perceptual springPreset/bounce, integrated fromOpacity, and Disney parabolic arcHeight.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.SpringSlideDemo),
    usageCode: `import {SpringSlide} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <SpringSlide fromX={-140} fromY={24} arcHeight={-48} springPreset="bouncy" fromOpacity={0} totalFrames={90} exit="auto">
      <div style={{fontSize: 64, fontWeight: 700}}>Spring Arc Motion</div>
    </SpringSlide>
  </VideoStageLayout>
);`,
    props: [
      {name: 'fromX / fromY', type: 'number', defaultValue: '0 / 24', description: 'Initial translation offset in pixels.'},
      {name: 'springPreset', type: "'spatial' | 'effects' | 'snappy' | 'gentle' | 'bouncy' | 'editorial'", defaultValue: 'theme.motion.springs.spatial', description: 'Semantic spring personality from the active VideoTheme.'},
      {name: 'bounce', type: 'number', defaultValue: 'undefined', description: 'Perceptual rebound [-0.95, 0.95] (0 = critically damped zero overshoot).'},
      {name: 'fromOpacity', type: 'number', defaultValue: 'undefined', description: 'Optional paired opacity entrance/exit so <Fade> nesting is unnecessary.'},
      {name: 'arcHeight', type: 'number', defaultValue: '0', description: 'Parabolic vertical arc deflection (px) during travel (returns to 0 when settled).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit slide back toward exitX/exitY (defaults to fromX/fromY).'},
    ],
  },
  {
    id: 'core-clip-wipe',
    order: 50,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ClipWipe',
    filePath: 'src/lib/core/motion/transitions/ClipWipe.tsx',
    summary: 'Directional & radial CSS clip-path wipe supporting editorialOut easing, symmetrical center/circle/diagonal wipes, soft featherPx edge, and exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.ClipWipeDemo),
    usageCode: `import {ClipWipe} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ClipWipe direction="center-x" durationFrames={32} easing="editorialOut">
      <div style={{fontSize: 48, fontWeight: 700}}>Symmetrical Center Wipe</div>
    </ClipWipe>
  </VideoStageLayout>
);`,
    props: [
      {name: 'direction', type: "'ltr' | 'rtl' | 'ttb' | 'btt' | 'center-x' | 'center-y' | 'circle' | 'diagonal'", defaultValue: "'ltr'", description: 'Reveal sweep geometry.'},
      {name: 'easing', type: 'EasingPreset', defaultValue: "'editorialOut'", description: 'Easing curve driving the wipe progress.'},
      {name: 'featherPx', type: 'number', defaultValue: '0', description: 'Optional soft leading gradient mask edge (px) on linear directions.'},
      {name: 'durationFrames / durationSec', type: 'number', defaultValue: '30 frames', description: 'Sweep duration in frames or seconds.'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit close-wipe lifecycle.'},
    ],
  },
  {
    id: 'core-scale-pop',
    order: 130,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ScalePop',
    filePath: 'src/lib/core/motion/transitions/ScalePop.tsx',
    summary: 'GPU-composited scale & opacity pop with perceptual springPreset/bounce, area-preserving velocity squashStretch, and dual-phase exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.ScalePopDemo),
    usageCode: `import {ScalePop} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ScalePop fromScale={0.72} springPreset="bouncy" squashStretch={0.14} totalFrames={90} exit="auto">
      <div style={{padding: 32, borderRadius: 16}}>Spring Pop + Squash & Stretch</div>
    </ScalePop>
  </VideoStageLayout>
);`,
    props: [
      {name: 'fromScale / toScale', type: 'number', defaultValue: '0.84 / 1', description: 'Initial and settled CSS scale multiplier.'},
      {name: 'springPreset / bounce', type: 'SpringPresetName / number', defaultValue: 'undefined', description: 'Perceptual spring preset or bounce [-0.95, 0.95] (0 = critically damped).'},
      {name: 'squashStretch', type: 'number', defaultValue: '0', description: 'Area-preserving deformation intensity (0..0.25) driven by analytical velocity dp/dt.'},
      {name: 'easing', type: 'EasingPreset', defaultValue: "'spring'", description: 'Spring or cubic/bezier easing preset.'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit scale-down envelope.'},
    ],
  },
  {
    id: 'core-stagger-group',
    order: 140,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StaggerGroup',
    filePath: 'src/lib/core/motion/orchestration/StaggerGroup.tsx',
    summary: 'Rhythmic 1D/2D cascade orchestrator supporting bounded totalStagger* + Manim lagRatio, easeOut/easeIn distributions, 2D grid-radial waves, and 5 effects.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.StaggerGroupDemo),
    usageCode: `import {StaggerGroup} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={80}>
    <StaggerGroup
      layout="grid"
      columns={3}
      effect="scale-pop"
      order="grid-radial"
      distribution="easeOut"
      totalStaggerFrames={45}
      lagRatio={0.25}
      springPreset="snappy"
    >
      <div>Item A</div>
      <div>Item B</div>
      <div>Item C</div>
    </StaggerGroup>
  </VideoStageLayout>
);`,
    props: [
      {name: 'staggerFrames / totalStaggerFrames', type: 'number', defaultValue: '8 / undefined', description: 'Fixed per-item delay or bounded Manim LaggedStart total duration window.'},
      {name: 'lagRatio / distribution', type: "number / 'linear' | 'easeOut' | 'easeIn'", defaultValue: "0.25 / 'linear'", description: 'Controls overlap inside totalStaggerFrames and non-linear delay spacing.'},
      {name: 'effect', type: "'fade-slide' | 'scale-pop' | 'fade' | 'clip-ltr' | 'blur-fade'", defaultValue: "'fade-slide'", description: 'Entrance primitive applied to each child.'},
      {name: 'order', type: "'forward' | 'reverse' | 'center-out' | 'edges-in' | 'grid-radial' | 'seeded-random'", defaultValue: "'forward'", description: '1D, 2D Euclidean wave, or deterministic seeded-random cascade order.'},
      {name: 'gridOrigin', type: "[number, number] | 'center' | 'top-left'", defaultValue: "'center'", description: 'Wave epicenter cell when order="grid-radial".'},
    ],
  },
  {
    id: 'core-masked-rise',
    order: 150,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MaskedRise',
    filePath: 'src/lib/core/motion/transitions/MaskedRise.tsx',
    summary: 'Editorial mask-window text/block reveal with Vietnamese diacritic-safe overflowPadding, micro tiltDeg, 4 directions, and dual-phase exit.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.MaskedRiseDemo),
    usageCode: `import {MaskedRise} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={88}>
    <MaskedRise direction="up" tiltDeg={2.0} overflowPadding="0.18em" durationFrames={26} totalFrames={105} exit="auto">
      <h1 style={{fontSize: 64}}>Đạo hàm & Tích phân xác định</h1>
    </MaskedRise>
  </VideoStageLayout>
);`,
    props: [
      {name: 'direction', type: "'up' | 'down' | 'left' | 'right'", defaultValue: "'up'", description: 'Direction the element enters from behind the overflow mask.'},
      {name: 'distancePct', type: 'number', defaultValue: '108', description: 'Starting translation percentage outside the mask clip.'},
      {name: 'tiltDeg', type: 'number', defaultValue: '0', description: 'Subtle editorial rotation angle that resolves smoothly to 0°.'},
      {name: 'overflowPadding', type: 'string | number', defaultValue: "'0.16em'", description: 'Compensated padding preventing clipping of Vietnamese diacritics and descenders.'},
      {name: 'easing / exit', type: "EasingPreset / 'auto' | 'none'", defaultValue: "'editorialOut' / 'none'", description: 'Entrance curve and optional automatic 0.7x exit.'},
    ],
  },
  {
    id: 'core-blur-focus-reveal',
    order: 160,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'BlurFocusReveal',
    filePath: 'src/lib/core/motion/transitions/BlurFocusReveal.tsx',
    summary: 'Optical depth-of-field reveal interpolating blur, scale, vertical offset, and opacity with automatic degradation under quality="fast" or reducedMotion.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.BlurFocusRevealDemo),
    usageCode: `import {BlurFocusReveal} from '@lib/core';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={26} totalFrames={105} exit="auto">
      <Latex latex="\\\\int_a^b f'(x)\\\\,dx = f(b) - f(a)" displayMode fontSize={54} />
    </BlurFocusReveal>
  </VideoStageLayout>
);`,
    props: [
      {name: 'fromBlurPx', type: 'number', defaultValue: '12', description: 'Initial Gaussian blur radius in pixels (disabled under quality="fast").'},
      {name: 'fromScale', type: 'number', defaultValue: '0.96', description: 'Initial optical scale (<1 grows into focus; >1 settles down into focus).'},
      {name: 'fromY', type: 'number', defaultValue: '8', description: 'Initial vertical offset in pixels.'},
      {name: 'quality', type: "'fast' | 'balanced' | 'high'", defaultValue: 'from context', description: 'Overrides RenderCapabilities quality tier.'},
    ],
  },
  {
    id: 'core-arc-motion',
    order: 170,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ArcMotion',
    filePath: 'src/lib/core/motion/transitions/ArcMotion.tsx',
    summary: 'Arc-length parameterized quadratic Bezier trajectory following Disney Arcs with tangent autoOrient and optional ghost guide path.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.ArcMotionDemo),
    usageCode: `import {ArcMotion} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div style={{position: 'relative', width: 1200, height: 600}}>
      <ArcMotion from={{x: 150, y: 460}} to={{x: 1050, y: 180}} curvature={0.32} autoOrient showGhostPath>
        <div>→</div>
      </ArcMotion>
    </div>
  </VideoStageLayout>
);`,
    props: [
      {name: 'from / to', type: 'Point2D ({x, y})', defaultValue: 'required', description: 'Start and target pixel coordinates inside the positioned parent.'},
      {name: 'curvature / controlPoint', type: 'number / Point2D', defaultValue: '0.28 / undefined', description: 'Perpendicular sagitta curvature (-1..1) or explicit Bezier control point.'},
      {name: 'autoOrient / orientOffsetDeg', type: 'boolean / number', defaultValue: 'false / 0', description: 'Automatically rotates the child along the instantaneous arc tangent.'},
      {name: 'showGhostPath', type: 'boolean', defaultValue: 'false', description: 'Renders a dashed SVG trajectory path behind the moving element.'},
    ],
  },
  {
    id: 'core-flip-card-3d',
    order: 180,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'FlipCard3D',
    filePath: 'src/lib/core/motion/transitions/FlipCard3D.tsx',
    summary: '3D perspective card supporting single-face unfold reveals and two-face 180-degree front/back flips with edge shading and reducedMotion cross-fade.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.FlipCard3DDemo),
    usageCode: `import {FlipCard3D} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <FlipCard3D
      delayFrames={28}
      durationFrames={32}
      style={{width: 520, height: 320}}
      front={<div>Question: d/dx(x^3)</div>}
      back={<div>Answer: 3x^2</div>}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'front / back', type: 'ReactNode / ReactNode?', defaultValue: 'required / undefined', description: 'Front face and optional back face (enables 180° flip when back is passed).'},
      {name: 'axis / direction', type: "'y' | 'x' / 1 | -1", defaultValue: "'y' / 1", description: '3D rotation axis and sign.'},
      {name: 'fromAngleDeg / perspectivePx', type: 'number / number', defaultValue: '-78 / 1200', description: 'Starting fold angle in single-face unfold mode and CSS perspective depth.'},
      {name: 'dynamicShading', type: 'boolean', defaultValue: 'true', description: 'Subtle brightness dip near 90° edge-on rotation for depth.'},
    ],
  },
  {
    id: 'core-emphasis-impulse',
    order: 190,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'EmphasisImpulse',
    filePath: 'src/lib/core/motion/EmphasisImpulse.tsx',
    summary: '7 seek-safe Manim-inspired in-place micro-impulses (pop, shake-x, nod-y, wiggle, jello-squash, heartbeat, float-ambient) with repeat support.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.EmphasisImpulseDemo),
    usageCode: `import {EmphasisImpulse} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <EmphasisImpulse type="wiggle" atFrame={15} durationFrames={24} repeatEveryFrames={75} intensity={1.1}>
      <div style={{padding: 24}}>Check Boundary Condition!</div>
    </EmphasisImpulse>
  </VideoStageLayout>
);`,
    props: [
      {name: 'type', type: "'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient'", defaultValue: "'pop'", description: 'Closed-form emphasis profile.'},
      {name: 'atFrame / atSec', type: 'number', defaultValue: '0', description: 'Trigger timestamp for the impulse.'},
      {name: 'durationFrames / repeatEveryFrames', type: 'number', defaultValue: '24 / 0', description: 'Impulse duration and optional periodic cycle interval.'},
      {name: 'intensity', type: 'number', defaultValue: '1', description: 'Normalized amplitude factor in [0, 2].'},
    ],
  },
  {
    id: 'core-svg-motion-group',
    order: 200,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SvgMotionGroup',
    filePath: 'src/lib/core/motion/svg/SvgMotionGroup.tsx',
    summary: 'Pure SVG <g> motion primitive computing matrix-ordered user-space origin transforms without CSS transform-origin browser discrepancies.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.SvgMotionGroupDemo),
    usageCode: `import {SvgMotionGroup} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <svg viewBox="0 0 800 450" style={{width: '100%', height: 'auto'}}>
      <SvgMotionGroup origin={[400, 225]} fromScale={0.5} fromRotateDeg={-35} springPreset="bouncy">
        <circle cx={400} cy={225} r={80} fill="none" stroke="#38bdf8" strokeWidth={4} />
      </SvgMotionGroup>
    </svg>
  </VideoStageLayout>
);`,
    props: [
      {name: 'origin', type: '[number, number]', defaultValue: '[0, 0]', description: 'User-space SVG anchor [ox, oy] for scale & rotation.'},
      {name: 'fromX / fromY / fromScale / fromRotateDeg', type: 'number', defaultValue: '0 / 0 / 1 / 0', description: 'Initial SVG coordinate offsets, scale, and angle.'},
      {name: 'squashStretch', type: 'number', defaultValue: '0', description: 'Area-preserving velocity deformation in [0, 0.25].'},
      {name: 'springPreset / outFrames / exit', type: "SpringPresetName / number / 'auto' | 'none'", defaultValue: "'none'", description: 'Perceptual springs and dual-phase SVG exit.'},
    ],
  },
  {
    id: 'core-stroke-draw',
    order: 210,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StrokeDraw',
    filePath: 'src/lib/core/motion/svg/StrokeDraw.tsx',
    summary: 'SSR-safe SVG2 pathLength=1 stroke reveal supporting forward, reverse, center-out drawing, DrawBorderThenFill fillFadeRatio, and round-cap dot suppression.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.StrokeDrawDemo),
    usageCode: `import {StrokeDraw} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <svg viewBox="0 0 800 450" style={{width: '100%', height: 'auto'}}>
      <StrokeDraw direction="center-out" durationFrames={36} fillFadeRatio={0.3} targetFillOpacity={0.25}>
        <polygon points="400,90 540,330 260,330" fill="#38bdf8" stroke="#38bdf8" strokeWidth={5} />
      </StrokeDraw>
    </svg>
  </VideoStageLayout>
);`,
    props: [
      {name: 'direction', type: "'forward' | 'reverse' | 'center-out'", defaultValue: "'forward'", description: 'Path stroke progression direction.'},
      {name: 'fillFadeRatio', type: 'number', defaultValue: '0', description: 'Tail fraction [0, 0.85] reserved for fading in fill after stroke finishes (Manim DrawBorderThenFill).'},
      {name: 'targetFillOpacity / targetStrokeOpacity', type: 'number', defaultValue: '1 / 1', description: 'Settled fill and stroke opacities.'},
      {name: 'children', type: 'ReactElement | ((props: StrokeDrawRenderProps) => ReactNode)', defaultValue: 'required', description: 'Direct SVG shape element or render-prop callback.'},
    ],
  },
  {
    id: 'core-morph-container',
    order: 330,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MorphContainer',
    filePath: 'src/lib/core/motion/orchestration/MorphContainer.tsx',
    summary: 'Deterministic Keynote Magic Move / FLIP geometric container interpolating position, size, radius, rotation, opacity, and RGB colors across keyframed states.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.MorphContainerDemo),
    usageCode: `import {MorphContainer} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div style={{position: 'relative', width: 1200, height: 600}}>
      <MorphContainer
        transitionFrames={26}
        states={[
          {atFrame: 0, x: 60, y: 60, width: 280, height: 96, borderRadius: 16},
          {atFrame: 40, x: 260, y: 140, width: 680, height: 320, borderRadius: 28},
        ]}
      >
        {(curr) => <div style={{padding: 24}}>Width: {Math.round(curr.width)}px</div>}
      </MorphContainer>
    </div>
  </VideoStageLayout>
);`,
    props: [
      {name: 'states', type: 'MorphGeometryState[]', defaultValue: 'required', description: 'Array of keyframed geometry/color states {atFrame, x, y, width, height, borderRadius, backgroundColor, borderColor}.'},
      {name: 'transitionFrames / transitionSec', type: 'number', defaultValue: 'undefined', description: 'Optional transition duration inside each state segment, holding smoothly afterwards.'},
      {name: 'springPreset / bounce / easing', type: 'SpringPresetName / number / EasingPreset', defaultValue: "'editorialOut'", description: 'Perceptual spring or cubic-bezier curve between states.'},
      {name: 'children', type: 'ReactNode | ((curr: MorphContainerCurrentState) => ReactNode)', defaultValue: 'required', description: 'Static children or adaptive render-prop.'},
    ],
  },
  {
    id: 'core-motion-choreography',
    order: 340,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MotionChoreography',
    filePath: 'src/lib/core/motion/orchestration/MotionChoreography.tsx',
    summary: 'Declarative overlapping beat orchestrator powered by StaticFrameProvider sub-timelines—zero manual delay math, identical frame timing in Remotion & Static React, responsive 16:9 / 9:16.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.MotionChoreographyDemo),
    usageCode: `import {BlurFocusReveal, MotionBeat, MotionChoreography} from '@lib/core';
import {KineticText} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={72}>
    <MotionChoreography defaultOverlapRatio={0.3} gap={24}>
      <MotionBeat durationSec={0.8}>
        <KineticText text="Định lý Cơ bản của Giải tích" preset="mask-up" />
      </MotionBeat>
      <MotionBeat durationSec={0.9}>
        <BlurFocusReveal>
          <div>f(b) - f(a)</div>
        </BlurFocusReveal>
      </MotionBeat>
    </MotionChoreography>
  </VideoStageLayout>
);`,
    props: [
      {name: 'defaultOverlapRatio', type: 'number', defaultValue: '0', description: 'Default fraction [0, 0.95] of each MotionBeat overlapped by the following beat.'},
      {name: 'delayFrames / defaultGapFrames', type: 'number', defaultValue: '0 / 0', description: 'Initial offset and default gap between beats (also accepts *Sec variants).'},
      {name: 'layout / gap', type: "'column' | 'row' | 'stack' | 'contents' / number", defaultValue: "'column' / 20", description: 'Beat container layout arrangement.'},
      {name: 'beforeStart', type: "'hidden' | 'unmount' | 'visible'", defaultValue: "'hidden'", description: 'Visibility strategy before a beat reaches its computed startFrame.'},
    ],
  },
  {
    id: 'core-prism-split-reveal',
    order: 540,
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'PrismSplitReveal',
    filePath: 'src/lib/core/motion/transitions/PrismSplitReveal.tsx',
    summary: 'Tier-1 GPU chromatic dispersion entrance converging two theme-calibrated prism color channels into crisp zero-overhead content upon settle.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.PrismSplitRevealDemo),
    usageCode: `import {PrismSplitReveal} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <PrismSplitReveal spreadPx={24} durationFrames={26}>
      <h1>Chromatic Optical Reveal</h1>
    </PrismSplitReveal>
  </VideoStageLayout>
);`,
    props: [
      {name: 'spreadPx', type: 'number', defaultValue: '22', description: 'Maximum horizontal chromatic split distance at t=0.'},
      {name: 'prismColors', type: '[string, string]', defaultValue: 'theme.effects.prismColors', description: 'Two dispersion channel tints.'},
      {name: 'springPreset / easing', type: "SpringPresetName / EasingPreset", defaultValue: "'snappy' / 'spring'", description: 'Perceptual spring preset or custom easing driving convergence.'},
      {name: 'ghostOpacity', type: 'number', defaultValue: '0.72', description: 'Peak ghost channel opacity mid-transition.'},
    ],
  },
];
