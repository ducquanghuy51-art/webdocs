# API Reference (`fastelectromagnetics`)

## Lõi tính toán (`fastelectromagnetics`)
- `createPointCharge(id, q, position, options?)`, `computeCoulombForce(target, sources)`
- `createEmWave(id, { frequency, electricAmplitude })`, `analyzeEmWave(wave)`
- `VERSION`, `configureGlobal`, `createContext`

## Dựng hình `SceneIR` (`fastelectromagnetics/ir`)
- `createSceneBuilder`, `buildScene`
- `buildElectricFieldScene`, `buildLorentzOrbitScene`, `buildRlcFresnelScene`, `buildEmWaveScene`, `buildCircuitSchematicScene`, `buildWaveformPlotScene`

## Driver & Tiện ích
- `fastelectromagnetics/svg` (`renderSvg`, `SvgDriver`)
- `fastelectromagnetics/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastelectromagnetics/serialization` (`encodeJson`, `decodeJson`, `toCsv`)
