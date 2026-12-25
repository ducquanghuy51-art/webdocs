# API Reference (`fastinorganicchemistry`)

## Khởi tạo & Tra cứu (`fastinorganicchemistry`)
- `createInorganicSubstance`, `createMetalSample`, `createAlloySpec`, `createHardWaterSample`, `createCoordinationComplex`
- `lookupSubstance`, `checkSolubility`, `getFlameColor`, `compareReducingPower`, `predictRedoxSpontaneity`

## Lõi tính toán (`fastinorganicchemistry`)
- Halogen (VIIA): `analyzeHalogenTrends`, `evaluateHalogenReaction`, `predictHalogenDisplacement`, `analyzeHydrogenHalides`, `evaluateHalideWithConcH2SO4`, `identifyHalideWithAgNO3`
- Nitơ & Lưu huỳnh: `analyzeNitrogenMolecule`, `computeHaberBoschEquilibrium`, `analyzeAmmoniaAndAmmonium`, `analyzeNitricAcidReaction`, `analyzeEnvironmentalImpact`, `analyzeSulfurRedox`, `analyzeSulfuricAcidReaction`, `identifySulfateWithBa2`
- Đại cương kim loại: `analyzeCrystalLattice`, `solveMetalAcidReaction`, `solveMetalSaltDisplacement`, `solveElectronConservation`, `recommendMetalExtraction`, `analyzeAlloy`, `analyzeCorrosionAndProtection`
- Nhóm IA/IIA & Nước cứng: `analyzeGroupIA_IIATrends`, `analyzeSolvayProcess`, `solveCo2IntoAlkali`, `solveCarbonateThermolysis`, `classifyHardWater`, `computeWaterSoftening`
- Kim loại chuyển tiếp & Phức chất: `analyzeTransitionMetal`, `solvePermanganateTitration`, `analyzeCoordinationComplex`, `predictLigandSubstitution`

## Dựng hình `SceneIR` (`fastinorganicchemistry/ir`)
- `createSceneBuilder`, `buildScene`, `fitViewport`, `toViewportPoint`, `niceTicks`, `axesLayer`, `legendLayer`, `hitTestScene`, `getSceneLatexLabels`
- `buildCo2PrecipitateScene`, `buildComplexGeometryScene`, `buildConversionChainScene`, `buildCrystalLatticeScene`, `buildElectrochemicalCorrosionScene`, `buildMetalExtractionScene`, `buildTitrationCurveScene`

## Driver, Theme & Tuần tự hóa
- `fastinorganicchemistry/svg` (`renderSvg`, `SvgDriver`)
- `fastinorganicchemistry/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastinorganicchemistry/themes` (10 API chuẩn + `isWcagAA`, `listThemes`)
- `fastinorganicchemistry/serialization` (`encodeJson`, `decodeJson`, `toTable`, `toCsv`)
