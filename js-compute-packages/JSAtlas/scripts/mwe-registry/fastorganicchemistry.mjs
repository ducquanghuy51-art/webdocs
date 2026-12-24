export const FASTORGANICCHEMISTRY_MWES = {
  "VERSION": {
    "title": "VERSION",
    "summary": "Chuỗi phiên bản ngữ nghĩa hiện hành của gói fastorganicchemistry.",
    "signature": "const VERSION: \"2.0.0\"",
    "exampleCode": "import { VERSION, VERSION_DATE } from 'fastorganicchemistry';\nreturn { version: VERSION, releaseDate: VERSION_DATE };"
  },
  "VERSION_DATE": {
    "title": "VERSION_DATE",
    "summary": "Ngày phát hành định dạng ISO YYYY-MM-DD của bản dựng hiện tại.",
    "signature": "const VERSION_DATE: \"2026-12-12\"",
    "exampleCode": "import { VERSION_DATE } from 'fastorganicchemistry';\nreturn { versionDate: VERSION_DATE };"
  },
  "requireVersion": {
    "title": "requireVersion(minVersion)",
    "summary": "Xác nhận phiên bản gói thỏa điều kiện tối thiểu, ném FastOrganicChemistryError nếu không đạt.",
    "signature": "requireVersion(minVersion: string): boolean",
    "exampleCode": "import { requireVersion, VERSION } from 'fastorganicchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, minRequired: '2.0.0', compatible };"
  },
  "configureGlobal": {
    "title": "configureGlobal(options)",
    "summary": "Cập nhật thiết lập mặc định toàn cục (locale, theme, tolerance, precision) trả về bản sao đóng băng.",
    "signature": "configureGlobal(options: GlobalSetupOptions): GlobalSetupState",
    "exampleCode": "import { configureGlobal } from 'fastorganicchemistry';\nconst setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });\nreturn setup;"
  },
  "getGlobalSetup": {
    "title": "getGlobalSetup()",
    "summary": "Truy xuất đối tượng GlobalSetupState hiện hành (đã deepFreeze).",
    "signature": "getGlobalSetup(): GlobalSetupState",
    "exampleCode": "import { getGlobalSetup } from 'fastorganicchemistry';\nconst state = getGlobalSetup();\nreturn { ...state, isFrozen: Object.isFrozen(state) };"
  },
  "createContext": {
    "title": "createContext(options?)",
    "summary": "Tạo ngữ cảnh cục bộ FastOrganicChemistryContext bất biến cho từng phiên tính toán thuần.",
    "signature": "createContext(options?: GlobalSetupOptions): FastOrganicChemistryContext",
    "exampleCode": "import { createContext } from 'fastorganicchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 3 });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };"
  },
  "defaultContext": {
    "title": "defaultContext",
    "summary": "Ngữ cảnh mặc định bất biến khởi tạo sẵn với theme sgk-vietnam và locale vi.",
    "signature": "const defaultContext: FastOrganicChemistryContext",
    "exampleCode": "import { defaultContext } from 'fastorganicchemistry';\nreturn defaultContext;"
  },
  "ORGANIC_CONSTANTS": {
    "title": "ORGANIC_CONSTANTS",
    "summary": "Bảng nguyên tử khối chuẩn, thể tích mol đkc 24.79 L, góc liên kết sp/sp2/sp3 và dải phổ IR đặc trưng.",
    "signature": "const ORGANIC_CONSTANTS: Readonly<{ atomicMasses, molarVolumeDkcL, standardBondAnglesDeg, irBands }>",
    "exampleCode": "import { ORGANIC_CONSTANTS } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst table = createDataTable(\n  'Dải hấp thụ phổ hồng ngoại IR đặc trưng',\n  [\n    { key: 'bond', label: 'Liên kết' },\n    { key: 'group', label: 'Nhóm chức' },\n    { key: 'range', label: 'Số sóng (cm⁻¹)', align: 'right' },\n    { key: 'shape', label: 'Hình dạng đỉnh' },\n  ],\n  ORGANIC_CONSTANTS.irBands.map((b) => ({\n    bond: b.bond,\n    group: b.group,\n    range: `${b.minCm}–${b.maxCm}`,\n    shape: b.shape,\n  })),\n);\nreturn { molarVolumeDkcL: ORGANIC_CONSTANTS.molarVolumeDkcL, table };"
  },
  "computeDegreeOfUnsaturation": {
    "title": "computeDegreeOfUnsaturation(counts)",
    "summary": "Tính độ bất bão hòa k = (2C + 2 + N - H - X) / 2 biểu thị tổng số liên kết π và vòng.",
    "signature": "computeDegreeOfUnsaturation(counts: ElementCounts): number",
    "exampleCode": "import { computeDegreeOfUnsaturation } from 'fastorganicchemistry';\nreturn {\n  benzene_C6H6: computeDegreeOfUnsaturation({ C: 6, H: 6 }),\n  styrene_C8H8: computeDegreeOfUnsaturation({ C: 8, H: 8 }),\n  ethylAcetate_C4H8O2: computeDegreeOfUnsaturation({ C: 4, H: 8, O: 2 }),\n  glycine_C2H5NO2: computeDegreeOfUnsaturation({ C: 2, H: 5, N: 1, O: 2 }),\n};"
  },
  "createOrganicFormula": {
    "title": "createOrganicFormula(id, counts)",
    "summary": "Khởi tạo thực thể công thức phân tử bất biến, tự kiểm tra hóa trị, tính phân tử khối và k.",
    "signature": "createOrganicFormula(id: string, counts: ElementCounts): OrganicFormulaEntity",
    "exampleCode": "import { createOrganicFormula } from 'fastorganicchemistry';\nconst f = createOrganicFormula('glucose', { C: 6, H: 12, O: 6 });\nreturn f;"
  },
  "createFunctionalGroup": {
    "title": "createFunctionalGroup(id, groupType, position?)",
    "summary": "Khởi tạo thực thể nhóm chức kèm ký hiệu, hậu tố/tiền tố IUPAC và độ phân cực.",
    "signature": "createFunctionalGroup(id: string, groupType: FunctionalGroupType, position?: number): FunctionalGroupEntity",
    "exampleCode": "import { createFunctionalGroup } from 'fastorganicchemistry';\nconst cooh = createFunctionalGroup('fgCOOH', 'carboxylic_acid', 1);\nreturn cooh;"
  },
  "createOrganicMolecule": {
    "title": "createOrganicMolecule(id, spec)",
    "summary": "Khởi tạo đồ thị phân tử 2D tùy chỉnh với tọa độ nguyên tử, liên kết đơn/đôi/ba/thơm và nhóm chức.",
    "signature": "createOrganicMolecule(id: string, spec: CreateOrganicMoleculeSpec): OrganicMoleculeEntity",
    "exampleCode": "import { createOrganicMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst mol = createOrganicMolecule('vinylChloride', {\n  name: 'Vinyl chloride',\n  iupacName: 'chloroethene',\n  formula: 'C2H3Cl',\n  condensedFormula: 'CH2=CH-Cl',\n  atoms: [\n    { id: 'C1', element: 'C', label: 'CH2', x: -1.2, y: 0, carbonDegree: 1, highlightGroup: 'alkene' },\n    { id: 'C2', element: 'C', label: 'CH', x: 0, y: 0.7, carbonDegree: 2, highlightGroup: 'alkene' },\n    { id: 'Cl1', element: 'Cl', label: 'Cl', x: 1.2, y: 0, highlightGroup: 'haloalkane' },\n  ],\n  bonds: [\n    { id: 'b1', from: 'C1', to: 'C2', order: 2, highlight: true },\n    { id: 'b2', from: 'C2', to: 'Cl1', order: 1, highlight: true },\n  ],\n  functionalGroups: ['alkene', 'haloalkane'],\n  molarMass: 62.5,\n  degreeOfUnsaturation: 1,\n});\nconst scene = buildMoleculeScene(mol, { theme: 'sgk-vietnam' });\nreturn { molecule: mol, scene, svg: renderSvg(scene) };"
  },
  "createPresetMolecule": {
    "title": "createPresetMolecule(id, preset)",
    "summary": "Tạo nhanh 14 phân tử hữu cơ mẫu chuẩn hình học 120°/180° (benzene, phenol, ethyl-acetate, glycine, glucose...).",
    "signature": "createPresetMolecule(id: string, preset: PresetMoleculeName): OrganicMoleculeEntity",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst styrene = createPresetMolecule('styreneMol', 'styrene');\nconst scene = buildMoleculeScene(styrene, { theme: 'nordic-textbook' });\nreturn { name: styrene.name, formula: styrene.formula, k: styrene.degreeOfUnsaturation, scene, svg: renderSvg(scene) };"
  },
  "createIrSpectrum": {
    "title": "createIrSpectrum(id, compoundName, peaks)",
    "summary": "Khởi tạo thực thể phổ hồng ngoại IR bất biến từ danh sách đỉnh hấp thụ (cm⁻¹, độ truyền qua %).",
    "signature": "createIrSpectrum(id: string, compoundName: string, peaks: readonly IrPeak[]): IrSpectrumEntity",
    "exampleCode": "import { createIrSpectrum } from 'fastorganicchemistry';\nimport { buildIrSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ir = createIrSpectrum('irEthanol', 'Ethanol (C2H5OH)', [\n  { wavenumber: 3340, transmittance: 18, shape: 'broad', width: 150, label: 'O-H' },\n  { wavenumber: 2975, transmittance: 32, shape: 'sharp', width: 40, label: 'C-H' },\n  { wavenumber: 1050, transmittance: 22, shape: 'sharp', width: 45, label: 'C-O' },\n]);\nconst scene = buildIrSpectrumScene(ir, { theme: 'sgk-vietnam' });\nreturn { compound: ir.compoundName, peakCount: ir.peaks.length, scene, svg: renderSvg(scene) };"
  },
  "createMsSpectrum": {
    "title": "createMsSpectrum(id, compoundName, fragments)",
    "summary": "Khởi tạo thực thể phổ khối lượng MS với các mảnh ion m/z và đỉnh ion phân tử [M]+.",
    "signature": "createMsSpectrum(id: string, compoundName: string, fragments: readonly MsFragment[]): MsSpectrumEntity",
    "exampleCode": "import { createMsSpectrum } from 'fastorganicchemistry';\nimport { buildMsSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ms = createMsSpectrum('msAcetic', 'Acetic acid', [\n  { mz: 15, intensity: 18, formula: 'CH3+' },\n  { mz: 43, intensity: 100, formula: 'CH3CO+' },\n  { mz: 45, intensity: 88, formula: 'COOH+' },\n  { mz: 60, intensity: 64, formula: '[M]+', isMolecularIon: true },\n]);\nconst scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });\nreturn { compound: ms.compoundName, molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };"
  },
  "createPolymer": {
    "title": "createPolymer(id, spec)",
    "summary": "Khởi tạo thực thể polymer bất biến (monomer, mắt xích, cơ chế trùng hợp/trùng ngưng, hệ số n, phân tử khối trung bình).",
    "signature": "createPolymer(id: string, spec: CreatePolymerSpec): PolymerEntity",
    "exampleCode": "import { createPolymer } from 'fastorganicchemistry';\nimport { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst nylon66 = createPolymer('nylon66', {\n  name: 'Nylon-6,6',\n  code: 'PA66',\n  monomers: ['H2N-(CH2)6-NH2', 'HOOC-(CH2)4-COOH'],\n  repeatUnitFormula: '(-NH-(CH2)6-NH-CO-(CH2)4-CO-)n',\n  repeatUnitMass: 226,\n  mechanism: 'condensation',\n  materialClass: 'fiber',\n  degreeOfPolymerization: 120,\n});\nconst scene = buildMechanismScene(nylon66, { theme: 'sgk-vietnam' });\nreturn { ...nylon66, scene, svg: renderSvg(scene) };"
  },
  "createReactionScheme": {
    "title": "createReactionScheme(id, title, steps)",
    "summary": "Khởi tạo chuỗi chuyển hóa hữu cơ nhiều bước để xuất sơ đồ SceneIR đa lớp kèm nhãn KaTeX.",
    "signature": "createReactionScheme(id: string, title: string, steps: readonly ReactionSchemeStep[]): ReactionSchemeEntity",
    "exampleCode": "import { createReactionScheme } from 'fastorganicchemistry';\nimport { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scheme = createReactionScheme('starchToEster', 'Chuỗi điều chế Ethyl Acetate từ Tinh bột', [\n  { id: 's1', reactant: '(C6H10O5)n', reagent: 'H2O, H+, t°', product: 'C6H12O6', reactionType: 'Thủy phân' },\n  { id: 's2', reactant: 'C6H12O6', reagent: 'Enzyme', product: 'C2H5OH', reactionType: 'Lên men' },\n  { id: 's3', reactant: 'C2H5OH', reagent: 'CH3COOH, H2SO4 đ', product: 'CH3COOC2H5', reactionType: 'Ester hóa' },\n]);\nconst scene = buildMechanismScene(scheme, { theme: 'sgk-vietnam' });\nreturn { title: scheme.title, stepCount: scheme.steps.length, scene, svg: renderSvg(scene) };"
  },
  "classifyOrganicCompound": {
    "title": "classifyOrganicCompound(entity)",
    "summary": "Phân loại hợp chất hữu cơ theo nhóm chức, dãy đồng đẳng, độ bất bão hòa k và thống kê bậc carbon.",
    "signature": "classifyOrganicCompound(entity: OrganicMoleculeEntity | OrganicFormulaEntity): ClassificationResult",
    "exampleCode": "import { classifyOrganicCompound, createPresetMolecule } from 'fastorganicchemistry';\nconst mol = createPresetMolecule('tol1', 'toluene');\nreturn classifyOrganicCompound(mol);"
  },
  "selectPurificationMethod": {
    "title": "selectPurificationMethod(input)",
    "summary": "Lựa chọn phương pháp tách biệt & tinh chế (chưng cất, chiết, kết tinh, sắc ký cột) kèm lập luận.",
    "signature": "selectPurificationMethod(input: PurificationInput): PurificationRecommendation",
    "exampleCode": "import { selectPurificationMethod } from 'fastorganicchemistry';\nreturn selectPurificationMethod({\n  components: [\n    { name: 'Ethanol', state: 'liquid', boilingPointC: 78.3 },\n    { name: 'Nước', state: 'liquid', boilingPointC: 100.0 },\n  ],\n  miscible: true,\n});"
  },
  "determineEmpiricalFormula": {
    "title": "determineEmpiricalFormula(input)",
    "summary": "Thiết lập công thức đơn giản nhất từ phần trăm nguyên tố (% C, H, O, N) hoặc số liệu đốt cháy.",
    "signature": "determineEmpiricalFormula(input: ElementalAnalysisInput): EmpiricalFormulaResult",
    "exampleCode": "import { determineEmpiricalFormula } from 'fastorganicchemistry';\nreturn determineEmpiricalFormula({\n  mode: 'combustion',\n  sampleMassG: 3.0,\n  massCO2G: 4.4,\n  massH2OG: 1.8,\n});"
  },
  "determineMolecularFormula": {
    "title": "determineMolecularFormula(empirical, molarMassOrMs)",
    "summary": "Kết hợp công thức đơn giản nhất với mảnh ion phân tử [M]+ của phổ MS (hoặc M) để tìm công thức phân tử.",
    "signature": "determineMolecularFormula(empirical: EmpiricalFormulaResult, molarMassOrMs: number | MsSpectrumEntity): MolecularFormulaResult",
    "exampleCode": "import { createMsSpectrum, determineEmpiricalFormula, determineMolecularFormula } from 'fastorganicchemistry';\nconst emp = determineEmpiricalFormula({ mode: 'percent', percentC: 40, percentH: 6.67, percentO: 53.33 });\nconst ms = createMsSpectrum('msAc', 'Acetic acid', [{ mz: 43, intensity: 100 }, { mz: 60, intensity: 65, isMolecularIon: true }]);\nreturn determineMolecularFormula(emp, ms);"
  },
  "analyzeIrSpectrum": {
    "title": "analyzeIrSpectrum(spectrum)",
    "summary": "Phân tích phổ hồng ngoại IR nhận diện nhóm chức đặc trưng (-OH, C=O, -COOH, -NH2, C=C, C≡C).",
    "signature": "analyzeIrSpectrum(spectrum: IrSpectrumEntity): IrAnalysisResult",
    "exampleCode": "import { analyzeIrSpectrum, createIrSpectrum } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst ir = createIrSpectrum('irAcetic', 'Acetic acid', [\n  { wavenumber: 3020, transmittance: 24, shape: 'broad', label: 'O-H (acid)' },\n  { wavenumber: 1712, transmittance: 12, shape: 'sharp', label: 'C=O' },\n  { wavenumber: 1285, transmittance: 28, shape: 'sharp', label: 'C-O' },\n]);\nconst res = analyzeIrSpectrum(ir);\nconst table = createDataTable(\n  'Kết quả nhận diện dải phổ IR',\n  [\n    { key: 'wavenumber', label: 'Số sóng (cm⁻¹)', align: 'right' },\n    { key: 'bond', label: 'Liên kết' },\n    { key: 'description', label: 'Nhận định' },\n  ],\n  res.matches.map((m) => ({ wavenumber: m.wavenumber, bond: m.bond, description: m.description })),\n);\nreturn { summary: res.summary, detectedGroups: res.detectedGroups.join(', '), table };"
  },
  "analyzeMsSpectrum": {
    "title": "analyzeMsSpectrum(spectrum)",
    "summary": "Phân tích phổ khối lượng MS: đỉnh ion phân tử [M]+, đỉnh cơ sở (base peak), quy tắc nitrogen và mảnh mất trung hòa.",
    "signature": "analyzeMsSpectrum(spectrum: MsSpectrumEntity): MsAnalysisResult",
    "exampleCode": "import { analyzeMsSpectrum, createMsSpectrum } from 'fastorganicchemistry';\nconst ms = createMsSpectrum('msEtOH', 'Ethanol', [\n  { mz: 15, intensity: 10 },\n  { mz: 29, intensity: 28 },\n  { mz: 31, intensity: 100, formula: 'CH2=OH+' },\n  { mz: 45, intensity: 36 },\n  { mz: 46, intensity: 22, isMolecularIon: true },\n]);\nreturn analyzeMsSpectrum(ms);"
  },
  "enumerateIsomers": {
    "title": "enumerateIsomers(formula, options?)",
    "summary": "Sinh và đếm đồng phân cấu tạo (mạch C, vị trí, nhóm chức) và đồng phân hình học cis–trans kèm tên IUPAC.",
    "signature": "enumerateIsomers(formula: string | OrganicFormulaEntity, options?: { filterGroup?: FunctionalGroupType }): IsomerEnumerationResult",
    "exampleCode": "import { enumerateIsomers } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = enumerateIsomers('C4H8O2');\nconst table = createDataTable(\n  'Đồng phân cấu tạo của C4H8O2 (Acid & Ester)',\n  [\n    { key: 'iupacName', label: 'Danh pháp IUPAC' },\n    { key: 'condensedFormula', label: 'Công thức cấu tạo' },\n    { key: 'functionalGroup', label: 'Nhóm chức' },\n  ],\n  res.isomers.map((i) => ({ iupacName: i.iupacName, condensedFormula: i.condensedFormula, functionalGroup: i.functionalGroup })),\n);\nreturn { formula: res.formula, totalStructuralIsomers: res.totalStructuralIsomers, table };"
  },
  "nameIupac": {
    "title": "nameIupac(spec)",
    "summary": "Gọi tên hợp chất hữu cơ theo danh pháp IUPAC chuẩn (mạch chính, chỉ số nhánh, bội số di/tri, lập thể cis/trans).",
    "signature": "nameIupac(spec: IupacNameSpec): IupacNameResult",
    "exampleCode": "import { nameIupac } from 'fastorganicchemistry';\nreturn nameIupac({\n  classType: 'alkene',\n  mainChainCarbons: 5,\n  principalLocant: 2,\n  stereo: 'trans',\n  substituents: [{ locant: 4, group: 'methyl' }],\n});"
  },
  "analyzeAlkaneHalogenation": {
    "title": "analyzeAlkaneHalogenation(alkaneName, halogen?)",
    "summary": "Đếm số dẫn xuất monohalogen dựa vào tính đối xứng phân tử và tính tỉ lệ % sản phẩm chính theo độ chọn lọc 1°:2°:3°.",
    "signature": "analyzeAlkaneHalogenation(alkaneName: SupportedAlkaneName, halogen?: \"Cl2\" | \"Br2\"): AlkaneHalogenationResult",
    "exampleCode": "import { analyzeAlkaneHalogenation } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = analyzeAlkaneHalogenation('isopentane', 'Cl2');\nconst table = createDataTable(\n  'Phân bố sản phẩm monoclo hóa isopentane',\n  [\n    { key: 'carbonLabel', label: 'Vị trí Carbon' },\n    { key: 'productName', label: 'Sản phẩm' },\n    { key: 'percentage', label: 'Tỉ lệ (%)', align: 'right' },\n  ],\n  res.positions.map((p) => ({ carbonLabel: p.carbonLabel, productName: p.productName, percentage: p.percentage })),\n);\nreturn { distinctMonoProducts: res.distinctMonoProducts, majorProduct: res.majorProduct, table };"
  },
  "computeCrackingAndOctane": {
    "title": "computeCrackingAndOctane(input)",
    "summary": "Sinh các phương trình cracking alkane mạch dài và tính chỉ số octane (RON) cho hỗn hợp nhiên liệu.",
    "signature": "computeCrackingAndOctane(input: CrackingOctaneInput): CrackingOctaneResult",
    "exampleCode": "import { computeCrackingAndOctane } from 'fastorganicchemistry';\nreturn computeCrackingAndOctane({\n  alkaneCarbons: 5,\n  blend: [\n    { name: 'Isooctane', volumeFraction: 0.92, octaneRating: 100 },\n    { name: 'n-Heptane', volumeFraction: 0.08, octaneRating: 0 },\n  ],\n});"
  },
  "predictMarkovnikovAddition": {
    "title": "predictMarkovnikovAddition(input)",
    "summary": "Dự đoán sản phẩm chính/phụ của alkene & alkyne với H2, X2, HX, H2O (Markovnikov), KMnO4 và AgNO3/NH3.",
    "signature": "predictMarkovnikovAddition(input: MarkovnikovInput): MarkovnikovResult",
    "exampleCode": "import { predictMarkovnikovAddition } from 'fastorganicchemistry';\nreturn predictMarkovnikovAddition({\n  substrate: 'CH2=CH-CH3',\n  substrateType: 'alkene',\n  leftSubstituentsH: 2,\n  rightSubstituentsH: 1,\n  reagent: 'HBr',\n});"
  },
  "predictAreneSubstitution": {
    "title": "predictAreneSubstitution(substituent, electrophile?)",
    "summary": "Xác định quy tắc thế vòng thơm (định hướng ortho/para vs meta), tốc độ phản ứng và oxi hóa nhánh alkyl.",
    "signature": "predictAreneSubstitution(substituent, electrophile?): AreneSubstitutionResult",
    "exampleCode": "import { predictAreneSubstitution } from 'fastorganicchemistry';\nreturn predictAreneSubstitution('-CH3', 'HNO3/H2SO4');"
  },
  "predictZaitsevElimination": {
    "title": "predictZaitsevElimination(input)",
    "summary": "Dự đoán thủy phân dẫn xuất halogen trong kiềm nước hoặc tách HX tạo alkene chính theo quy tắc Zaitsev.",
    "signature": "predictZaitsevElimination(input: ZaitsevInput): ZaitsevResult",
    "exampleCode": "import { predictZaitsevElimination } from 'fastorganicchemistry';\nreturn predictZaitsevElimination({\n  haloalkaneName: '2-bromobutane',\n  halogen: 'Br',\n  betaCarbonLeftH: 3,\n  betaCarbonRightH: 2,\n  medium: 'alcoholic-KOH',\n  majorAlkeneName: 'but-2-ene',\n  minorAlkeneName: 'but-1-ene',\n});"
  },
  "analyzeAlcoholProperties": {
    "title": "analyzeAlcoholProperties(input)",
    "summary": "Phân tích bậc alcohol, nhiệt độ sôi (liên kết H), mol H2 với Na, oxi hóa CuO, tách nước 140°C/170°C và phức Cu(OH)2.",
    "signature": "analyzeAlcoholProperties(input: AlcoholAnalysisInput): AlcoholAnalysisResult",
    "exampleCode": "import { analyzeAlcoholProperties } from 'fastorganicchemistry';\nreturn analyzeAlcoholProperties({\n  name: 'Glycerol',\n  formula: 'C3H5(OH)3',\n  carbonCount: 3,\n  ohCount: 3,\n  vicinalOh: true,\n  degree: 1,\n  moles: 0.2,\n});"
  },
  "analyzePhenolReactivity": {
    "title": "analyzePhenolReactivity()",
    "summary": "Tổng hợp tính acid yếu của phenol, trật tự so sánh pKa và phản ứng với Na, NaOH, Br2, HNO3.",
    "signature": "analyzePhenolReactivity(): PhenolReactivityResult",
    "exampleCode": "import { analyzePhenolReactivity } from 'fastorganicchemistry';\nreturn analyzePhenolReactivity();"
  },
  "analyzeCarbonylTests": {
    "title": "analyzeCarbonylTests(input)",
    "summary": "Phân tích phản ứng khử NaBH4/LiAlH4, tráng bạc Tollens (gồm HCHO → 4Ag), Cu(OH)2/OH⁻ đun nóng, iodoform và cộng HCN.",
    "signature": "analyzeCarbonylTests(input: CarbonylTestInput): CarbonylTestResult",
    "exampleCode": "import { analyzeCarbonylTests } from 'fastorganicchemistry';\nreturn analyzeCarbonylTests({\n  name: 'Ethanal (CH3CHO)',\n  groupType: 'aldehyde',\n  hasMethylCarbonylOrCarbinol: true,\n  moles: 0.15,\n});"
  },
  "compareAcidStrength": {
    "title": "compareAcidStrength(acids)",
    "summary": "Xếp hạng lực acid theo pKa và Ka dựa trên hiệu ứng cảm ứng (-I tăng lực acid, +I giảm lực acid).",
    "signature": "compareAcidStrength(acids: readonly AcidStrengthItem[]): AcidStrengthComparisonResult",
    "exampleCode": "import { compareAcidStrength } from 'fastorganicchemistry';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst res = compareAcidStrength([\n  { name: 'Acetic acid', formula: 'CH3COOH', pKa: 4.76, inductiveNote: 'Nhóm CH3 (+I) giảm tính acid' },\n  { name: 'Formic acid', formula: 'HCOOH', pKa: 3.75, inductiveNote: 'Chuẩn tham chiếu' },\n  { name: 'Chloroacetic acid', formula: 'ClCH2COOH', pKa: 2.86, inductiveNote: 'Nguyên tử Cl (-I) hút e mạnh' },\n  { name: 'Trifluoroacetic acid', formula: 'CF3COOH', pKa: 0.23, inductiveNote: '3 nguyên tử F (-I rất mạnh)' },\n]);\nconst table = createDataTable(\n  'Xếp hạng lực Carboxylic Acid theo pKa',\n  [\n    { key: 'rank', label: 'Hạng', align: 'center' },\n    { key: 'name', label: 'Tên acid' },\n    { key: 'formula', label: 'Công thức' },\n    { key: 'pKa', label: 'pKa', align: 'right' },\n    { key: 'Ka', label: 'Ka', align: 'right' },\n  ],\n  res.rankedStrongestToWeakest,\n);\nreturn { strongest: res.strongest, weakest: res.weakest, table };"
  },
  "computeFischerEsterification": {
    "title": "computeFischerEsterification(input)",
    "summary": "Giải phương trình cân bằng ester hóa Fischer (Kc), tính hiệu suất cực đại, số mol các chất cân bằng và biện pháp chuyển dịch.",
    "signature": "computeFischerEsterification(input: FischerEsterificationInput): FischerEsterificationResult",
    "exampleCode": "import { computeFischerEsterification } from 'fastorganicchemistry';\nreturn computeFischerEsterification({\n  acidName: 'CH3COOH',\n  alcoholName: 'C2H5OH',\n  acidMoles: 1.0,\n  alcoholMoles: 1.5,\n  kc: 4.0,\n});"
  },
  "computeEsterHydrolysis": {
    "title": "computeEsterHydrolysis(input)",
    "summary": "Tính toán thủy phân ester trong acid (thuận nghịch) và xà phòng hóa trong kiềm (bảo toàn khối lượng, ester phenol tỉ lệ 1:2).",
    "signature": "computeEsterHydrolysis(input: EsterHydrolysisInput): EsterHydrolysisResult",
    "exampleCode": "import { computeEsterHydrolysis } from 'fastorganicchemistry';\nreturn computeEsterHydrolysis({\n  esterName: 'Phenyl acetate',\n  esterFormula: 'CH3COOC6H5',\n  esterMolarMass: 136,\n  esterMoles: 0.1,\n  esterType: 'phenyl-ester',\n  medium: 'alkali',\n  alkali: 'NaOH',\n});"
  },
  "analyzeLipidIndices": {
    "title": "analyzeLipidIndices(input)",
    "summary": "Tính chỉ số acid, chỉ số ester, chỉ số xà phòng hóa, chỉ số iodine và lượng H2 hydrogen hóa chất béo lỏng thành rắn.",
    "signature": "analyzeLipidIndices(input: LipidIndicesInput): LipidIndicesResult",
    "exampleCode": "import { analyzeLipidIndices } from 'fastorganicchemistry';\nreturn analyzeLipidIndices({\n  name: 'Triolein (C17H33COO)3C3H5',\n  molarMass: 884,\n  doubleBondsPerMolecule: 3,\n  freeFattyAcidMgKohPerG: 2.5,\n  sampleMassG: 176.8,\n});"
  },
  "analyzeSurfactantMicelle": {
    "title": "analyzeSurfactantMicelle(input)",
    "summary": "Phân tích cấu tạo đầu ưa nước – đuôi kỵ nước, khả năng dùng trong nước cứng và cơ chế nhũ hóa micelle.",
    "signature": "analyzeSurfactantMicelle(input: SurfactantInput): SurfactantAnalysisResult",
    "exampleCode": "import { analyzeSurfactantMicelle } from 'fastorganicchemistry';\nreturn analyzeSurfactantMicelle({\n  name: 'Sodium lauryl sulfate',\n  formula: 'C12H25OSO3Na',\n  kind: 'synthetic-detergent',\n  tailCarbons: 12,\n  headGroup: '-OSO3⁻Na⁺',\n});"
  },
  "analyzeCarbohydrate": {
    "title": "analyzeCarbohydrate(type, yieldOptions?)",
    "summary": "Phân tích toàn diện glucose, fructose, saccharose, maltose, tinh bột, cellulose kèm tính hiệu suất lên men, thủy phân, nitro hóa.",
    "signature": "analyzeCarbohydrate(type: CarbohydrateType, yieldOptions?: CarbohydrateYieldOptions): CarbohydrateAnalysisResult",
    "exampleCode": "import { analyzeCarbohydrate } from 'fastorganicchemistry';\nreturn analyzeCarbohydrate('cellulose', {\n  reaction: 'cellulose-trinitrate',\n  inputMassG: 16.2,\n  efficiencyPercent: 90,\n});"
  },
  "analyzeAmine": {
    "title": "analyzeAmine(amineName)",
    "summary": "Xác định bậc amine, pKb, so sánh tính base với NH3, đổi màu quỳ tím, phản ứng HNO2 và nước Br2 (aniline).",
    "signature": "analyzeAmine(amineName: CommonAmineName): AmineAnalysisResult",
    "exampleCode": "import { analyzeAmine } from 'fastorganicchemistry';\nreturn analyzeAmine('aniline');"
  },
  "computeAminoAcidIsoelectric": {
    "title": "computeAminoAcidIsoelectric(input)",
    "summary": "Tính điểm đẳng điện pI của amino acid (trung tính, acid như Glu, base như Lys) và dạng ion chiếm ưu thế ở pH khảo sát.",
    "signature": "computeAminoAcidIsoelectric(input: AminoAcidIsoelectricInput): AminoAcidIsoelectricResult",
    "exampleCode": "import { computeAminoAcidIsoelectric } from 'fastorganicchemistry';\nreturn computeAminoAcidIsoelectric({\n  name: 'Glutamic acid',\n  code: 'Glu',\n  pKa1: 2.19,\n  pKa2: 9.67,\n  pKaSideChain: 4.25,\n  sideChainType: 'acidic',\n  testPh: 7.0,\n});"
  },
  "analyzePeptideHydrolysis": {
    "title": "analyzePeptideHydrolysis(input)",
    "summary": "Đếm số liên kết peptide, kiểm tra phản ứng màu biuret, tính thủy phân hoàn toàn (H2O/HCl/NaOH) và liệt kê mảnh thủy phân không hoàn toàn.",
    "signature": "analyzePeptideHydrolysis(input: PeptideHydrolysisInput): PeptideHydrolysisResult",
    "exampleCode": "import { analyzePeptideHydrolysis } from 'fastorganicchemistry';\nreturn analyzePeptideHydrolysis({\n  sequence: ['Gly', 'Ala', 'Val', 'Glu'],\n  peptideMoles: 0.1,\n  reagent: 'NaOH',\n  partialFragmentLength: 2,\n});"
  },
  "analyzePolymer": {
    "title": "analyzePolymer(input)",
    "summary": "Phân loại trùng hợp vs trùng ngưng, tính hệ số polymer hóa n, khối lượng phân tử trung bình và % khối lượng monomer trong đồng trùng hợp (Buna-S, Buna-N).",
    "signature": "analyzePolymer(input: PolymerAnalysisInput): PolymerAnalysisResult",
    "exampleCode": "import { analyzePolymer } from 'fastorganicchemistry';\nreturn analyzePolymer({\n  name: 'Cao su Buna-S (Buta-1,3-diene / Styrene)',\n  code: 'SBR',\n  repeatUnitMass: 54,\n  averageMolarMass: 81000,\n  mechanism: 'addition',\n  materialClass: 'rubber',\n  copolymerMonomerBMass: 104,\n  copolymerRatioAtoB: 3,\n});"
  },
  "hasCisTransIsomerism": {
    "title": "hasCisTransIsomerism(spec)",
    "summary": "Kiểm tra điều kiện tồn tại đồng phân hình học cis–trans của alkene (A ≠ B và C ≠ D).",
    "signature": "hasCisTransIsomerism(spec: CisTransSpec): boolean",
    "exampleCode": "import { hasCisTransIsomerism } from 'fastorganicchemistry';\nreturn {\n  but2ene: hasCisTransIsomerism({ leftGroupA: 'CH3', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),\n  propene: hasCisTransIsomerism({ leftGroupA: 'H', leftGroupB: 'H', rightGroupC: 'CH3', rightGroupD: 'H' }),\n};"
  },
  "givesTollensTest": {
    "title": "givesTollensTest(spec)",
    "summary": "Kiểm tra hợp chất có phản ứng tráng bạc với [Ag(NH3)2]OH (aldehyde, HCOOH/formate, glucose, fructose).",
    "signature": "givesTollensTest(spec): boolean",
    "exampleCode": "import { givesTollensTest } from 'fastorganicchemistry';\nreturn {\n  fructose: givesTollensTest({ isFructose: true }),\n  methylFormate: givesTollensTest({ isFormateOrFormicAcid: true }),\n  acetone: givesTollensTest({ hasAldehydeGroup: false }),\n};"
  },
  "givesIodoformTest": {
    "title": "givesIodoformTest(spec)",
    "summary": "Kiểm tra phản ứng tạo kết tủa vàng CHI3 với I2/NaOH (nhóm CH3-C=O hoặc CH3-CH(OH)-).",
    "signature": "givesIodoformTest(spec): boolean",
    "exampleCode": "import { givesIodoformTest } from 'fastorganicchemistry';\nreturn {\n  acetone: givesIodoformTest({ hasMethylKetone: true }),\n  ethanol: givesIodoformTest({ isEthanol: true }),\n  methanol: givesIodoformTest({}),\n};"
  },
  "givesBiuretReaction": {
    "title": "givesBiuretReaction(peptideOrResidueCount)",
    "summary": "Kiểm tra phản ứng màu biuret tím đặc trưng với Cu(OH)2/OH⁻ (yêu cầu từ tripeptide trở lên, ≥ 2 liên kết peptide).",
    "signature": "givesBiuretReaction(peptideOrResidueCount: readonly string[] | number): boolean",
    "exampleCode": "import { givesBiuretReaction } from 'fastorganicchemistry';\nreturn {\n  dipeptide_GlyAla: givesBiuretReaction(['Gly', 'Ala']),\n  tripeptide_GlyAlaVal: givesBiuretReaction(['Gly', 'Ala', 'Val']),\n};"
  },
  "dissolvesCuOH2": {
    "title": "dissolvesCuOH2(spec)",
    "summary": "Kiểm tra khả năng hòa tan kết tủa Cu(OH)2 ở nhiệt độ thường (polyalcohol kề nhau, carboxylic acid, tripeptide+).",
    "signature": "dissolvesCuOH2(spec): boolean",
    "exampleCode": "import { dissolvesCuOH2 } from 'fastorganicchemistry';\nreturn {\n  ethyleneGlycol: dissolvesCuOH2({ vicinalOhCount: 2 }),\n  aceticAcid: dissolvesCuOH2({ isCarboxylicAcid: true }),\n  ethanol: dissolvesCuOH2({ vicinalOhCount: 1 }),\n};"
  },
  "THEME_IDS": {
    "title": "THEME_IDS",
    "summary": "Danh sách 12 mã ThemeId bất biến (sgk-vietnam, nordic-textbook, blueprint-cad, cinema-dark...).",
    "signature": "const THEME_IDS: readonly ThemeId[]",
    "exampleCode": "import { THEME_IDS, getTheme } from 'fastorganicchemistry/themes';\nconst swatches = THEME_IDS.map((id) => getTheme(id));\nreturn { count: THEME_IDS.length, swatches };"
  },
  "THEMES": {
    "title": "THEMES",
    "summary": "Từ điển bất biến ánh xạ 12 ThemeId sang đối tượng ThemeSpec đầy đủ meta và slots màu.",
    "signature": "const THEMES: Readonly<Record<ThemeId, ThemeSpec>>",
    "exampleCode": "import { THEMES } from 'fastorganicchemistry/themes';\nreturn { totalThemes: Object.keys(THEMES).length, swatches: Object.values(THEMES) };"
  },
  "getTheme": {
    "title": "getTheme(id)",
    "summary": "Lấy đặc tả ThemeSpec theo ThemeId; ném NOT_FOUND nếu id không tồn tại.",
    "signature": "getTheme(id: ThemeId): ThemeSpec",
    "exampleCode": "import { getTheme } from 'fastorganicchemistry/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode, swatches: [theme] };"
  },
  "resolveTheme": {
    "title": "resolveTheme(themeOrId?)",
    "summary": "Phân giải ThemeId hoặc ThemeSpec về ThemeSpec chuẩn, mặc định là sgk-vietnam.",
    "signature": "resolveTheme(themeOrId?: ThemeId | ThemeSpec): ThemeSpec",
    "exampleCode": "import { resolveTheme } from 'fastorganicchemistry/themes';\nconst t = resolveTheme('manuscript-parchment');\nreturn { resolvedId: t.id, printSafe: t.meta.printSafe, swatches: [t] };"
  },
  "relativeLuminance": {
    "title": "relativeLuminance(hex)",
    "summary": "Tính độ sáng tương đối sRGB (0..1) theo chuẩn WCAG 2.1 từ mã màu #RGB hoặc #RRGGBB.",
    "signature": "relativeLuminance(hex: string): number",
    "exampleCode": "import { relativeLuminance } from 'fastorganicchemistry/themes';\nreturn {\n  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),\n  slate900: Number(relativeLuminance('#0F172A').toFixed(4)),\n  cobalt: Number(relativeLuminance('#1D4ED8').toFixed(4)),\n};"
  },
  "contrastRatio": {
    "title": "contrastRatio(hexA, hexB)",
    "summary": "Tính tỉ số tương phản WCAG (1.0 đến 21.0) giữa màu chữ và màu nền.",
    "signature": "contrastRatio(hexA: string, hexB: string): number",
    "exampleCode": "import { THEME_IDS, contrastRatio, getTheme } from 'fastorganicchemistry/themes';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst rows = THEME_IDS.map((id) => {\n  const t = getTheme(id);\n  const ratio = contrastRatio(t.slots.ink, t.slots.canvas);\n  return { id, mode: t.meta.mode, ink: t.slots.ink, canvas: t.slots.canvas, ratio, wcagAA: ratio >= 4.5 ? 'Đạt' : 'Không đạt' };\n});\nconst table = createDataTable(\n  'Kiểm định độ tương phản WCAG AA cho 12 ThemeId',\n  [\n    { key: 'id', label: 'ThemeId' },\n    { key: 'mode', label: 'Chế độ' },\n    { key: 'ratio', label: 'Tỉ số tương phản', align: 'right' },\n    { key: 'wcagAA', label: 'Chuẩn AA (>=4.5)' },\n  ],\n  rows,\n);\nreturn { allPassed: rows.every((r) => r.ratio >= 4.5), table };"
  },
  "isWcagAA": {
    "title": "isWcagAA(foregroundHex, backgroundHex, largeText?)",
    "summary": "Kiểm tra cặp màu chữ/nền có đạt chuẩn WCAG AA (>= 4.5 cho chữ thường, >= 3.0 cho chữ lớn).",
    "signature": "isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean",
    "exampleCode": "import { isWcagAA, getTheme } from 'fastorganicchemistry/themes';\nconst t = getTheme('sgk-vietnam');\nreturn {\n  inkOnCanvas: isWcagAA(t.slots.ink, t.slots.canvas),\n  primaryOnCanvas: isWcagAA(t.slots.primary, t.slots.canvas),\n  accentOnCanvas: isWcagAA(t.slots.accent, t.slots.canvas),\n};"
  },
  "buildMoleculeScene": {
    "title": "buildMoleculeScene(molecule, options?)",
    "summary": "Dựng SceneIR 3 lớp tách bước cho công thức cấu tạo 2D & khung carbon (góc 120°/180°, vòng thơm, tô màu nhóm chức).",
    "signature": "buildMoleculeScene(molecule: OrganicMoleculeEntity, options?: SceneBuilderOptions & { skeletal?: boolean }): SceneIR",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nconst ester = createPresetMolecule('etAc', 'ethyl-acetate');\nreturn buildMoleculeScene(ester, { width: 580, height: 340, theme: 'sgk-vietnam' });"
  },
  "moleculeLayer": {
    "title": "moleculeLayer(molecule, theme?, options?)",
    "summary": "Tạo cặp lớp SceneLayer (khung carbon bước 1 + nhóm chức bước 2) để ghép tự do vào SceneBuilder.",
    "signature": "moleculeLayer(molecule: OrganicMoleculeEntity, theme?: ThemeId | ThemeSpec, options?: { skeletal?: boolean }): readonly SceneLayer[]",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildScene, moleculeLayer } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst phenol = createPresetMolecule('ph1', 'phenol');\nconst layers = moleculeLayer(phenol, 'chalkboard-atelier');\nconst scene = buildScene(layers, { width: 540, height: 320, theme: 'chalkboard-atelier', bounds: { x: [-3.2, 3.2], y: [-2.2, 3.6] } });\nreturn { layerIds: layers.map((l) => l.id).join(', '), scene, svg: renderSvg(scene) };"
  },
  "buildIrSpectrumScene": {
    "title": "buildIrSpectrumScene(spectrum, options?)",
    "summary": "Mô phỏng đồ thị phổ hồng ngoại IR trục số sóng ngược 4000 → 400 cm⁻¹ kèm đỉnh truyền qua và nhãn nhóm chức.",
    "signature": "buildIrSpectrumScene(spectrum: IrSpectrumEntity, options?: SceneBuilderOptions): SceneIR",
    "exampleCode": "import { createIrSpectrum } from 'fastorganicchemistry';\nimport { buildIrSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ir = createIrSpectrum('irAcetic', 'Acetic acid (CH3COOH)', [\n  { wavenumber: 3050, transmittance: 25, shape: 'broad', width: 220, label: 'O-H acid' },\n  { wavenumber: 1712, transmittance: 10, shape: 'sharp', width: 35, label: 'C=O' },\n  { wavenumber: 1290, transmittance: 28, shape: 'sharp', width: 45, label: 'C-O' },\n]);\nconst scene = buildIrSpectrumScene(ir, { theme: 'blueprint-cad' });\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "buildMsSpectrumScene": {
    "title": "buildMsSpectrumScene(spectrum, options?)",
    "summary": "Dựng biểu đồ phổ khối lượng MS tô đậm mảnh ion phân tử [M]+ và đỉnh cơ sở (100%).",
    "signature": "buildMsSpectrumScene(spectrum: MsSpectrumEntity, options?: SceneBuilderOptions): SceneIR",
    "exampleCode": "import { createMsSpectrum } from 'fastorganicchemistry';\nimport { buildMsSpectrumScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst ms = createMsSpectrum('msEtAc', 'Ethyl acetate', [\n  { mz: 29, intensity: 26, formula: 'C2H5+' },\n  { mz: 43, intensity: 100, formula: 'CH3CO+' },\n  { mz: 61, intensity: 24, formula: 'CH3COOH2+' },\n  { mz: 70, intensity: 16 },\n  { mz: 88, intensity: 18, isMolecularIon: true },\n]);\nconst scene = buildMsSpectrumScene(ms, { theme: 'sgk-vietnam' });\nreturn { molecularIonMz: ms.molecularIonMz, scene, svg: renderSvg(scene) };"
  },
  "buildMechanismScene": {
    "title": "buildMechanismScene(mechanism, options?)",
    "summary": "Dựng sơ đồ đa lớp cho cơ chế Markovnikov, Zaitsev, ester hóa, xà phòng hóa, micelle xà phòng, mạch polymer và chuỗi chuyển hóa.",
    "signature": "buildMechanismScene(mechanism: MechanismDiagramType | ReactionSchemeEntity | PolymerEntity, options?: SceneBuilderOptions): SceneIR",
    "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('micelle', { theme: 'nordic-textbook' });\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "createSceneBuilder": {
    "title": "createSceneBuilder(options?)",
    "summary": "Trình dựng fluent API cho phép xếp lớp tùy chỉnh (line, polyline, circle, rect, arrow, text + LaTeX) tạo SceneIR bất biến.",
    "signature": "createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
    "exampleCode": "import { createSceneBuilder } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = createSceneBuilder({ width: 540, height: 300, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 6], y: [0, 100] })\n  .addPolyline({ id: 'yield-curve', points: [[0, 0], [1, 32], [2, 51], [3, 61], [4, 65], [5, 66.5], [6, 66.7]], stroke: '#1D4ED8', width: 2.5 })\n  .addText({ id: 'lbl', at: [3.6, 74], text: 'Cân bằng ester hóa (H ≈ 66.7%)', latex: 'K_c = 4 \\Rightarrow H_{\\max} = 66.7\\%' })\n  .build();\nreturn { layerCount: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "buildScene": {
    "title": "buildScene(input, options?)",
    "summary": "Hàm đa hình dựng trực tiếp SceneIR từ mảng SceneLayer, phân tử, phổ IR/MS, polymer hoặc chuỗi phản ứng.",
    "signature": "buildScene(input, options?): SceneIR",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst glycine = createPresetMolecule('gly1', 'glycine');\nconst scene = buildScene(glycine, { theme: 'swiss-editorial' });\nreturn { theme: scene.theme, layers: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "fitViewport": {
    "title": "fitViewport(bounds, options)",
    "summary": "Tạo cấu hình SceneViewport ánh xạ miền dữ liệu [xMin, xMax] × [yMin, yMax] sang khung pixel.",
    "signature": "fitViewport(bounds: ViewportBounds, options: { width: number; height: number; padding? }): SceneViewport",
    "exampleCode": "import { fitViewport } from 'fastorganicchemistry/ir';\nreturn fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });"
  },
  "toViewportPoint": {
    "title": "toViewportPoint(point, viewport)",
    "summary": "Biến đổi tọa độ dữ liệu (x, y) sang tọa độ pixel màn hình (px, py) chính xác theo padding.",
    "signature": "toViewportPoint(point: Point2D, viewport: SceneViewport): Point2D",
    "exampleCode": "import { fitViewport, toViewportPoint } from 'fastorganicchemistry/ir';\nconst vp = fitViewport({ x: [4000, 400], y: [0, 100] }, { width: 600, height: 340 });\nconst pt = toViewportPoint([1715, 15], vp);\nreturn { wavenumberCm: 1715, transmittancePct: 15, pixelX: pt[0], pixelY: pt[1] };"
  },
  "niceTicks": {
    "title": "niceTicks(min, max, targetCount?)",
    "summary": "Sinh các vạch chia trục đẹp (bội 1, 2, 5, 10) cho đồ thị phổ IR/MS và đường cong động học.",
    "signature": "niceTicks(min: number, max: number, targetCount?: number): readonly number[]",
    "exampleCode": "import { niceTicks } from 'fastorganicchemistry/ir';\nconst irTicks = niceTicks(400, 4000, 6);\nreturn { irTicks: irTicks.join(', '), count: irTicks.length };"
  },
  "axesLayer": {
    "title": "axesLayer(viewport, theme?, options?)",
    "summary": "Tạo SceneLayer chứa lưới tọa độ, trục x/y, vạch chia niceTicks và nhãn trục.",
    "signature": "axesLayer(viewport: SceneViewport, theme?: ThemeId | ThemeSpec, options?): SceneLayer",
    "exampleCode": "import { axesLayer, buildScene, fitViewport } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 100], y: [0, 100] }, { width: 520, height: 280 });\nconst layer = axesLayer(vp, 'sgk-vietnam', { xLabel: 'm/z', yLabel: 'Cường độ (%)' });\nconst scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });\nreturn { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };"
  },
  "legendLayer": {
    "title": "legendLayer(entries, viewport, theme?)",
    "summary": "Tạo lớp chú giải màu (SceneLayer) đặt gọn ở góc trên bên phải đồ thị.",
    "signature": "legendLayer(entries, viewport: SceneViewport, theme?): SceneLayer",
    "exampleCode": "import { axesLayer, buildScene, fitViewport, legendLayer } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 260 });\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'sgk-vietnam'),\n    legendLayer([\n      { label: 'Sản phẩm chính (Markovnikov)', color: '#1D4ED8' },\n      { label: 'Sản phẩm phụ', color: '#C2410C' },\n    ], vp, 'sgk-vietnam'),\n  ],\n  { width: 520, height: 260, bounds: vp.bounds },\n);\nreturn { layers: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "hitTestScene": {
    "title": "hitTestScene(scene, pixelPoint, tolerancePx?)",
    "summary": "Dò tìm primitive (nguyên tử, liên kết, nhãn) tại tọa độ con trỏ pixel trên SceneIR để tương tác chọn đối tượng.",
    "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): HitResult | null",
    "exampleCode": "import { buildMechanismScene, hitTestScene } from 'fastorganicchemistry/ir';\nconst scene = buildMechanismScene('micelle');\nconst hit = hitTestScene(scene, [310, 180], 45);\nreturn hit ?? { hit: 'none' };"
  },
  "getSceneLatexLabels": {
    "title": "getSceneLatexLabels(scene)",
    "summary": "Trích xuất danh sách tất cả nhãn công thức KaTeX/LaTeX trong SceneIR để tầng Studio kết xuất lớp toán học sắc nét.",
    "signature": "getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[]",
    "exampleCode": "import { buildMechanismScene, getSceneLatexLabels } from 'fastorganicchemistry/ir';\nimport { createDataTable } from 'fastorganicchemistry/serialization';\nconst scene = buildMechanismScene('fischer-esterification');\nconst labels = getSceneLatexLabels(scene);\nconst table = createDataTable(\n  'Nhãn KaTeX trong SceneIR',\n  [\n    { key: 'id', label: 'ID' },\n    { key: 'layerId', label: 'Layer' },\n    { key: 'latex', label: 'Biểu thức LaTeX' },\n  ],\n  labels.map((l) => ({ id: l.id, layerId: l.layerId, latex: l.latex })),\n);\nreturn { count: labels.length, table };"
  },
  "renderSvg": {
    "title": "renderSvg(scene, options?)",
    "summary": "Kết xuất SceneIR thành chuỗi SVG sạch chuẩn XML kèm nhóm <g data-layer=\"...\">, không chứa script nội tuyến.",
    "signature": "renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMoleculeScene(createPresetMolecule('ac1', 'acetic-acid'), { theme: 'sgk-vietnam' });\nconst svg = renderSvg(scene);\nreturn { svgBytes: svg.length, scene, svg };"
  },
  "SvgDriver": {
    "title": "SvgDriver",
    "summary": "Driver bất biến triển khai giao diện chuẩn { name: \"svg\", render(scene, options?) }.",
    "signature": "const SvgDriver: Readonly<{ name: \"svg\"; render: typeof renderSvg }>",
    "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { SvgDriver } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('markovnikov', { theme: 'ams-classic' });\nreturn new SvgDriver({ title: 'Cơ chế cộng Markovnikov' }).renderToString(scene);"
  },
  "renderCanvas": {
    "title": "renderCanvas(scene, ctx, options?)",
    "summary": "Vẽ toàn bộ các lớp SceneIR trực tiếp lên ngữ cảnh Canvas 2D (hỗ trợ DPR cho màn hình Retina).",
    "signature": "renderCanvas(scene: SceneIR, ctx: CanvasLike2DContext, options?: CanvasRenderOptions): void",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nimport { buildMoleculeScene } from 'fastorganicchemistry/ir';\nimport { renderCanvas } from 'fastorganicchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildMoleculeScene(createPresetMolecule('an1', 'aniline'), { theme: 'cinema-dark' });\nreturn { summary: renderCanvas(scene, ctx), scene };"
  },
  "CanvasDriver": {
    "title": "CanvasDriver",
    "summary": "Driver bất biến { name: \"canvas\", render(scene, ctx, options?) } tương thích 100% với Tab Canvas của JSAtlas.",
    "signature": "const CanvasDriver: Readonly<{ name: \"canvas\"; render: typeof renderCanvas }>",
    "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { CanvasDriver } from 'fastorganicchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildMechanismScene('saponification', { theme: 'nordic-textbook' });\nreturn { summary: new CanvasDriver({ scale: 1.5 }).render(scene, ctx), scene };"
  },
  "createDataTable": {
    "title": "createDataTable(title, columns, rows)",
    "summary": "Khởi tạo đối tượng DataTable bất biến hiển thị trực tiếp trên Tab Table của JSAtlas.",
    "signature": "createDataTable(title: string, columns: readonly DataTableColumn[], rows): DataTable",
    "exampleCode": "import { createDataTable } from 'fastorganicchemistry/serialization';\nreturn createDataTable(\n  'So sánh Carbohydrate trọng tâm',\n  [\n    { key: 'name', label: 'Carbohydrate' },\n    { key: 'formula', label: 'Công thức' },\n    { key: 'tollens', label: 'Tráng bạc' },\n    { key: 'br2', label: 'Mất màu Br2' },\n  ],\n  [\n    { name: 'Glucose', formula: 'C6H12O6', tollens: 'Có', br2: 'Có' },\n    { name: 'Fructose', formula: 'C6H12O6', tollens: 'Có', br2: 'Không' },\n    { name: 'Saccharose', formula: 'C12H22O11', tollens: 'Không', br2: 'Không' },\n    { name: 'Maltose', formula: 'C12H22O11', tollens: 'Có', br2: 'Có' },\n  ],\n);"
  },
  "toCsv": {
    "title": "toCsv(table)",
    "summary": "Xuất đối tượng DataTable sang chuỗi CSV chuẩn RFC 4180 (tự động escape dấu phẩy và ngoặc kép).",
    "signature": "toCsv(table: DataTable): string",
    "exampleCode": "import { createDataTable, toCsv } from 'fastorganicchemistry/serialization';\nconst table = createDataTable('Polymer phổ biến', [\n  { key: 'code', label: 'Ký hiệu' },\n  { key: 'unitMass', label: 'M mắt xích', align: 'right' },\n], [\n  { code: 'PE', unitMass: 28 },\n  { code: 'PVC', unitMass: 62.5 },\n  { code: 'PS', unitMass: 104 },\n]);\nreturn { csv: toCsv(table), table };"
  },
  "toMarkdownTable": {
    "title": "toMarkdownTable(table)",
    "summary": "Xuất DataTable sang bảng Markdown GFM giữ nguyên căn lề cột để nhúng trực tiếp vào MDX-Book-Studio.",
    "signature": "toMarkdownTable(table: DataTable): string",
    "exampleCode": "import { createDataTable, toMarkdownTable } from 'fastorganicchemistry/serialization';\nconst table = createDataTable('Tính base Amine', [\n  { key: 'name', label: 'Amine' },\n  { key: 'pKb', label: 'pKb', align: 'right' },\n], [\n  { name: 'Dimethylamine', pKb: 3.27 },\n  { name: 'Methylamine', pKb: 3.36 },\n  { name: 'Aniline', pKb: 9.37 },\n]);\nreturn { markdown: toMarkdownTable(table), table };"
  },
  "FAST_ORGANIC_CHEMISTRY_ERROR_CODES": {
    "title": "FAST_ORGANIC_CHEMISTRY_ERROR_CODES",
    "summary": "Mảng bất biến chứa đúng 12 mã lỗi chuẩn dùng chung toàn hệ sinh thái js-compute-packages.",
    "signature": "const FAST_ORGANIC_CHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
    "exampleCode": "import { FAST_ORGANIC_CHEMISTRY_ERROR_CODES } from 'fastorganicchemistry/errors';\nreturn { totalCodes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.length, codes: FAST_ORGANIC_CHEMISTRY_ERROR_CODES.join(', ') };"
  },
  "FastOrganicChemistryError": {
    "title": "FastOrganicChemistryError",
    "summary": "Lớp lỗi bất biến mang code, operation, details và thông điệp chuẩn \"[CODE] operation: message\".",
    "signature": "new FastOrganicChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
    "exampleCode": "import { FastOrganicChemistryError, isFastOrganicChemistryError } from 'fastorganicchemistry/errors';\nconst err = new FastOrganicChemistryError('INVALID_INPUT', 'createOrganicFormula', 'Số H vượt quá hóa trị carbon', { field: 'H', received: 99 });\nreturn { code: err.code, operation: err.operation, message: err.message, isPkgError: isFastOrganicChemistryError(err) };"
  },
  "isFastOrganicChemistryError": {
    "title": "isFastOrganicChemistryError(value)",
    "summary": "Type guard thu hẹp ngoại lệ bất kỳ về FastOrganicChemistryError để xử lý an toàn theo mã lỗi.",
    "signature": "isFastOrganicChemistryError(value: unknown): value is FastOrganicChemistryError",
    "exampleCode": "import { createOrganicFormula } from 'fastorganicchemistry';\nimport { isFastOrganicChemistryError } from 'fastorganicchemistry/errors';\ntry {\n  createOrganicFormula('99invalid', { C: 2, H: 6 });\n} catch (err) {\n  if (isFastOrganicChemistryError(err)) {\n    return { caught: true, code: err.code, message: err.message };\n  }\n}\nreturn { caught: false };"
  },
  "isFastOrganicChemistryErrorCode": {
    "title": "isFastOrganicChemistryErrorCode(value)",
    "summary": "Kiểm tra một giá trị bất kỳ có thuộc tập 12 mã ErrorCode hợp lệ hay không.",
    "signature": "isFastOrganicChemistryErrorCode(value: unknown): value is ErrorCode",
    "exampleCode": "import { isFastOrganicChemistryErrorCode } from 'fastorganicchemistry/errors';\nreturn {\n  validCode: isFastOrganicChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastOrganicChemistryErrorCode('SOME_RANDOM_ERR'),\n};"
  },
  "encodeJson": {
    "title": "encodeJson(target)",
    "summary": "Tuần tự hóa đối tượng kèm phong bì schemaVersion \"2.0\", bảo toàn nguyên vẹn BigInt và NaN/Infinity/-Infinity.",
    "signature": "encodeJson(target: unknown): string",
    "exampleCode": "import { determineEmpiricalFormula } from 'fastorganicchemistry';\nimport { encodeJson } from 'fastorganicchemistry/serialization';\nconst emp = determineEmpiricalFormula({ mode: 'percent', percentC: 54.55, percentH: 9.09, percentO: 36.36 });\nconst encoded = encodeJson({ emp, infCheck: Number.POSITIVE_INFINITY });\nreturn { bytes: encoded.length, preview: encoded.slice(0, 180) + '...' };"
  },
  "decodeJson": {
    "title": "decodeJson(json)",
    "summary": "Giải mã chuỗi JSON từ encodeJson, khôi phục nguyên kiểu bigint, NaN/Infinity và đóng băng deepFreeze.",
    "signature": "decodeJson<T = unknown>(json: string): Readonly<T>",
    "exampleCode": "import { decodeJson, encodeJson } from 'fastorganicchemistry/serialization';\nconst json = encodeJson({ ratio: { num: 3n, den: 4n }, inf: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(json);\nreturn {\n  ratioNumType: typeof restored.ratio.num,\n  ratioNum: restored.ratio.num,\n  isInfRestored: restored.inf === Number.POSITIVE_INFINITY,\n  isFrozen: Object.isFrozen(restored),\n};"
  },
  "OrganicMoleculeEntity": {
    "title": "interface OrganicMoleculeEntity",
    "summary": "Hợp đồng TypeScript cho thực thể phân tử hữu cơ 2D bất biến gồm atoms, bonds, functionalGroups và aromaticRings.",
    "signature": "interface OrganicMoleculeEntity extends BaseEntity<\"organic-molecule\">",
    "exampleCode": "import { createPresetMolecule } from 'fastorganicchemistry';\nconst mol = createPresetMolecule('benz1', 'benzene');\nreturn { kind: mol.kind, id: mol.id, atomCount: mol.atoms.length, bondCount: mol.bonds.length, frozen: Object.isFrozen(mol) };"
  },
  "SceneIR": {
    "title": "interface SceneIR",
    "summary": "Hợp đồng đồ họa trung gian phiên bản 2.0 gồm width, height, theme, viewport, layers và latexLabels.",
    "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; ... }",
    "exampleCode": "import { buildMechanismScene } from 'fastorganicchemistry/ir';\nimport { renderSvg } from 'fastorganicchemistry/svg';\nconst scene = buildMechanismScene('conversion-chain', { theme: 'sgk-vietnam' });\nreturn { kind: scene.kind, version: scene.version, layers: scene.layers.length, scene, svg: renderSvg(scene) };"
  },
  "ThemeSpec": {
    "title": "interface ThemeSpec",
    "summary": "Hợp đồng đặc tả bảng màu chuẩn WCAG AA gồm id, meta (light/dark, printSafe, colorblindSafe) và 10 slots màu.",
    "signature": "interface ThemeSpec { readonly id: ThemeId; readonly meta: ThemeMeta; readonly slots: ThemeSlots }",
    "exampleCode": "import { getTheme } from 'fastorganicchemistry/themes';\nconst spec = getTheme('obsidian-glass');\nreturn { id: spec.id, mode: spec.meta.mode, swatches: [spec] };"
  },
  "defineTheme": {
    "title": "defineTheme (fastorganicchemistry/themes)",
    "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
    "signature": "defineTheme(id: string, spec: ThemeSpec): ThemeSpec",
    "exampleCode": "import { defineTheme, getTheme } from 'fastorganicchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };"
  },
  "withTheme": {
    "title": "withTheme (fastorganicchemistry/themes)",
    "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
    "signature": "withTheme<T>(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T",
    "exampleCode": "import { withTheme } from 'fastorganicchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;"
  },
  "resolveContrastSafeColor": {
    "title": "resolveContrastSafeColor (fastorganicchemistry/themes)",
    "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
    "signature": "resolveContrastSafeColor(preferred: string, fallback: string, background: string, minRatio?: number): string",
    "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastorganicchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };"
  },
  "toThemeCssVars": {
    "title": "toThemeCssVars (fastorganicchemistry/themes)",
    "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
    "signature": "toThemeCssVars(themeOrId?: ThemeId | ThemeSpec | string): Readonly<Record<string, string>>",
    "exampleCode": "import { toThemeCssVars } from 'fastorganicchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };"
  }
};
