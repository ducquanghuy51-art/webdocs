export const FASTINORGANICCHEMISTRY_MWES = {
  "VERSION": {
    "title": "VERSION",
    "summary": "Chuỗi phiên bản ngữ nghĩa hiện tại của gói fastinorganicchemistry (\"2.0.0\").",
    "signature": "const VERSION: \"2.0.0\"",
    "exampleCode": "import { VERSION, VERSION_DATE } from 'fastinorganicchemistry';\nreturn { version: VERSION, releaseDate: VERSION_DATE };"
  },
  "VERSION_DATE": {
    "title": "VERSION_DATE",
    "summary": "Ngày phát hành chuẩn ISO (YYYY-MM-DD) của bản build hiện tại.",
    "signature": "const VERSION_DATE: \"2026-12-12\"",
    "exampleCode": "import { VERSION_DATE } from 'fastinorganicchemistry';\nreturn { versionDate: VERSION_DATE };"
  },
  "requireVersion": {
    "title": "requireVersion(minVersion)",
    "summary": "Kiểm định phiên bản hiện tại đạt ít nhất minVersion; ném lỗi chuẩn nếu không đạt.",
    "signature": "requireVersion(minVersion: string): boolean",
    "exampleCode": "import { requireVersion, VERSION } from 'fastinorganicchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, minRequired: '2.0.0', compatible };"
  },
  "configureGlobal": {
    "title": "configureGlobal(options)",
    "summary": "Thiết lập cấu hình mặc định toàn cục (locale, theme, tolerance, precision).",
    "signature": "configureGlobal(options: GlobalSetupOptions): Readonly<GlobalSetup>",
    "exampleCode": "import { configureGlobal } from 'fastinorganicchemistry';\nconst setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });\nreturn setup;"
  },
  "getGlobalSetup": {
    "title": "getGlobalSetup()",
    "summary": "Trả về bản chụp bất biến của cấu hình toàn cục hiện hành.",
    "signature": "getGlobalSetup(): Readonly<GlobalSetup>",
    "exampleCode": "import { getGlobalSetup } from 'fastinorganicchemistry';\nreturn getGlobalSetup();"
  },
  "createContext": {
    "title": "createContext(options?)",
    "summary": "Khởi tạo đối tượng ngữ cảnh cục bộ bất biến FastInorganicChemistryContext.",
    "signature": "createContext(options?: GlobalSetupOptions): FastInorganicChemistryContext",
    "exampleCode": "import { createContext } from 'fastinorganicchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nreturn { ctx, isFrozen: Object.isFrozen(ctx) };"
  },
  "defaultContext": {
    "title": "defaultContext",
    "summary": "Ngữ cảnh mặc định đóng băng sẵn dùng cho các phép tính chuẩn.",
    "signature": "const defaultContext: FastInorganicChemistryContext",
    "exampleCode": "import { defaultContext } from 'fastinorganicchemistry';\nreturn defaultContext;"
  },
  "createInorganicSubstance": {
    "title": "createInorganicSubstance(id, input)",
    "summary": "Khởi tạo thực thể chất vô cơ bất biến (tự động nạp màu sắc, khối lượng mol, độ tan từ kho chuẩn).",
    "signature": "createInorganicSubstance(id: Identifier, input: CreateInorganicSubstanceInput): InorganicSubstance",
    "exampleCode": "import { createInorganicSubstance } from 'fastinorganicchemistry';\nconst ppt = createInorganicSubstance('PptCuOH2', { formula: 'Cu(OH)2' });\nreturn ppt;"
  },
  "createMetalSample": {
    "title": "createMetalSample(id, input)",
    "summary": "Tạo mẫu kim loại bất biến kèm kiểu mạng tinh thể, số mol, thế điện cực chuẩn và thứ hạng tính khử.",
    "signature": "createMetalSample(id: Identifier, input: CreateMetalSampleInput): MetalSample",
    "exampleCode": "import { createMetalSample } from 'fastinorganicchemistry';\nconst fe = createMetalSample('IronBar', { symbol: 'Fe', massGrams: 11.169 });\nreturn fe;"
  },
  "createAlloySpec": {
    "title": "createAlloySpec(id, input)",
    "summary": "Khởi tạo đặc tả hợp kim bất biến (gang, thép, inox, duralumin...) và kiểm định tổng % khối lượng = 100%.",
    "signature": "createAlloySpec(id: Identifier, input: CreateAlloySpecInput): AlloySpec",
    "exampleCode": "import { createAlloySpec } from 'fastinorganicchemistry';\nconst duralumin = createAlloySpec('Duralumin2024', {\n  name: 'Hợp kim nhẹ Duralumin',\n  alloyType: 'light',\n  components: [\n    { symbol: 'Al', massPercent: 93.5 },\n    { symbol: 'Cu', massPercent: 4.4 },\n    { symbol: 'Mg', massPercent: 1.5 },\n    { symbol: 'Mn', massPercent: 0.6 },\n  ],\n  properties: ['Nhẹ, bền cơ học cao', 'Chống ăn mòn tốt khi mạ nhôm'],\n  applications: ['Vỏ máy bay, tên lửa, khung tàu vũ trụ'],\n});\nreturn duralumin;"
  },
  "createHardWaterSample": {
    "title": "createHardWaterSample(id, input)",
    "summary": "Khởi tạo mẫu nước cứng theo nồng độ mol/L của Ca²⁺, Mg²⁺, HCO₃⁻, Cl⁻, SO₄²⁻ và kiểm tra cân bằng điện tích.",
    "signature": "createHardWaterSample(id: Identifier, input: CreateHardWaterSampleInput): HardWaterSample",
    "exampleCode": "import { createHardWaterSample } from 'fastinorganicchemistry';\nconst sample = createHardWaterSample('WellWater01', {\n  volumeLiters: 5,\n  caMolar: 0.0025,\n  mgMolar: 0.0015,\n  hco3Molar: 0.005,\n  clMolar: 0.001,\n  so4Molar: 0.001,\n});\nreturn sample;"
  },
  "createCoordinationComplex": {
    "title": "createCoordinationComplex(id, input)",
    "summary": "Khởi tạo thực thể phức chất bất biến với nguyên tử trung tâm, phối tử, số phối trí (2/4/6) và dạng hình học.",
    "signature": "createCoordinationComplex(id: Identifier, input: CreateCoordinationComplexInput): CoordinationComplex",
    "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nconst cx = createCoordinationComplex('CuTetraAmmine', {\n  formula: '[Cu(NH3)4(H2O)2]2+',\n  centralMetal: 'Cu',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 4 },\n    { formula: 'H2O', count: 2 },\n  ],\n  geometry: 'octahedral',\n});\nreturn cx;"
  },
  "INORGANIC_SUBSTANCES": {
    "title": "INORGANIC_SUBSTANCES",
    "summary": "Danh mục chuẩn các đơn chất, khí, kết tủa, ion dung dịch và hợp chất vô cơ kèm màu sắc và khối lượng mol.",
    "signature": "const INORGANIC_SUBSTANCES: readonly SubstanceReferenceRecord[]",
    "exampleCode": "import { INORGANIC_SUBSTANCES } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst precipitates = INORGANIC_SUBSTANCES.filter((s) => s.category === 'precipitate');\nreturn {\n  totalSubstances: INORGANIC_SUBSTANCES.length,\n  table: toTable(\n    precipitates.map((p) => ({ formula: p.formula, name: p.name, color: p.color, M: p.molarMass })),\n    [\n      { key: 'formula', label: 'Công thức' },\n      { key: 'name', label: 'Tên gọi' },\n      { key: 'color', label: 'Màu sắc' },\n      { key: 'M', label: 'M (g/mol)', align: 'right' },\n    ],\n    'Danh mục kết tủa vô cơ chuẩn',\n  ),\n};"
  },
  "FLAME_TEST_COLORS": {
    "title": "FLAME_TEST_COLORS",
    "summary": "Bảng màu ngọn lửa đặc trưng khi đốt muối kim loại kiềm, kiềm thổ và đồng.",
    "signature": "const FLAME_TEST_COLORS: readonly FlameColorRecord[]",
    "exampleCode": "import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  count: FLAME_TEST_COLORS.length,\n  table: toTable(FLAME_TEST_COLORS, [\n    { key: 'symbol', label: 'Kim loại' },\n    { key: 'ion', label: 'Ion' },\n    { key: 'colorVi', label: 'Màu ngọn lửa' },\n    { key: 'wavelengthNm', label: 'λ (nm)', align: 'right' },\n    { key: 'colorHex', label: 'Mã Hex' },\n  ], 'Màu ngọn lửa kim loại kiềm & kiềm thổ'),\n};"
  },
  "STANDARD_ELECTRODE_POTENTIALS": {
    "title": "STANDARD_ELECTRODE_POTENTIALS",
    "summary": "Dãy thế điện cực chuẩn E° (V) sắp xếp tăng dần từ Li⁺/Li (-3.04 V) đến Au³⁺/Au (+1.50 V).",
    "signature": "const STANDARD_ELECTRODE_POTENTIALS: readonly ElectrodePotentialRecord[]",
    "exampleCode": "import { STANDARD_ELECTRODE_POTENTIALS } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  couples: STANDARD_ELECTRODE_POTENTIALS.length,\n  table: toTable(STANDARD_ELECTRODE_POTENTIALS, [\n    { key: 'couple', label: 'Cặp oxi hóa–khử' },\n    { key: 'potentialV', label: 'E° (V)', align: 'right' },\n    { key: 'electrons', label: 'Số e', align: 'right' },\n    { key: 'group', label: 'Nhóm hoạt động' },\n  ], 'Dãy thế điện cực chuẩn kim loại'),\n};"
  },
  "METALS_DATABASE": {
    "title": "METALS_DATABASE",
    "summary": "Cơ sở dữ liệu 18 kim loại phổ biến (nguyên tử khối, hóa trị, kiểu mạng tinh thể, mật độ, thụ động hóa, phương pháp tách).",
    "signature": "const METALS_DATABASE: Readonly<Record<string, MetalDatabaseEntry>>",
    "exampleCode": "import { METALS_DATABASE } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = Object.values(METALS_DATABASE);\nreturn {\n  metalCount: rows.length,\n  table: toTable(rows, [\n    { key: 'symbol', label: 'Ký hiệu' },\n    { key: 'atomicMass', label: 'M (g/mol)', align: 'right' },\n    { key: 'lattice', label: 'Mạng tinh thể' },\n    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },\n    { key: 'extractionMethod', label: 'Phương pháp tách' },\n  ], 'Cơ sở dữ liệu kim loại'),\n};"
  },
  "HALOGEN_DATA": {
    "title": "HALOGEN_DATA",
    "summary": "Dữ liệu chuẩn 4 đơn chất nhóm VIIA (F₂, Cl₂, Br₂, I₂): trạng thái, màu sắc, nhiệt độ sôi, độ âm điện, thế điện cực.",
    "signature": "const HALOGEN_DATA: readonly HalogenElementRecord[]",
    "exampleCode": "import { HALOGEN_DATA } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  table: toTable(HALOGEN_DATA, [\n    { key: 'formula', label: 'Đơn chất' },\n    { key: 'stateAt25C', label: 'Trạng thái (25°C)' },\n    { key: 'colorVi', label: 'Màu sắc' },\n    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },\n    { key: 'standardPotentialV', label: 'E° (V)', align: 'right' },\n  ], 'Thông số đơn chất nhóm VIIA'),\n};"
  },
  "TRANSITION_METALS_3D": {
    "title": "TRANSITION_METALS_3D",
    "summary": "Dữ liệu 10 nguyên tố dãy chuyển tiếp thứ nhất từ Sc (Z=21) đến Zn (Z=30) kèm cấu hình electron và màu ion.",
    "signature": "const TRANSITION_METALS_3D: readonly TransitionMetalRecord[]",
    "exampleCode": "import { TRANSITION_METALS_3D } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  table: toTable(\n    TRANSITION_METALS_3D.map((m) => ({\n      Z: m.atomicNumber,\n      symbol: m.symbol,\n      shortConfig: m.shortConfig,\n      isException: m.isException ? 'Có' : 'Không',\n      oxidationStates: m.oxidationStates.map((s) => '+' + s).join(', '),\n    })),\n    [\n      { key: 'Z', label: 'Z', align: 'right' },\n      { key: 'symbol', label: 'Nguyên tố' },\n      { key: 'shortConfig', label: 'Cấu hình thu gọn' },\n      { key: 'isException', label: 'Ngoại lệ' },\n      { key: 'oxidationStates', label: 'Số oxi hóa phổ biến' },\n    ],\n    'Kim loại chuyển tiếp dãy thứ nhất (Sc – Zn)',\n  ),\n};"
  },
  "SOLUBILITY_MATRIX": {
    "title": "SOLUBILITY_MATRIX",
    "summary": "Bảng tính tan hai chiều giữa 13 cation và 9 anion vô cơ phổ biến.",
    "signature": "const SOLUBILITY_MATRIX: Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>>",
    "exampleCode": "import { SOLUBILITY_MATRIX } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = Object.entries(SOLUBILITY_MATRIX).map(([cation, map]) => ({\n  cation,\n  'Cl-': map['Cl-'],\n  'SO4^2-': map['SO4^2-'],\n  'CO3^2-': map['CO3^2-'],\n  'OH-': map['OH-'],\n}));\nreturn {\n  cationsCount: rows.length,\n  table: toTable(rows, [\n    { key: 'cation', label: 'Cation' },\n    { key: 'Cl-', label: 'Cl⁻' },\n    { key: 'SO4^2-', label: 'SO₄²⁻' },\n    { key: 'CO3^2-', label: 'CO₃²⁻' },\n    { key: 'OH-', label: 'OH⁻' },\n  ], 'Trích lục Bảng tính tan Vô cơ'),\n};"
  },
  "lookupSubstance": {
    "title": "lookupSubstance(formulaOrName)",
    "summary": "Tra cứu thông tin chuẩn của đơn chất, khí, kết tủa hoặc ion theo công thức/tên.",
    "signature": "lookupSubstance(formulaOrName: string): SubstanceLookupResult",
    "exampleCode": "import { lookupSubstance } from 'fastinorganicchemistry';\nreturn lookupSubstance('Fe(OH)3');"
  },
  "checkSolubility": {
    "title": "checkSolubility(cation, anion)",
    "summary": "Kiểm tra tính tan, khả năng tạo kết tủa, công thức muối và màu kết tủa cho cặp cation – anion.",
    "signature": "checkSolubility(cation: string, anion: string): SolubilityResult",
    "exampleCode": "import { checkSolubility } from 'fastinorganicchemistry';\nreturn {\n  baSo4: checkSolubility('Ba2+', 'SO4^2-'),\n  agCl: checkSolubility('Ag+', 'Cl-'),\n  naCl: checkSolubility('Na+', 'Cl-'),\n};"
  },
  "getFlameColor": {
    "title": "getFlameColor(elementOrIon)",
    "summary": "Nhận diện màu ngọn lửa và bước sóng phát xạ (nm) của kim loại kiềm / kiềm thổ.",
    "signature": "getFlameColor(elementOrIon: string): FlameColorResult",
    "exampleCode": "import { getFlameColor } from 'fastinorganicchemistry';\nreturn {\n  Na: getFlameColor('Na').record,\n  K: getFlameColor('K+').record,\n  Ba: getFlameColor('Ba2+').record,\n};"
  },
  "compareReducingPower": {
    "title": "compareReducingPower(metals)",
    "summary": "Sắp xếp một nhóm kim loại theo thứ tự tính khử giảm dần dựa trên thế điện cực chuẩn E°.",
    "signature": "compareReducingPower(metals: readonly string[]): ReducingPowerComparison",
    "exampleCode": "import { compareReducingPower } from 'fastinorganicchemistry';\nreturn compareReducingPower(['Cu', 'Zn', 'Ag', 'Mg', 'Fe']);"
  },
  "predictRedoxSpontaneity": {
    "title": "predictRedoxSpontaneity(oxidizer, reducer)",
    "summary": "Áp dụng quy tắc alpha tính E°(pin) và dự đoán phản ứng oxi hóa – khử có tự diễn biến không.",
    "signature": "predictRedoxSpontaneity(oxidizerMetalOrCouple: string, reducerMetalOrCouple: string): RedoxSpontaneityResult",
    "exampleCode": "import { predictRedoxSpontaneity } from 'fastinorganicchemistry';\nreturn {\n  cuWithAgPlus: predictRedoxSpontaneity('Ag+', 'Cu'),\n  agWithFe2Plus: predictRedoxSpontaneity('Fe2+/Fe', 'Ag'),\n};"
  },
  "analyzeHalogenTrends": {
    "title": "analyzeHalogenTrends()",
    "summary": "Phân tích toàn diện quy luật biến đổi trạng thái, màu sắc, nhiệt độ sôi và tính oxi hóa của F₂ → I₂.",
    "signature": "analyzeHalogenTrends(): HalogenTrendsResult",
    "exampleCode": "import { analyzeHalogenTrends } from 'fastinorganicchemistry';\nreturn analyzeHalogenTrends();"
  },
  "evaluateHalogenReaction": {
    "title": "evaluateHalogenReaction(halogen, target)",
    "summary": "Xác định phương trình, điều kiện và bản chất phản ứng của halogen với H₂, H₂O, NaOH nguội/nóng và Ca(OH)₂.",
    "signature": "evaluateHalogenReaction(halogen: HalogenSymbol, target: HalogenReactionTarget): HalogenReactionResult",
    "exampleCode": "import { evaluateHalogenReaction } from 'fastinorganicchemistry';\nreturn {\n  javel: evaluateHalogenReaction('Cl2', 'NaOH_cold'),\n  bleachingPowder: evaluateHalogenReaction('Cl2', 'Ca(OH)2'),\n  fluorineWater: evaluateHalogenReaction('F2', 'H2O'),\n};"
  },
  "predictHalogenDisplacement": {
    "title": "predictHalogenDisplacement(halogen, halideIon)",
    "summary": "Dự đoán phản ứng halogen mạnh đẩy halogen yếu ra khỏi dung dịch muối halide (kèm ngoại lệ F₂).",
    "signature": "predictHalogenDisplacement(halogen: HalogenSymbol, halideIon: HalideIon): HalogenDisplacementResult",
    "exampleCode": "import { predictHalogenDisplacement } from 'fastinorganicchemistry';\nreturn {\n  cl2PlusBr: predictHalogenDisplacement('Cl2', 'Br-'),\n  f2PlusCl: predictHalogenDisplacement('F2', 'Cl-'),\n};"
  },
  "analyzeHydrogenHalides": {
    "title": "analyzeHydrogenHalides()",
    "summary": "So sánh dãy HF, HCl, HBr, HI về nhiệt độ sôi bất thường của HF, tính acid tăng dần và phản ứng ăn mòn thủy tinh.",
    "signature": "analyzeHydrogenHalides(): HydrogenHalidesAnalysis",
    "exampleCode": "import { analyzeHydrogenHalides } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst res = analyzeHydrogenHalides();\nreturn {\n  ...res,\n  table: toTable(res.acids, [\n    { key: 'formula', label: 'Acid' },\n    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },\n    { key: 'pKa', label: 'pKa', align: 'right' },\n    { key: 'bondEnergyKJmol', label: 'Eb (kJ/mol)', align: 'right' },\n    { key: 'acidStrengthVi', label: 'Độ mạnh acid' },\n  ], 'Quy luật biến đổi dãy Hydrogen Halide (HX)'),\n};"
  },
  "evaluateHalideWithConcH2SO4": {
    "title": "evaluateHalideWithConcH2SO4(halideIon)",
    "summary": "Đánh giá tính khử tăng dần của F⁻, Cl⁻, Br⁻, I⁻ khi tác dụng với H₂SO₄ đặc.",
    "signature": "evaluateHalideWithConcH2SO4(halideIon: HalideIon): HalideConcH2SO4Result",
    "exampleCode": "import { evaluateHalideWithConcH2SO4 } from 'fastinorganicchemistry';\nreturn {\n  cl: evaluateHalideWithConcH2SO4('Cl-'),\n  br: evaluateHalideWithConcH2SO4('Br-'),\n  iodide: evaluateHalideWithConcH2SO4('I-'),\n};"
  },
  "identifyHalideWithAgNO3": {
    "title": "identifyHalideWithAgNO3(halideIon)",
    "summary": "Nhận biết các ion F⁻, Cl⁻, Br⁻, I⁻ bằng dung dịch AgNO₃ (màu kết tủa và độ tan trong NH₃).",
    "signature": "identifyHalideWithAgNO3(halideIon: HalideIon): HalideAgNO3Result",
    "exampleCode": "import { identifyHalideWithAgNO3 } from 'fastinorganicchemistry';\nreturn {\n  F: identifyHalideWithAgNO3('F-'),\n  Cl: identifyHalideWithAgNO3('Cl-'),\n  Br: identifyHalideWithAgNO3('Br-'),\n  I: identifyHalideWithAgNO3('I-'),\n};"
  },
  "analyzeNitrogenMolecule": {
    "title": "analyzeNitrogenMolecule()",
    "summary": "Phân tích cấu tạo liên kết ba N≡N (Eb = 945 kJ/mol) và tính trơ hóa học ở nhiệt độ thường.",
    "signature": "analyzeNitrogenMolecule(): NitrogenMoleculeAnalysis",
    "exampleCode": "import { analyzeNitrogenMolecule } from 'fastinorganicchemistry';\nreturn analyzeNitrogenMolecule();"
  },
  "computeHaberBoschEquilibrium": {
    "title": "computeHaberBoschEquilibrium(input)",
    "summary": "Tính hiệu suất, lượng NH₃ thu được, lượng N₂/H₂ dư và nhiệt lượng tỏa ra trong tổng hợp Haber–Bosch.",
    "signature": "computeHaberBoschEquilibrium(input: HaberBoschInput): HaberBoschResult",
    "exampleCode": "import { computeHaberBoschEquilibrium } from 'fastinorganicchemistry';\nreturn computeHaberBoschEquilibrium({\n  n2Moles: 2,\n  h2Moles: 8,\n  conversionEfficiencyPercent: 30,\n  temperatureC: 450,\n  pressureBar: 200,\n});"
  },
  "analyzeAmmoniaAndAmmonium": {
    "title": "analyzeAmmoniaAndAmmonium()",
    "summary": "Tổng hợp cấu tạo chóp tam giác, tính base yếu, tính khử của NH₃ và phản ứng nhận biết/nhiệt phân muối NH₄⁺.",
    "signature": "analyzeAmmoniaAndAmmonium(): AmmoniaAmmoniumAnalysis",
    "exampleCode": "import { analyzeAmmoniaAndAmmonium } from 'fastinorganicchemistry';\nreturn analyzeAmmoniaAndAmmonium();"
  },
  "analyzeNitricAcidReaction": {
    "title": "analyzeNitricAcidReaction(reactant, condition)",
    "summary": "Dự đoán phản ứng của HNO₃ loãng / đặc nguội / đặc nóng với kim loại (gồm thụ động hóa Fe, Al, Cr) và phi kim C, S, P.",
    "signature": "analyzeNitricAcidReaction(reactant: string, condition: Hno3Condition): NitricAcidReactionResult",
    "exampleCode": "import { analyzeNitricAcidReaction } from 'fastinorganicchemistry';\nreturn {\n  feColdConc: analyzeNitricAcidReaction('Fe', 'concentrated-cold'),\n  cuHotConc: analyzeNitricAcidReaction('Cu', 'concentrated-hot'),\n  carbonConc: analyzeNitricAcidReaction('C', 'concentrated-hot'),\n};"
  },
  "analyzeEnvironmentalImpact": {
    "title": "analyzeEnvironmentalImpact(phenomenon)",
    "summary": "Phân tích cơ chế hóa học, ngưỡng chỉ thị và giải pháp giảm thiểu mưa acid (pH < 5.6) và hiện tượng phú dưỡng.",
    "signature": "analyzeEnvironmentalImpact(phenomenon: \"acid-rain\" | \"eutrophication\"): EnvironmentalImpactAnalysis",
    "exampleCode": "import { analyzeEnvironmentalImpact } from 'fastinorganicchemistry';\nreturn {\n  acidRain: analyzeEnvironmentalImpact('acid-rain'),\n  eutrophication: analyzeEnvironmentalImpact('eutrophication'),\n};"
  },
  "analyzeSulfurRedox": {
    "title": "analyzeSulfurRedox(species)",
    "summary": "Phân tích đồng thời tính oxi hóa và tính khử của đơn chất S (0) và sulfur dioxide SO₂ (+4).",
    "signature": "analyzeSulfurRedox(species: \"S\" | \"SO2\"): SulfurRedoxResult",
    "exampleCode": "import { analyzeSulfurRedox } from 'fastinorganicchemistry';\nreturn analyzeSulfurRedox('SO2');"
  },
  "analyzeSulfuricAcidReaction": {
    "title": "analyzeSulfuricAcidReaction(reactant, mode)",
    "summary": "So sánh H₂SO₄ loãng vs đặc nguội vs đặc nóng, tính háo nước (than hóa đường) và quy tắc an toàn pha loãng.",
    "signature": "analyzeSulfuricAcidReaction(reactant: string, mode: SulfuricAcidMode): SulfuricAcidReactionResult",
    "exampleCode": "import { analyzeSulfuricAcidReaction } from 'fastinorganicchemistry';\nreturn {\n  cuDilute: analyzeSulfuricAcidReaction('Cu', 'dilute'),\n  cuConcHot: analyzeSulfuricAcidReaction('Cu', 'concentrated-hot'),\n  safety: analyzeSulfuricAcidReaction('H2SO4', 'dilution-safety'),\n};"
  },
  "identifySulfateWithBa2": {
    "title": "identifySulfateWithBa2(sulfateMoles)",
    "summary": "Nhận biết định tính và tính khối lượng kết tủa trắng BaSO₄ không tan trong acid mạnh.",
    "signature": "identifySulfateWithBa2(sulfateMoles: number): SulfateIdentificationResult",
    "exampleCode": "import { identifySulfateWithBa2 } from 'fastinorganicchemistry';\nreturn identifySulfateWithBa2(0.05);"
  },
  "analyzeCrystalLattice": {
    "title": "analyzeCrystalLattice(lattice)",
    "summary": "Phân tích thông số mạng tinh thể kim loại LPTK (BCC), LPTD (FCC) và Lục phương chặt khít (HCP).",
    "signature": "analyzeCrystalLattice(lattice: \"BCC\" | \"FCC\" | \"HCP\"): CrystalLatticeAnalysis",
    "exampleCode": "import { analyzeCrystalLattice } from 'fastinorganicchemistry';\nreturn {\n  BCC: analyzeCrystalLattice('BCC'),\n  FCC: analyzeCrystalLattice('FCC'),\n  HCP: analyzeCrystalLattice('HCP'),\n};"
  },
  "solveMetalAcidReaction": {
    "title": "solveMetalAcidReaction(sample, acid)",
    "summary": "Tính số mol electron trao đổi, thể tích khí (H₂, NO, NO₂, SO₂ ở 25°C, 1 bar) và khối lượng muối tạo thành.",
    "signature": "solveMetalAcidReaction(sample: MetalSample, acid: AcidKind): MetalAcidReactionResult",
    "exampleCode": "import { createMetalSample, solveMetalAcidReaction } from 'fastinorganicchemistry';\nconst fe = createMetalSample('Fe56', { symbol: 'Fe', massGrams: 5.5845 });\nreturn {\n  withHCl: solveMetalAcidReaction(fe, 'HCl'),\n  withHNO3Dilute: solveMetalAcidReaction(fe, 'HNO3_dilute_NO'),\n};"
  },
  "solveMetalSaltDisplacement": {
    "title": "solveMetalSaltDisplacement(input)",
    "summary": "Giải bài toán nhúng thanh kim loại vào dung dịch muối: tính độ tăng/giảm khối lượng thanh kim loại Δm.",
    "signature": "solveMetalSaltDisplacement(input: MetalSaltDisplacementInput): MetalSaltDisplacementResult",
    "exampleCode": "import { solveMetalSaltDisplacement } from 'fastinorganicchemistry';\nreturn solveMetalSaltDisplacement({\n  stripMetal: 'Fe',\n  stripInitialMassGrams: 20,\n  saltCationMetal: 'Cu',\n  saltMoles: 0.15,\n});"
  },
  "solveElectronConservation": {
    "title": "solveElectronConservation(input)",
    "summary": "Áp dụng định luật bảo toàn electron cho hỗn hợp nhiều kim loại/oxide tác dụng với acid oxi hóa mạnh.",
    "signature": "solveElectronConservation(input: ElectronConservationInput): ElectronConservationResult",
    "exampleCode": "import { solveElectronConservation } from 'fastinorganicchemistry';\nreturn solveElectronConservation({\n  metals: [\n    { symbol: 'Fe', moles: 0.15 },\n    { symbol: 'Cu', moles: 0.1 },\n  ],\n  oxygenMolesInOxide: 0.12,\n  reductionProduct: 'NO',\n});"
  },
  "recommendMetalExtraction": {
    "title": "recommendMetalExtraction(metalSymbol)",
    "summary": "Đề xuất phương pháp điều chế kim loại chuẩn công nghiệp (điện phân nóng chảy, nhiệt luyện, thủy luyện).",
    "signature": "recommendMetalExtraction(metalSymbol: string): MetalExtractionRecommendation",
    "exampleCode": "import { recommendMetalExtraction } from 'fastinorganicchemistry';\nreturn {\n  Al: recommendMetalExtraction('Al'),\n  Fe: recommendMetalExtraction('Fe'),\n  Ag: recommendMetalExtraction('Ag'),\n};"
  },
  "analyzeAlloy": {
    "title": "analyzeAlloy(alloy)",
    "summary": "Phân loại hợp kim (gang, thép carbon, thép không gỉ inox, hợp kim nhẹ, hợp kim đồng) từ đối tượng AlloySpec.",
    "signature": "analyzeAlloy(alloy: AlloySpec): AlloyAnalysisResult",
    "exampleCode": "import { createAlloySpec, analyzeAlloy } from 'fastinorganicchemistry';\nconst castIron = createAlloySpec('CastIron', {\n  name: 'Gang xám',\n  alloyType: 'ferrous',\n  components: [\n    { symbol: 'Fe', massPercent: 95.5 },\n    { symbol: 'C', massPercent: 3.5 },\n    { symbol: 'Si', massPercent: 1.0 },\n  ],\n});\nreturn analyzeAlloy(castIron);"
  },
  "analyzeCorrosionAndProtection": {
    "title": "analyzeCorrosionAndProtection(input)",
    "summary": "Phân biệt ăn mòn hóa học vs điện hóa, xác định cực anot/catot và đánh giá hiệu quả bảo vệ catot (vật hy sinh).",
    "signature": "analyzeCorrosionAndProtection(input: CorrosionAnalysisInput): CorrosionAnalysisResult",
    "exampleCode": "import { analyzeCorrosionAndProtection } from 'fastinorganicchemistry';\nreturn {\n  shipHullZn: analyzeCorrosionAndProtection({\n    primaryMetal: 'Fe',\n    secondaryConductiveMaterial: 'C',\n    environment: 'seawater',\n    protectorMetal: 'Zn',\n  }),\n  wrongProtectorCu: analyzeCorrosionAndProtection({\n    primaryMetal: 'Fe',\n    secondaryConductiveMaterial: 'C',\n    environment: 'seawater',\n    protectorMetal: 'Cu',\n  }),\n};"
  },
  "analyzeGroupIA_IIATrends": {
    "title": "analyzeGroupIA_IIATrends(group)",
    "summary": "Phân tích quy luật biến đổi tính chất vật lý, phản ứng với nước và màu ngọn lửa của nhóm IA hoặc IIA.",
    "signature": "analyzeGroupIA_IIATrends(group: \"IA\" | \"IIA\"): GroupIAIIATrendsResult",
    "exampleCode": "import { analyzeGroupIA_IIATrends } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst res = analyzeGroupIA_IIATrends('IIA');\nreturn {\n  keyTrendsVi: res.keyTrendsVi,\n  table: toTable(res.elements, [\n    { key: 'symbol', label: 'Kim loại' },\n    { key: 'meltingPointC', label: 't° nc (°C)', align: 'right' },\n    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },\n    { key: 'flameColorVi', label: 'Màu ngọn lửa' },\n  ], 'Quy luật biến đổi Kim loại Kiềm thổ (Nhóm IIA)'),\n};"
  },
  "analyzeSolvayProcess": {
    "title": "analyzeSolvayProcess(targetNa2CO3MassKg, efficiencyPercent?)",
    "summary": "Mô phỏng quy trình Solvay sản xuất soda Na₂CO₃ và tính lượng NaCl, đá vôi CaCO₃ cần dùng theo hiệu suất.",
    "signature": "analyzeSolvayProcess(targetNa2CO3MassKg: number, efficiencyPercent?: number): SolvayProcessResult",
    "exampleCode": "import { analyzeSolvayProcess } from 'fastinorganicchemistry';\nreturn analyzeSolvayProcess(1000, 85);"
  },
  "solveCo2IntoAlkali": {
    "title": "solveCo2IntoAlkali(input)",
    "summary": "Giải bài toán định lượng sục CO₂ vào dung dịch kiềm OH⁻ và kiềm thổ Ca(OH)₂/Ba(OH)₂ kèm các đỉnh đồ thị.",
    "signature": "solveCo2IntoAlkali(input: Co2IntoAlkaliInput): Co2IntoAlkaliResult",
    "exampleCode": "import { solveCo2IntoAlkali } from 'fastinorganicchemistry';\nreturn solveCo2IntoAlkali({\n  co2Moles: 0.35,\n  caOrBaOH2Moles: 0.2,\n  naOrKOHMoles: 0.1,\n  alkalineEarthCation: 'Ca2+',\n});"
  },
  "solveCarbonateThermolysis": {
    "title": "solveCarbonateThermolysis(salt, massGrams)",
    "summary": "Tính toán phản ứng nhiệt phân muối carbonate & hydrogencarbonate (chất rắn còn lại, thể tích CO₂, độ giảm khối lượng).",
    "signature": "solveCarbonateThermolysis(salt: CarbonateSaltFormula, massGrams: number): CarbonateThermolysisResult",
    "exampleCode": "import { solveCarbonateThermolysis } from 'fastinorganicchemistry';\nreturn {\n  limestone: solveCarbonateThermolysis('CaCO3', 50),\n  bakingSoda: solveCarbonateThermolysis('NaHCO3', 16.8),\n  soda: solveCarbonateThermolysis('Na2CO3', 21.2),\n};"
  },
  "classifyHardWater": {
    "title": "classifyHardWater(sample)",
    "summary": "Phân loại nước mềm, nước cứng tạm thời, vĩnh cửu hoặc toàn phần và tách phần độ cứng tạm thời / vĩnh cửu.",
    "signature": "classifyHardWater(sample: HardWaterSample): HardWaterClassification",
    "exampleCode": "import { createHardWaterSample, classifyHardWater } from 'fastinorganicchemistry';\nconst water = createHardWaterSample('RiverWater', {\n  volumeLiters: 20,\n  caMolar: 0.003,\n  mgMolar: 0.001,\n  hco3Molar: 0.005,\n  clMolar: 0.003,\n});\nreturn classifyHardWater(water);"
  },
  "computeWaterSoftening": {
    "title": "computeWaterSoftening(sample, method)",
    "summary": "Đánh giá hiệu quả và tính chính xác số mol/khối lượng hóa chất làm mềm nước cứng (đun sôi, Na₂CO₃, Na₃PO₄, Ca(OH)₂, trao đổi ion).",
    "signature": "computeWaterSoftening(sample: HardWaterSample, method: WaterSofteningMethod): WaterSofteningResult",
    "exampleCode": "import { createHardWaterSample, computeWaterSoftening } from 'fastinorganicchemistry';\nconst water = createHardWaterSample('BoilerFeed', {\n  volumeLiters: 100,\n  caMolar: 0.002,\n  mgMolar: 0.001,\n  hco3Molar: 0.004,\n  so4Molar: 0.001,\n});\nreturn {\n  boiling: computeWaterSoftening(water, 'boiling'),\n  soda: computeWaterSoftening(water, 'Na2CO3'),\n  phosphate: computeWaterSoftening(water, 'Na3PO4'),\n};"
  },
  "analyzeTransitionMetal": {
    "title": "analyzeTransitionMetal(symbolOrZ)",
    "summary": "Phân tích cấu hình electron (kể cả ngoại lệ Cr, Cu), số electron độc thân, số oxi hóa và màu ion dãy chuyển tiếp 3d.",
    "signature": "analyzeTransitionMetal(symbolOrZ: string | number): TransitionMetalAnalysis",
    "exampleCode": "import { analyzeTransitionMetal } from 'fastinorganicchemistry';\nreturn {\n  Cr: analyzeTransitionMetal('Cr'),\n  Mn: analyzeTransitionMetal(25),\n  Cu: analyzeTransitionMetal('Cu'),\n};"
  },
  "solvePermanganateTitration": {
    "title": "solvePermanganateTitration(input)",
    "summary": "Giải bài toán chuẩn độ dung dịch Fe²⁺ bằng KMnO₄ trong môi trường H₂SO₄ loãng.",
    "signature": "solvePermanganateTitration(input: PermanganateTitrationInput): PermanganateTitrationResult",
    "exampleCode": "import { solvePermanganateTitration } from 'fastinorganicchemistry';\nreturn solvePermanganateTitration({\n  fe2VolumeMl: 25,\n  kmno4Molarity: 0.02,\n  kmno4VolumeMl: 18.5,\n});"
  },
  "analyzeCoordinationComplex": {
    "title": "analyzeCoordinationComplex(complex)",
    "summary": "Phân tích nguyên tử trung tâm, phối tử, số phối trí, dạng hình học và góc liên kết chuẩn của phức chất.",
    "signature": "analyzeCoordinationComplex(complex: CoordinationComplex): CoordinationComplexAnalysis",
    "exampleCode": "import { createCoordinationComplex, analyzeCoordinationComplex } from 'fastinorganicchemistry';\nconst pt = createCoordinationComplex('CisplatinLike', {\n  formula: '[Pt(NH3)2Cl2]',\n  centralMetal: 'Pt',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 2 },\n    { formula: 'Cl-', count: 2 },\n  ],\n  geometry: 'square-planar',\n});\nreturn analyzeCoordinationComplex(pt);"
  },
  "predictLigandSubstitution": {
    "title": "predictLigandSubstitution(preset)",
    "summary": "Mô phỏng các phản ứng thế phối tử đổi màu đặc trưng như [Cu(H₂O)₆]²⁺ → [Cu(NH₃)₄(H₂O)₂]²⁺ hay [Co(H₂O)₆]²⁺ → [CoCl₄]²⁻.",
    "signature": "predictLigandSubstitution(preset: LigandSubstitutionPreset): LigandSubstitutionResult",
    "exampleCode": "import { predictLigandSubstitution } from 'fastinorganicchemistry';\nreturn predictLigandSubstitution('Cu_H2O_to_NH3');"
  },
  "THEME_IDS": {
    "title": "THEME_IDS",
    "summary": "Danh sách bất biến gồm đúng 12 định danh ThemeId chuẩn hệ sinh thái.",
    "signature": "const THEME_IDS: readonly ThemeId[]",
    "exampleCode": "import { THEME_IDS, getTheme, contrastRatio } from 'fastinorganicchemistry/themes';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = THEME_IDS.map((id) => {\n  const t = getTheme(id);\n  return {\n    id,\n    name: t.meta.name,\n    mode: t.meta.mode,\n    inkCanvasContrast: contrastRatio(t.slots.ink, t.slots.canvas),\n    wcagAA: contrastRatio(t.slots.ink, t.slots.canvas) >= 4.5 ? 'PASS' : 'FAIL',\n  };\n});\nreturn {\n  count: THEME_IDS.length,\n  table: toTable(rows, [\n    { key: 'id', label: 'ThemeId' },\n    { key: 'name', label: 'Tên hiển thị' },\n    { key: 'mode', label: 'Chế độ' },\n    { key: 'inkCanvasContrast', label: 'Tương phản', align: 'right' },\n    { key: 'wcagAA', label: 'WCAG AA' },\n  ], 'Kiểm định WCAG AA của 12 ThemeId chuẩn'),\n};"
  },
  "THEMES": {
    "title": "THEMES",
    "summary": "Bản đồ bất biến chứa toàn bộ 12 ThemeSpec (slots màu & metadata).",
    "signature": "const THEMES: Readonly<Record<ThemeId, ThemeSpec>>",
    "exampleCode": "import { THEMES } from 'fastinorganicchemistry/themes';\nreturn { theme: THEMES['sgk-vietnam'], totalThemes: Object.keys(THEMES).length };"
  },
  "getTheme": {
    "title": "getTheme(id)",
    "summary": "Lấy đặc tả ThemeSpec theo ThemeId; ném lỗi NOT_FOUND nếu ID không hợp lệ.",
    "signature": "getTheme(id: ThemeId): ThemeSpec",
    "exampleCode": "import { getTheme } from 'fastinorganicchemistry/themes';\nreturn getTheme('blueprint-cad');"
  },
  "resolveTheme": {
    "title": "resolveTheme(idOrSpec?)",
    "summary": "Chuẩn hóa đầu vào undefined / ThemeId / ThemeSpec thành đối tượng ThemeSpec hoàn chỉnh.",
    "signature": "resolveTheme(idOrSpec?: ThemeId | ThemeSpec): ThemeSpec",
    "exampleCode": "import { resolveTheme } from 'fastinorganicchemistry/themes';\nreturn resolveTheme('chalkboard-atelier');"
  },
  "listThemes": {
    "title": "listThemes(mode?)",
    "summary": "Liệt kê toàn bộ 12 theme hoặc lọc riêng theo chế độ \"light\" (7) / \"dark\" (5).",
    "signature": "listThemes(mode?: \"light\" | \"dark\"): readonly ThemeSpec[]",
    "exampleCode": "import { listThemes } from 'fastinorganicchemistry/themes';\nconst darkThemes = listThemes('dark');\nreturn {\n  lightCount: listThemes('light').length,\n  darkCount: darkThemes.length,\n  theme: darkThemes[0],\n  darkIds: darkThemes.map((t) => t.id),\n};"
  },
  "relativeLuminance": {
    "title": "relativeLuminance(hexColor)",
    "summary": "Tính độ chói tương đối theo chuẩn W3C WCAG 2.1 (0 cho đen tuyệt đối, 1 cho trắng tuyệt đối).",
    "signature": "relativeLuminance(hexColor: string): number",
    "exampleCode": "import { relativeLuminance } from 'fastinorganicchemistry/themes';\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  cobalt: relativeLuminance('#1D4ED8'),\n  slateInk: relativeLuminance('#0F172A'),\n};"
  },
  "contrastRatio": {
    "title": "contrastRatio(foregroundHex, backgroundHex)",
    "summary": "Tính tỷ số tương phản WCAG 2.1 trong khoảng [1, 21] giữa hai mã màu hex.",
    "signature": "contrastRatio(foregroundHex: string, backgroundHex: string): number",
    "exampleCode": "import { contrastRatio, getTheme } from 'fastinorganicchemistry/themes';\nconst t = getTheme('sgk-vietnam');\nreturn {\n  theme: t,\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n  primaryOnCanvas: contrastRatio(t.slots.primary, t.slots.canvas),\n  accentOnCanvas: contrastRatio(t.slots.accent, t.slots.canvas),\n};"
  },
  "isWcagAA": {
    "title": "isWcagAA(foregroundHex, backgroundHex, largeText?)",
    "summary": "Kiểm tra cặp màu có đạt chuẩn WCAG AA (>= 4.5 cho chữ thường, >= 3.0 cho chữ lớn) hay không.",
    "signature": "isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean",
    "exampleCode": "import { isWcagAA, THEME_IDS, getTheme } from 'fastinorganicchemistry/themes';\nconst allPass = THEME_IDS.every((id) => {\n  const t = getTheme(id);\n  return isWcagAA(t.slots.ink, t.slots.canvas);\n});\nreturn { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };"
  },
  "buildCrystalLatticeScene": {
    "title": "buildCrystalLatticeScene(lattice, options?)",
    "summary": "Dựng SceneIR 5 lớp chiếu 3D ô mạng cơ sở kim loại (BCC / LPTK, FCC / LPTD, HCP / lục phương) kèm nhãn KaTeX.",
    "signature": "buildCrystalLatticeScene(lattice: \"BCC\" | \"FCC\" | \"HCP\", options?: { theme?: ThemeId; width?: number; height?: number }): SceneIR",
    "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildCrystalLatticeScene('FCC', { theme: 'sgk-vietnam', width: 600, height: 360 });\nreturn { scene, svg: renderSvg(scene), layers: scene.layers.map((l) => l.id) };"
  },
  "buildComplexGeometryScene": {
    "title": "buildComplexGeometryScene(complex, options?)",
    "summary": "Dựng SceneIR 4 lớp chiếu 3D hình học phức chất (tuyến tính, tứ diện, vuông phẳng, bát diện) kèm mũi tên cho–nhận.",
    "signature": "buildComplexGeometryScene(complex: CoordinationComplex, options?: { theme?: ThemeId; width?: number; height?: number }): SceneIR",
    "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nimport { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst cx = createCoordinationComplex('CuAmm', {\n  formula: '[Cu(NH3)4(H2O)2]2+',\n  centralMetal: 'Cu',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 4 },\n    { formula: 'H2O', count: 2 },\n  ],\n  geometry: 'octahedral',\n});\nconst scene = buildComplexGeometryScene(cx, { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };"
  },
  "buildElectrochemicalCorrosionScene": {
    "title": "buildElectrochemicalCorrosionScene(options?)",
    "summary": "Dựng sơ đồ ăn mòn điện hóa pin vi mô Fe–C trong không khí ẩm / dung dịch acid tách 4 lớp trình diễn.",
    "signature": "buildElectrochemicalCorrosionScene(options?: { theme?: ThemeId; environment?: \"moist-air\" | \"acid-solution\" }): SceneIR",
    "exampleCode": "import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildElectrochemicalCorrosionScene({ theme: 'sgk-vietnam', environment: 'moist-air' });\nreturn { scene, svg: renderSvg(scene), latexCount: scene.latexLabels.length };"
  },
  "buildMetalExtractionScene": {
    "title": "buildMetalExtractionScene(method, metal, options?)",
    "summary": "Dựng sơ đồ quy trình điều chế/tách kim loại (điện phân nóng chảy, nhiệt luyện lò cao, thủy luyện).",
    "signature": "buildMetalExtractionScene(method: \"pyrometallurgy\" | \"molten-electrolysis\" | \"hydrometallurgy\", metal: string, options?): SceneIR",
    "exampleCode": "import { buildMetalExtractionScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildMetalExtractionScene('molten-electrolysis', 'Al', { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };"
  },
  "buildCo2PrecipitateScene": {
    "title": "buildCo2PrecipitateScene(input, options?)",
    "summary": "Dựng đồ thị số mol kết tủa CaCO₃/BaCO₃ theo n(CO₂) (dạng tam giác cân hoặc hình thang cân) có đánh dấu điểm làm việc.",
    "signature": "buildCo2PrecipitateScene(input: Co2IntoAlkaliInput, options?: { theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildCo2PrecipitateScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildCo2PrecipitateScene(\n  { co2Moles: 0.35, caOrBaOH2Moles: 0.2, naOrKOHMoles: 0.15, alkalineEarthCation: 'Ca2+' },\n  { theme: 'sgk-vietnam' },\n);\nreturn { scene, svg: renderSvg(scene) };"
  },
  "buildTitrationCurveScene": {
    "title": "buildTitrationCurveScene(input, options?)",
    "summary": "Dựng đường cong chuẩn độ thế oxi hóa–khử E(V) theo thể tích KMnO₄ cho bài toán chuẩn độ Fe²⁺/H₂SO₄.",
    "signature": "buildTitrationCurveScene(input: PermanganateTitrationInput, options?: { theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildTitrationCurveScene(\n  { fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 },\n  { theme: 'sgk-vietnam' },\n);\nreturn { scene, svg: renderSvg(scene) };"
  },
  "buildConversionChainScene": {
    "title": "buildConversionChainScene(family, options?)",
    "summary": "Dựng sơ đồ chuỗi chuyển hóa Nitrogen, Sulfur hoặc Halogen theo bậc số oxi hóa kèm tác nhân và nhãn KaTeX.",
    "signature": "buildConversionChainScene(family: \"nitrogen\" | \"sulfur\" | \"halogen\", options?: { theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildConversionChainScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildConversionChainScene('nitrogen', { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };"
  },
  "createSceneBuilder": {
    "title": "createSceneBuilder(options?)",
    "summary": "Builder thuần chuỗi lệnh (fluent) để tự dựng SceneIR đa lớp tùy biến với lưới, trục và nhãn KaTeX.",
    "signature": "createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
    "exampleCode": "import { createSceneBuilder } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = createSceneBuilder({\n  width: 560,\n  height: 320,\n  theme: 'nordic-textbook',\n  grid: true,\n  showAxes: true,\n  xLabel: 'Số hiệu Z (Halogen)',\n  yLabel: 't° sôi (°C)',\n})\n  .setViewport({ x: [0, 60], y: [-220, 220] })\n  .addPolyline({ id: 'bp-curve', points: [[9, -188.1], [17, -34], [35, 58.8], [53, 184.3]], stroke: '#0369A1', strokeWidth: 2.5 })\n  .addCircle({ id: 'f2', center: [9, -188.1], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'cl2', center: [17, -34], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'br2', center: [35, 58.8], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'i2', center: [53, 184.3], radiusPx: 5, fill: '#0369A1' })\n  .addText({ id: 't-i2', at: [53, 184.3], text: 'I₂ (184.3°C)', latex: '\\text{I}_2', dxPx: -12, dyPx: -14, align: 'end', fontWeight: 'bold' })\n  .build();\nreturn { scene, svg: renderSvg(scene) };"
  },
  "buildScene": {
    "title": "buildScene(layers, options?)",
    "summary": "Đóng gói mảng SceneLayer thành đối tượng SceneIR bất biến hoàn chỉnh kèm chỉ mục latexLabels.",
    "signature": "buildScene(layers: readonly SceneLayer[], options?): SceneIR",
    "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 5], y: [0, 4] }, { width: 520, height: 300 });\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'n(CO₂)', yLabel: 'n(CaCO₃)' }),\n    { id: 'curve', label: 'Đường kết tủa', primitives: [{ kind: 'polyline', id: 'tri', points: [[0, 0], [2, 2], [4, 0]], stroke: '#1D4ED8', strokeWidth: 2.4 }] },\n    legendLayer([{ label: 'CaCO₃↓', color: '#1D4ED8', latex: '\\text{CaCO}_3\\downarrow' }], vp, 'sgk-vietnam'),\n  ],\n  { width: 520, height: 300, theme: 'sgk-vietnam', bounds: vp.bounds },\n);\nreturn { scene, svg: renderSvg(scene) };"
  },
  "fitViewport": {
    "title": "fitViewport(bounds, options?)",
    "summary": "Khởi tạo Viewport bất biến ánh xạ miền dữ liệu 2D (bounds) vào khung pixel (width, height, padding).",
    "signature": "fitViewport(bounds: Bounds2D, options?): Viewport",
    "exampleCode": "import { fitViewport } from 'fastinorganicchemistry/ir';\nreturn fitViewport({ x: [0, 10], y: [-3.2, 1.8] }, { width: 600, height: 360 });"
  },
  "toViewportPoint": {
    "title": "toViewportPoint(point, viewport)",
    "summary": "Chuyển đổi tọa độ dữ liệu (x, y) sang tọa độ pixel (px, py) trên màn hình SVG/Canvas.",
    "signature": "toViewportPoint(point: Point2D, viewport: Viewport): Point2D",
    "exampleCode": "import { fitViewport, toViewportPoint } from 'fastinorganicchemistry/ir';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 600, height: 400 });\nreturn { originPx: toViewportPoint([0, 0], vp), centerPx: toViewportPoint([5, 5], vp) };"
  },
  "niceTicks": {
    "title": "niceTicks(min, max, targetCount?)",
    "summary": "Sinh dãy vạch chia trục đẹp (bội số của 1, 2, 5 × 10ⁿ) trong đoạn [min, max].",
    "signature": "niceTicks(min: number, max: number, targetCount?: number): readonly number[]",
    "exampleCode": "import { niceTicks } from 'fastinorganicchemistry/ir';\nreturn { ticksPotential: niceTicks(-3.1, 1.6, 6), ticksMoles: niceTicks(0, 0.85, 5) };"
  },
  "axesLayer": {
    "title": "axesLayer(viewport, themeId?, options?)",
    "summary": "Tạo lớp hệ trục tọa độ, lưới nền và nhãn trục chuẩn theo theme.",
    "signature": "axesLayer(viewport: Viewport, themeId?: ThemeId, options?): SceneLayer",
    "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 40], y: [0.4, 1.7] }, { width: 520, height: 280 });\nconst layer = axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'V(KMnO₄) mL', yLabel: 'E (V)' });\nconst scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });\nreturn { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };"
  },
  "legendLayer": {
    "title": "legendLayer(entries, viewport, themeId?)",
    "summary": "Tạo lớp chú giải màu sắc & nhãn KaTeX đặt gọn ở góc trên phải khung đồ thị.",
    "signature": "legendLayer(entries: readonly LegendEntry[], viewport: Viewport, themeId?: ThemeId): SceneLayer",
    "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 280 });\nconst leg = legendLayer([\n  { label: 'Fe²⁺ (lục nhạt)', color: '#16A34A', latex: '\\text{Fe}^{2+}' },\n  { label: 'MnO₄⁻ (tím đậm)', color: '#7E22CE', latex: '\\text{MnO}_4^-' },\n], vp, 'sgk-vietnam');\nconst scene = buildScene([axesLayer(vp), leg], { width: 520, height: 280, bounds: vp.bounds });\nreturn { scene, svg: renderSvg(scene) };"
  },
  "hitTestScene": {
    "title": "hitTestScene(scene, pixelPoint, tolerancePx?)",
    "summary": "Kiểm tra va chạm tọa độ chuột (px, py) với các hình học trong SceneIR để hỗ trợ tương tác chọn nguyên tử/điểm.",
    "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): HitTestResult | null",
    "exampleCode": "import { buildCrystalLatticeScene, hitTestScene, toViewportPoint } from 'fastinorganicchemistry/ir';\nconst scene = buildCrystalLatticeScene('BCC');\nconst centerPrim = scene.layers.find((l) => l.id === 'interior-atoms').primitives[0];\nconst px = toViewportPoint(centerPrim.center, scene.viewport);\nconst hit = hitTestScene(scene, px, 20);\nreturn { testedPixel: px, hit };"
  },
  "getSceneLatexLabels": {
    "title": "getSceneLatexLabels(scene)",
    "summary": "Trích xuất toàn bộ danh sách nhãn KaTeX (latexLabels) gắn trong SceneIR để render lớp toán/hóa sắc nét.",
    "signature": "getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[]",
    "exampleCode": "import { buildConversionChainScene, getSceneLatexLabels } from 'fastinorganicchemistry/ir';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst scene = buildConversionChainScene('sulfur');\nconst labels = getSceneLatexLabels(scene);\nreturn {\n  count: labels.length,\n  table: toTable(\n    labels.map((l) => ({ id: l.id, layerId: l.layerId, text: l.text, latex: l.latex })),\n    [\n      { key: 'id', label: 'ID' },\n      { key: 'layerId', label: 'Lớp' },\n      { key: 'text', label: 'Nhãn văn bản' },\n      { key: 'latex', label: 'Biểu thức KaTeX' },\n    ],\n    'Danh sách nhãn KaTeX trích xuất từ chuỗi Sulfur',\n  ),\n};"
  },
  "renderSvg": {
    "title": "renderSvg(scene, options?)",
    "summary": "Kết xuất SceneIR thành chuỗi XML <svg> thuần không chứa script/inline event, kèm <g data-layer=\"...\">.",
    "signature": "renderSvg(scene: SceneIR, options?: RenderSvgOptions): string",
    "exampleCode": "import { buildConversionChainScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildConversionChainScene('halogen', { theme: 'blueprint-cad' });\nconst svg = renderSvg(scene);\nreturn { scene, svg, byteLength: svg.length };"
  },
  "SvgDriver": {
    "title": "SvgDriver",
    "summary": "Đối tượng Driver chuẩn đóng gói hàm renderSvg cho hệ thống kết xuất thống nhất.",
    "signature": "const SvgDriver: { readonly kind: \"SvgDriver\"; readonly name: string; render: typeof renderSvg }",
    "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nimport { SvgDriver } from 'fastinorganicchemistry/svg';\nconst scene = buildCrystalLatticeScene('HCP', { theme: 'manuscript-parchment' });\nconst svg = SvgDriver.render(scene);\nreturn { driver: SvgDriver.name, scene, svg };"
  },
  "renderCanvas": {
    "title": "renderCanvas(scene, ctx, options?)",
    "summary": "Vẽ toàn bộ các lớp SceneIR lên CanvasRenderingContext2D hoặc bất kỳ Canvas2DContextLike nào.",
    "signature": "renderCanvas(scene: SceneIR, ctx: Canvas2DContextLike, options?: RenderCanvasOptions): void",
    "exampleCode": "import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';\nimport { renderCanvas } from 'fastinorganicchemistry/canvas';\nconst scene = buildElectrochemicalCorrosionScene({ theme: 'cinema-dark' });\nlet drawCalls = 0;\nconst noop = () => { drawCalls += 1; };\nconst mockCtx = {\n  save: noop, restore: noop, scale: noop, clearRect: noop, fillRect: noop,\n  strokeRect: noop, beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop,\n  arc: noop, ellipse: noop, fill: noop, stroke: noop, setLineDash: noop, fillText: noop,\n  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n};\nrenderCanvas(scene, mockCtx);\nreturn { scene, canvasDrawCallsVerified: drawCalls, hint: 'Mở tab Canvas để xem kết xuất trực tiếp trên <canvas> HTML5!' };"
  },
  "CanvasDriver": {
    "title": "CanvasDriver",
    "summary": "Đối tượng Driver chuẩn đóng gói hàm renderCanvas cho kết xuất raster tốc độ cao.",
    "signature": "const CanvasDriver: { readonly kind: \"CanvasDriver\"; readonly name: string; render: typeof renderCanvas }",
    "exampleCode": "import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';\nimport { CanvasDriver } from 'fastinorganicchemistry/canvas';\nconst scene = buildTitrationCurveScene({ fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 });\nreturn { driverName: CanvasDriver.name, kind: CanvasDriver.kind, scene };"
  },
  "encodeJson": {
    "title": "encodeJson(target)",
    "summary": "Đóng gói dữ liệu trong envelope chuẩn { schemaVersion: \"2.0\", package: \"fastinorganicchemistry\", data }, bảo toàn BigInt và số đặc biệt.",
    "signature": "encodeJson<T>(target: T): string",
    "exampleCode": "import { encodeJson } from 'fastinorganicchemistry/serialization';\nconst encoded = encodeJson({\n  stoichRatio: { num: 5n, den: 1n },\n  infiniteRatio: Number.POSITIVE_INFINITY,\n  species: 'KMnO4 / FeSO4',\n});\nreturn { encoded, length: encoded.length };"
  },
  "decodeJson": {
    "title": "decodeJson(json)",
    "summary": "Giải mã chuỗi JSON envelope v2.0, khôi phục chính xác kiểu BigInt, NaN/Infinity và đóng băng kết quả.",
    "signature": "decodeJson<T = unknown>(json: string): T",
    "exampleCode": "import { encodeJson, decodeJson } from 'fastinorganicchemistry/serialization';\nconst raw = encodeJson({ ratio: { num: 3n, den: 2n }, limit: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(raw);\nreturn {\n  restored,\n  isBigIntRestored: typeof restored.ratio.num === 'bigint',\n  isFrozen: Object.isFrozen(restored),\n};"
  },
  "toTable": {
    "title": "toTable(rows, columns?, title?)",
    "summary": "Tạo đối tượng DataTable chuẩn bất biến để hiển thị trên tab Table hoặc xuất sang CSV.",
    "signature": "toTable(rows: readonly Record<string, unknown>[], columns?: readonly DataTableColumn[], title?: string): DataTable",
    "exampleCode": "import { HALOGEN_DATA } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn toTable(\n  HALOGEN_DATA.map((h) => ({ formula: h.formula, Z: h.atomicNumber, EN: h.electronegativity, E0: h.standardPotentialV })),\n  [\n    { key: 'formula', label: 'Đơn chất' },\n    { key: 'Z', label: 'Z', align: 'right' },\n    { key: 'EN', label: 'Độ âm điện', align: 'right' },\n    { key: 'E0', label: 'E° (V)', align: 'right' },\n  ],\n  'Bảng tóm tắt nhóm VIIA',\n);"
  },
  "toCsv": {
    "title": "toCsv(source)",
    "summary": "Xuất DataTable hoặc mảng đối tượng sang chuỗi CSV chuẩn RFC 4180.",
    "signature": "toCsv(source: DataTable | readonly Record<string, unknown>[]): string",
    "exampleCode": "import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';\nimport { toCsv } from 'fastinorganicchemistry/serialization';\nconst csv = toCsv(FLAME_TEST_COLORS);\nreturn { csv, lineCount: csv.split('\\n').length };"
  },
  "FASTINORGANICCHEMISTRY_ERROR_CODES": {
    "title": "FASTINORGANICCHEMISTRY_ERROR_CODES",
    "summary": "Danh sách bất biến gồm đúng 12 mã lỗi chuẩn hệ sinh thái js-compute-packages.",
    "signature": "const FASTINORGANICCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
    "exampleCode": "import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';\nreturn { totalCodes: FASTINORGANICCHEMISTRY_ERROR_CODES.length, codes: FASTINORGANICCHEMISTRY_ERROR_CODES };"
  },
  "FastInorganicChemistryError": {
    "title": "new FastInorganicChemistryError(code, operation, message, details?)",
    "summary": "Lớp lỗi chuyên biệt bất biến với thuộc tính code, operation và details.",
    "signature": "class FastInorganicChemistryError extends Error",
    "exampleCode": "import { FastInorganicChemistryError } from 'fastinorganicchemistry/errors';\nconst err = new FastInorganicChemistryError('INVALID_INPUT', 'solveCo2IntoAlkali', 'Số mol CO2 không được âm.', { field: 'co2Moles', received: -0.2 });\nreturn { name: err.name, code: err.code, operation: err.operation, message: err.message, details: err.details };"
  },
  "isFastInorganicChemistryError": {
    "title": "isFastInorganicChemistryError(value)",
    "summary": "Type guard kiểm tra một ngoại lệ bắt được có phải là FastInorganicChemistryError hay không.",
    "signature": "isFastInorganicChemistryError(value: unknown): value is FastInorganicChemistryError",
    "exampleCode": "import { lookupSubstance } from 'fastinorganicchemistry';\nimport { isFastInorganicChemistryError } from 'fastinorganicchemistry/errors';\ntry {\n  lookupSubstance('Unobtainium999');\n  return { caught: false };\n} catch (err) {\n  return {\n    caught: isFastInorganicChemistryError(err),\n    code: isFastInorganicChemistryError(err) ? err.code : null,\n    message: err.message,\n  };\n}"
  },
  "isFastInorganicChemistryErrorCode": {
    "title": "isFastInorganicChemistryErrorCode(value)",
    "summary": "Type guard kiểm tra một chuỗi có nằm trong 12 ErrorCode chuẩn hay không.",
    "signature": "isFastInorganicChemistryErrorCode(value: unknown): value is ErrorCode",
    "exampleCode": "import { isFastInorganicChemistryErrorCode } from 'fastinorganicchemistry/errors';\nreturn {\n  validCode: isFastInorganicChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastInorganicChemistryErrorCode('RANDOM_ERROR'),\n};"
  },
  "InorganicSubstance": {
    "title": "interface InorganicSubstance",
    "summary": "Hợp đồng BaseEntity<\"InorganicSubstance\"> mô tả một chất vô cơ bất biến.",
    "signature": "interface InorganicSubstance extends BaseEntity<\"InorganicSubstance\">",
    "exampleCode": "import { createInorganicSubstance } from 'fastinorganicchemistry';\nconst entity = createInorganicSubstance('BaSO4Spec', { formula: 'BaSO4' });\nreturn { kind: entity.kind, id: entity.id, formula: entity.formula, color: entity.color, molarMass: entity.molarMass };"
  },
  "MetalSample": {
    "title": "interface MetalSample",
    "summary": "Hợp đồng BaseEntity<\"MetalSample\"> biểu diễn mẫu kim loại với mạng tinh thể và tính khử.",
    "signature": "interface MetalSample extends BaseEntity<\"MetalSample\">",
    "exampleCode": "import { createMetalSample } from 'fastinorganicchemistry';\nconst m = createMetalSample('AlSample', { symbol: 'Al', massGrams: 5.4 });\nreturn m;"
  },
  "HardWaterSample": {
    "title": "interface HardWaterSample",
    "summary": "Hợp đồng BaseEntity<\"HardWaterSample\"> biểu diễn mẫu nước chứa Ca²⁺, Mg²⁺ và các anion.",
    "signature": "interface HardWaterSample extends BaseEntity<\"HardWaterSample\">",
    "exampleCode": "import { createHardWaterSample } from 'fastinorganicchemistry';\nreturn createHardWaterSample('TempHard', { volumeLiters: 2, caMolar: 0.002, mgMolar: 0.001, hco3Molar: 0.006 });"
  },
  "CoordinationComplex": {
    "title": "interface CoordinationComplex",
    "summary": "Hợp đồng BaseEntity<\"CoordinationComplex\"> mô tả phức chất kim loại chuyển tiếp.",
    "signature": "interface CoordinationComplex extends BaseEntity<\"CoordinationComplex\">",
    "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nreturn createCoordinationComplex('CoCl4', {\n  formula: '[CoCl4]2-',\n  centralMetal: 'Co',\n  oxidationState: 2,\n  ligands: [{ formula: 'Cl-', count: 4 }],\n  geometry: 'tetrahedral',\n});"
  },
  "SceneIR": {
    "title": "interface SceneIR",
    "summary": "Hợp đồng đồ họa trung gian phiên bản 2.0 gồm viewport, layers phân bước và latexLabels.",
    "signature": "interface SceneIR { readonly kind: \"SceneIR\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; ... }",
    "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nconst scene = buildCrystalLatticeScene('BCC');\nreturn { kind: scene.kind, version: scene.version, width: scene.width, height: scene.height, layerCount: scene.layers.length, scene };"
  },
  "ThemeSpec": {
    "title": "interface ThemeSpec",
    "summary": "Hợp đồng bảng màu ThemeSpec gồm id, meta (mode, printSafe, colorblindSafe) và 10 slots màu chuẩn.",
    "signature": "interface ThemeSpec { readonly id: ThemeId; readonly meta: ThemeMeta; readonly slots: ThemeSlots }",
    "exampleCode": "import { getTheme } from 'fastinorganicchemistry/themes';\nreturn getTheme('nordic-textbook');"
  },
  "DataTable": {
    "title": "interface DataTable",
    "summary": "Hợp đồng bảng dữ liệu chuẩn hóa gồm title, columns và rows bất biến.",
    "signature": "interface DataTable { readonly kind: \"DataTable\"; readonly columns: readonly DataTableColumn[]; readonly rows: ... }",
    "exampleCode": "import { toTable } from 'fastinorganicchemistry/serialization';\nreturn toTable(\n  [{ ion: 'Cu2+', color: 'Xanh lam' }, { ion: 'Fe3+', color: 'Vàng nâu' }, { ion: 'MnO4-', color: 'Tím đậm' }],\n  [{ key: 'ion', label: 'Ion dung dịch' }, { key: 'color', label: 'Màu đặc trưng' }],\n  'Mẫu đối tượng DataTable',\n);"
  },
  "ErrorCode": {
    "title": "type ErrorCode",
    "summary": "Kiểu union gồm đúng 12 mã lỗi chuẩn dùng chung toàn bộ hệ sinh thái js-compute-packages.",
    "signature": "type ErrorCode = \"INVALID_OPTION\" | \"INVALID_ID\" | ... | \"IO_ERROR\"",
    "exampleCode": "import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';\nreturn { count: FASTINORGANICCHEMISTRY_ERROR_CODES.length, errorCodes: FASTINORGANICCHEMISTRY_ERROR_CODES };"
  },
  "defineTheme": {
    "title": "defineTheme (fastinorganicchemistry/themes)",
    "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
    "signature": "defineTheme(id: string, spec: ThemeSpec): ThemeSpec",
    "exampleCode": "import { defineTheme, getTheme } from 'fastinorganicchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };"
  },
  "withTheme": {
    "title": "withTheme (fastinorganicchemistry/themes)",
    "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
    "signature": "withTheme<T>(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T",
    "exampleCode": "import { withTheme } from 'fastinorganicchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;"
  },
  "resolveContrastSafeColor": {
    "title": "resolveContrastSafeColor (fastinorganicchemistry/themes)",
    "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
    "signature": "resolveContrastSafeColor(preferred: string, fallback: string, background: string, minRatio?: number): string",
    "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastinorganicchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };"
  },
  "toThemeCssVars": {
    "title": "toThemeCssVars (fastinorganicchemistry/themes)",
    "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
    "signature": "toThemeCssVars(themeOrId?: ThemeId | ThemeSpec | string): Readonly<Record<string, string>>",
    "exampleCode": "import { toThemeCssVars } from 'fastinorganicchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };"
  }
};
