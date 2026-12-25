# API Reference (`fastnuclearquantum`)

## Lõi tính toán (`fastnuclearquantum`)
- `createPhotocell`, `createPhoton`, `computePhotoelectricEffect`, `METAL_WORK_FUNCTIONS`
- `createAtomBohr`, `computeBohrState`, `computeSpectralTransition`, `computeSpectralSeries`
- `createNucleus`, `computeBindingEnergy`, `createNuclearReaction`, `balanceNuclearReaction`
- `createRadioactiveSample`, `computeRadioactiveDecay`, `computeRadiometricAge`, `computeDecayChain`

## Dựng hình `SceneIR` (`fastnuclearquantum/ir`)
- `createSceneBuilder`, `buildScene`
- `buildBohrEnergyScene`, `buildPhotoelectricScene`, `buildRadioactiveDecayScene`, `buildNuclearReactionScene`, `buildBindingEnergyCurveScene`

## Driver & Tiện ích
- `fastnuclearquantum/svg` (`renderSvg`, `SvgDriver`)
- `fastnuclearquantum/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastnuclearquantum/serialization` (`encodeJson`, `decodeJson`, `toCsv`)
