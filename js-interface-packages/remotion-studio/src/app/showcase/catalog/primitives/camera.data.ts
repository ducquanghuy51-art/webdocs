import type {RawShowcaseItem} from '../../types';

const demos = () => import('./camera.demos');

export const PRIMITIVES_CAMERA_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-depth-parallax-stack',
    order: 510,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoDepthParallaxStack',
    filePath: 'src/lib/primitives/effects/camera/VideoDepthParallaxStack.tsx',
    summary: 'Multi-plane 2.5D Z-depth parallax stack preserving rest scale (preserveSize), optical DoF blur capped by quality tier, and seamless CameraContext coupling.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoDepthParallaxStackDemo),
    usageCode: `import {VideoDepthParallaxStack, ParallaxLayer} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoDepthParallaxStack driftPx={{x: 40, y: 20}} focusZ={0} dofBlurMaxPx={3}>
      <ParallaxLayer z={-400} atmosphericFade={0.25}><div>Background</div></ParallaxLayer>
      <ParallaxLayer z={0}><div>Focal Subject</div></ParallaxLayer>
      <ParallaxLayer z={180}><div>Foreground Badge</div></ParallaxLayer>
    </VideoDepthParallaxStack>
  </VideoStageLayout>
);`,
    props: [
      {name: 'perspectivePx', type: 'number', defaultValue: '1200', description: 'Focal distance used to scale f/(f-z) parallax gain.'},
      {name: 'driftPx', type: '{x: number; y: number}', defaultValue: 'undefined', description: 'Deterministic ambient camera drift amplitude.'},
      {name: 'focusZ', type: 'number', defaultValue: '0', description: 'Sharp focal Z-plane for optional DoF blur.'},
      {name: 'dofBlurMaxPx', type: 'number', defaultValue: '0', description: 'Max DoF blur (capped at 3px in balanced, 0 in fast).'},
    ],
  },
  {
    id: 'core-camera-rig',
    order: 530,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoCameraRig',
    filePath: 'src/lib/primitives/effects/camera/VideoCameraRig.tsx',
    summary: 'Deterministic 2D/2.5D virtual camera orchestrating smooth keyframe pan/zoom/rotation, damped directional shakes, automatic VideoDepthParallaxStack coupling, and vestibular-safe reducedMotion cuts.',
    durationInFrames: 165,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoCameraRigDemo),
    usageCode: `import {VideoCameraRig} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={0}>
    <VideoCameraRig
      unit="percent"
      keyframes={[
        {atSec: 0, x: 50, y: 50, zoom: 1},
        {atSec: 1.5, x: 75, y: 30, zoom: 2},
      ]}
      shakes={[{atSec: 1.5, durationSec: 0.35, amplitudePx: 8, direction: [1, 0]}]}
    >
      <div>STEM Diagram Content</div>
    </VideoCameraRig>
  </VideoStageLayout>
);`,
    props: [
      {name: 'keyframes', type: 'CameraKeyframe[]', defaultValue: 'required', description: 'Sorted timeline keyframes with atSec/atFrame, x/y, zoom, rotationDeg, tilt.'},
      {name: 'unit', type: "'px' | 'percent'", defaultValue: "'percent'", description: 'Coordinate unit for focus points x and y.'},
      {name: 'shakes', type: 'CameraShakeEvent[]', defaultValue: 'undefined', description: 'Deterministic damped impact vibrations (disabled under reducedMotion).'},
      {name: 'defaultEasing', type: 'NonSpringEasingPreset', defaultValue: "'editorialOut'", description: 'Default interpolation curve between camera keyframes.'},
    ],
  },
  {
    id: 'core-motion-blur-trail',
    order: 550,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoMotionBlurTrail',
    filePath: 'src/lib/primitives/effects/temporal/VideoMotionBlurTrail.tsx',
    summary: 'Temporal strobe echo trail v2 with stepSec timing, activeStart/activeEnd ghost gating, and neutral/chromatic/accent tint modes.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoMotionBlurTrailDemo),
    usageCode: `import {SpringSlide} from '@lib/core';
import {VideoMotionBlurTrail} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoMotionBlurTrail ghostCount={4} stepFrames={2} tintMode="chromatic" activeEndFrame={30}>
      <SpringSlide fromX={-240} fromY={0}>
        <div>Strobe Motion Trail</div>
      </SpringSlide>
    </VideoMotionBlurTrail>
  </VideoStageLayout>
);`,
    props: [
      {name: 'ghostCount', type: 'number', defaultValue: '4', description: 'Number of trailing historical frames (capped by quality tier).'},
      {name: 'stepFrames / stepSec', type: 'number', defaultValue: '2', description: 'Interval between trailing historical ghosts in frames or seconds.'},
      {name: 'activeStartFrame / activeEndFrame', type: 'number', defaultValue: 'undefined', description: 'Emits 0 ghost clones outside the active motion window.'},
      {name: 'tintMode', type: "'neutral' | 'chromatic' | 'accent'", defaultValue: "'neutral'", description: 'Echo tinting mode across theme accent and highlight or accent.'},
    ],
  },
];
