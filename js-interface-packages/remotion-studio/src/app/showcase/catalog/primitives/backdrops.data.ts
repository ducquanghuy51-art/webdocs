import type {RawShowcaseItem} from '../../types';

const demos = () => import('./backdrops.demos');

export const PRIMITIVES_BACKDROPS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'core-aurora-mesh-backdrop',
    order: 400,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoAuroraMeshBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/VideoAuroraMeshBackdrop.tsx',
    summary: 'GPU translate3d-only Lissajous radial-gradient aurora backdrop with orbs, tilted ribbons, studio spotlight-wash variants, and central quietCenter protection.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoAuroraMeshBackdropDemo),
    usageCode: `import {VideoAuroraMeshBackdrop, Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoAuroraMeshBackdrop
      variant="ribbons"
      angleDeg={-22}
      quietCenter={0.6}
      periodFrames={240}
      intensity={0.9}
    />
    <div style={{position: 'relative', zIndex: 1}}>
      <Latex latex="e^{i\\pi} + 1 = 0" fontSize={56} />
    </div>
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'orbs' | 'ribbons' | 'spotlight-wash'", defaultValue: "'orbs'", description: 'Visual topology (isotropic orbs, tilted ribbon bands, or overhead spotlight wash).'},
      {name: 'quietCenter', type: 'number', defaultValue: '0', description: 'Attenuates central focal area (0..0.9) so foreground titles remain crisp.'},
      {name: 'angleDeg', type: 'number', defaultValue: '-24', description: 'Tilt angle in degrees for ribbons variant.'},
      {name: 'palette', type: 'string[]', defaultValue: 'accent, secondary, highlight', description: 'Array of orb/ribbon colors (hex or rgb).'},
      {name: 'periodFrames / periodSec', type: 'number', defaultValue: '240', description: 'Full ambient Lissajous cycle length.'},
      {name: 'baseOpacity', type: 'number', defaultValue: 'luminance-calibrated', description: 'Peak gradient opacity scaled by intensity.'},
    ],
  },
  {
    id: 'core-dot-grid-backdrop',
    order: 410,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoDotGridBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/VideoDotGridBackdrop.tsx',
    summary: 'Technical SVG marker grid supporting GPU <mask> wave engine (ripple/radar/wave-mask in <=12 nodes), 5 marker shapes, edgeFadePct, and quietCenter.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoDotGridBackdropDemo),
    usageCode: `import {VideoDotGridBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoDotGridBackdrop
      variant="ripple"
      shape="hex"
      spacing={48}
      edgeFadePct={18}
      quietCenter={0.55}
      periodFrames={90}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'pattern' | 'ripple' | 'radar' | 'wave-mask'", defaultValue: "'pattern'", description: 'Static SVG pattern or animated wave modulation.'},
      {name: 'shape', type: "'dot' | 'cross' | 'plus' | 'diamond' | 'hex'", defaultValue: "'dot'", description: 'Grid marker geometry.'},
      {name: 'renderMode', type: "'auto' | 'mask' | 'nodes'", defaultValue: "'auto'", description: "'mask' uses GPU <pattern>+<mask> (<=12 SVG nodes); 'nodes' scales per-dot radii."},
      {name: 'edgeFadePct', type: 'number', defaultValue: '0', description: 'Soft border fade percentage (0..50) avoiding hard stage edges.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0', description: 'Attenuates grid density inside central title basin (0..0.85).'},
      {name: 'spacing', type: 'number', defaultValue: '64', description: 'Grid cell spacing in composition pixels.'},
    ],
  },
  {
    id: 'core-particle-field',
    order: 420,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoParticleField',
    filePath: 'src/lib/primitives/effects/backdrops/VideoParticleField.tsx',
    summary: 'Seek-safe closed-form particle generator with 5 presets (including flow curl streams), 5 shapes, depthStrata, edgeFadePx, avoidCenterPct, and exact seamlessLoop.',
    durationInFrames: 150,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoParticleFieldDemo),
    usageCode: `import {VideoParticleField} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoParticleField
      preset="flow"
      shape="streak"
      count={48}
      depthStrata={3}
      edgeFadePx={72}
      avoidCenterPct={0.6}
      seamlessLoop
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'preset', type: "'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow'", defaultValue: "'dust'", description: 'Closed-form trajectory model.'},
      {name: 'shape', type: "'circle' | 'rect' | 'streak' | 'star' | 'hexagon'", defaultValue: "'circle' (or 'rect' for confetti)", description: 'Particle vector geometry.'},
      {name: 'depthStrata', type: '1 | 2 | 3', defaultValue: '2', description: 'Depth parallax planes scaling particle speed, size, and opacity.'},
      {name: 'edgeFadePx', type: 'number', defaultValue: '64', description: 'Border fade margin in px eliminating wrap-around pop-in seams.'},
      {name: 'avoidCenterPct', type: 'number', defaultValue: '0', description: 'Attenuates opacity in central focal zone (0..0.9).'},
      {name: 'seamlessLoop', type: 'boolean', defaultValue: 'false', description: 'Locks velocities to integer cycle harmonics across durationInFrames.'},
    ],
  },
  {
    id: 'core-film-grain-overlay',
    order: 430,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoFilmGrainOverlay',
    filePath: 'src/lib/primitives/effects/atmosphere/VideoFilmGrainOverlay.tsx',
    summary: 'Micro-texture SVG feTurbulence overlay with tiled 256x256 <pattern> cache for fast Chromium rasterization and silver-halide / paper-fibers variants.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoFilmGrainOverlayDemo),
    usageCode: `import {VideoAuroraMeshBackdrop, VideoFilmGrainOverlay} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoAuroraMeshBackdrop variant="spotlight-wash" quietCenter={0.45} />
    <VideoFilmGrainOverlay variant="paper-fibers" tiled tileSizePx={256} opacity={0.08} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'silver-halide' | 'paper-fibers'", defaultValue: "'silver-halide'", description: 'Cinema film grain or woven paper fiber aesthetic (multiply blend on light themes).'},
      {name: 'tiled', type: 'boolean', defaultValue: "true outside 'high'", description: 'Caches turbulence inside a small tiled SVG <pattern> for ~30x faster raster.'},
      {name: 'tileSizePx', type: 'number', defaultValue: '256', description: 'Square pattern tile size in px when tiled=true (64..512).'},
      {name: 'blendMode', type: "CSSProperties['mixBlendMode']", defaultValue: 'auto by variant/theme', description: 'Optional CSS mix-blend-mode override.'},
      {name: 'opacity', type: 'number', defaultValue: 'theme.effects.grainOpacity', description: 'Grain layer opacity.'},
      {name: 'animated', type: 'boolean', defaultValue: 'false', description: 'Steps turbulence seed every holdFrames when enabled.'},
    ],
  },
  {
    id: 'core-blueprint-grid-backdrop',
    order: 440,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoBlueprintGridBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/VideoBlueprintGridBackdrop.tsx',
    summary: 'StageContext-responsive technical drafting blueprint backdrop supporting graph-paper (nested patterns < 15 SVG nodes), polar radar sweep, and horizon-3d perspective floor.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoBlueprintGridBackdropDemo),
    usageCode: `import {VideoBlueprintGridBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoBlueprintGridBackdrop
      variant="graph-paper"
      majorStepPx={120}
      subdivisions={5}
      showCrosshairs
      radialFade={0.65}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'graph-paper' | 'polar' | 'horizon-3d'", defaultValue: "'graph-paper'", description: 'Technical grid, circular polar radar, or vanishing-point 3D floor grid.'},
      {name: 'majorStepPx', type: 'number', defaultValue: '120', description: 'Major grid spacing scaled automatically across 16:9, 9:16, and 4K stages.'},
      {name: 'subdivisions', type: 'number', defaultValue: '5', description: 'Minor subdivisions per major cell in graph-paper mode.'},
      {name: 'radialDivisions', type: 'number', defaultValue: '12', description: 'Angular spokes in polar mode or converging lines in horizon-3d.'},
      {name: 'radialFade', type: 'number', defaultValue: '0.65', description: 'Radial mask edge attenuation (0..1).'},
      {name: 'animated', type: 'boolean', defaultValue: 'true', description: 'Slow pan / radar sweep / floor travel (frozen under reducedMotion).'},
    ],
  },
  {
    id: 'core-contour-wave-backdrop',
    order: 450,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoContourWaveBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/VideoContourWaveBackdrop.tsx',
    summary: 'Periodic 2*pi-seamless vector contour waves supporting Marching Squares topographic isolines with stitched paths and layered harmonic silk ribbons with quietCenter protection.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoContourWaveBackdropDemo),
    usageCode: `import {VideoContourWaveBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoContourWaveBackdrop
      variant="topographic"
      levels={7}
      quietCenter={0.5}
      periodFrames={180}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'topographic' | 'silks'", defaultValue: "'topographic'", description: 'Marching Squares topographic isolines or layered harmonic silk ribbons.'},
      {name: 'levels', type: 'number', defaultValue: '7', description: 'Contour level or silk ribbon count (capped by quality tier).'},
      {name: 'frequency', type: 'number', defaultValue: '1', description: 'Spatial frequency multiplier.'},
      {name: 'amplitude', type: 'number', defaultValue: '52 (silks) / 1 (topo)', description: 'Wave amplitude or harmonic field steepness.'},
      {name: 'filledBands', type: 'boolean', defaultValue: 'true', description: 'Adds soft gradient skirts beneath silk curves.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0.45', description: 'Attenuates central focal area (0..0.9) to preserve text contrast.'},
    ],
  },
  {
    id: 'core-constellation-backdrop',
    order: 460,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoConstellationBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/VideoConstellationBackdrop.tsx',
    summary: 'Periodic 2*pi knowledge-network graph and divergence-free RK2 curl flow-streams with area-scaled density, quality caps, quietCenter, and traveling pulse highlights.',
    durationInFrames: 210,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoConstellationBackdropDemo),
    usageCode: `import {VideoConstellationBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoConstellationBackdrop
      variant="network"
      count={26}
      connectRadiusPx={210}
      quietCenter={0.45}
      showPulse
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'network' | 'flow-streams'", defaultValue: "'network'", description: 'Proximity node-link constellation or divergence-free RK2 curl streamlines.'},
      {name: 'count', type: 'number', defaultValue: '24 / 20', description: 'Node or streamline count (capped by quality tier).'},
      {name: 'connectRadiusPx', type: 'number', defaultValue: '210', description: 'Connection distance threshold in px at 1080p reference.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0.45', description: 'Central attenuation strength (0..0.85) protecting title readability.'},
      {name: 'showPulse', type: 'boolean', defaultValue: 'true', description: 'Deterministic hub pulse rings and traveling dash highlights along streamlines.'},
    ],
  },
  {
    id: 'core-backdrop-stage',
    order: 470,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoCompositeBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/VideoCompositeBackdrop.tsx',
    summary: 'Single-tag STEM backdrop orchestrator providing 7 curated multi-layer presets with automatic quietCenter scrim, vignette, film grain, and 4-theme contrast balance.',
    durationInFrames: 210,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.BackdropStageDemo),
    usageCode: `import {VideoCompositeBackdrop, Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <VideoCompositeBackdrop preset="topographic-zen" quietCenter="strong">
      <div style={{display: 'grid', placeItems: 'center', height: '100%'}}>
        <Latex latex="\\nabla^2 \\phi = 0" fontSize={64} />
      </div>
    </VideoCompositeBackdrop>
  </VideoStageLayout>
);`,
    props: [
      {name: 'preset', type: "'studio-aurora' | 'engineering-blueprint' | 'academic-notebook' | 'quantum-mesh' | 'topographic-zen' | 'cyber-constellation' | 'horizon-stage'", defaultValue: "'studio-aurora'", description: 'Curated multi-layer STEM backdrop recipe.'},
      {name: 'quietCenter', type: "'none' | 'subtle' | 'strong'", defaultValue: "'subtle'", description: 'Central figure-ground protection scrim & attenuation level.'},
      {name: 'withVignette', type: 'boolean', defaultValue: 'true', description: 'Overlays VideoAtmosphericVignette edge framing.'},
      {name: 'withGrain', type: 'boolean', defaultValue: 'true', description: 'Adds theme-appropriate silver-halide or paper-fibers micro-texture.'},
      {name: 'focusCenter', type: '[number, number]', defaultValue: '[50, 50]', description: 'Focal clear coordinates [x%, y%] for SplitFrame layouts.'},
      {name: 'accentColor', type: 'string', defaultValue: 'theme.colors.accent', description: 'Optional accent tint override across composed layers.'},
    ],
  },
  {
    id: 'core-atmospheric-vignette',
    order: 520,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'VideoAtmosphericVignette',
    filePath: 'src/lib/primitives/effects/atmosphere/VideoAtmosphericVignette.tsx',
    summary: 'Tier-1 GPU radial-gradient framing overlay with asymmetrical focusCenter, optional studio corner glow, and theme-tuned edge tint for Dark, Light, and Academic Paper.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => demos().then((m) => m.VideoAtmosphericVignetteDemo),
    usageCode: `import {VideoAtmosphericVignette} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div>Main Slide Content</div>
    <VideoAtmosphericVignette focusCenter={[35, 50]} innerRadiusPct={40} outerRadiusPct={95} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'focusCenter', type: '[number, number]', defaultValue: '[50, 50]', description: 'Clear visual focus [x%, y%] allowing asymmetrical framing.'},
      {name: 'innerRadiusPct', type: 'number', defaultValue: '42', description: 'Clear interior radius percentage before falloff begins.'},
      {name: 'outerRadiusPct', type: 'number', defaultValue: '98', description: 'Outer radius percentage reaching full vignetteColor.'},
      {name: 'cornerGlowColor', type: 'string', defaultValue: 'undefined', description: 'Optional subtle ambient corner studio glow tint.'},
    ],
  },
];
