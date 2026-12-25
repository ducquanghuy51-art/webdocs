import type {RawShowcaseItem} from '../../types';

const demos = () => import('./surfaces.demos');

export const PRIMITIVES_SURFACES_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-glass-surface',
    order: 480,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'GlassSurface',
    filePath: 'src/lib/primitives/surfaces/GlassSurface.tsx',
    summary: 'Composable Apple Liquid Glass material container with 5 elevation shadow levels, 45deg specular rim bevel, contrast-safe fast fallback, and optional frost noise + shimmer.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.GlassSurfaceDemo),
    usageCode: `import {GlassSurface} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <GlassSurface elevation="lg" rimLight sheen padding={32} borderRadius={20}>
      <div>Liquid Glass Card</div>
    </GlassSurface>
  </VideoStageLayout>
);`,
    props: [
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'md'", description: 'Maps directly to theme.effects.elevationShadows.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Renders 45deg top-left highlight and bottom-right shadow bevel.'},
      {name: 'sheen', type: 'boolean', defaultValue: 'false', description: 'Overlays a synchronized ShimmerSheen specular pass.'},
      {name: 'frostNoiseOpacity', type: 'number', defaultValue: '0', description: 'Micro frost texture rendered strictly at quality="high".'},
    ],
  },
  {
    id: 'core-shimmer-sheen',
    order: 490,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'ShimmerSheen',
    filePath: 'src/lib/primitives/surfaces/ShimmerSheen.tsx',
    summary: 'Tier-1 GPU diagonal specular highlight sweep with periodic loop/pauseRatio or single-shot impulse mode and automatic reducedMotion suppression.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.ShimmerSheenDemo),
    usageCode: `import {GlassSurface, ShimmerSheen} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ShimmerSheen mode="loop" periodSec={2.5} pauseRatio={0.4} borderRadius={20}>
      <GlassSurface elevation="lg" padding={36}>Keynote Highlight</GlassSurface>
    </ShimmerSheen>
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
    name: 'TiltCard3D',
    filePath: 'src/lib/primitives/surfaces/TiltCard3D.tsx',
    summary: '2.5D perspective container v2 built on GlassSurface with Fresnel-modulated specular sheen, theme elevationShadows, and optional ShimmerSheen.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.TiltCard3DDemo),
    usageCode: `import {TiltCard3D} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <TiltCard3D mode="float" elevation="floating" rimLight shimmer padding={36}>
      <div>2.5D Fresnel Liquid Glass Card</div>
    </TiltCard3D>
  </VideoStageLayout>
);`,
    props: [
      {name: 'mode', type: "'float' | 'entrance'", defaultValue: "'float'", description: 'Continuous gentle breathing tilt or spring entrance settle.'},
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'lg'", description: 'Theme elevation shadow level.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Applies Fresnel-modulated 45deg Liquid Glass rim bevel.'},
      {name: 'shimmer', type: 'boolean', defaultValue: 'false', description: 'Adds an animated ShimmerSheen sweep across the face.'},
    ],
  },
];
