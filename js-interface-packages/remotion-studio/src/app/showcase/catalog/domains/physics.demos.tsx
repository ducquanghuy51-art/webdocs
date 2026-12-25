import React from 'react';
import {VideoStageLayout} from '@lib/video';
import {
  PhysicsStage,
  MechForceVector,
  MechVectorSumDiagram,
  MechTrajectoryMotion,
  MechInclinedPlaneRig,
  MechSpringOscillator,
  MechPendulumRig,
  WavePhasorDiagram,
  ThermoEnergyBarGauge,
  WaveVisualizer,
  WaveStanding,
  WaveInterference2D,
  EmElectricCircuit,
  EmRlcPhasor,
  EmFieldLines2D,
  ThermoGasPistonChamber,
  ThermoCycleDiagram,
  OpticsRayBench,
  WaveYoungSlitPattern,
  EmInduction,
  MechPulleySystem,
  MechCollisionTrack,
  MechRigidBodyPivot,
  MechCircularMotionRig,
  MechKeplerOrbit,
  QuantumEnergyLevelDiagram,
  QuantumNuclearDecayView,
} from '@lib/physics';

export const PhysicsStageDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={110}
      origin={[220,
  520]}
      showTicks
      groundY={0}
    />
  </VideoStageLayout>
);

export const ForceVectorDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220,
  520]}>
      <MechForceVector
        origin={[0,
  0]}
        fx={4.4}
        fy={2.8}
        showComponents
        showAngleArc
        angleLabel="\theta"
        label="\vec{F}"
        fxLabel="F_x = F\cos\theta"
        fyLabel="F_y = F\sin\theta"
        delayFrames={8}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const VectorSumDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={105} origin={[220,
  520]}>
      <MechVectorSumDiagram
        origin={[0,
  0]}
        vectors={[
          {id: 'f1',
  fx: 4.2,
  fy: 0.9,
  label: '\\vec{F}_1'},
  {id: 'f2',
  fx: 1.5,
  fy: 2.8,
  label: '\\vec{F}_2'},
  ]}
        resultantLabel="\vec{F}_{hl}"
        mode="parallelogram"
        delayFrames={6}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const TrajectoryMotionDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={130}
      origin={[140,
  560]}
      timeScale={0.5}
      groundY={0}
    >
      <MechTrajectoryMotion
        positionAt={(t) => [3.4 * t,
  6.2 * t - 0.5 * 9.81 * t * t]}
        maxTimeSec={1.26}
        showVelocity
        showAcceleration
        strobeInterval={0.22}
        showProjections
        label="\vec{r}(t)"
        delayFrames={6}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const InclinedPlaneRigDemo: React.FC = () => (
  <VideoStageLayout>
    <MechInclinedPlaneRig
      angleDeg={30}
      baseLength={5.4}
      massPosition={0.55}
      blockLabel="m_1"
      frictionCoeff={0.22}
      pulleyAtTop
      hangingMassLabel="m_2"
      showForceDiagram
    />
  </VideoStageLayout>
);

export const SpringOscillatorDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={640}
      pixelsPerMeter={110}
      origin={[180,
  320]}
      showAxes={false}
    >
      <MechSpringOscillator
        anchor={[0,
  0]}
        restLength={3.8}
        amplitude={1.2}
        omega={4.2}
        showVectors
        massLabel="m"
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const PendulumRigDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={125}
      origin={[540,
  110]}
      showAxes={false}
    >
      <MechPendulumRig
        pivot={[0,
  0]}
        length={3.3}
        pegDistanceBelowPivot={1.75}
        maxAngleRad={0.44}
        omega={3.4}
        showForces
        angleLabel="\theta(t)"
        lengthLabel="L"
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const PhasorDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <WavePhasorDiagram
      width={900}
      height={660}
      radiusPx={210}
      showResultant
      resultantLabel="A"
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
  </VideoStageLayout>
);

export const EnergyBarGaugeDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={640}
      pixelsPerMeter={105}
      origin={[120,
  320]}
      showAxes={false}
    >
      <MechSpringOscillator
        anchor={[0,
  0]}
        restLength={3.2}
        amplitude={1.1}
        omega={Math.PI}
        showVectors
        massLabel="m"
      />
      <ThermoEnergyBarGauge
        omega={Math.PI}
        amplitude={1.1}
        x={760}
        y={190}
        width={250}
        height={270}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const WaveVisualizerDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={100}
      origin={[120,
  340]}
      showAxes={false}
    >
      <WaveVisualizer
        amplitude={1.35}
        wavelength={3.2}
        frequency={0.8}
        xRange={[0,
  8.4]}
        label="y(x, t) = A\sin(kx - \omega t)"
      />
    </PhysicsStage>
  </VideoStageLayout>
);

export const StandingWaveDemo: React.FC = () => (
  <VideoStageLayout>
    <WaveStanding
      boundary="fixed-fixed"
      harmonics={3}
      amplitude={1.25}
      omega={4.2}
      length={8.4}
      label="\ell = 3\frac{\lambda}{2}"
    />
  </VideoStageLayout>
);

export const WaveInterference2DDemo: React.FC = () => (
  <VideoStageLayout>
    <WaveInterference2D
      sourceDistance={4.4}
      wavelength={1.0}
      frequency={0.75}
      probePoint={[1.05,
  1.9]}
      probeLabel="M"
    />
  </VideoStageLayout>
);

