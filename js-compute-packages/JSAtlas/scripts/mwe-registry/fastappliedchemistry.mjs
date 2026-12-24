export const FASTAPPLIEDCHEMISTRY_MWES = {
  "VERSION": {
    "title": "Hằng số phiên bản thư viện",
    "summary": "Chuỗi phiên bản semver chuẩn của gói fastappliedchemistry (\"2.0.0\").",
    "signature": "const VERSION: \"2.0.0\"",
    "exampleCode": "import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { package: 'fastappliedchemistry', VERSION, VERSION_DATE };"
  },
  "VERSION_DATE": {
    "title": "Ngày phát hành phiên bản",
    "summary": "Chuỗi ngày phát hành theo định dạng ISO YYYY-MM-DD.",
    "signature": "const VERSION_DATE: string",
    "exampleCode": "import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { VERSION, VERSION_DATE, formatValid: /^\\d{4}-\\d{2}-\\d{2}$/.test(VERSION_DATE) };"
  },
  "requireVersion": {
    "title": "Kiểm tra yêu cầu phiên bản tối thiểu",
    "summary": "Xác minh gói hiện tại đáp ứng phiên bản tối thiểu minVersion, ngược lại ném FastAppliedChemistryError.",
    "signature": "requireVersion(minVersion: string): true",
    "exampleCode": "import { requireVersion, VERSION } from 'fastappliedchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, required: '2.0.0', compatible };"
  },
  "configureGlobal": {
    "title": "Cập nhật thiết lập mặc định toàn cục",
    "summary": "Cấu hình locale, theme, độ chính xác số học và tolerance mặc định cho ngữ cảnh mới.",
    "signature": "configureGlobal(options: GlobalSetupOptions): Readonly<GlobalSetup>",
    "exampleCode": "import { configureGlobal } from 'fastappliedchemistry';\nconst updated = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 3 });\nreturn updated;"
  },
  "getGlobalSetup": {
    "title": "Đọc thiết lập toàn cục hiện hành",
    "summary": "Trả về đối tượng thiết lập toàn cục đang có hiệu lực ở trạng thái bất biến.",
    "signature": "getGlobalSetup(): Readonly<GlobalSetup>",
    "exampleCode": "import { getGlobalSetup } from 'fastappliedchemistry';\nconst setup = getGlobalSetup();\nreturn { ...setup, isFrozen: Object.isFrozen(setup) };"
  },
  "createContext": {
    "title": "Khởi tạo ngữ cảnh tính toán cục bộ",
    "summary": "Tạo FastAppliedChemistryContext bất biến tách biệt với trạng thái toàn cục.",
    "signature": "createContext(options?: GlobalSetupOptions): FastAppliedChemistryContext",
    "exampleCode": "import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ theme: 'blueprint-cad', precision: 4, locale: 'vi' });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };"
  },
  "defaultContext": {
    "title": "Ngữ cảnh tính toán mặc định",
    "summary": "Thực thể FastAppliedChemistryContext mặc định đã được deepFreeze sẵn sàng sử dụng.",
    "signature": "const defaultContext: FastAppliedChemistryContext",
    "exampleCode": "import { defaultContext } from 'fastappliedchemistry';\nreturn defaultContext;"
  },
  "createCombustibleFuel": {
    "title": "Khởi tạo thực thể chất cháy (CombustibleFuel)",
    "summary": "Tạo thực thể chất cháy bất biến với thông số LEL, UEL, điểm chớp cháy, nhiệt tự bốc cháy và ΔH cháy.",
    "signature": "createCombustibleFuel(id: Identifier, options: CreateCombustibleFuelOptions): CombustibleFuel",
    "exampleCode": "import { createCombustibleFuel } from 'fastappliedchemistry';\nconst acetone = createCombustibleFuel('acetone_01', {\n  name: 'Acetone (Propanone)',\n  formula: 'C3H6O',\n  state: 'liquid',\n  fireClass: 'B',\n  molarMass: 58.08,\n  lelPct: 2.5,\n  uelPct: 12.8,\n  flashPointC: -20,\n  autoIgnitionC: 465,\n  enthalpyCombustionKJ: -1790,\n  carbonAtoms: 3,\n  hydrogenAtoms: 6,\n  oxygenAtoms: 1,\n});\nreturn acetone;"
  },
  "createFertilizer": {
    "title": "Khởi tạo thực thể phân bón (Fertilizer)",
    "summary": "Tạo thực thể phân bón với thành phần %N, %P₂O₅, %K₂O, bản chất pH và cờ ion tương kỵ.",
    "signature": "createFertilizer(id: Identifier, options: CreateFertilizerOptions): Fertilizer",
    "exampleCode": "import { createFertilizer } from 'fastappliedchemistry';\nconst dap = createFertilizer('fert_dap', {\n  name: 'Diammonium Phosphate (DAP)',\n  chemicalFormula: '(NH4)2HPO4',\n  category: 'npk-complex',\n  purityPct: 98,\n  nPct: 18,\n  p2o5Pct: 46,\n  k2oPct: 0,\n  phNature: 'alkaline',\n  containsAmmonium: true,\n  containsWaterSolublePhosphate: true,\n});\nreturn dap;"
  },
  "createCrudeOilFeed": {
    "title": "Khởi tạo nguồn dầu thô (CrudeOilFeed)",
    "summary": "Tạo mẫu dầu thô theo chỉ số tỷ trọng API, hàm lượng lưu huỳnh (%S) và khối lượng nạp tháp.",
    "signature": "createCrudeOilFeed(id: Identifier, options: CreateCrudeOilFeedOptions): CrudeOilFeed",
    "exampleCode": "import { createCrudeOilFeed } from 'fastappliedchemistry';\nconst bachHo = createCrudeOilFeed('crude_bach_ho', {\n  name: 'Dầu thô mỏ Bạch Hổ (Việt Nam)',\n  apiGravity: 38.6,\n  sulfurPct: 0.04,\n  massTonnes: 1000,\n});\nreturn bachHo;"
  },
  "createOrganicSubstrate": {
    "title": "Khởi tạo cơ chất hữu cơ (OrganicSubstrate)",
    "summary": "Mô tả cơ chất hữu cơ (alkane, alkene, dẫn xuất halogen, arene, carbonyl) cùng bậc carbon và dung môi.",
    "signature": "createOrganicSubstrate(id: Identifier, options: CreateOrganicSubstrateOptions): OrganicSubstrate",
    "exampleCode": "import { createOrganicSubstrate } from 'fastappliedchemistry';\nconst tBuBr = createOrganicSubstrate('tbu_br', {\n  name: 'tert-Butyl bromide',\n  formula: '(CH3)3C-Br',\n  degree: 'tertiary',\n  functionalGroup: 'haloalkane',\n  leavingGroup: 'Br-',\n  solvent: 'polar-protic',\n});\nreturn tBuBr;"
  },
  "createCoordinationComplex": {
    "title": "Khởi tạo phức chất kim loại chuyển tiếp",
    "summary": "Khởi tạo phức chất với ion trung tâm, số electron d, phối tử, độ mạnh trường phối tử và số phối trí.",
    "signature": "createCoordinationComplex(id: Identifier, options: CreateCoordinationComplexOptions): CoordinationComplex",
    "exampleCode": "import { createCoordinationComplex } from 'fastappliedchemistry';\nconst complex = createCoordinationComplex('fe_cn6', {\n  formula: '[Fe(CN)6]4-',\n  centralMetal: 'Fe',\n  oxidationState: 2,\n  dElectrons: 6,\n  ligand: 'CN-',\n  ligandFieldStrength: 'strong',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 33000,\n  pairingEnergyCm1: 17600,\n});\nreturn complex;"
  },
  "createTitrationExperiment": {
    "title": "Khởi tạo cấu hình thí nghiệm chuẩn độ",
    "summary": "Đóng gói thông số bình định mức, nồng độ chất cần chuẩn/chất chuẩn và số liệu các lần lặp thực nghiệm.",
    "signature": "createTitrationExperiment(id: Identifier, options: CreateTitrationExperimentOptions): TitrationExperiment",
    "exampleCode": "import { createTitrationExperiment } from 'fastappliedchemistry';\nconst exp = createTitrationExperiment('tit_ch3cooh', {\n  kindType: 'weak-acid-strong-base',\n  analyteName: 'CH3COOH',\n  titrantName: 'NaOH',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.1,\n  pKa: 4.76,\n  trialsMl: [24.9, 25.05, 25.0],\n});\nreturn exp;"
  },
  "createMoleculeGraph": {
    "title": "Khởi tạo đồ thị phân tử (MoleculeGraph)",
    "summary": "Tạo biểu diễn đồ thị hóa học gồm danh sách nguyên tử (đỉnh) và liên kết bậc 1/2/3/1.5 (cạnh).",
    "signature": "createMoleculeGraph(id: Identifier, options: CreateMoleculeGraphOptions): MoleculeGraph",
    "exampleCode": "import { createMoleculeGraph } from 'fastappliedchemistry';\nconst cyclopropane = createMoleculeGraph('mol_c3h6', {\n  name: 'Cyclopropane',\n  smiles: 'C1CC1',\n  atoms: [\n    { index: 0, element: 'C' },\n    { index: 1, element: 'C' },\n    { index: 2, element: 'C' },\n  ],\n  bonds: [\n    { from: 0, to: 1, order: 1 },\n    { from: 1, to: 2, order: 1 },\n    { from: 2, to: 0, order: 1 },\n  ],\n});\nreturn cyclopropane;"
  },
  "FUEL_PRESETS": {
    "title": "Bộ dữ liệu chuẩn 5 nhiên liệu cháy nổ",
    "summary": "Chứa các nhiên liệu chuẩn: methane, gasoline, ethanol, hydrogen và lpg-propane.",
    "signature": "const FUEL_PRESETS: Readonly<Record<FuelKey, CombustibleFuel>>",
    "exampleCode": "import { FUEL_PRESETS } from 'fastappliedchemistry';\nimport { createDataTable } from 'fastappliedchemistry/serialization';\nconst rows = Object.values(FUEL_PRESETS).map((f) => ({\n  name: f.name,\n  formula: f.formula,\n  fireClass: f.fireClass,\n  lelPct: f.lelPct,\n  uelPct: f.uelPct,\n  flashPointC: f.flashPointC,\n}));\nconst table = createDataTable('Danh mục nhiên liệu chuẩn FUEL_PRESETS', [\n  { key: 'name', label: 'Nhiên liệu' },\n  { key: 'formula', label: 'Công thức' },\n  { key: 'fireClass', label: 'Loại cháy' },\n  { key: 'lelPct', label: 'LEL', unit: '%' },\n  { key: 'uelPct', label: 'UEL', unit: '%' },\n  { key: 'flashPointC', label: 'Điểm chớp cháy', unit: '°C' },\n], rows);\nreturn { count: rows.length, table };"
  },
  "FERTILIZER_PRESETS": {
    "title": "Bộ dữ liệu chuẩn 11 loại phân bón hóa học",
    "summary": "Đầy đủ phân đạm (urea, NH₄NO₃, SA), phân lân (supe đơn/kép, lân nung chảy), kali (KCl, K₂SO₄), NPK và vôi.",
    "signature": "const FERTILIZER_PRESETS: Readonly<Record<FertilizerKey, Fertilizer>>",
    "exampleCode": "import { FERTILIZER_PRESETS } from 'fastappliedchemistry';\nimport { createDataTable } from 'fastappliedchemistry/serialization';\nconst rows = Object.values(FERTILIZER_PRESETS).map((f) => ({\n  name: f.name,\n  formula: f.chemicalFormula,\n  nPct: f.nPct,\n  p2o5Pct: f.p2o5Pct,\n  k2oPct: f.k2oPct,\n  phNature: f.phNature,\n}));\nconst table = createDataTable('Danh mục phân bón chuẩn FERTILIZER_PRESETS', [\n  { key: 'name', label: 'Loại phân bón' },\n  { key: 'formula', label: 'Công thức' },\n  { key: 'nPct', label: '%N' },\n  { key: 'p2o5Pct', label: '%P₂O₅' },\n  { key: 'k2oPct', label: '%K₂O' },\n  { key: 'phNature', label: 'Tính pH' },\n], rows);\nreturn { count: rows.length, table };"
  },
  "parseChemicalFormula": {
    "title": "Phân tích công thức hóa học thành số nguyên tử",
    "summary": "Hỗ trợ dấu ngoặc đơn/vuông lồng nhau và tinh thể ngậm nước (ví dụ CuSO4·5H2O, Fe2(SO4)3).",
    "signature": "parseChemicalFormula(formula: string): Readonly<Record<string, number>>",
    "exampleCode": "import { parseChemicalFormula } from 'fastappliedchemistry';\nreturn {\n  'Ca(H2PO4)2': parseChemicalFormula('Ca(H2PO4)2'),\n  'CuSO4.5H2O': parseChemicalFormula('CuSO4.5H2O'),\n};"
  },
  "computeCombustionAndExplosion": {
    "title": "Tính nhiệt cháy, thể tích không khí & áp suất nổ",
    "summary": "Tính nhiệt tỏa ra (kJ), lượng O₂/không khí cần thiết, áp suất khí cực đại khi nổ kín và chỉ số nổ bụi.",
    "signature": "computeCombustionAndExplosion(fuel: CombustibleFuel, options: CombustionExplosionOptions): CombustionExplosionResult",
    "exampleCode": "import { FUEL_PRESETS, computeCombustionAndExplosion } from 'fastappliedchemistry';\nreturn computeCombustionAndExplosion(FUEL_PRESETS['lpg-propane'], {\n  massGrams: 88.2,\n  chamberVolumeLiters: 500,\n  initialTempC: 25,\n  initialPressureAtm: 1.0,\n});"
  },
  "computeFertilizerNutrition": {
    "title": "Đánh giá độ dinh dưỡng phân bón (%N, %P₂O₅, %K₂O)",
    "summary": "Tính hàm lượng dinh dưỡng thực tế hiệu chỉnh theo độ tinh khiết và xuất nhãn độ dinh dưỡng NPK.",
    "signature": "computeFertilizerNutrition(fertilizer: Fertilizer, overridePurityPct?: number): FertilizerNutritionResult",
    "exampleCode": "import { FERTILIZER_PRESETS, computeFertilizerNutrition } from 'fastappliedchemistry';\nreturn computeFertilizerNutrition(FERTILIZER_PRESETS['superphosphate-double'], 72);"
  },
  "computeCropFertilizerPlan": {
    "title": "Tính lượng phân bón theo diện tích & tác động môi trường",
    "summary": "Tính khối lượng từng loại phân bón theo hecta cây trồng kèm đánh giá nguy cơ rửa trôi NO₃⁻ và phú dưỡng.",
    "signature": "computeCropFertilizerPlan(input: CropFertilizerPlanInput): CropFertilizerPlanResult",
    "exampleCode": "import { FERTILIZER_PRESETS, computeCropFertilizerPlan } from 'fastappliedchemistry';\nreturn computeCropFertilizerPlan({\n  cropName: 'Lúa vụ Đông Xuân',\n  areaHectares: 3.5,\n  targetN_KgPerHa: 110,\n  targetP2O5_KgPerHa: 60,\n  targetK2O_KgPerHa: 65,\n  soilRainfallMmPerYear: 1950,\n  fertilizers: [\n    FERTILIZER_PRESETS.urea,\n    FERTILIZER_PRESETS['superphosphate-single'],\n    FERTILIZER_PRESETS['potassium-chloride'],\n  ],\n});"
  },
  "computeOctaneAndBiofuel": {
    "title": "Tính chỉ số Octane (RON), xăng sinh học E5/E10 & phát thải CO₂",
    "summary": "Tính chỉ số octane hỗn hợp (isooctane = 100, heptane = 0, ethanol = 108) và lượng CO₂ sinh ra khi đốt cháy.",
    "signature": "computeOctaneAndBiofuel(components: readonly FuelBlendComponent[], options?: OctaneBiofuelOptions): OctaneBiofuelResult",
    "exampleCode": "import { computeOctaneAndBiofuel } from 'fastappliedchemistry';\nreturn computeOctaneAndBiofuel(\n  [\n    { name: 'RON92', volumePct: 90 },\n    { name: 'Ethanol', volumePct: 10 },\n  ],\n  { distanceKm: 250, fuelConsumptionLPer100Km: 6.8 }\n);"
  },
  "computeComplexEquilibrium": {
    "title": "Tính cân bằng tạo phức qua hằng số bền β & hiệu ứng Chelate",
    "summary": "Giải cân bằng M + nL ⇌ MLₙ tìm nồng độ ion kim loại tự do [M], pM, % tạo phức và thể tích chuẩn độ EDTA.",
    "signature": "computeComplexEquilibrium(input: ComplexEquilibriumInput): ComplexEquilibriumResult",
    "exampleCode": "import { computeComplexEquilibrium } from 'fastappliedchemistry';\nreturn computeComplexEquilibrium({\n  metalName: 'Ca2+',\n  ligandName: 'EDTA4-',\n  metalConcentrationM: 0.01,\n  ligandConcentrationM: 0.012,\n  stoichiometryN: 1,\n  logBeta: 10.69,\n  isChelate: true,\n  analyteVolumeMl: 50,\n});"
  },
  "computeMolecularMass": {
    "title": "Tính phân tử khối chính xác (Monoisotopic & Average Mass)",
    "summary": "Tính phân tử khối trung bình IUPAC (g/mol), khối lượng đơn đồng vị (Da) và % khối lượng từng nguyên tố.",
    "signature": "computeMolecularMass(formula: string): MolecularMassResult",
    "exampleCode": "import { computeMolecularMass } from 'fastappliedchemistry';\nreturn computeMolecularMass('CH3COOC2H5');"
  },
  "computeTitrationCurve": {
    "title": "Tính đường cong chuẩn độ Acid–Base & Oxi hóa–Khử (KMnO₄)",
    "summary": "Sinh tập điểm đường cong chuẩn độ (pH hoặc thế E theo V), điểm tương đương, chất chỉ thị và sai số thực nghiệm.",
    "signature": "computeTitrationCurve(experiment: TitrationExperiment, options?: { steps?: number }): TitrationCurveResult",
    "exampleCode": "import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';\nimport { buildTitrationLabScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst exp = createTitrationExperiment('redox_fe_kmno4', {\n  kindType: 'redox-fe2-kmno4',\n  analyteName: 'FeSO4 (0.1M)',\n  titrantName: 'KMnO4 (0.02M)',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.02,\n  trialsMl: [24.9, 25.05, 25.0],\n});\nconst result = computeTitrationCurve(exp);\nconst scene = buildTitrationLabScene(result, { theme: 'sgk-vietnam' });\nreturn { ...result, scene, svg: renderSvg(scene) };"
  },
  "formulateNpkBlend": {
    "title": "Giải bài toán phối trộn phân bón đạt tỉ lệ NPK mục tiêu",
    "summary": "Giải hệ tuyến tính 3×3 xác định khối lượng từng loại phân đơn/phức hợp và chất độn kèm kiểm tra tương kỵ.",
    "signature": "formulateNpkBlend(input: NpkBlendInput): NpkBlendResult",
    "exampleCode": "import { FERTILIZER_PRESETS, formulateNpkBlend } from 'fastappliedchemistry';\nreturn formulateNpkBlend({\n  nitrogenSource: FERTILIZER_PRESETS.urea,\n  phosphorusSource: FERTILIZER_PRESETS['superphosphate-double'],\n  potassiumSource: FERTILIZER_PRESETS['potassium-chloride'],\n  targetN_Kg: 16,\n  targetP2O5_Kg: 16,\n  targetK2O_Kg: 8,\n  totalBatchKg: 100,\n});"
  },
  "simulateFractionalDistillation": {
    "title": "Mô phỏng chưng cất phân đoạn dầu mỏ (7 tầng sôi)",
    "summary": "Tính hiệu suất và khối lượng 7 phân đoạn từ khí đồng hành (<40°C) đến nhựa đường (>500°C) theo độ API.",
    "signature": "simulateFractionalDistillation(feed: CrudeOilFeed, options?: { furnaceTempC?: number }): FractionalDistillationResult",
    "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feed = createCrudeOilFeed('bach_ho', { name: 'Dầu thô Bạch Hổ', apiGravity: 38.6, sulfurPct: 0.04, massTonnes: 1000 });\nconst result = simulateFractionalDistillation(feed);\nconst scene = buildDistillationColumnScene(result, { theme: 'sgk-vietnam' });\nreturn { ...result, scene, svg: renderSvg(scene) };"
  },
  "computeRefiningProcess": {
    "title": "Mô phỏng Cracking, Reforming xúc tác & Khử lưu huỳnh HDS",
    "summary": "Tính hiệu suất xăng, mức tăng chỉ số octane (RON), lượng H₂ sinh/tiêu thụ và tỉ lệ khử lưu huỳnh.",
    "signature": "computeRefiningProcess(processType: RefiningProcessType, input: RefiningProcessInput): RefiningProcessResult",
    "exampleCode": "import { computeRefiningProcess } from 'fastappliedchemistry';\nreturn computeRefiningProcess('catalytic-reforming', {\n  feedMassTonnes: 400,\n  initialOctane: 64,\n  temperatureC: 495,\n});"
  },
  "simulateOrganicMechanism": {
    "title": "Mô phỏng bước sơ cấp 8 cơ chế phản ứng hữu cơ chuẩn",
    "summary": "Phân tích tốc độ, hóa học lập thể, quy tắc chọn lọc (Markovnikov, Zaitsev, ortho/para–meta) và từng bước sơ cấp.",
    "signature": "simulateOrganicMechanism(mechanismType: MechanismKind, input: OrganicMechanismInput): OrganicMechanismResult",
    "exampleCode": "import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';\nimport { buildMechanismScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst propene = createOrganicSubstrate('propene', {\n  name: 'Propene',\n  formula: 'CH3-CH=CH2',\n  degree: 'secondary',\n  functionalGroup: 'alkene',\n});\nconst mech = simulateOrganicMechanism('A_E', { substrate: propene, reagent: 'HBr' });\nconst scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });\nreturn { ...mech, scene, svg: renderSvg(scene) };"
  },
  "analyzeComplexVB": {
    "title": "Dự đoán lai hóa, hình học & từ tính phức chất (Thuyết VB)",
    "summary": "Xác định lai hóa (sp, sp³, dsp², d²sp³, sp³d²), phức orbital trong/ngoài, số electron độc thân và momen từ μ (BM).",
    "signature": "analyzeComplexVB(complex: CoordinationComplex): ComplexVBResult",
    "exampleCode": "import { createCoordinationComplex, analyzeComplexVB } from 'fastappliedchemistry';\nconst niCn4 = createCoordinationComplex('ni_cn4', {\n  formula: '[Ni(CN)4]2-',\n  centralMetal: 'Ni',\n  oxidationState: 2,\n  dElectrons: 8,\n  ligand: 'CN-',\n  ligandFieldStrength: 'strong',\n  coordinationNumber: 4,\n});\nreturn analyzeComplexVB(niCn4);"
  },
  "analyzeComplexCFT": {
    "title": "Phân tích tách mức orbital d & màu sắc phức chất (Thuyết CFT)",
    "summary": "Tính tách mức Δ_o/Δ_t, phức spin cao/thấp, năng lượng bền hóa trường tinh thể CFSE, bước sóng λ hấp thụ và màu quan sát.",
    "signature": "analyzeComplexCFT(complex: CoordinationComplex): ComplexCFTResult",
    "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst tiAq = createCoordinationComplex('ti_h2o6', {\n  formula: '[Ti(H2O)6]3+',\n  centralMetal: 'Ti',\n  oxidationState: 3,\n  dElectrons: 1,\n  ligand: 'H2O',\n  ligandFieldStrength: 'moderate',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 20300,\n});\nconst cft = analyzeComplexCFT(tiAq);\nconst scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });\nreturn { ...cft, scene, svg: renderSvg(scene) };"
  },
  "balanceChemicalEquation": {
    "title": "Cân bằng phương trình hóa học bằng Đại số tuyến tính (BigRat)",
    "summary": "Giải không gian nghiệm rỗng (nullspace) của ma trận bảo toàn nguyên tố bằng số hữu tỷ chính xác BigInt/BigRat.",
    "signature": "balanceChemicalEquation(equation: string): BalancedEquationResult",
    "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nreturn balanceChemicalEquation('KMnO4 + FeSO4 + H2SO4 -> Fe2(SO4)3 + MnSO4 + K2SO4 + H2O');"
  },
  "analyzeLabExperiment": {
    "title": "Thiết kế & xử lý thí nghiệm thực hành (Ester, Xà phòng, Sai số, GHS)",
    "summary": "Tính hiệu suất cân bằng điều chế ethyl acetate, xà phòng hóa, định tính vô cơ–hữu cơ, sai số thực nghiệm và nhãn GHS.",
    "signature": "analyzeLabExperiment(input: LabExperimentInput): LabExperimentResult",
    "exampleCode": "import { analyzeLabExperiment } from 'fastappliedchemistry';\nreturn analyzeLabExperiment({\n  kind: 'ester-synthesis',\n  acidMol: 0.5,\n  alcoholMol: 0.75,\n  equilibriumK: 4.0,\n});"
  },
  "analyzeMolecularGraph": {
    "title": "Phân tích đồ thị phân tử & chuỗi SMILES rút gọn (Cheminformatics)",
    "summary": "Đọc chuỗi SMILES hoặc MoleculeGraph để tính bậc đỉnh, số vòng (E - V + C), độ bất bão hòa IHD và chỉ số topo Wiener.",
    "signature": "analyzeMolecularGraph(smilesOrGraph: string | MoleculeGraph): MolecularGraphAnalysisResult",
    "exampleCode": "import { analyzeMolecularGraph } from 'fastappliedchemistry';\nreturn {\n  benzene: analyzeMolecularGraph('c1ccccc1'),\n  ethylAcetate: analyzeMolecularGraph('CC(=O)OCC'),\n};"
  },
  "analyzeFireTriangle": {
    "title": "Phân tích Tam giác Cháy nổ & Dải LEL–UEL",
    "summary": "Kiểm tra đủ 3 đỉnh tam giác cháy (chất cháy, O₂ ≥ 14%, nguồn nhiệt) và vị trí nồng độ so với dải nổ LEL–UEL.",
    "signature": "analyzeFireTriangle(input: FireTriangleInput): FireTriangleResult",
    "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst res = analyzeFireTriangle({\n  fuel: FUEL_PRESETS.methane,\n  fuelConcentrationPct: 9.2,\n  oxygenPct: 21,\n  ambientTempC: 28,\n  hasSpark: true,\n});\nconst scene = buildFireTriangleScene(res, { theme: 'sgk-vietnam' });\nreturn { ...res, scene, svg: renderSvg(scene) };"
  },
  "classifyFireAndExtinguisher": {
    "title": "Phân loại đám cháy (A–F) & cảnh báo chất chữa cháy nguy hiểm",
    "summary": "Xếp loại đám cháy chuẩn, đề xuất bình chữa cháy phù hợp và cảnh báo phản ứng nguy hiểm (nước với Na/Mg hoặc xăng dầu).",
    "signature": "classifyFireAndExtinguisher(input: FireClassificationInput): FireClassificationResult",
    "exampleCode": "import { classifyFireAndExtinguisher } from 'fastappliedchemistry';\nreturn classifyFireAndExtinguisher({\n  material: 'Kim loại Magnesium (Mg) và Natri (Na) trong phòng thí nghiệm',\n  proposedAgent: 'water',\n});"
  },
  "checkFertilizerCompatibility": {
    "title": "Phát hiện tương kỵ hóa học khi phối trộn phân bón",
    "summary": "Cảnh báo mất đạm NH₃ (phân ammonium + vôi Ca(OH)₂), thoái hóa lân kết tủa Ca₃(PO₄)₂ và hiện tượng chảy rữa.",
    "signature": "checkFertilizerCompatibility(fertilizers: readonly Fertilizer[]): FertilizerCompatibilityResult",
    "exampleCode": "import { FERTILIZER_PRESETS, checkFertilizerCompatibility } from 'fastappliedchemistry';\nreturn checkFertilizerCompatibility([\n  FERTILIZER_PRESETS['ammonium-sulfate'],\n  FERTILIZER_PRESETS['superphosphate-single'],\n  FERTILIZER_PRESETS['hydrated-lime'],\n]);"
  },
  "analyzeBondCleavageAndStability": {
    "title": "Phân tích phân cắt liên kết & so sánh độ bền gốc tự do / carbocation",
    "summary": "Phân biệt phân cắt đồng li vs dị li và xếp hạng độ bền theo bậc C, hiệu ứng +I/-I, siêu liên hợp α-H và cộng hưởng.",
    "signature": "analyzeBondCleavageAndStability(speciesList: readonly OrganicSpeciesSpec[]): BondCleavageStabilityResult",
    "exampleCode": "import { analyzeBondCleavageAndStability } from 'fastappliedchemistry';\nreturn analyzeBondCleavageAndStability([\n  { label: 'Methyl', formula: 'CH3+', intermediateType: 'carbocation', degree: 'methyl', alphaHydrogens: 0 },\n  { label: 'Bậc 1 (Ethyl)', formula: 'CH3CH2+', intermediateType: 'carbocation', degree: 'primary', alphaHydrogens: 3 },\n  { label: 'Bậc 2 (Isopropyl)', formula: '(CH3)2CH+', intermediateType: 'carbocation', degree: 'secondary', alphaHydrogens: 6 },\n  { label: 'Bậc 3 (tert-Butyl)', formula: '(CH3)3C+', intermediateType: 'carbocation', degree: 'tertiary', alphaHydrogens: 9 },\n  { label: 'Benzylic', formula: 'C6H5CH2+', intermediateType: 'carbocation', degree: 'benzylic', alphaHydrogens: 0, resonanceStructures: 4 },\n]);"
  },
  "THEME_IDS": {
    "title": "Danh sách 12 ThemeId tiêu chuẩn",
    "summary": "Mảng bất biến liệt kê đầy đủ 12 mã giao diện chuẩn webdocs (sgk-vietnam đến risograph-studio).",
    "signature": "const THEME_IDS: readonly ThemeId[]",
    "exampleCode": "import { THEME_IDS, listThemes } from 'fastappliedchemistry/themes';\nreturn { count: THEME_IDS.length, ids: THEME_IDS, themes: listThemes() };"
  },
  "THEME_SPECS": {
    "title": "Từ điển thông số đầy đủ của 12 ThemeSpec",
    "summary": "Bản đồ từ ThemeId sang ThemeSpec (meta, showBackground, slots màu canvas/grid/axis/ink/series).",
    "signature": "const THEME_SPECS: Readonly<Record<ThemeId, ThemeSpec>>",
    "exampleCode": "import { THEME_SPECS, contrastRatio } from 'fastappliedchemistry/themes';\nconst themes = Object.values(THEME_SPECS);\nconst minContrast = Math.min(...themes.map((t) => contrastRatio(t.slots.ink, t.slots.canvas)));\nreturn { totalThemes: themes.length, minContrastRatio: minContrast, themes };"
  },
  "getTheme": {
    "title": "Lấy ThemeSpec theo mã ThemeId",
    "summary": "Trả về ThemeSpec bất biến tương ứng với ThemeId, ném NOT_FOUND nếu mã không hợp lệ.",
    "signature": "getTheme(id: ThemeId): ThemeSpec",
    "exampleCode": "import { getTheme } from 'fastappliedchemistry/themes';\nreturn getTheme('blueprint-cad');"
  },
  "resolveTheme": {
    "title": "Chuẩn hóa ThemeId hoặc ThemeSpec",
    "summary": "Trả về ThemeSpec mặc định (sgk-vietnam) khi undefined, hoặc phân giải từ ID/object truyền vào.",
    "signature": "resolveTheme(idOrSpec?: ThemeId | ThemeSpec): ThemeSpec",
    "exampleCode": "import { resolveTheme } from 'fastappliedchemistry/themes';\nreturn { theme: resolveTheme('chalkboard-atelier') };"
  },
  "listThemes": {
    "title": "Liệt kê danh sách Theme theo chế độ sáng/tối",
    "summary": "Lọc toàn bộ 12 theme hoặc tách riêng 7 theme sáng (\"light\") và 5 theme tối (\"dark\").",
    "signature": "listThemes(mode?: \"light\" | \"dark\"): readonly ThemeSpec[]",
    "exampleCode": "import { listThemes } from 'fastappliedchemistry/themes';\nconst darkThemes = listThemes('dark');\nreturn { mode: 'dark', count: darkThemes.length, themes: darkThemes };"
  },
  "contrastRatio": {
    "title": "Tính tỉ số tương phản màu WCAG 2.1",
    "summary": "Tính tỉ số tương phản (1.00–21.00) giữa hai mã màu hex theo độ chói tương đối sRGB.",
    "signature": "contrastRatio(foregroundHex: string, backgroundHex: string): number",
    "exampleCode": "import { contrastRatio, getTheme } from 'fastappliedchemistry/themes';\nconst sgk = getTheme('sgk-vietnam');\nconst cad = getTheme('blueprint-cad');\nreturn {\n  sgkInkVsCanvas: contrastRatio(sgk.slots.ink, sgk.slots.canvas),\n  sgkPrimaryVsCanvas: contrastRatio(sgk.slots.primary, sgk.slots.canvas),\n  cadInkVsCanvas: contrastRatio(cad.slots.ink, cad.slots.canvas),\n};"
  },
  "isWcagAA": {
    "title": "Kiểm tra đạt chuẩn WCAG AA",
    "summary": "Kiểm tra cặp màu có đạt >= 4.5 (chữ thường) hoặc >= 3.0 (chữ lớn) theo tiêu chuẩn WCAG 2.1 AA.",
    "signature": "isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean",
    "exampleCode": "import { THEME_IDS, getTheme, isWcagAA } from 'fastappliedchemistry/themes';\nconst allPass = THEME_IDS.every((id) => {\n  const t = getTheme(id);\n  return isWcagAA(t.slots.ink, t.slots.canvas);\n});\nreturn { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };"
  },
  "isThemeId": {
    "title": "Type guard kiểm tra ThemeId hợp lệ",
    "summary": "Kiểm tra giá trị bất kỳ có thuộc danh sách 12 ThemeId chuẩn hay không.",
    "signature": "isThemeId(value: unknown): value is ThemeId",
    "exampleCode": "import { isThemeId } from 'fastappliedchemistry/themes';\nreturn {\n  sgkVietnam: isThemeId('sgk-vietnam'),\n  obsidianGlass: isThemeId('obsidian-glass'),\n  randomName: isThemeId('neon-custom'),\n};"
  },
  "buildFireTriangleScene": {
    "title": "Dựng SceneIR Tam giác Cháy nổ & Dải LEL–UEL",
    "summary": "Dựng sơ đồ 3 lớp tách bước: Tam giác cháy (Nhiên liệu – O₂ – Nhiệt), thanh LEL–UEL và hộp thông số an toàn.",
    "signature": "buildFireTriangleScene(analysis: FireTriangleResult, options?: { width?: number; height?: number; theme?: ThemeId }): SceneIR",
    "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst analysis = analyzeFireTriangle({\n  fuel: FUEL_PRESETS.gasoline,\n  fuelConcentrationPct: 4.2,\n  oxygenPct: 21,\n  ambientTempC: 30,\n  hasSpark: true,\n});\nconst scene = buildFireTriangleScene(analysis, { theme: 'sgk-vietnam' });\nreturn { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "buildDistillationColumnScene": {
    "title": "Dựng SceneIR Tháp Chưng cất Phân đoạn Dầu mỏ",
    "summary": "Trực quan hóa lò gia nhiệt, tháp 7 đĩa phân đoạn, dải nhiệt độ sôi và biểu đồ thanh hiệu suất sản phẩm từng tầng.",
    "signature": "buildDistillationColumnScene(result: FractionalDistillationResult, options?: SceneOptions): SceneIR",
    "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nconst feed = createCrudeOilFeed('brent', { name: 'Dầu thô Brent', apiGravity: 38, sulfurPct: 0.37, massTonnes: 500 });\nreturn buildDistillationColumnScene(simulateFractionalDistillation(feed), { theme: 'nordic-textbook' });"
  },
  "buildMechanismScene": {
    "title": "Dựng SceneIR Sơ đồ Cơ chế Phản ứng & Mũi tên cong",
    "summary": "Vẽ các bước sơ cấp, bước quyết định tốc độ (RDS), mũi tên cong biểu diễn dịch chuyển cặp electron và sản phẩm chính.",
    "signature": "buildMechanismScene(mechanism: OrganicMechanismResult, options?: SceneOptions): SceneIR",
    "exampleCode": "import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';\nimport { buildMechanismScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst toluene = createOrganicSubstrate('toluene', {\n  name: 'Toluene',\n  formula: 'C6H5-CH3',\n  degree: 'benzylic',\n  functionalGroup: 'arene',\n  substituent: '-CH3',\n});\nconst mech = simulateOrganicMechanism('S_EAr', { substrate: toluene, reagent: 'HNO3 / H2SO4 đặc' });\nconst scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });\nreturn { mechanism: mech.mechanism, directingEffect: mech.directingEffect, scene, svg: renderSvg(scene) };"
  },
  "buildCrystalFieldScene": {
    "title": "Dựng SceneIR Giản đồ Tách mức Orbital d (Thuyết CFT)",
    "summary": "Vẽ giản đồ năng lượng ion tự do → trường cầu → tách mức t₂g/eg (hoặc e/t₂) kèm mũi tên spin, Δ_o và ô màu thực tế.",
    "signature": "buildCrystalFieldScene(cft: ComplexCFTResult, options?: SceneOptions): SceneIR",
    "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feH2O = createCoordinationComplex('fe_h2o6', {\n  formula: '[Fe(H2O)6]2+',\n  centralMetal: 'Fe',\n  oxidationState: 2,\n  dElectrons: 6,\n  ligand: 'H2O',\n  ligandFieldStrength: 'weak',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 10400,\n});\nconst cft = analyzeComplexCFT(feH2O);\nconst scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });\nreturn { configuration: cft.configuration, spinState: cft.spinState, scene, svg: renderSvg(scene) };"
  },
  "buildTitrationLabScene": {
    "title": "Dựng SceneIR Bộ Burette & Đồ thị Đường cong Chuẩn độ",
    "summary": "Kết hợp sơ đồ lắp ráp giá đỡ–burette–bình tam giác bên trái và đồ thị chuẩn độ kèm điểm tương đương bên phải.",
    "signature": "buildTitrationLabScene(titration: TitrationCurveResult, options?: SceneOptions): SceneIR",
    "exampleCode": "import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';\nimport { buildTitrationLabScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst exp = createTitrationExperiment('ch3cooh_naoh', {\n  kindType: 'weak-acid-strong-base',\n  analyteName: 'CH3COOH',\n  titrantName: 'NaOH',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.1,\n  pKa: 4.76,\n});\nconst curve = computeTitrationCurve(exp);\nconst scene = buildTitrationLabScene(curve, { theme: 'sgk-vietnam' });\nreturn { equivalenceVolumeMl: curve.equivalenceVolumeMl, equivalenceYValue: curve.equivalenceYValue, scene, svg: renderSvg(scene) };"
  },
  "buildEsterApparatusScene": {
    "title": "Dựng SceneIR Sơ đồ Lắp ráp Bình cầu Điều chế Ester",
    "summary": "Vẽ bộ dụng cụ chưng cất điều chế ethyl acetate gồm bình cầu đun cách thủy, nhiệt kế, ống sinh hàn Liebig và bình hứng.",
    "signature": "buildEsterApparatusScene(options?: { esterName?: string; boilingTempC?: number; theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = buildEsterApparatusScene({\n  esterName: 'Ethyl Acetate (CH₃COOC₂H₅)',\n  boilingTempC: 77,\n  theme: 'sgk-vietnam',\n});\nreturn { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "createSceneBuilder": {
    "title": "Trình dựng SceneIR dạng chuỗi (Fluent SceneBuilder)",
    "summary": "Tạo SceneIR tùy biến theo hệ tọa độ thế giới (setViewport) hoặc tọa độ pixel với polyline, arrow, curvedArrow, text/KaTeX.",
    "signature": "createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
    "exampleCode": "import { createSceneBuilder } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', title: 'Áp suất nổ theo % CH4' })\n  .setViewport({ x: [0, 18], y: [0, 9] })\n  .addPolyline({ id: 'pressure', points: [[5, 1], [6.5, 4.2], [8.5, 7.6], [9.5, 8.4], [11.5, 6.9], [13.5, 3.8], [15, 1]] })\n  .addCircle({ id: 'peak', center: [9.5, 8.4], radius: 5 })\n  .addText({ id: 'peakLabel', at: [9.8, 8.2], text: 'P_max ≈ 8,4 bar' })\n  .build();\nreturn { scene, svg: renderSvg(scene) };"
  },
  "buildScene": {
    "title": "Lắp ráp SceneIR đa hình từ Layer hoặc Kết quả Compute",
    "summary": "Chấp nhận mảng SceneLayer[] hoặc bất kỳ kết quả compute trực quan hóa nào để tạo SceneIR bất biến.",
    "signature": "buildScene(input: BuildSceneInput, options?: SceneBuilderOptions): SceneIR",
    "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst fire = analyzeFireTriangle({ fuel: FUEL_PRESETS.ethanol, fuelConcentrationPct: 6.5, oxygenPct: 21, ambientTempC: 25, hasSpark: true });\nconst scene = buildScene(fire, { theme: 'blueprint-cad' });\nreturn { theme: scene.theme, scene, svg: renderSvg(scene) };"
  },
  "fitViewport": {
    "title": "Tính khung chiếu tọa độ Viewport2D",
    "summary": "Ánh xạ miền giá trị thế giới (Bounds2D) vào kích thước khung vẽ kèm vùng lề padding.",
    "signature": "fitViewport(bounds: Bounds2D, options?: { width?: number; height?: number; padding?: Partial<Padding> }): Viewport2D",
    "exampleCode": "import { fitViewport } from 'fastappliedchemistry/ir';\nreturn fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });"
  },
  "toViewportPoint": {
    "title": "Chuyển tọa độ thế giới sang tọa độ pixel",
    "summary": "Biến đổi điểm [x, y] từ miền khoa học sang [px, py] trên khung SVG/Canvas.",
    "signature": "toViewportPoint(point: Point2D, viewport: Viewport2D): Point2D",
    "exampleCode": "import { fitViewport, toViewportPoint } from 'fastappliedchemistry/ir';\nconst vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });\nconst eqPoint = toViewportPoint([25, 7], vp);\nreturn { world: '(25 mL, pH 7)', pixelX: eqPoint[0], pixelY: eqPoint[1] };"
  },
  "niceTicks": {
    "title": "Sinh vạch chia trục đẹp tự động",
    "summary": "Tính danh sách các mốc chia chẵn (1, 2, 5 × 10ⁿ) trong khoảng [min, max].",
    "signature": "niceTicks(min: number, max: number, maxTicks?: number): readonly number[]",
    "exampleCode": "import { niceTicks } from 'fastappliedchemistry/ir';\nreturn { pHTicks: niceTicks(0, 14, 8), volumeTicks: niceTicks(0, 50, 6) };"
  },
  "axesLayer": {
    "title": "Tạo lớp hệ trục & lưới tọa độ (SceneLayer)",
    "summary": "Tạo lớp SceneLayer hoàn chỉnh gồm lưới, trục có mũi tên, vạch chia và tiêu đề trục X/Y.",
    "signature": "axesLayer(viewport: Viewport2D, themeId?: ThemeId, options?: AxesOptions): SceneLayer",
    "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 580, height: 320 });\nconst scene = buildScene([\n  axesLayer(vp, 'sgk-vietnam', { xLabel: 'Thể tích NaOH (mL)', yLabel: 'pH' }),\n  legendLayer([{ label: 'Đường chuẩn độ HCl', color: '#1D4ED8' }], { x: 360, y: 24 }),\n], { width: 580, height: 320, theme: 'sgk-vietnam', bounds: vp.bounds });\nreturn { scene, svg: renderSvg(scene) };"
  },
  "legendLayer": {
    "title": "Tạo lớp chú giải màu (Legend SceneLayer)",
    "summary": "Dựng hộp chú giải gồm ô màu đại diện và nhãn văn bản theo bảng màu ThemeSpec.",
    "signature": "legendLayer(entries: readonly LegendEntry[], options?: LegendOptions): SceneLayer",
    "exampleCode": "import { legendLayer, buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst leg = legendLayer([\n  { label: 'Vùng an toàn (< LEL)', color: '#0F766E' },\n  { label: 'Vùng dễ nổ (LEL – UEL)', color: '#C2410C' },\n  { label: 'Vùng giàu nhiên liệu (> UEL)', color: '#B45309' },\n], { x: 36, y: 32, theme: 'sgk-vietnam' });\nconst scene = buildScene([leg], { width: 320, height: 140, theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };"
  },
  "hitTestScene": {
    "title": "Dò đối tượng đồ họa theo tọa độ con trỏ (Hit Testing)",
    "summary": "Tìm tất cả phần tử đồ họa nằm trong bán kính tolerancePx quanh tọa độ (x, y) sắp theo khoảng cách tăng dần.",
    "signature": "hitTestScene(scene: SceneIR, point: readonly [number, number], tolerancePx?: number): readonly HitTestMatch[]",
    "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene, hitTestScene } from 'fastappliedchemistry/ir';\nconst scene = buildFireTriangleScene(analyzeFireTriangle({ fuel: FUEL_PRESETS.methane, fuelConcentrationPct: 8, oxygenPct: 21, ambientTempC: 25, hasSpark: true }));\nreturn { queryPoint: [185, 76], hits: hitTestScene(scene, [185, 76], 24) };"
  },
  "getSceneLatexLabels": {
    "title": "Trích xuất danh sách nhãn KaTeX từ SceneIR",
    "summary": "Trả về mọi nhãn công thức LaTeX kèm tọa độ (x, y) và layerId để lớp trình chiếu overlay bằng KaTeX.",
    "signature": "getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[]",
    "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene, getSceneLatexLabels } from 'fastappliedchemistry/ir';\nconst cft = analyzeComplexCFT(createCoordinationComplex('cu_aq', { formula: '[Cu(H2O)6]2+', centralMetal: 'Cu', oxidationState: 2, dElectrons: 9, ligand: 'H2O', ligandFieldStrength: 'moderate', coordinationNumber: 6, deltaSplittingCm1: 12600 }));\nconst scene = buildCrystalFieldScene(cft);\nreturn { count: getSceneLatexLabels(scene).length, labels: getSceneLatexLabels(scene) };"
  },
  "renderSvg": {
    "title": "Kết xuất SceneIR thành chuỗi SVG chuẩn",
    "summary": "Sinh thẻ <svg xmlns=\"http://www.w3.org/2000/svg\"> có cấu trúc <g data-layer=\"...\"> và tuyệt đối không chứa script.",
    "signature": "renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
    "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nreturn renderSvg(buildEsterApparatusScene({ theme: 'cinema-dark' }), { title: 'Bộ dụng cụ điều chế este' });"
  },
  "SvgDriver": {
    "title": "Lớp trình kết xuất SVG (SvgDriver)",
    "summary": "Driver hướng đối tượng lưu cấu hình kết xuất SVG mặc định cho nhiều SceneIR liên tiếp.",
    "signature": "new SvgDriver(options?: SvgRenderOptions).render(scene: SceneIR, options?: SvgRenderOptions): string",
    "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { SvgDriver } from 'fastappliedchemistry/svg';\nconst driver = new SvgDriver({ scale: 1.2 });\nreturn driver.renderToString(buildEsterApparatusScene({ theme: 'manuscript-parchment' }));"
  },
  "renderCanvas": {
    "title": "Kết xuất SceneIR lên bề mặt Canvas 2D",
    "summary": "Vẽ toàn bộ các nguyên thủy hình học và mũi tên cong của SceneIR lên CanvasContext2DLike (không phụ thuộc DOM).",
    "signature": "renderCanvas(scene: SceneIR, ctx: CanvasContext2DLike, options?: CanvasRenderOptions): void",
    "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderCanvas } from 'fastappliedchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst feed = createCrudeOilFeed('c1', { name: 'Dầu thô Rạng Đông', apiGravity: 37.5, sulfurPct: 0.05, massTonnes: 800 });\nconst scene = buildDistillationColumnScene(simulateFractionalDistillation(feed), { theme: 'blueprint-cad' });\nreturn { summary: renderCanvas(scene, ctx), scene };"
  },
  "CanvasDriver": {
    "title": "Lớp trình kết xuất Canvas 2D (CanvasDriver)",
    "summary": "Đóng gói renderCanvas với cấu hình DPR và bộ lọc lớp mặc định cho trình duyệt và OffscreenCanvas.",
    "signature": "new CanvasDriver(options?: CanvasRenderOptions).render(scene: SceneIR, ctx: CanvasContext2DLike): void",
    "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { CanvasDriver } from 'fastappliedchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst complex = createCoordinationComplex('co_f6', { formula: '[CoF6]3-', centralMetal: 'Co', oxidationState: 3, dElectrons: 6, ligand: 'F-', ligandFieldStrength: 'weak', coordinationNumber: 6, deltaSplittingCm1: 13000 });\nconst scene = buildCrystalFieldScene(analyzeComplexCFT(complex), { theme: 'obsidian-glass' });\nconst driver = new CanvasDriver({ scale: 1.5 });\nreturn { summary: driver.render(scene, ctx), scene };"
  },
  "createDataTable": {
    "title": "Khởi tạo bảng dữ liệu bất biến (DataTable)",
    "summary": "Đóng gói cột (key, label, unit, align) và các hàng dữ liệu vào cấu trúc DataTable đã deepFreeze.",
    "signature": "createDataTable(title: string, columns: readonly DataTableColumn[], rows: readonly Row[]): DataTable",
    "exampleCode": "import { createDataTable } from 'fastappliedchemistry/serialization';\nreturn createDataTable('So sánh 3 quá trình chế biến dầu mỏ', [\n  { key: 'process', label: 'Quá trình' },\n  { key: 'temp', label: 'Nhiệt độ', unit: '°C', align: 'right' },\n  { key: 'catalyst', label: 'Xúc tác' },\n  { key: 'goal', label: 'Mục tiêu chính' },\n], [\n  { process: 'Cracking xúc tác (FCC)', temp: 500, catalyst: 'Zeolite', goal: 'Tăng hiệu suất xăng từ dầu nặng' },\n  { process: 'Reforming xúc tác', temp: 490, catalyst: 'Pt–Re / Al₂O₃', goal: 'Tăng chỉ số octane (RON) & arene' },\n  { process: 'Khử lưu huỳnh (HDS)', temp: 360, catalyst: 'Co–Mo / Al₂O₃', goal: 'Loại bỏ S thành H₂S đạt chuẩn Euro 5' },\n]);"
  },
  "toCsv": {
    "title": "Xuất DataTable sang chuỗi CSV chuẩn RFC-4180",
    "summary": "Chuyển đổi bảng DataTable sang chuỗi CSV có escape dấu phẩy, ngoặc kép và đơn vị ở tiêu đề cột.",
    "signature": "toCsv(table: DataTable): string",
    "exampleCode": "import { createDataTable, toCsv } from 'fastappliedchemistry/serialization';\nconst table = createDataTable('Độ dinh dưỡng phân đạm', [\n  { key: 'name', label: 'Loại phân' },\n  { key: 'n', label: 'Hàm lượng N', unit: '%' },\n], [\n  { name: 'Urea (NH2)2CO', n: 46.0 },\n  { name: 'NH4NO3', n: 34.0 },\n  { name: '(NH4)2SO4', n: 21.0 },\n]);\nreturn { csv: toCsv(table), table };"
  },
  "FASTAPPLIEDCHEMISTRY_ERROR_CODES": {
    "title": "Danh sách 12 mã lỗi chuẩn (ErrorCode)",
    "summary": "Đủ 12 mã chuẩn: INVALID_OPTION, INVALID_ID, MISSING_FIELD, NOT_FOUND, DUPLICATE_ID, WRONG_KIND, INVALID_INPUT, PARSE_ERROR, COMPUTATION_FAILED, LIMIT_EXCEEDED, ABORTED, IO_ERROR.",
    "signature": "const FASTAPPLIEDCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
    "exampleCode": "import { FASTAPPLIEDCHEMISTRY_ERROR_CODES } from 'fastappliedchemistry/errors';\nreturn { count: FASTAPPLIEDCHEMISTRY_ERROR_CODES.length, codes: FASTAPPLIEDCHEMISTRY_ERROR_CODES };"
  },
  "FastAppliedChemistryError": {
    "title": "Lớp ngoại lệ chuẩn FastAppliedChemistryError",
    "summary": "Kế thừa Error với các thuộc tính bất biến code, operation, details và thông điệp định dạng [CODE] operation: message.",
    "signature": "new FastAppliedChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
    "exampleCode": "import { FastAppliedChemistryError, isFastAppliedChemistryError } from 'fastappliedchemistry/errors';\nconst err = new FastAppliedChemistryError('INVALID_INPUT', 'analyzeFireTriangle', 'Nồng độ O2 vượt ngoài [0, 100].', { field: 'oxygenPct', received: 120 });\nreturn { name: err.name, code: err.code, message: err.message, isTyped: isFastAppliedChemistryError(err) };"
  },
  "createError": {
    "title": "Hàm tiện ích khởi tạo FastAppliedChemistryError",
    "summary": "Tạo thực thể FastAppliedChemistryError theo phong cách functional không cần toán tử new.",
    "signature": "createError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails): FastAppliedChemistryError",
    "exampleCode": "import { createError } from 'fastappliedchemistry/errors';\nconst e = createError('PARSE_ERROR', 'parseChemicalFormula', 'Thiếu dấu ngoặc đóng trong Ca(OH2.');\nreturn { code: e.code, operation: e.operation, message: e.message };"
  },
  "isFastAppliedChemistryError": {
    "title": "Type guard nhận diện FastAppliedChemistryError",
    "summary": "Kiểm tra ngoại lệ bắt được trong khối catch có phải FastAppliedChemistryError hay không.",
    "signature": "isFastAppliedChemistryError(value: unknown): value is FastAppliedChemistryError",
    "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nimport { isFastAppliedChemistryError } from 'fastappliedchemistry/errors';\nlet caught = null;\ntry {\n  balanceChemicalEquation('H2 + O2');\n} catch (err) {\n  if (isFastAppliedChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message };\n  }\n}\nreturn { detectedCorrectly: caught !== null, caught };"
  },
  "isFastAppliedChemistryErrorCode": {
    "title": "Type guard kiểm tra mã ErrorCode hợp lệ",
    "summary": "Xác minh một chuỗi bất kỳ có nằm trong 12 ErrorCode tiêu chuẩn hay không.",
    "signature": "isFastAppliedChemistryErrorCode(value: unknown): value is ErrorCode",
    "exampleCode": "import { isFastAppliedChemistryErrorCode } from 'fastappliedchemistry/errors';\nreturn {\n  validCode: isFastAppliedChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastAppliedChemistryErrorCode('SOMETHING_ELSE'),\n};"
  },
  "encodeJson": {
    "title": "Tuần tự hóa dữ liệu sang JSON Envelope v2.0",
    "summary": "Bọc dữ liệu trong { schemaVersion: \"2.0\", package: \"fastappliedchemistry\", data }, bảo toàn BigInt, NaN và Infinity.",
    "signature": "encodeJson(target: unknown, pretty?: boolean): string",
    "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nimport { encodeJson } from 'fastappliedchemistry/serialization';\nconst bal = balanceChemicalEquation('Fe + Cl2 -> FeCl3');\nconst json = encodeJson({ balanced: bal.balanced, rat: bal.coefficientsRat, inf: Number.POSITIVE_INFINITY });\nreturn { length: json.length, preview: JSON.parse(json) };"
  },
  "decodeJson": {
    "title": "Giải mã JSON Envelope khôi phục BigInt & số đặc biệt",
    "summary": "Kiểm định schemaVersion và package, khôi phục nguyên vẹn kiểu bigint, NaN, Infinity/-Infinity rồi deepFreeze.",
    "signature": "decodeJson<T = unknown>(json: string): Readonly<T>",
    "exampleCode": "import { encodeJson, decodeJson } from 'fastappliedchemistry/serialization';\nconst encoded = encodeJson({ ratio: { num: 5n, den: 8n }, special: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(encoded);\nreturn {\n  numType: typeof restored.ratio.num,\n  numValue: restored.ratio.num,\n  denValue: restored.ratio.den,\n  isInfinity: restored.special === Number.POSITIVE_INFINITY,\n  isFrozen: Object.isFrozen(restored),\n};"
  },
  "GlobalSetupOptions": {
    "title": "Hợp đồng kiểu GlobalSetupOptions & Context",
    "summary": "Định nghĩa cấu trúc tùy chọn locale, theme, tolerance, seed, angleUnit và precision.",
    "signature": "interface GlobalSetupOptions { readonly locale?: \"vi\" | \"en\"; readonly theme?: ThemeId; readonly tolerance?: number; readonly seed?: number | null; readonly angleUnit?: \"deg\" | \"rad\"; readonly precision?: number; }",
    "exampleCode": "import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'ams-classic', precision: 3, tolerance: 1e-7 });\nreturn { contract: 'GlobalSetupOptions -> FastAppliedChemistryContext', sample: ctx };"
  },
  "defineTheme": {
    "title": "defineTheme (fastappliedchemistry/themes)",
    "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
    "signature": "defineTheme(id: string, spec: ThemeSpec): ThemeSpec",
    "exampleCode": "import { defineTheme, getTheme } from 'fastappliedchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };"
  },
  "withTheme": {
    "title": "withTheme (fastappliedchemistry/themes)",
    "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
    "signature": "withTheme<T>(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T",
    "exampleCode": "import { withTheme } from 'fastappliedchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;"
  },
  "resolveContrastSafeColor": {
    "title": "resolveContrastSafeColor (fastappliedchemistry/themes)",
    "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
    "signature": "resolveContrastSafeColor(preferred: string, fallback: string, background: string, minRatio?: number): string",
    "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastappliedchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };"
  },
  "toThemeCssVars": {
    "title": "toThemeCssVars (fastappliedchemistry/themes)",
    "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
    "signature": "toThemeCssVars(themeOrId?: ThemeId | ThemeSpec | string): Readonly<Record<string, string>>",
    "exampleCode": "import { toThemeCssVars } from 'fastappliedchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };"
  },
  "THEMES": {
    "title": "THEMES (fastappliedchemistry/themes)",
    "summary": "Từ điển bất biến chứa toàn bộ 12 preset ThemeSpec đạt chuẩn WCAG AA.",
    "signature": "const THEMES: Readonly<Record<ThemeId, ThemeSpec>>",
    "exampleCode": "import { THEMES, THEME_IDS } from 'fastappliedchemistry/themes';\n\nreturn {\n  count: THEME_IDS.length,\n  sgkCanvas: THEMES['sgk-vietnam'].slots.canvas,\n  cadInk: THEMES['blueprint-cad'].slots.ink,\n};"
  },
  "relativeLuminance": {
    "title": "relativeLuminance (fastappliedchemistry/themes)",
    "summary": "Tính độ chói tương đối (0..1) của mã màu hex theo chuẩn WCAG 2.1.",
    "signature": "relativeLuminance(hex: string): number",
    "exampleCode": "import { relativeLuminance } from 'fastappliedchemistry/themes';\n\nreturn {\n  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),\n  black: Number(relativeLuminance('#000000').toFixed(4)),\n  navy: Number(relativeLuminance('#1E3A8A').toFixed(4)),\n};"
  }
};
