# API Reference (`fastorganicchemistry`)

## Khởi tạo & Phổ/Danh pháp (`fastorganicchemistry`)
- `createOrganicFormula`, `createPresetMolecule`, `createIrSpectrum`, `createMsSpectrum`, `createPolymer`
- `classifyOrganicCompound`, `selectPurificationMethod`, `determineEmpiricalFormula`, `determineMolecularFormula`, `analyzeIrSpectrum`, `analyzeMsSpectrum`, `enumerateIsomers`, `nameIupac`

## Lõi tính toán theo nhóm chức (`fastorganicchemistry`)
- Hiđrocacbon: `analyzeAlkaneHalogenation`, `computeCrackingAndOctane`, `predictMarkovnikovAddition`, `predictAreneSubstitution`, `predictZaitsevElimination`
- Dẫn xuất oxi & este/lipit: `analyzeAlcoholProperties`, `analyzePhenolReactivity`, `analyzeCarbonylTests`, `compareAcidStrength`, `computeFischerEsterification`, `computeEsterHydrolysis`, `analyzeLipidIndices`, `analyzeSurfactantMicelle`
- Cacbohiđrat, Nitơ & Polime: `analyzeCarbohydrate`, `analyzeAmine`, `computeAminoAcidIsoelectric`, `analyzePeptideHydrolysis`, `analyzePolymer`
- Vị từ định tính: `hasCisTransIsomerism`, `givesTollensTest`, `givesIodoformTest`, `givesBiuretReaction`, `dissolvesCuOH2`

## Dựng hình `SceneIR` (`fastorganicchemistry/ir`)
- `createSceneBuilder`, `buildScene`, `fitViewport`, `toViewportPoint`, `niceTicks`, `axesLayer`, `legendLayer`, `moleculeLayer`, `hitTestScene`, `getSceneLatexLabels`
- `buildMoleculeScene`, `buildIrSpectrumScene`, `buildMsSpectrumScene`, `buildMechanismScene`

## Driver, Theme & Tuần tự hóa
- `fastorganicchemistry/svg` (`renderSvg`, `SvgDriver`)
- `fastorganicchemistry/canvas` (`renderCanvas`, `CanvasDriver`)
- `fastorganicchemistry/themes` (10 API chuẩn + `isWcagAA`)
- `fastorganicchemistry/serialization` (`encodeJson`, `decodeJson`, `createDataTable`, `toCsv`, `toMarkdownTable`)
