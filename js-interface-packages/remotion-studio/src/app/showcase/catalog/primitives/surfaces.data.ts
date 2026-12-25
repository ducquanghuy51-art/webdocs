import type {RawShowcaseItem} from '../../types';

const demos = () => import('./surfaces.demos');

export const PRIMITIVES_SURFACES_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-glass-surface',
    order: 480,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoSurfaceCard',
    filePath: 'src/lib/primitives/surfaces/VideoSurfaceCard.tsx',
    summary: 'Composable Apple Liquid Glass material container with 5 elevation shadow levels, tone and variant, 45deg specular rim bevel, contrast-safe fast fallback, and optional frost noise + shimmer.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoSurfaceCardDemo),
    usageCode: `import {VideoSurfaceCard} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoSurfaceCard elevation="lg" rimLight sheen padding={32} radius="lg">
      <div>Liquid Glass Card</div>
    </VideoSurfaceCard>
  </VideoStageLayout>
);`,
    props: [
      {name: 'children', type: 'ReactNode', defaultValue: 'bắt buộc', description: 'Nội dung thẻ.'},
      {name: 'title / tone', type: 'string / Tone', defaultValue: '—', description: 'Tiêu đề và sắc thái.'},
      {name: 'variant / material', type: '\'surface\' | \'elevated\' | \'outline\' / \'solid\' | \'glass\'', defaultValue: '\'surface\' / \'glass\'', description: 'Nền và chất liệu.'},
      {name: 'elevation / radius / padding', type: '\'flat\'…\'floating\' / \'sm\' | \'md\' | \'lg\' / number', defaultValue: '\'md\' / \'lg\' / 24', description: 'Độ nổi, bo góc, lề trong.'},
      {name: 'rimLight / sheen / frostNoiseOpacity', type: 'boolean / boolean / number', defaultValue: 'true / false / 0', description: 'Mép sáng, ánh lướt, hạt kính.'},
      {name: 'delayFrames / durationFrames / animate', type: 'number / number / boolean', defaultValue: '0 / 18 / true', description: 'Nhịp vào khung; animate={false} để đứng yên.'},
    ],
  },
  {
    id: 'core-shimmer-sheen',
    order: 490,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoShimmerSheen',
    filePath: 'src/lib/primitives/surfaces/VideoShimmerSheen.tsx',
    summary: 'Tier-1 GPU diagonal specular highlight sweep with periodic loop/pauseRatio or single-shot impulse mode and automatic reducedMotion suppression.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoShimmerSheenDemo),
    usageCode: `import {VideoSurfaceCard, VideoShimmerSheen} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoShimmerSheen mode="loop" periodSec={2.5} pauseRatio={0.4} radius="lg">
      <VideoSurfaceCard elevation="lg" padding={36}>Keynote Highlight</VideoSurfaceCard>
    </VideoShimmerSheen>
  </VideoStageLayout>
);`,
    props: [
      {name: 'mode', type: "'loop' | 'impulse'", defaultValue: "'loop'", description: 'Repeats periodically or plays a single sweep impulse.'},
      {name: 'angleDeg', type: 'number', defaultValue: '115', description: 'Diagonal gradient angle in degrees.'},
      {name: 'periodSec', type: 'number', defaultValue: '3', description: 'Cycle duration in seconds when mode="loop".'},
      {name: 'pauseRatio', type: 'number', defaultValue: '0.45', description: 'Fraction of cycle kept resting between sweeps.'},
    ],
  },
  {
    id: 'core-tilt-card-3d',
    order: 500,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoTiltCard3D',
    filePath: 'src/lib/primitives/surfaces/VideoTiltCard3D.tsx',
    summary: '2.5D perspective container v2 built on VideoSurfaceCard with Fresnel-modulated specular sheen, theme elevationShadows, and optional VideoShimmerSheen.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoTiltCard3DDemo),
    usageCode: `import {VideoTiltCard3D} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoTiltCard3D mode="float" elevation="floating" rimLight shimmer padding={36}>
      <div>2.5D Fresnel Liquid Glass Card</div>
    </VideoTiltCard3D>
  </VideoStageLayout>
);`,
    props: [
      {name: 'mode', type: "'float' | 'entrance'", defaultValue: "'float'", description: 'Continuous gentle breathing tilt or spring entrance settle.'},
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'lg'", description: 'Theme elevation shadow level.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Applies Fresnel-modulated 45deg Liquid Glass rim bevel.'},
      {name: 'shimmer', type: 'boolean', defaultValue: 'false', description: 'Adds an animated VideoShimmerSheen sweep across the face.'},
    ],
  },
];