export const ElectricCircuitDemo: React.FC = () => (
  <VideoStageLayout>
    <EmElectricCircuit
      branches={[
        {id: 'src',
  from: [0,
  0],
  to: [0,
  2],
  type: 'battery',
  label: '(E, r)',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'sw',
  from: [0,
  2],
  to: [2,
  2],
  type: 'switch',
  label: 'K',
  switchClosed: (t) => t > 0.6,
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'amp',
  from: [2,
  2],
  to: [4,
  2],
  type: 'ammeter',
  meterReading: '1.2 A',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'bulb',
  from: [4,
  2],
  to: [4,
  0],
  type: 'bulb',
  label: '\\text{Đ}',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'res',
  from: [4,
  0],
  to: [0,
  0],
  type: 'resistor',
  label: 'R',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'vm',
  from: [4,
  2],
  to: [6,
  2],
  type: 'wire'},
  {id: 'vm-body',
  from: [6,
  2],
  to: [6,
  0],
  type: 'voltmeter',
  label: 'V',
  meterReading: '6.0 V'},
  {id: 'vm-ret',
  from: [6,
  0],
  to: [4,
  0],
  type: 'wire'},
  ]}
    />
  </VideoStageLayout>
);

export const RlcPhasorDemo: React.FC = () => (
  <VideoStageLayout>
    <EmRlcPhasor
      ur={110}
      ul={95}
      uc={(t) => Math.max(40,
  165 - 35 * t)}
      mode="origin"
      scalePxPerUnit={1.75}
    />
  </VideoStageLayout>
);

export const FieldLines2DDemo: React.FC = () => (
  <VideoStageLayout>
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
  </VideoStageLayout>
);

export const GasPistonChamberDemo: React.FC = () => (
  <VideoStageLayout>
    <ThermoGasPistonChamber
      volumeAt={(t) => 0.72 - 0.24 * Math.sin(1.4 * t)}
      temperatureAt={(t) => 300 + 180 * Math.max(0,
  Math.sin(1.4 * t))}
      heatFlux="heating"
    />
  </VideoStageLayout>
);

export const ThermoCycleDiagramDemo: React.FC = () => (
  <VideoStageLayout>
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
  kind: 'isothermal',
  label: 'T_1 = \\text{const}'},
  {from: '2',
  to: '3',
  kind: 'adiabatic',
  label: 'Q = 0'},
  {from: '3',
  to: '4',
  kind: 'isothermal',
  label: 'T_2 = \\text{const}'},
  {from: '4',
  to: '1',
  kind: 'adiabatic'},
  ]}
      workLabel="A = \\oint p\\, dV"
    />
  </VideoStageLayout>
);

export const RayOpticsBenchDemo: React.FC = () => (
  <VideoStageLayout>
    <OpticsRayBench
      lensType="converging"
      focalLength={2.0}
      objectDistance={(t) => 3.6 - 0.55 * t}
      objectHeight={1.3}
    />
  </VideoStageLayout>
);

export const YoungSlitPatternDemo: React.FC = () => (
  <VideoStageLayout>
    <WaveYoungSlitPattern
      mode="monochromatic"
      wavelengthNm={532}
      slitSeparationMm={1.0}
      screenDistanceM={2.0}
      probeFringeOrder={(t) => 0.8 + 0.55 * t}
    />
  </VideoStageLayout>
);

export const ElectromagneticInductionDemo: React.FC = () => (
  <VideoStageLayout>
    <EmInduction
      magneticDirection="cross"
      magneticStrengthB={0.85}
      railSeparationL={0.5}
      resistanceR={2.0}
      rodVelocity={1.5}
    />
  </VideoStageLayout>
);

export const PulleySystemDemo: React.FC = () => (
  <VideoStageLayout>
    <MechPulleySystem variant="atwood" m1={2.0} m2={3.2} showForces />
  </VideoStageLayout>
);

export const CollisionTrackDemo: React.FC = () => (
  <VideoStageLayout>
    <MechCollisionTrack
      collisionType="elastic"
      m1={2.0}
      m2={1.2}
      v1={2.4}
      v2={-1.2}
      showMomentumBar
    />
  </VideoStageLayout>
);

export const RigidBodyPivotDemo: React.FC = () => (
  <VideoStageLayout>
    <MechRigidBodyPivot
      beamLength={6.2}
      forces={[
        {id: 'f1',
  r: -2.3,
  angleDeg: -90,
  magnitude: 2.2,
  label: '\\vec{F}_1'},
  {id: 'f2',
  r: 2.1,
  angleDeg: -52,
  magnitude: 2.8,
  label: '\\vec{F}_2'},
  ]}
      showLeverArms
      showTorqueReadout
    />
  </VideoStageLayout>
);

export const CircularMotionRigDemo: React.FC = () => (
  <VideoStageLayout>
    <MechCircularMotionRig
      radiusPx={195}
      omega0={1.6}
      angularAccel={0.25}
      showSweptArc
      showVectors
    />
  </VideoStageLayout>
);

export const KeplerOrbitDemo: React.FC = () => (
  <VideoStageLayout>
    <MechKeplerOrbit
      eccentricity={0.52}
      orbitalPeriodSec={6}
      showEqualAreaSectors
      showVelocity
      showSecondFocus
    />
  </VideoStageLayout>
);

export const EnergyLevelDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <QuantumEnergyLevelDiagram useVisualSpacing />
  </VideoStageLayout>
);

export const NuclearDecayViewDemo: React.FC = () => (
  <VideoStageLayout>
    <QuantumNuclearDecayView rows={8} cols={12} halfLifeSec={2.2} showCurve />
  </VideoStageLayout>
);
