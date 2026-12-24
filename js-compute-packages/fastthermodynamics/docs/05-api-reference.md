# API Reference (`fastthermodynamics`)

## Lõi tính toán (`fastthermodynamics`)
- `createGasState(id, { p, V, T, n?, i? })`, `solveIdealGas(...)`
- `createCarnotCycle`, `createOttoCycle`, `createDieselCycle`, `solveThermoCycle`
- `VERSION`, `configureGlobal`, `createContext`

## Dựng hình `SceneIR` (`fastthermodynamics/ir`)
- `createSceneBuilder`, `buildScene`
- `buildStateDiagramScene`, `buildPVDiagramScene`, `buildPistonScene`, `buildConnectedVesselsScene`, `buildMercuryTubeScene`, `buildHeatEngineScene`, `buildPhaseDiagramScene`

## Driver & Tiện ích
- `fastthermodynamics/svg` (`renderSvg`, `SvgDriver`)
- `fastthermodynamics/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastthermodynamics/serialization` (`encodeJson`, `decodeJson`, `toCsv`)
