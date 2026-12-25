import type {RawShowcaseItem} from '../../types';

const demos = () => import('./physics.demos');

export const DOMAINS_PHYSICS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'physics-stage',
    order: 1370,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'PhysicsStage',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/PhysicsStage.tsx',
  summary: 'Meter-to-pixel simulation stage providing origin, nice-scaled grid, arrows, ground/wall hatching, and stage clipping.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PhysicsStageDemo),
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  PhysicsStage} from '@lib/physics';

export const Example = () => (
  <VideoStageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220,
  520]} showTicks groundY={0} />
  </VideoStageLayout>
);`,
  props: [
      {name: 'pixelsPerMeter',
  type: 'number',
  defaultValue: '100',
  description: 'Conversion scale from meters to SVG pixels.'},
  {name: 'origin',
  type: '[number, number]',
  defaultValue: '[0.2w, 0.78h]',
  description: 'Origin pixel coordinates inside SVG.'},
  {name: 'showTicks / showArrows',
  type: 'boolean',
  defaultValue: 'false / true',
  description: 'Display niceTickValues axis tick numbers and axis arrowheads.'},
  {name: 'groundY / wallX',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Render hatched textbook ground or vertical wall surface at coordinate.'},
  {name: 'clipStage',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Clip child physics simulations to stage viewport bounds.'},
  ],
  },
  {
    id: 'physics-force-vector',
    order: 1380,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechForceVector',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechForceVector.tsx',
  summary: 'Spring-animated force vector supporting moving origins, component decomposition, angle arcs, and LaTeX halos.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ForceVectorDemo),
  usageCode: `import {MechForceVector,
  PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={110}>
    <MechForceVector
      origin={[0,
  0]}
      fx={4.4}
      fy={2.8}
      showComponents
      showAngleArc
      angleLabel="\\theta"
      label="\\vec{F}"
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'origin / originAt',
  type: '[number, number] / (t) => [number, number]',
  defaultValue: 'required',
  description: 'Static or time-varying force application point.'},
  {name: 'fx, fy / vectorAt',
  type: 'number / (t) => [number, number]',
  defaultValue: 'required',
  description: 'Static or dynamic force components in meters.'},
  {name: 'showComponents',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw dashed Fx and Fy projections.'},
  {name: 'showAngleArc',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw reference angle arc and angleLabel.'},
  {name: 'anchorMode',
  type: "'tail' | 'tip'",
  defaultValue: "'tail'",
  description: 'Pin arrow tail or tip at origin.'},
  ],
  },
  {
    id: 'physics-vector-sum-diagram',
    order: 1390,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechVectorSumDiagram',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechVectorSumDiagram.tsx',
  summary: 'Animated parallelogram or tip-to-tail polygon force addition diagram (Tổng hợp lực) with dashed guides and resultant.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.VectorSumDiagramDemo),
  usageCode: `import {PhysicsStage,
  MechVectorSumDiagram} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={105} origin={[220,
  520]}>
    <MechVectorSumDiagram
      origin={[0,
  0]}
      vectors={[
        {id: 'f1',
  fx: 4.2,
  fy: 0.9,
  label: '\\\\vec{F}_1'},
  {id: 'f2',
  fx: 1.5,
  fy: 2.8,
  label: '\\\\vec{F}_2'},
  ]}
      resultantLabel="\\\\vec{F}_{hl}"
      mode="parallelogram"
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'vectors',
  type: 'VectorSumItem[]',
  defaultValue: 'required',
  description: 'Array of force vectors { fx, fy, label?, color? }.'},
  {name: 'mode',
  type: "'parallelogram' | 'polygon'",
  defaultValue: "'parallelogram'",
  description: 'Parallelogram rule or sequential tip-to-tail polygon rule.'},
  {name: 'resultantLabel',
  type: 'string',
  defaultValue: "'\\vec{F}_{hl}'",
  description: 'LaTeX label for the net resultant force.'},
  {name: 'origin',
  type: '[number, number]',
  defaultValue: '[0, 0]',
  description: 'Application point in meters.'},
  ],
  },
  {
    id: 'physics-trajectory-motion',
    order: 1400,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechTrajectoryMotion',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechTrajectoryMotion.tsx',
  summary: 'Deterministic kinematics motion r(t) with tangent velocity v(t), acceleration a(t), strobe snapshots, and Ox/Oy projections.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.TrajectoryMotionDemo),
  usageCode: `import {PhysicsStage,
  MechTrajectoryMotion} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={130} timeScale={0.5} groundY={0}>
    <MechTrajectoryMotion
      positionAt={(t) => [3.4 * t,
  6.2 * t - 0.5 * 9.81 * t * t]}
      maxTimeSec={1.26}
      showVelocity
      showAcceleration
      strobeInterval={0.22}
      showProjections
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'positionAt',
  type: '(t: number) => [number, number]',
  defaultValue: 'required',
  description: 'Pure position function in meters at time t.'},
  {name: 'maxTimeSec',
  type: 'number',
  defaultValue: '3',
  description: 'Duration of motion in physical seconds (replaces deprecated maxTime).'},
  {name: 'showVelocity / showAcceleration',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw live tangent v(t) and a(t) vectors attached to projectile.'},
  {name: 'strobeInterval',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Seconds between stroboscopic snapshots along trajectory.'},
  {name: 'showProjections',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Project live point onto Ox and Oy axes.'},
  ],
  },
  {
    id: 'physics-inclined-plane-rig',
    order: 1410,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechInclinedPlaneRig',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechInclinedPlaneRig.tsx',
  summary: 'Inclined plane (Mặt phẳng nghiêng) with automatic force decomposition P, Px, Py, N, friction Fms, and optional top pulley.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.InclinedPlaneRigDemo),
  usageCode: `import {MechInclinedPlaneRig} from '@lib/physics';

export const Example = () => (
  <MechInclinedPlaneRig
    angleDeg={30}
    massPosition={0.55}
    blockLabel="m_1"
    frictionCoeff={0.22}
    pulleyAtTop
    hangingMassLabel="m_2"
    showForceDiagram
  />
);`,
  props: [
      {name: 'angleDeg',
  type: 'number',
  defaultValue: 'required',
  description: 'Incline slope angle in degrees (8..72).'},
  {name: 'massPosition',
  type: 'number | ((t: number) => number)',
  defaultValue: '0.56',
  description: 'Normalized position (0..1) up the slope.'},
  {name: 'showForceDiagram',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw P, Px, Py, N (and Fms / T if enabled).'},
  {name: 'frictionCoeff',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Friction coefficient mu displaying F_ms.'},
  {name: 'pulleyAtTop',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Attach pulley at top vertex with hanging mass and tension T.'},
  ],
  },
  {
    id: 'physics-spring-oscillator',
    order: 1420,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechSpringOscillator',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechSpringOscillator.tsx',
  summary: 'Harmonic spring-mass oscillator supporting horizontal, vertical, and arbitrary incline angles with restoring force/velocity vectors.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.SpringOscillatorDemo),
  usageCode: `import {PhysicsStage,
  MechSpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[180,
  320]} showAxes={false}>
    <MechSpringOscillator anchor={[0,
  0]} restLength={3.8} amplitude={1.2} omega={4.2} showVectors massLabel="m" />
  </PhysicsStage>
);`,
  props: [
      {name: 'anchor',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Wall attachment coordinates in meters.'},
  {name: 'restLength / amplitude / omega',
  type: 'number',
  defaultValue: 'required',
  description: 'Equilibrium length, amplitude, and angular frequency.'},
  {name: 'angleDeg',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional arbitrary axis angle in degrees (e.g. 30 for incline).'},
  {name: 'equilibriumOffset',
  type: 'number',
  defaultValue: '0',
  description: 'Static elongation delta l_0 marking unstretched position l_0.'},
  {name: 'showVectors',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Display restoring force F_kv and velocity v vectors.'},
  ],
  },
  {
    id: 'physics-pendulum-rig',
    order: 1430,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechPendulumRig',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechPendulumRig.tsx',
  summary: 'Simple pendulum supporting pegged obstruction (Con lắc vướng đinh) and live tension T & weight P vectors.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PendulumRigDemo),
  usageCode: `import {MechPendulumRig,
  PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[540,
  110]} showAxes={false}>
    <MechPendulumRig pivot={[0,
  0]} length={3.3} pegDistanceBelowPivot={1.75} maxAngleRad={0.44} omega={3.4} showForces />
  </PhysicsStage>
);`,
  props: [
      {name: 'pivot',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Pivot coordinates in meters.'},
  {name: 'length',
  type: 'number',
  defaultValue: 'required',
  description: 'String length in meters.'},
  {name: 'pegDistanceBelowPivot',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional peg distance below pivot catching string on negative swing.'},
  {name: 'showForces',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render dynamic gravity P and tension T vectors on bob.'},
  {name: 'angleLabel',
  type: 'string',
  defaultValue: "'\\theta(t)'",
  description: 'LaTeX angle label.'},
  ],
  },
  {
    id: 'physics-phasor-diagram',
    order: 1440,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WavePhasorDiagram',
  filePath: 'src/lib/domains/physics/standalone/WavePhasorDiagram.tsx',
  summary: 'Fresnel trigonometric phasor circle (Vòng tròn pha) with rotating vectors, resultant sum, shaded angular sector, and Ox projection.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PhasorDiagramDemo),
  usageCode: `import {WavePhasorDiagram} from '@lib/physics';

export const Example = () => (
  <WavePhasorDiagram
    showResultant
    highlightSector={[0,
  Math.PI / 3]}
    phasors={[
      {id: 'x1',
  amplitude: 3,
  omega: Math.PI * 0.7,
  phase0: Math.PI / 6,
  label: 'x_1'},
  {id: 'x2',
  amplitude: 2.2,
  omega: Math.PI * 0.7,
  phase0: -Math.PI / 3,
  label: 'x_2'},
  ]}
  />
);`,
  props: [
      {name: 'phasors',
  type: 'PhasorVector[]',
  defaultValue: 'required',
  description: 'List of rotating phasors { id, amplitude, omega, phase0, label?, color? }.'},
  {name: 'showResultant',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Compute and display parallelogram resultant phasor.'},
  {name: 'showProjectionAxis',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Drop dashed perpendiculars onto horizontal Ox axis.'},
  {name: 'highlightSector',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Shade angular interval [phi1, phi2] in radians.'},
  ],
  },
  {
    id: 'physics-energy-bar-gauge',
    order: 1450,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'ThermoEnergyBarGauge',
  filePath: 'src/lib/domains/physics/fastthermodynamics/ThermoEnergyBarGauge.tsx',
  summary: 'Real-time mechanical energy bar gauge displaying kinetic (W_đ), potential (W_t), and total mechanical energy (W).',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.EnergyBarGaugeDemo),
  usageCode: `import {ThermoEnergyBarGauge,
  PhysicsStage,
  MechSpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[120,
  320]} showAxes={false}>
    <MechSpringOscillator anchor={[0,
  0]} restLength={3.2} amplitude={1.1} omega={Math.PI} showVectors />
    <ThermoEnergyBarGauge omega={Math.PI} amplitude={1.1} x={760} y={190} />
  </PhysicsStage>
);`,
  props: [
      {name: 'omega / amplitude / phase',
  type: 'number',
  defaultValue: 'Math.PI / 1 / 0',
  description: 'Simple harmonic oscillator parameters for automatic W_đ and W_t.'},
  {name: 'kineticFn / potentialFn',
  type: '(t: number) => number',
  defaultValue: 'undefined',
  description: 'Optional custom energy functions overriding SHM defaults.'},
  {name: 'x / y',
  type: 'number',
  defaultValue: '0',
  description: 'SVG offset coordinates when placed inside PhysicsStage.'},
  {name: 'title',
  type: 'string',
  defaultValue: "'Cơ năng'",
  description: 'Header text above bar gauge.'},
  ],
  },
  {
    id: 'physics-wave-visualizer',
    order: 1460,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveVisualizer',
  filePath: 'src/lib/domains/physics/standalone/WaveVisualizer.tsx',
  summary: 'Traveling transverse wave y(x, t) = A sin(kx - omega t) with oscillating medium particles.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.WaveVisualizerDemo),
  usageCode: `import {PhysicsStage,
  WaveVisualizer} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[120,
  340]} showAxes={false}>
    <WaveVisualizer
      amplitude={1.35}
      wavelength={3.2}
      frequency={0.8}
      xRange={[0,
  8.4]}
      label="y(x,
  t) = A\\sin(kx - \\omega t)"
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'amplitude',
  type: 'number',
  defaultValue: 'required',
  description: 'Wave amplitude A in meters.'},
  {name: 'wavelength',
  type: 'number',
  defaultValue: 'required',
  description: 'Spatial wavelength in meters.'},
  {name: 'frequency',
  type: 'number',
  defaultValue: 'required',
  description: 'Temporal frequency in Hz.'},
  {name: 'xRange',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Horizontal span [minX, maxX] in meters.'},
  {name: 'showParticles',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render medium particles oscillating vertically.'},
  ],
  },
  {
    id: 'physics-standing-wave',
    order: 1470,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveStanding',
  filePath: 'src/lib/domains/physics/standalone/WaveStanding.tsx',
  summary: 'Standing wave (Sóng dừng) supporting fixed-fixed & fixed-free boundaries, amplitude envelope, nodes, antinodes, and lambda/2 markers.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.StandingWaveDemo),
  usageCode: `import {WaveStanding} from '@lib/physics';

export const Example = () => (
  <WaveStanding
    boundary="fixed-fixed"
    harmonics={3}
    amplitude={1.25}
    omega={4.2}
    length={8.4}
    label="\\ell = 3\\frac{\\lambda}{2}"
  />
);`,
  props: [
      {name: 'boundary',
  type: "'fixed-fixed' | 'fixed-free'",
  defaultValue: "'fixed-fixed'",
  description: 'Two clamped ends vs one clamped + one free ring end.'},
  {name: 'harmonics',
  type: 'number',
  defaultValue: '3',
  description: 'Harmonic order k (loops for fixed-fixed, (2k-1) quarter-waves for fixed-free).'},
  {name: 'showEnvelope / showNodes',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display dashed amplitude envelope and Node (N) / Antinode (B) markers.'},
  {name: 'showWavelengthMarkers',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Annotate lambda/2 or lambda/4 bracket.'},
  ],
  },
  {
    id: 'physics-wave-interference-2d',
    order: 1480,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveInterference2D',
  filePath: 'src/lib/domains/physics/standalone/WaveInterference2D.tsx',
  summary: '2D two-source interference (Giao thoa sóng S1, S2) with concentric wavefronts, constructive/destructive hyperbolas, and probe point M.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.WaveInterference2DDemo),
  usageCode: `import {WaveInterference2D} from '@lib/physics';

export const Example = () => (
  <WaveInterference2D
    sourceDistance={4.4}
    wavelength={1.0}
    frequency={0.75}
    probePoint={[1.05,
  1.9]}
    probeLabel="M"
  />
);`,
  props: [
      {name: 'sourceDistance',
  type: 'number',
  defaultValue: '4.4',
  description: 'Separation between coherent sources S1 and S2 in meters.'},
  {name: 'wavelength / frequency',
  type: 'number',
  defaultValue: '1.0 / 0.75',
  description: 'Wavelength and source oscillation frequency.'},
  {name: 'phaseDiffRad',
  type: 'number',
  defaultValue: '0',
  description: 'Initial phase difference delta phi between S2 and S1.'},
  {name: 'probePoint',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Optional observation point M showing path lengths d1 and d2.'},
  ],
  },
  {
    id: 'physics-electric-circuit',
    order: 1490,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmElectricCircuit',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmElectricCircuit.tsx',
  summary: 'Animated IEC/VN schematic circuit supporting batteries, AC sources, RLC components, meters, glowing bulbs, and timed switches.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ElectricCircuitDemo),
  usageCode: `import {EmElectricCircuit} from '@lib/physics';

export const Example = () => (
  <EmElectricCircuit
    branches={[
      {id: 'src',
  from: [0,
  0],
  to: [0,
  2],
  type: 'battery',
  label: '(E,
  r)',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'sw',
  from: [0,
  2],
  to: [2,
  2],
  type: 'switch',
  label: 'K',
  switchClosed: (t) => t > 0.6},
  {id: 'bulb',
  from: [2,
  2],
  to: [2,
  0],
  type: 'bulb',
  label: '\\\\text{Đ}',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'res',
  from: [2,
  0],
  to: [0,
  0],
  type: 'resistor',
  label: 'R',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  ]}
  />
);`,
  props: [
      {name: 'branches',
  type: 'CircuitBranch[]',
  defaultValue: 'required',
  description: 'Graph branches with from/to coordinates, element type, label, and optional dynamic current/switch state.'},
  {name: 'resistorStyle',
  type: "'iec' | 'zigzag'",
  defaultValue: "'iec'",
  description: 'Rectangular IEC/SGK resistor or zig-zag resistor symbol.'},
  {name: 'showChargeFlow',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Animate moving charge dots when current != 0.'},
  {name: 'showJunctions',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render solder dots at nodes with >= 3 connected branches.'},
  ],
  },
  {
    id: 'physics-rlc-phasor',
    order: 1500,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmRlcPhasor',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmRlcPhasor.tsx',
  summary: 'AC RLC voltage phasor diagram (Giản đồ vector xoay chiều) with origin or polygon modes, phase angle phi, and resonance detection.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.RlcPhasorDemo),
  usageCode: `import {EmRlcPhasor} from '@lib/physics';

export const Example = () => (
  <EmRlcPhasor
    ur={110}
    ul={95}
    uc={(t) => Math.max(40,
  165 - 35 * t)}
    mode="origin"
    scalePxPerUnit={1.75}
  />
);`,
  props: [
      {name: 'ur / ul / uc',
  type: 'number | ((t: number) => number)',
  defaultValue: 'required',
  description: 'Static or time-varying RMS voltages U_R, U_L, U_C.'},
  {name: 'mode',
  type: "'origin' | 'polygon'",
  defaultValue: "'origin'",
  description: 'Draw component phasors from origin O or tip-to-tail polygon.'},
  {name: 'showResonanceBadge',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Highlight when U_L == U_C (resonance).' },
  {name: 'scalePxPerUnit',
  type: 'number',
  defaultValue: '2.4',
  description: 'Pixels per volt unit.'},
  ],
  },
  {
    id: 'physics-field-lines-2d',
    order: 1510,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmFieldLines2D',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmFieldLines2D.tsx',
  summary: '2D electromagnetic field visualizer: RK2 electrostatic streamlines for point charges or uniform B-field Lorentz cyclotron motion.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.FieldLines2DDemo),
  usageCode: `import {EmFieldLines2D} from '@lib/physics';

export const Example = () => (
  <EmFieldLines2D
    mode="magnetic-uniform"
    magneticDirection="cross"
    magneticStrengthB={1.4}
    particles={[{id: 'q1',
  x0: 0,
  y0: -1.4,
  vx0: 2.2,
  vy0: 0,
  q: 1,
  m: 1,
  label: 'q > 0'}]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'electrostatic' | 'magnetic-uniform'",
  defaultValue: "'electrostatic'",
  description: 'Electrostatic RK2 field lines or uniform B-field with cyclotron particles.'},
  {name: 'charges',
  type: 'ElectricChargePoint[]',
  defaultValue: 'dipole',
  description: 'Point charges { x, y, q, label? } for electrostatic mode.'},
  {name: 'magneticDirection / magneticStrengthB',
  type: "'cross' | 'dot' / number",
  defaultValue: "'cross' / 1.5",
  description: 'Uniform B-field orientation and strength.'},
  {name: 'particles',
  type: 'MagneticParticleConfig[]',
  defaultValue: '1 particle',
  description: 'Charged particles orbiting under Lorentz force F_L.'},
  ],
  },
  {
    id: 'physics-gas-piston-chamber',
    order: 1520,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'ThermoGasPistonChamber',
  filePath: 'src/lib/domains/physics/fastthermodynamics/ThermoGasPistonChamber.tsx',
  summary: 'Ideal gas cylinder & piston (Vật lý Nhiệt 12 GDPT 2018) with deterministic elastic molecules scaled by sqrt(T) and live p-V-T gauges.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.GasPistonChamberDemo),
  usageCode: `import {ThermoGasPistonChamber} from '@lib/physics';

export const Example = () => (
  <ThermoGasPistonChamber
    volumeAt={(t) => 0.72 - 0.24 * Math.sin(1.4 * t)}
    temperatureAt={(t) => 300 + 180 * Math.max(0,
  Math.sin(1.4 * t))}
    heatFlux="heating"
  />
);`,
  props: [
      {name: 'volumeAt',
  type: 'number | ((t: number) => number)',
  defaultValue: 'animated',
  description: 'Normalized chamber height ratio (0.28..1.0).'},
  {name: 'temperatureAt',
  type: 'number | ((t: number) => number)',
  defaultValue: '320',
  description: 'Gas temperature in Kelvin controlling molecular thermal speed.'},
  {name: 'thermalWall / heatFlux',
  type: "'conductive' | 'adiabatic' / 'heating' | 'cooling' | 'none'",
  defaultValue: "'conductive' / 'none'",
  description: 'Wall insulation style and heat arrow indicator.'},
  {name: 'showGauges',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display live p, V, T state readout card.'},
  ],
  },
  {
    id: 'physics-thermo-cycle-diagram',
    order: 1530,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'ThermoCycleDiagram',
  filePath: 'src/lib/domains/physics/fastthermodynamics/ThermoCycleDiagram.tsx',
  summary: 'Thermodynamic cycle plotter (p-V, p-T, V-T) supporting isothermal, adiabatic, isobaric, and isochoric curves with work shading.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ThermoCycleDiagramDemo),
  usageCode: `import {ThermoCycleDiagram} from '@lib/physics';

export const Example = () => (
  <ThermoCycleDiagram
    diagramType="pV"
    states={[
      {id: '1',
  label: '1',
  x: 2.0,
  y: 4.5},
  {id: '2',
  label: '2',
  x: 5.0,
  y: 1.8},
  {id: '3',
  label: '3',
  x: 6.5,
  y: 1.2},
  {id: '4',
  label: '4',
  x: 2.6,
  y: 3.1},
  ]}
    processes={[
      {from: '1',
  to: '2',
  kind: 'isothermal'},
  {from: '2',
  to: '3',
  kind: 'adiabatic'},
  {from: '3',
  to: '4',
  kind: 'isothermal'},
  {from: '4',
  to: '1',
  kind: 'adiabatic'},
  ]}
  />
);`,
  props: [
      {name: 'diagramType',
  type: "'pV' | 'pT' | 'VT'",
  defaultValue: "'pV'",
  description: 'Thermodynamic coordinate plane selection.'},
  {name: 'states',
  type: 'ThermoStateNode[]',
  defaultValue: 'required',
  description: 'Corner equilibrium states { id, label, x, y }.'},
  {name: 'processes',
  type: 'ThermoProcessEdge[]',
  defaultValue: 'required',
  description: 'Cycle edges specifying kind: isothermal | adiabatic | isobaric | isochoric.'},
  {name: 'showWorkArea / animateTracer',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Shade enclosed cycle area and animate state tracer dot.'},
  {name: 'cyclePeriodSec',
  type: 'number',
  defaultValue: '4',
  description: 'Cycle loop period in physical seconds (replaces deprecated cyclePeriodSeconds).'},
  ],
  },
  {
    id: 'physics-ray-optics-bench',
    order: 1540,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'OpticsRayBench',
  filePath: 'src/lib/domains/physics/standalone/OpticsRayBench.tsx',
  summary: 'Converging/diverging thin lens optical bench tracing 3 principal light rays and automatic real/virtual image AB -> A\'B\'.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.RayOpticsBenchDemo),
  usageCode: `import {OpticsRayBench} from '@lib/physics';

export const Example = () => (
  <OpticsRayBench
    lensType="converging"
    focalLength={2.0}
    objectDistance={(t) => 3.6 - 0.55 * t}
    objectHeight={1.3}
  />
);`,
  props: [
      {name: 'lensType',
  type: "'converging' | 'diverging'",
  defaultValue: "'converging'",
  description: 'Converging convex or diverging concave thin lens.'},
  {name: 'focalLength',
  type: 'number',
  defaultValue: '2.0',
  description: 'Focal length magnitude |f| in bench units.'},
  {name: 'objectDistance',
  type: 'number | ((t: number) => number)',
  defaultValue: '3.2',
  description: 'Object distance d > 0 from optical center O.'},
  {name: 'showRays',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw 3 principal rays and virtual backward extensions.'},
  ],
  },
  {
    id: 'physics-young-slit-pattern',
    order: 1550,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveYoungSlitPattern',
  filePath: 'src/lib/domains/physics/standalone/WaveYoungSlitPattern.tsx',
  summary: 'Young double-slit light interference (Giao thoa khe Y-âng) with optical path geometry and monochromatic or rainbow white-light fringe bands.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.YoungSlitPatternDemo),
  usageCode: `import {WaveYoungSlitPattern} from '@lib/physics';

export const Example = () => (
  <WaveYoungSlitPattern
    mode="monochromatic"
    wavelengthNm={532}
    slitSeparationMm={1.0}
    screenDistanceM={2.0}
    probeFringeOrder={(t) => 0.8 + 0.55 * t}
  />
);`,
  props: [
      {name: 'mode',
  type: "'monochromatic' | 'white-light'",
  defaultValue: "'monochromatic'",
  description: 'Single-wavelength spectral color or full white-light rainbow fringes.'},
  {name: 'wavelengthNm',
  type: 'number',
  defaultValue: '632',
  description: 'Optical wavelength in nm (380..750).'},
  {name: 'probeFringeOrder',
  type: 'number | ((t: number) => number)',
  defaultValue: '2.0',
  description: 'Observation point x_M in multiples of fringe spacing i.'},
  {name: 'showFormulaCard',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display fringe spacing i = lambda D / a summary card.'},
  ],
  },
  {
    id: 'physics-electromagnetic-induction',
    order: 1560,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmInduction',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmInduction.tsx',
  summary: 'Sliding conductor MN in uniform magnetic field B illustrating Lenz\'s law induced current I_c, braking force F_t, and flux readout.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.ElectromagneticInductionDemo),
  usageCode: `import {EmInduction} from '@lib/physics';

export const Example = () => (
  <EmInduction
    magneticDirection="cross"
    magneticStrengthB={0.85}
    railSeparationL={0.5}
    resistanceR={2.0}
    rodVelocity={1.5}
  />
);`,
  props: [
      {name: 'magneticDirection',
  type: "'cross' | 'dot'",
  defaultValue: "'cross'",
  description: 'Magnetic field into plane (cross) or out of plane (dot).'},
  {name: 'rodVelocity',
  type: 'number | ((t: number) => number)',
  defaultValue: '1.6',
  description: 'Conductor rod velocity along rails in m/s.'},
  {name: 'magneticStrengthB / railSeparationL / resistanceR',
  type: 'number',
  defaultValue: '0.8 / 0.5 / 2.0',
  description: 'Physical parameters for flux Phi, EMF |e_c|, and current I_c.'},
  {name: 'showReadoutCard',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render live LaTeX readout card below rails.'},
  ],
  },
  {
    id: 'physics-pulley-system',
    order: 1570,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechPulleySystem',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechPulleySystem.tsx',
  summary: 'Atwood machine, movable pulley, and table-edge pulley simulator with rotating spoked wheels, moving masses, and tension/gravity force vectors.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.PulleySystemDemo),
  usageCode: `import {MechPulleySystem} from '@lib/physics';

export const Example = () => (
  <MechPulleySystem variant="atwood" m1={2.0} m2={3.2} showForces />
);`,
  props: [
      {name: 'variant',
  type: "'atwood' | 'movable' | 'table-edge'",
  defaultValue: "'atwood'",
  description: 'Pulley mechanical configuration.'},
  {name: 'm1 / m2',
  type: 'number',
  defaultValue: '2.0 / 3.2',
  description: 'Masses in kg determining net acceleration and rope motion.'},
  {name: 'frictionCoeff',
  type: 'number',
  defaultValue: '0.15',
  description: 'Sliding friction coefficient used in table-edge mode.'},
  {name: 'showForces',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display tension, weight, and friction force vectors.'},
  ],
  },
  {
    id: 'physics-collision-track',
    order: 1580,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechCollisionTrack',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechCollisionTrack.tsx',
  summary: '1D elastic and perfectly inelastic air-track collision solver computing exact impact instant, shock ring, velocity arrows, and momentum sum.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CollisionTrackDemo),
  usageCode: `import {MechCollisionTrack} from '@lib/physics';

export const Example = () => (
  <MechCollisionTrack collisionType="elastic" m1={2.0} m2={1.2} v1={2.4} v2={-1.2} />
);`,
  props: [
      {name: 'collisionType',
  type: "'elastic' | 'inelastic'",
  defaultValue: "'elastic'",
  description: 'Elastic (kinetic energy conserved) or sticky inelastic collision.'},
  {name: 'm1 / m2',
  type: 'number',
  defaultValue: '2.0 / 1.2',
  description: 'Block masses in kg.'},
  {name: 'v1 / v2',
  type: 'number',
  defaultValue: '2.4 / -1.2',
  description: 'Initial velocities in m/s before impact.'},
  {name: 'showMomentumBar',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render live total momentum conservation readout.'},
  ],
  },
  {
    id: 'physics-rigid-body-pivot',
    order: 1590,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechRigidBodyPivot',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechRigidBodyPivot.tsx',
  summary: 'Pivoted rigid beam with multiple forces, extended dashed lines of action, exact perpendicular lever arms d_i with right-angle markers, and net torque.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.RigidBodyPivotDemo),
  usageCode: `import {MechRigidBodyPivot} from '@lib/physics';

export const Example = () => (
  <MechRigidBodyPivot
    forces={[
      {id: 'f1',
  r: -2.3,
  angleDeg: -90,
  magnitude: 2.2,
  label: '\\\\vec{F}_1'},
  {id: 'f2',
  r: 2.1,
  angleDeg: -52,
  magnitude: 2.8,
  label: '\\\\vec{F}_2'},
  ]}
  />
);`,
  props: [
      {name: 'beamLength',
  type: 'number',
  defaultValue: '6.2',
  description: 'Total rigid beam length in coordinate units.'},
  {name: 'forces',
  type: 'RigidBodyForce[]',
  defaultValue: 'required',
  description: 'Applied forces { r, angleDeg, magnitude?, label?, color? }.'},
  {name: 'showLeverArms',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Drop perpendicular lever arms d_i onto extended lines of action.'},
  {name: 'showTorqueReadout',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display live net moment sum M_O around pivot O.'},
  ],
  },
  {
    id: 'physics-circular-motion-rig',
    order: 1600,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechCircularMotionRig',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechCircularMotionRig.tsx',
  summary: 'Uniform and accelerated circular motion rig displaying swept angle sector, tangential velocity v, centripetal acceleration a_ht, and tangential acceleration a_t.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.CircularMotionRigDemo),
  usageCode: `import {MechCircularMotionRig} from '@lib/physics';

export const Example = () => (
  <MechCircularMotionRig radiusPx={195} omega0={1.6} angularAccel={0.25} />
);`,
  props: [
      {name: 'radiusPx',
  type: 'number',
  defaultValue: '195',
  description: 'Orbit radius in SVG pixels.'},
  {name: 'omega0 / angularAccel',
  type: 'number',
  defaultValue: '1.6 / 0',
  description: 'Initial angular speed (rad/s) and optional angular acceleration (rad/s^2).'},
  {name: 'showSweptArc / showVectors',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render swept angular sector and kinematic vectors v, a_ht, a_t.'},
  ],
  },
  {
    id: 'physics-kepler-orbit',
    order: 1610,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechKeplerOrbit',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechKeplerOrbit.tsx',
  summary: 'Elliptical Keplerian orbit solved via Newton-Raphson Kepler equation with Sun at focus F_1, equal-area perihelion/aphelion swept sectors, and varying orbital velocity.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.KeplerOrbitDemo),
  usageCode: `import {MechKeplerOrbit} from '@lib/physics';

export const Example = () => (
  <MechKeplerOrbit eccentricity={0.52} orbitalPeriodSec={6} showEqualAreaSectors />
);`,
  props: [
      {name: 'eccentricity',
  type: 'number',
  defaultValue: '0.52',
  description: 'Orbital eccentricity e clamped to [0.05, 0.78].'},
  {name: 'semiMajorPx / orbitalPeriodSec',
  type: 'number',
  defaultValue: '265 / 6',
  description: 'Semi-major axis in pixels and orbital period T in seconds.'},
  {name: 'showEqualAreaSectors',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Shade equal-time swept areas S_1 = S_2 illustrating Kepler II.'},
  {name: 'showVelocity',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dynamic tangent velocity vector obeying angular momentum conservation.'},
  ],
  },
  {
    id: 'physics-energy-level-diagram',
    order: 1620,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'QuantumEnergyLevelDiagram',
  filePath: 'src/lib/domains/physics/fastnuclearquantum/QuantumEnergyLevelDiagram.tsx',
  summary: 'Bohr atomic stationary energy levels (K..P, E_n = -13.6/n^2 eV) with animated quantum transitions and sinusoidal emitted/absorbed photon waves.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.EnergyLevelDiagramDemo),
  usageCode: `import {QuantumEnergyLevelDiagram} from '@lib/physics';

export const Example = () => (
  <QuantumEnergyLevelDiagram useVisualSpacing />
);`,
  props: [
      {name: 'levels',
  type: 'EnergyLevelItem[]',
  defaultValue: 'Bohr Hydrogen (n=1..6)',
  description: 'Stationary shell list { n, label?, energyEv }.'},
  {name: 'transitions',
  type: 'EnergyTransitionItem[]',
  defaultValue: 'Lyman/Balmer/Paschen',
  description: 'Quantum jumps { fromN, toN, label?, color?, showPhoton? }.'},
  {name: 'useVisualSpacing',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Use non-linear shell spacing so upper levels remain clearly legible.'},
  ],
  },
  {
    id: 'physics-nuclear-decay-view',
    order: 1630,
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'QuantumNuclearDecayView',
  filePath: 'src/lib/domains/physics/fastnuclearquantum/QuantumNuclearDecayView.tsx',
  summary: 'Deterministic radioactive nuclear decay lattice synced with exponential N(t) = N_0 * 2^(-t/T) curve and half-life markers.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => demos().then((m) => m.NuclearDecayViewDemo),
  usageCode: `import {QuantumNuclearDecayView} from '@lib/physics';

export const Example = () => (
  <QuantumNuclearDecayView rows={8} cols={12} halfLifeSec={2.2} showCurve />
);`,
  props: [
      {name: 'rows / cols',
  type: 'number',
  defaultValue: '8 / 12',
  description: 'Nuclear lattice dimensions giving initial nuclei count N_0 = rows * cols.'},
  {name: 'halfLifeSec',
  type: 'number',
  defaultValue: '2.2',
  description: 'Radioactive half-life T in seconds.'},
  {name: 'seed',
  type: 'string',
  defaultValue: "'nuclear-decay'",
  description: 'Deterministic Remotion PRNG seed for decay timestamps.'},
  {name: 'showCurve',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display synchronized N(t) exponential decay graph.'},
  ],
  },
];
