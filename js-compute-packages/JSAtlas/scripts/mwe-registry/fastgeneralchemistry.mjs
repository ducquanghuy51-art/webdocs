export const FASTGENERALCHEMISTRY_MWES = {
  "VERSION": {
    "title": "VERSION & VERSION_DATE",
    "summary": "Hằng số phiên bản SemVer (2.0.0) và ngày phát hành chuẩn của gói fastgeneralchemistry.",
    "signature": "export const VERSION: \"2.0.0\"; export const VERSION_DATE: \"2026-12-12\";",
    "exampleCode": "import { VERSION, VERSION_DATE } from 'fastgeneralchemistry';\n\nreturn {\n  metrics: [\n    { label: 'Phiên bản', value: VERSION },\n    { label: 'Ngày phát hành', value: VERSION_DATE },\n  ],\n  result: { VERSION, VERSION_DATE },\n};"
  },
  "VERSION_DATE": {
    "title": "VERSION & VERSION_DATE",
    "summary": "Hằng số phiên bản SemVer (2.0.0) và ngày phát hành chuẩn của gói fastgeneralchemistry.",
    "signature": "export const VERSION: \"2.0.0\"; export const VERSION_DATE: \"2026-12-12\";",
    "exampleCode": "import { VERSION, VERSION_DATE } from 'fastgeneralchemistry';\n\nreturn {\n  metrics: [\n    { label: 'Phiên bản', value: VERSION },\n    { label: 'Ngày phát hành', value: VERSION_DATE },\n  ],\n  result: { VERSION, VERSION_DATE },\n};"
  },
  "requireVersion": {
    "title": "requireVersion(minVersion)",
    "summary": "Kiểm tra gói hiện tại có đạt yêu cầu phiên bản SemVer tối thiểu hay không (fail-fast).",
    "signature": "function requireVersion(minVersion: string): boolean",
    "exampleCode": "import { VERSION, requireVersion } from 'fastgeneralchemistry';\n\nconst ok = requireVersion('2.0.0');\nreturn {\n  metrics: [\n    { label: 'Current VERSION', value: VERSION },\n    { label: 'Satisfies >= 2.0.0', value: String(ok) },\n  ],\n  result: { version: VERSION, satisfies: ok },\n};"
  },
  "configureGlobal": {
    "title": "configureGlobal & getGlobalSetup",
    "summary": "Đọc, cập nhật và đặt lại thiết lập toàn cục bất biến (locale, theme, precision, tolerance).",
    "signature": "function configureGlobal(options: GlobalSetupOptions): GlobalSetup",
    "exampleCode": "import { configureGlobal, getGlobalSetup, resetGlobalSetup } from 'fastgeneralchemistry';\n\nconst updated = configureGlobal({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nconst current = getGlobalSetup();\nconst restored = resetGlobalSetup();\n\nreturn {\n  metrics: [\n    { label: 'Theme cập nhật', value: updated.theme },\n    { label: 'Precision', value: String(current.precision) },\n    { label: 'Sau khi reset', value: restored.theme },\n  ],\n  result: { updated, restored },\n};"
  },
  "getGlobalSetup": {
    "title": "configureGlobal & getGlobalSetup",
    "summary": "Đọc, cập nhật và đặt lại thiết lập toàn cục bất biến (locale, theme, precision, tolerance).",
    "signature": "function configureGlobal(options: GlobalSetupOptions): GlobalSetup",
    "exampleCode": "import { configureGlobal, getGlobalSetup, resetGlobalSetup } from 'fastgeneralchemistry';\n\nconst updated = configureGlobal({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nconst current = getGlobalSetup();\nconst restored = resetGlobalSetup();\n\nreturn {\n  metrics: [\n    { label: 'Theme cập nhật', value: updated.theme },\n    { label: 'Precision', value: String(current.precision) },\n    { label: 'Sau khi reset', value: restored.theme },\n  ],\n  result: { updated, restored },\n};"
  },
  "resetGlobalSetup": {
    "title": "configureGlobal & getGlobalSetup",
    "summary": "Đọc, cập nhật và đặt lại thiết lập toàn cục bất biến (locale, theme, precision, tolerance).",
    "signature": "function configureGlobal(options: GlobalSetupOptions): GlobalSetup",
    "exampleCode": "import { configureGlobal, getGlobalSetup, resetGlobalSetup } from 'fastgeneralchemistry';\n\nconst updated = configureGlobal({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nconst current = getGlobalSetup();\nconst restored = resetGlobalSetup();\n\nreturn {\n  metrics: [\n    { label: 'Theme cập nhật', value: updated.theme },\n    { label: 'Precision', value: String(current.precision) },\n    { label: 'Sau khi reset', value: restored.theme },\n  ],\n  result: { updated, restored },\n};"
  },
  "createContext": {
    "title": "createContext(options?) & defaultContext",
    "summary": "Khởi tạo ngữ cảnh tính toán hóa lý bất biến (nhiệt độ T, áp suất P, độ chính xác, theme).",
    "signature": "function createContext(options?: ContextOptions): FastGeneralChemistryContext",
    "exampleCode": "import { createContext, defaultContext } from 'fastgeneralchemistry';\n\nconst labCtx = createContext({ temperatureK: 310.15, pressureBar: 1.0, theme: 'sgk-vietnam', precision: 4 });\nreturn {\n  metrics: [\n    { label: 'Default T₀', value: String(defaultContext.temperatureK), unit: 'K' },\n    { label: 'Custom T', value: String(labCtx.temperatureK), unit: 'K' },\n    { label: 'Frozen', value: String(Object.isFrozen(labCtx)) },\n  ],\n  result: { defaultContext, labCtx },\n};"
  },
  "defaultContext": {
    "title": "createContext(options?) & defaultContext",
    "summary": "Khởi tạo ngữ cảnh tính toán hóa lý bất biến (nhiệt độ T, áp suất P, độ chính xác, theme).",
    "signature": "function createContext(options?: ContextOptions): FastGeneralChemistryContext",
    "exampleCode": "import { createContext, defaultContext } from 'fastgeneralchemistry';\n\nconst labCtx = createContext({ temperatureK: 310.15, pressureBar: 1.0, theme: 'sgk-vietnam', precision: 4 });\nreturn {\n  metrics: [\n    { label: 'Default T₀', value: String(defaultContext.temperatureK), unit: 'K' },\n    { label: 'Custom T', value: String(labCtx.temperatureK), unit: 'K' },\n    { label: 'Frozen', value: String(Object.isFrozen(labCtx)) },\n  ],\n  result: { defaultContext, labCtx },\n};"
  },
  "CHEMISTRY_CONSTANTS": {
    "title": "CHEMISTRY_CONSTANTS",
    "summary": "Bộ hằng số hóa lý chuẩn SI & GDPT 2018 (N_A, R, F = 96485 C/mol, T₀ = 298.15 K, V_m = 24.79 L/mol).",
    "signature": "export const CHEMISTRY_CONSTANTS: Readonly<{ N_A, R, F, T_0, V_M_25C_1BAR, K_W_298, ... }>",
    "exampleCode": "import { CHEMISTRY_CONSTANTS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.entries(CHEMISTRY_CONSTANTS).map(([symbol, value]) => ({\n  symbol,\n  value,\n}));\nreturn {\n  metrics: [\n    { label: 'Faraday F', value: CHEMISTRY_CONSTANTS.F.toFixed(2), unit: 'C/mol' },\n    { label: 'Khí lý tưởng R', value: CHEMISTRY_CONSTANTS.R.toFixed(4), unit: 'J/(mol·K)' },\n    { label: 'V_m (25°C, 1 bar)', value: String(CHEMISTRY_CONSTANTS.V_M_25C_1BAR), unit: 'L/mol' },\n    { label: 'Nernst 298 K', value: String(CHEMISTRY_CONSTANTS.NERNST_298), unit: 'V' },\n  ],\n  table: toTable(rows, { title: 'Hằng số Hóa lý Chuẩn' }),\n  result: CHEMISTRY_CONSTANTS,\n};"
  },
  "STANDARD_ENTHALPIES": {
    "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
    "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
    "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
    "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};"
  },
  "BOND_ENERGIES": {
    "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
    "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
    "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
    "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};"
  },
  "ACID_BASE_CONSTANTS": {
    "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
    "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
    "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
    "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};"
  },
  "STANDARD_POTENTIALS": {
    "title": "Bảng tra cứu Nhiệt tạo thành, E_b, Ka/Kb & E°",
    "summary": "Kho dữ liệu chuẩn ΔfH°₂₉₈, năng lượng liên kết Eb, hằng số Ka/Kb và dãy thế điện cực chuẩn E°.",
    "signature": "export const STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS",
    "exampleCode": "import { STANDARD_ENTHALPIES, BOND_ENERGIES, ACID_BASE_CONSTANTS, STANDARD_POTENTIALS } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = Object.values(STANDARD_POTENTIALS).slice(0, 12).map((e) => ({\n  couple: e.couple,\n  e0Volt: e.e0Volt,\n  electrons: e.electrons,\n  halfReaction: e.halfReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Số chất ΔfH°₂₉₈', value: String(Object.keys(STANDARD_ENTHALPIES).length) },\n    { label: 'Số liên kết Eb', value: String(Object.keys(BOND_ENERGIES).length) },\n    { label: 'Số acid/base Ka/Kb', value: String(Object.keys(ACID_BASE_CONSTANTS).length) },\n    { label: 'Số cặp E°', value: String(Object.keys(STANDARD_POTENTIALS).length) },\n  ],\n  table: toTable(rows, { title: 'Dãy thế điện cực chuẩn E° (298.15 K)' }),\n  result: { enthalpies: Object.keys(STANDARD_ENTHALPIES).length, potentials: Object.keys(STANDARD_POTENTIALS).length },\n};"
  },
  "getElementData": {
    "title": "getElementData(id) & listElements(filter?)",
    "summary": "Tra cứu dữ liệu chuẩn của bất kỳ nguyên tố nào trong 118 nguyên tố (theo Z hoặc ký hiệu) và lọc theo chu kỳ/nhóm/họ.",
    "signature": "function getElementData(identifier: number | string): ElementRecord",
    "exampleCode": "import { getElementData, listElements } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst fe = getElementData('Fe');\nconst period3 = listElements({ period: 3 });\nconst rows = period3.map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  mass: e.atomicMass,\n  chi: e.electronegativity ?? '-',\n  radiusPm: e.atomicRadiusPm,\n  I1_kJ: e.firstIonizationKjMol,\n  group: e.groupLabel,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số nguyên tố', value: String(listElements().length) },\n    { label: 'Fe (Z)', value: String(fe.atomicNumber) },\n    { label: 'Độ âm điện Fe', value: String(fe.electronegativity) },\n    { label: 'Chu kỳ 3', value: String(period3.length), unit: 'nguyên tố' },\n  ],\n  table: toTable(rows, { title: 'Các nguyên tố Chu kỳ 3' }),\n  result: { fe, period3Count: period3.length },\n};"
  },
  "listElements": {
    "title": "getElementData(id) & listElements(filter?)",
    "summary": "Tra cứu dữ liệu chuẩn của bất kỳ nguyên tố nào trong 118 nguyên tố (theo Z hoặc ký hiệu) và lọc theo chu kỳ/nhóm/họ.",
    "signature": "function getElementData(identifier: number | string): ElementRecord",
    "exampleCode": "import { getElementData, listElements } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst fe = getElementData('Fe');\nconst period3 = listElements({ period: 3 });\nconst rows = period3.map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  mass: e.atomicMass,\n  chi: e.electronegativity ?? '-',\n  radiusPm: e.atomicRadiusPm,\n  I1_kJ: e.firstIonizationKjMol,\n  group: e.groupLabel,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số nguyên tố', value: String(listElements().length) },\n    { label: 'Fe (Z)', value: String(fe.atomicNumber) },\n    { label: 'Độ âm điện Fe', value: String(fe.electronegativity) },\n    { label: 'Chu kỳ 3', value: String(period3.length), unit: 'nguyên tố' },\n  ],\n  table: toTable(rows, { title: 'Các nguyên tố Chu kỳ 3' }),\n  result: { fe, period3Count: period3.length },\n};"
  },
  "parseChemicalFormula": {
    "title": "parseChemicalFormula(formula)",
    "summary": "Phân tích công thức hóa học thành số nguyên tử từng nguyên tố và điện tích ion.",
    "signature": "function parseChemicalFormula(rawFormula: string): ParsedFormula",
    "exampleCode": "import { parseChemicalFormula } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst hydrate = parseChemicalFormula('CuSO4·5H2O');\nconst permanganate = parseChemicalFormula('MnO4-');\nconst dichromate = parseChemicalFormula('Cr2O7^2-');\n\nconst rows = Object.entries(hydrate.counts).map(([element, atoms]) => ({ element, atoms }));\nreturn {\n  metrics: [\n    { label: 'CuSO4·5H2O (số O)', value: String(hydrate.counts.O) },\n    { label: 'Điện tích MnO4-', value: String(permanganate.charge) },\n    { label: 'Điện tích Cr2O7^2-', value: String(dichromate.charge) },\n  ],\n  table: toTable(rows, { title: 'Thành phần nguyên tử trong CuSO4·5H2O' }),\n  result: { hydrate, permanganate, dichromate },\n};"
  },
  "convertUnit": {
    "title": "convertUnit(value, from, to, options?)",
    "summary": "Quy đổi đơn vị hóa học chuẩn: mol ↔ g, atm ↔ bar ↔ Pa, kJ ↔ kcal, °C ↔ K, L ↔ mL ↔ m³.",
    "signature": "function convertUnit(value: number, from: UnitKind, to: UnitKind, options?: { molarMass?: number }): UnitConversionResult",
    "exampleCode": "import { convertUnit } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst c1 = convertUnit(25, 'C', 'K');\nconst c2 = convertUnit(1, 'atm', 'bar');\nconst c3 = convertUnit(100, 'kJ', 'kcal');\nconst c4 = convertUnit(9.8, 'g', 'mol', { molarMass: 98.079 });\n\nconst rows = [c1, c2, c3, c4].map((c) => ({ from: c.from, input: c.input, to: c.to, value: c.value }));\nreturn {\n  metrics: [\n    { label: '25 °C → K', value: String(c1.value), unit: 'K' },\n    { label: '1 atm → bar', value: String(c2.value), unit: 'bar' },\n    { label: '100 kJ → kcal', value: String(c3.value), unit: 'kcal' },\n    { label: '9.8 g H2SO4', value: c4.value.toFixed(4), unit: 'mol' },\n  ],\n  table: toTable(rows, { title: 'Bảng kết quả quy đổi đơn vị' }),\n  result: [c1, c2, c3, c4],\n};"
  },
  "createElement": {
    "title": "createElement(id, atomicNumberOrSymbol, meta?)",
    "summary": "Khởi tạo thực thể ElementEntity bất biến có gắn mã định danh Identifier chuẩn.",
    "signature": "function createElement(id: Identifier, atomicNumberOrSymbol: number | string, meta?: Record<string, unknown>): ElementEntity",
    "exampleCode": "import { createElement } from 'fastgeneralchemistry';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst cl = createElement('el_chlorine', 'Cl');\nconst scene = buildBohrAtomScene(cl.atomicNumber);\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ký hiệu', value: cl.symbol },\n    { label: 'Z', value: String(cl.atomicNumber) },\n    { label: 'Độ âm điện', value: String(cl.electronegativity) },\n    { label: 'Nhóm', value: cl.groupLabel },\n  ],\n  result: cl,\n};"
  },
  "createElectronConfig": {
    "title": "createElectronConfig(id, element, charge?)",
    "summary": "Khởi tạo thực thể cấu hình electron bất biến cho nguyên tử trung hòa hoặc ion (hỗ trợ ngoại lệ Cr, Cu).",
    "signature": "function createElectronConfig(id: Identifier, atomicNumberOrSymbol: number | string, charge?: number): ElectronConfigEntity",
    "exampleCode": "import { createElectronConfig } from 'fastgeneralchemistry';\nimport { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst fe3 = createElectronConfig('ec_fe3_plus', 'Fe', 3);\nconst scene = buildOrbitalBoxScene('Fe', { charge: 3 });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cấu hình Fe³⁺', value: fe3.condensedNotation },\n    { label: 'Tổng số e', value: String(fe3.totalElectrons) },\n    { label: 'e độc thân', value: String(fe3.unpairedElectrons) },\n    { label: 'Từ tính', value: fe3.magneticProperty },\n  ],\n  result: fe3,\n};"
  },
  "createMolecule": {
    "title": "createMolecule(id, formula, options?)",
    "summary": "Khởi tạo thực thể MoleculeEntity bất biến kèm phân tử khối chính xác và % khối lượng từng nguyên tố.",
    "signature": "function createMolecule(id: Identifier, formula: string, options?: { name?: string; bonds?: MoleculeBond[] }): MoleculeEntity",
    "exampleCode": "import { createMolecule } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst glucose = createMolecule('mol_glucose', 'C6H12O6', { name: 'Glucose' });\nconst rows = glucose.composition.map((a) => ({\n  symbol: a.symbol,\n  count: a.count,\n  atomicMass: a.atomicMass,\n  massPercent: glucose.massPercent[a.symbol],\n}));\n\nreturn {\n  metrics: [\n    { label: 'Công thức', value: glucose.formula },\n    { label: 'Phân tử khối M', value: glucose.molarMass.toFixed(3), unit: 'g/mol' },\n    { label: '%C', value: String(glucose.massPercent.C), unit: '%' },\n    { label: '%O', value: String(glucose.massPercent.O), unit: '%' },\n  ],\n  table: toTable(rows, { title: 'Thành phần khối lượng Glucose (C6H12O6)' }),\n  result: glucose,\n};"
  },
  "createChemicalEquation": {
    "title": "createChemicalEquation(id, spec)",
    "summary": "Khởi tạo thực thể phương trình hóa học bất biến và tự động kiểm định bảo toàn nguyên tử + điện tích.",
    "signature": "function createChemicalEquation(id: Identifier, spec: { reactants, products, reversible? }): ChemicalEquationEntity",
    "exampleCode": "import { createChemicalEquation } from 'fastgeneralchemistry';\n\nconst haber = createChemicalEquation('eq_haber', {\n  reactants: [\n    { formula: 'N2', coefficient: 1, state: 'g' },\n    { formula: 'H2', coefficient: 3, state: 'g' },\n  ],\n  products: [{ formula: 'NH3', coefficient: 2, state: 'g' }],\n  reversible: true,\n});\n\nreturn {\n  metrics: [\n    { label: 'Phương trình', value: haber.display },\n    { label: 'Đã cân bằng', value: String(haber.balanced) },\n    { label: 'Thuận nghịch', value: String(haber.reversible) },\n  ],\n  result: haber,\n};"
  },
  "createReactionThermodynamics": {
    "title": "createReactionThermodynamics(id, spec)",
    "summary": "Khởi tạo thực thể nhiệt động lực học phản ứng bất biến (ΔrH°₂₉₈, Ea, Ea xúc tác, phân loại tỏa/thu nhiệt).",
    "signature": "function createReactionThermodynamics(id: Identifier, spec: { equation, deltaH298Kj, activationEnergyKj?, catalyzedEaKj? }): ReactionThermodynamicsEntity",
    "exampleCode": "import { createReactionThermodynamics } from 'fastgeneralchemistry';\nimport { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst rxn = createReactionThermodynamics('thermo_haber', {\n  equation: 'N2(g) + 3H2(g) ⇌ 2NH3(g)',\n  deltaH298Kj: -91.8,\n  activationEnergyKj: 230,\n  catalyzedEaKj: 95,\n});\nconst scene = buildEnergyProfileScene({\n  title: rxn.equation,\n  deltaHKj: rxn.deltaH298Kj,\n  eaUncatalyzedKj: rxn.activationEnergyKj,\n  eaCatalyzedKj: rxn.catalyzedEaKj,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: String(rxn.deltaH298Kj), unit: 'kJ' },\n    { label: 'Loại phản ứng', value: rxn.reactionType },\n    { label: 'Ea (không xt)', value: String(rxn.activationEnergyKj), unit: 'kJ/mol' },\n    { label: 'Ea (có xúc tác Fe)', value: String(rxn.catalyzedEaKj), unit: 'kJ/mol' },\n  ],\n  result: rxn,\n};"
  },
  "createAqueousSolution": {
    "title": "createAqueousSolution(id, spec)",
    "summary": "Khởi tạo thực thể dung dịch nước bất biến (acid/base mạnh-yếu, dung dịch đệm, nồng độ mol, thể tích, Ka/Kb).",
    "signature": "function createAqueousSolution(id: Identifier, spec: { soluteFormula, soluteKind, molarity, volumeL?, ka?, kb? }): AqueousSolutionEntity",
    "exampleCode": "import { createAqueousSolution, computeAqueousPh } from 'fastgeneralchemistry';\n\nconst sol = createAqueousSolution('sol_acetic', {\n  soluteFormula: 'CH3COOH',\n  soluteKind: 'weak-acid',\n  molarity: 0.1,\n  volumeL: 0.25,\n  ka: 1.75e-5,\n});\nconst ph = computeAqueousPh({ mode: 'weak-acid', concentrationM: sol.molarity, ka: sol.ka });\n\nreturn {\n  metrics: [\n    { label: 'Chất tan', value: sol.soluteFormula },\n    { label: 'Nồng độ C_M', value: String(sol.molarity), unit: 'M' },\n    { label: 'pH tính được', value: String(ph.pH) },\n    { label: 'Độ điện li α', value: String(ph.ionizationPercent), unit: '%' },\n  ],\n  result: { sol, ph },\n};"
  },
  "createElectrochemicalCell": {
    "title": "createElectrochemicalCell(id, spec)",
    "summary": "Khởi tạo thực thể Pin Galvani bất biến, tự động phân cực Anot (-) / Catot (+) theo thế điện cực chuẩn E°.",
    "signature": "function createElectrochemicalCell(id: Identifier, spec: { leftCouple, rightCouple, temperatureK? }): ElectrochemicalCellEntity",
    "exampleCode": "import { createElectrochemicalCell, computeGalvaniCell } from 'fastgeneralchemistry';\nimport { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\n\nconst cell = createElectrochemicalCell('cell_daniell', {\n  leftCouple: { couple: 'Zn2+/Zn', concentrationM: 0.1 },\n  rightCouple: { couple: 'Cu2+/Cu', concentrationM: 1.0 },\n});\nconst calc = computeGalvaniCell(cell);\nconst scene = buildGalvaniCellScene({\n  anodeCouple: cell.anode.couple,\n  cathodeCouple: cell.cathode.couple,\n  anodeConcentrationM: cell.anode.concentrationM,\n  cathodeConcentrationM: cell.cathode.concentrationM,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Sơ đồ pin', value: cell.cellNotation },\n    { label: 'E°_pin', value: calc.e0CellVolt.toFixed(2), unit: 'V' },\n    { label: 'E_pin (Nernst)', value: calc.eCellVolt.toFixed(4), unit: 'V' },\n  ],\n  result: { cell, calc },\n};"
  },
  "createElectrolyticCell": {
    "title": "createElectrolyticCell(id, spec)",
    "summary": "Khởi tạo thực thể bình điện phân bất biến (điện phân nóng chảy / dung dịch, điện cực trơ / dương cực tan).",
    "signature": "function createElectrolyticCell(id: Identifier, spec: { mode, electrolyte, currentA, timeSeconds, electrodeType? }): ElectrolyticCellEntity",
    "exampleCode": "import { createElectrolyticCell, computeElectrolysis } from 'fastgeneralchemistry';\nimport { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst tank = createElectrolyticCell('tank_cuso4', {\n  mode: 'aqueous',\n  electrolyte: 'CuSO4',\n  electrodeType: 'inert',\n  currentA: 5,\n  timeSeconds: 1930,\n  volumeL: 1.0,\n});\nconst res = computeElectrolysis(tank);\nconst scene = buildElectrolyticCellScene(tank);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Kim loại bám catot', value: `${res.metalMassGrams.toFixed(3)} g ${res.metalDepositedFormula}` },\n    { label: 'Khí ở anot (25°C)', value: res.gasAtAnode ? `${res.gasAtAnode.volumeL25C.toFixed(3)} L ${res.gasAtAnode.formula}` : 'Không' },\n    { label: 'pH sau điện phân', value: String(res.finalPh) },\n  ],\n  result: { tank, res },\n};"
  },
  "computeElectronConfiguration": {
    "title": "computeElectronConfiguration(element, charge?)",
    "summary": "Viết cấu hình electron đầy đủ/thu gọn theo quy tắc Klechkowski, Pauli, Hund và các ngoại lệ Cr, Cu, Mo, Ag...",
    "signature": "function computeElectronConfiguration(atomicNumberOrSymbol: number | string, charge?: number): ElectronConfigEntity",
    "exampleCode": "import { computeElectronConfiguration } from 'fastgeneralchemistry';\nimport { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst cr = computeElectronConfiguration(24);\nconst scene = buildOrbitalBoxScene(24);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cấu hình thu gọn Cr', value: cr.condensedNotation },\n    { label: 'Ngoại lệ bán bão hòa', value: String(cr.isException) },\n    { label: 'Số e độc thân', value: String(cr.unpairedElectrons) },\n    { label: 'Phân bố lớp', value: cr.shells.join(' / ') },\n  ],\n  result: cr,\n};"
  },
  "locateInPeriodicTable": {
    "title": "locateInPeriodicTable(element)",
    "summary": "Xác định ô, chu kỳ, nhóm A/B, họ s/p/d/f, phân loại kim loại/phi kim và công thức oxide/hydroxide cao nhất.",
    "signature": "function locateInPeriodicTable(atomicNumberOrSymbol: number | string): PeriodicLocationResult",
    "exampleCode": "import { locateInPeriodicTable } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst items = ['Na', 'Al', 'Si', 'P', 'S', 'Cl'].map((s) => locateInPeriodicTable(s));\nconst rows = items.map((x) => ({\n  symbol: x.symbol,\n  Z: x.cell,\n  period: x.period,\n  group: x.groupLabel,\n  block: x.block,\n  oxide: x.highestOxideFormula ?? '-',\n  hydroxide: x.highestHydroxideFormula ?? '-',\n  character: x.oxideAcidBaseCharacter,\n}));\n\nreturn {\n  metrics: [\n    { label: 'S (ô / chu kỳ / nhóm)', value: `${items[4].cell} / ${items[4].period} / ${items[4].groupLabel}` },\n    { label: 'Oxide cao nhất của S', value: items[4].highestOxideFormula },\n    { label: 'Hydroxide cao nhất', value: items[4].highestHydroxideFormula },\n  ],\n  table: toTable(rows, { title: 'Oxide & Hydroxide cao nhất của các nguyên tố Chu kỳ 3' }),\n  result: items,\n};"
  },
  "comparePeriodicTrends": {
    "title": "comparePeriodicTrends(identifiers)",
    "summary": "So sánh quy luật biến đổi tuần hoàn: bán kính nguyên tử, độ âm điện, năng lượng ion hóa I₁ và tính kim loại/phi kim.",
    "signature": "function comparePeriodicTrends(identifiers: readonly (number | string)[]): PeriodicTrendComparison",
    "exampleCode": "import { comparePeriodicTrends } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst cmp = comparePeriodicTrends(['Na', 'Mg', 'Al', 'P', 'Cl']);\nreturn {\n  metrics: [\n    { label: 'Bán kính tăng dần', value: cmp.radiusOrderAscending.join(' < ') },\n    { label: 'Độ âm điện tăng dần', value: cmp.electronegativityOrderAscending.join(' < ') },\n    { label: 'Tính kim loại tăng dần', value: cmp.metallicCharacterOrderAscending.join(' < ') },\n  ],\n  table: toTable(cmp.elements, { title: 'So sánh thông số tuần hoàn (Na → Cl)' }),\n  result: cmp,\n};"
  },
  "classifyChemicalBond": {
    "title": "classifyChemicalBond(elementA, elementB, options?)",
    "summary": "Dự đoán bản chất liên kết (ion, cộng hóa trị phân cực/không cực theo Δχ, % đặc tính ion, chiều phân cực).",
    "signature": "function classifyChemicalBond(elementA: number | string, elementB: number | string, options?: { isCoordinate?: boolean }): ChemicalBondAnalysis",
    "exampleCode": "import { classifyChemicalBond } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst pairs = [\n  classifyChemicalBond('Na', 'Cl'),\n  classifyChemicalBond('H', 'Cl'),\n  classifyChemicalBond('C', 'H'),\n  classifyChemicalBond('N', 'H', { isCoordinate: true }),\n];\nconst rows = pairs.map((b) => ({\n  bond: `${b.elementA}-${b.elementB}`,\n  deltaChi: b.deltaChi,\n  type: b.classification,\n  ionicPct: b.ionicCharacterPercent,\n  negativeEnd: b.partialNegative ?? '-',\n}));\n\nreturn {\n  metrics: [\n    { label: 'Na–Cl (Δχ)', value: `${pairs[0].deltaChi} (${pairs[0].classification})` },\n    { label: 'H–Cl (Δχ)', value: `${pairs[1].deltaChi} (${pairs[1].classification})` },\n    { label: 'C–H (Δχ)', value: `${pairs[2].deltaChi} (${pairs[2].classification})` },\n  ],\n  table: toTable(rows, { title: 'Phân loại liên kết theo hiệu độ âm điện Δχ' }),\n  result: pairs,\n};"
  },
  "analyzeLewisAndVsepr": {
    "title": "analyzeLewisAndVsepr(formula)",
    "summary": "Phân tích công thức Lewis, quy tắc octet, lai hóa (sp, sp², sp³...) và hình học phân tử theo VSEPR.",
    "signature": "function analyzeLewisAndVsepr(formula: string): LewisVseprResult",
    "exampleCode": "import { analyzeLewisAndVsepr } from 'fastgeneralchemistry';\nimport { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\n\nconst nh3 = analyzeLewisAndVsepr('NH3');\nconst scene = buildMoleculeGeometryScene('NH3');\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ký hiệu VSEPR', value: nh3.axNotation },\n    { label: 'Hình học phân tử', value: nh3.molecularGeometry },\n    { label: 'Lai hóa', value: nh3.hybridization },\n    { label: 'Góc liên kết', value: `${nh3.idealBondAngleDeg}°` },\n  ],\n  result: nh3,\n};"
  },
  "analyzeIntermolecularForces": {
    "title": "analyzeIntermolecularForces(formulas)",
    "summary": "Phân tích liên kết hydrogen (liên/nội phân tử) và tương tác van der Waals; xếp thứ tự nhiệt độ sôi & độ tan.",
    "signature": "function analyzeIntermolecularForces(formulas: readonly string[]): IntermolecularAnalysisResult",
    "exampleCode": "import { analyzeIntermolecularForces } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst res = analyzeIntermolecularForces(['CH4', 'H2S', 'NH3', 'HF', 'H2O']);\nconst rows = res.entries.map((e) => ({\n  formula: e.formula,\n  M: e.molarMass,\n  hBond: e.hasIntermolecularHBond ? 'Có' : 'Không',\n  force: e.dominantForce,\n  bpC: e.estimatedBoilingPointC,\n  solubility: e.waterSolubility,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Thứ tự t°_s tăng dần', value: res.boilingPointOrderAscending.join(' < ') },\n  ],\n  table: toTable(rows, { title: 'So sánh liên kết Hydrogen & Van der Waals' }),\n  result: res,\n};"
  },
  "computeOxidationStates": {
    "title": "computeOxidationStates(formula, overrideCharge?)",
    "summary": "Xác định chính xác số oxi hóa của từng nguyên tố trong hợp chất, ion đa nguyên tử và trường hợp đặc biệt (H2O2, FeS2, Fe3O4).",
    "signature": "function computeOxidationStates(formula: string, overrideCharge?: number): OxidationStateResult",
    "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst samples = ['KMnO4', 'K2Cr2O7', 'NH4NO3', 'FeS2', 'Fe3O4'].map((f) => computeOxidationStates(f));\nconst rows = samples.flatMap((s) =>\n  s.breakdown.map((b) => ({\n    formula: s.formula,\n    element: b.symbol,\n    atoms: b.count,\n    oxidationState: b.display,\n  })),\n);\n\nreturn {\n  metrics: [\n    { label: 'Mn trong KMnO4', value: '+7' },\n    { label: 'Cr trong K2Cr2O7', value: '+6' },\n    { label: 'Fe trong Fe3O4', value: '+8/3 (≈ 2.67)' },\n  ],\n  table: toTable(rows, { title: 'Bảng số oxi hóa các hợp chất điển hình' }),\n  result: samples,\n};"
  },
  "balanceRedoxEquation": {
    "title": "balanceRedoxEquation(equation, options?)",
    "summary": "Cân bằng tự động phương trình oxi hóa–khử (môi trường trung tính, acid, base và phản ứng tự oxi hóa–khử) bằng khử Gauss hữu tỷ & thăng bằng electron.",
    "signature": "function balanceRedoxEquation(equation: string, options?: { medium?: \"neutral\" | \"acidic\" | \"basic\" }): BalancedRedoxResult",
    "exampleCode": "import { balanceRedoxEquation } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst r1 = balanceRedoxEquation('Cu + HNO3 -> Cu(NO3)2 + NO + H2O');\nconst r2 = balanceRedoxEquation('MnO4- + Fe2+ -> Mn2+ + Fe3+', { medium: 'acidic' });\nconst r3 = balanceRedoxEquation('Cl2 + NaOH -> NaCl + NaClO + H2O');\n\nconst rows = [r1, r2, r3].map((r) => ({\n  balanced: r.balancedEquation,\n  reductant: r.reducingAgent ?? '-',\n  oxidant: r.oxidizingAgent ?? '-',\n  electrons: r.totalElectronsTransferred,\n  disprop: r.isDisproportionation ? 'Tự oxh–khử' : 'Thường',\n}));\n\nreturn {\n  metrics: [\n    { label: 'Cu + HNO3', value: r1.balancedEquation },\n    { label: 'Ion môi trường acid', value: r2.balancedEquation },\n    { label: 'Tự oxi hóa–khử', value: r3.balancedEquation },\n  ],\n  table: toTable(rows, { title: 'Kết quả cân bằng oxi hóa–khử tự động' }),\n  result: { r1, r2, r3 },\n};"
  },
  "computeReactionEnthalpy": {
    "title": "computeReactionEnthalpy(input)",
    "summary": "Tính biến thiên enthalpy chuẩn ΔrH°₂₉₈ theo 3 phương pháp: nhiệt tạo thành ΔfH°₂₉₈, năng lượng liên kết Eb và định luật Hess.",
    "signature": "function computeReactionEnthalpy(input: EnthalpyInput): EnthalpyReactionResult",
    "exampleCode": "import { computeReactionEnthalpy } from 'fastgeneralchemistry';\nimport { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst combustion = computeReactionEnthalpy({\n  method: 'formation',\n  reactants: [\n    { species: 'CH4(g)', coefficient: 1 },\n    { species: 'O2(g)', coefficient: 2 },\n  ],\n  products: [\n    { species: 'CO2(g)', coefficient: 1 },\n    { species: 'H2O(l)', coefficient: 2 },\n  ],\n  molesReacted: 0.5,\n});\n\nconst scene = buildEnergyProfileScene({\n  title: 'Đốt cháy methane: CH4 + 2O2 → CO2 + 2H2O',\n  reactantsLabel: 'CH4 + 2O2',\n  productsLabel: 'CO2 + 2H2O',\n  deltaHKj: combustion.deltaH298Kj,\n  eaUncatalyzedKj: 150,\n  eaCatalyzedKj: 85,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: String(combustion.deltaH298Kj), unit: 'kJ' },\n    { label: 'Loại phản ứng', value: combustion.reactionType },\n    { label: 'Nhiệt lượng (0.5 mol)', value: String(combustion.heatTransferredKj), unit: 'kJ' },\n  ],\n  result: combustion,\n};"
  },
  "computeReactionRate": {
    "title": "computeReactionRate(input)",
    "summary": "Tính tốc độ trung bình, định luật tác dụng khối lượng v = k·C_A^a·C_B^b, quy tắc Van’t Hoff (γ) và phương trình Arrhenius (Ea).",
    "signature": "function computeReactionRate(input: ReactionRateInput): ReactionRateResult",
    "exampleCode": "import { computeReactionRate } from 'fastgeneralchemistry';\n\nconst law = computeReactionRate({\n  mode: 'rate-law',\n  rateConstantK: 0.25,\n  reactants: [\n    { name: 'NO', concentrationM: 0.4, order: 2 },\n    { name: 'O2', concentrationM: 0.5, order: 1 },\n  ],\n});\nconst vantHoff = computeReactionRate({ mode: 'vant-hoff', rateAtT1: 0.02, gamma: 2.5, t1C: 20, t2C: 50 });\nconst arrhenius = computeReactionRate({ mode: 'arrhenius', activationEnergyKj: 60, temperature1K: 300, temperature2K: 320, k1: 0.1 });\n\nreturn {\n  metrics: [\n    { label: 'Tốc độ tức thời v', value: law.rate.display },\n    { label: 'Van’t Hoff (20→50°C)', value: vantHoff.rate.display },\n    { label: 'Arrhenius k₂/k₁', value: String(arrhenius.rateRatio) },\n  ],\n  result: { law, vantHoff, arrhenius },\n};"
  },
  "computeChemicalEquilibrium": {
    "title": "computeChemicalEquilibrium(input)",
    "summary": "Tính hằng số cân bằng Kc, Kp, thương số Q, chiều phản ứng và giải chính xác bảng ICE tìm nồng độ cân bằng & hiệu suất.",
    "signature": "function computeChemicalEquilibrium(input: ChemicalEquilibriumInput): ChemicalEquilibriumResult",
    "exampleCode": "import { computeChemicalEquilibrium } from 'fastgeneralchemistry';\nimport { buildKineticsEquilibriumScene } from 'fastgeneralchemistry/ir';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst eq = computeChemicalEquilibrium({\n  reactants: [\n    { species: 'H2', coefficient: 1, initialM: 1.0 },\n    { species: 'I2', coefficient: 1, initialM: 1.0 },\n  ],\n  products: [{ species: 'HI', coefficient: 2, initialM: 0 }],\n  kc: 64,\n  temperatureK: 700,\n});\n\nconst scene = buildKineticsEquilibriumScene({\n  reactantLabel: 'H2 / I2',\n  productLabel: 'HI',\n  initialReactantM: 1.0,\n  equilibriumReactantM: eq.iceTable[0].equilibrium,\n  equilibriumProductM: eq.iceTable[2].equilibrium,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Chiều diễn biến', value: eq.direction },\n    { label: 'Mức độ phản ứng x', value: String(eq.extentX), unit: 'M' },\n    { label: 'Hiệu suất H', value: String(eq.yieldPercent), unit: '%' },\n    { label: 'Kp (bar)', value: String(eq.kp) },\n  ],\n  table: toTable(eq.iceTable, { title: 'Bảng ICE (Ban đầu – Phản ứng – Cân bằng)' }),\n  result: eq,\n};"
  },
  "predictLeChatelierShift": {
    "title": "predictLeChatelierShift(spec)",
    "summary": "Dự đoán chiều chuyển dịch cân bằng hóa học và sự thay đổi hằng số K theo nguyên lý Le Chatelier.",
    "signature": "function predictLeChatelierShift(spec: { deltaHKj, deltaNGas, disturbance }): LeChatelierResult",
    "exampleCode": "import { predictLeChatelierShift } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst cases = ['increase-pressure', 'increase-temperature', 'decrease-temperature', 'add-catalyst'].map((d) =>\n  predictLeChatelierShift({ deltaHKj: -92, deltaNGas: -2, disturbance: d }),\n);\n\nreturn {\n  metrics: [\n    { label: 'Tăng áp suất (Haber)', value: cases[0].shift },\n    { label: 'Tăng nhiệt độ', value: cases[1].shift },\n    { label: 'Thêm xúc tác Fe', value: cases[3].shift },\n  ],\n  table: toTable(cases, { title: 'Nguyên lý Le Chatelier cho tổng hợp NH3 (ΔrH = -92 kJ, Δn = -2)' }),\n  result: cases,\n};"
  },
  "computeAqueousPh": {
    "title": "computeAqueousPh(input)",
    "summary": "Tính chính xác pH, pOH, [H⁺], [OH⁻] cho acid/base mạnh, acid/base yếu (Ka/Kb), trộn dung dịch và dung dịch đệm (Henderson–Hasselbalch).",
    "signature": "function computeAqueousPh(input: AqueousPhInput): AqueousPhResult",
    "exampleCode": "import { computeAqueousPh } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst strong = computeAqueousPh({ mode: 'strong-acid', concentrationM: 0.01 });\nconst weak = computeAqueousPh({ mode: 'weak-acid', concentrationM: 0.1, formula: 'CH3COOH' });\nconst buf = computeAqueousPh({ mode: 'buffer', acidMolarity: 0.15, conjugateBaseMolarity: 0.25, formula: 'CH3COOH' });\nconst mix = computeAqueousPh({ mode: 'mix-strong', acidConcentrationM: 0.1, acidVolumeL: 0.1, baseConcentrationM: 0.15, baseVolumeL: 0.1 });\n\nconst rows = [\n  { sample: 'HCl 0.01 M', pH: strong.pH, pOH: strong.pOH, regime: strong.regime },\n  { sample: 'CH3COOH 0.1 M', pH: weak.pH, pOH: weak.pOH, regime: weak.regime },\n  { sample: 'Đệm CH3COOH/CH3COO⁻', pH: buf.pH, pOH: buf.pOH, regime: buf.regime },\n  { sample: 'Trộn HCl + NaOH dư', pH: mix.pH, pOH: mix.pOH, regime: mix.regime },\n];\n\nreturn {\n  metrics: [\n    { label: 'pH HCl 0.01 M', value: String(strong.pH) },\n    { label: 'pH CH3COOH 0.1 M', value: String(weak.pH) },\n    { label: 'pH Dung dịch đệm', value: String(buf.pH) },\n    { label: 'pH Hỗn hợp trộn', value: String(mix.pH) },\n  ],\n  table: toTable(rows, { title: 'Kết quả tính pH các hệ dung dịch nước (25°C)' }),\n  result: { strong, weak, buf, mix },\n};"
  },
  "computeTitrationCurve": {
    "title": "computeTitrationCurve(spec)",
    "summary": "Tính toán toàn bộ đường cong chuẩn độ acid mạnh/yếu bằng base mạnh, xác định điểm tương đương, điểm nửa tương đương (pH = pKa) và chất chỉ thị phù hợp.",
    "signature": "function computeTitrationCurve(spec: { analyteFormula, analyteKind, analyteMolarity, analyteVolumeMl, titrantMolarity }): TitrationCurveResult",
    "exampleCode": "import { computeTitrationCurve } from 'fastgeneralchemistry';\nimport { buildTitrationCurveScene } from 'fastgeneralchemistry/ir';\n\nconst spec = {\n  analyteFormula: 'CH3COOH',\n  analyteKind: 'weak-acid',\n  analyteMolarity: 0.1,\n  analyteVolumeMl: 25,\n  titrantMolarity: 0.1,\n};\nconst curve = computeTitrationCurve(spec);\nconst scene = buildTitrationCurveScene(spec);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'V tương đương', value: String(curve.equivalenceVolumeMl), unit: 'mL' },\n    { label: 'pH điểm tương đương', value: String(curve.equivalencePh) },\n    { label: 'pH tại V/2 (= pKa)', value: String(curve.halfEquivalencePh) },\n    { label: 'Chỉ thị đề xuất', value: curve.recommendedIndicator },\n  ],\n  result: curve,\n};"
  },
  "predictRedoxSpontaneity": {
    "title": "predictRedoxSpontaneity(oxidizingCouple, reducingCouple)",
    "summary": "Dự đoán chiều tự diễn biến của phản ứng oxi hóa–khử dựa trên dãy điện hóa chuẩn E°, tính ΔG° = −nFE° và hằng số K.",
    "signature": "function predictRedoxSpontaneity(oxidizingCoupleKey: string, reducingCoupleKey: string): RedoxSpontaneityResult",
    "exampleCode": "import { predictRedoxSpontaneity } from 'fastgeneralchemistry';\n\nconst rxn = predictRedoxSpontaneity('Fe3+/Fe2+', 'Cu2+/Cu');\nreturn {\n  metrics: [\n    { label: 'Tự diễn biến', value: String(rxn.spontaneous) },\n    { label: 'E°_phản ứng', value: rxn.e0CellVolt.toFixed(2), unit: 'V' },\n    { label: 'ΔG°₂₉₈', value: rxn.deltaG0Kj.toFixed(2), unit: 'kJ' },\n    { label: 'Phản ứng', value: rxn.reactionDisplay },\n  ],\n  result: rxn,\n};"
  },
  "computeGalvaniCell": {
    "title": "computeGalvaniCell(input)",
    "summary": "Tính sức điện động chuẩn E°_pin, phương trình Nernst ở 298 K và cung cấp thông số 4 hệ pin–ắc quy chuẩn (Zn–Cu, H₂–O₂, ắc quy chì, Li-ion).",
    "signature": "function computeGalvaniCell(input: ElectrochemicalCellEntity | { preset } | { anodeCouple, cathodeCouple, ... }): GalvaniCellResult",
    "exampleCode": "import { computeGalvaniCell } from 'fastgeneralchemistry';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst presets = ['zn-cu', 'fuel-cell-h2-o2', 'lead-acid', 'li-ion'].map((p) => computeGalvaniCell({ preset: p }));\nconst rows = presets.map((c) => ({\n  name: c.presetName,\n  e0Volt: c.e0CellVolt,\n  electrons: c.electrons,\n  overall: c.overallReaction,\n}));\n\nreturn {\n  metrics: [\n    { label: 'Pin Zn–Cu', value: `${presets[0].e0CellVolt} V` },\n    { label: 'Pin nhiên liệu H2–O2', value: `${presets[1].e0CellVolt} V` },\n    { label: 'Ắc quy chì', value: `${presets[2].e0CellVolt} V` },\n    { label: 'Pin Li-ion', value: `${presets[3].e0CellVolt} V` },\n  ],\n  table: toTable(rows, { title: 'So sánh 4 nguồn điện hóa học tiêu biểu' }),\n  result: presets,\n};"
  },
  "computeElectrolysis": {
    "title": "computeElectrolysis(input)",
    "summary": "Phân tích thứ tự điện phân (nóng chảy & dung dịch, điện cực trơ vs dương cực tan) và áp dụng định luật Faraday tính khối lượng kim loại, thể tích khí và pH.",
    "signature": "function computeElectrolysis(input: ElectrolyticCellEntity | { mode, electrolyte, currentA, timeSeconds, electrodeType? }): ElectrolysisResult",
    "exampleCode": "import { computeElectrolysis } from 'fastgeneralchemistry';\nimport { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst spec = {\n  mode: 'aqueous',\n  electrolyte: 'NaCl',\n  currentA: 9.6485,\n  timeSeconds: 1000,\n  volumeL: 1.0,\n};\nconst res = computeElectrolysis(spec);\nconst scene = buildElectrolyticCellScene(spec);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số mol e trao đổi', value: res.faradayMolesElectrons.toFixed(4), unit: 'mol' },\n    { label: 'Khí H₂ (catot)', value: `${res.gasAtCathode.volumeL25C.toFixed(3)} L` },\n    { label: 'Khí Cl₂ (anot)', value: `${res.gasAtAnode.volumeL25C.toFixed(3)} L` },\n    { label: 'pH dung dịch NaOH', value: String(res.finalPh) },\n  ],\n  result: res,\n};"
  },
  "THEME_IDS": {
    "title": "12 ThemeId Chuẩn (./themes)",
    "summary": "Danh sách đầy đủ 12 ThemeId thống nhất ánh xạ 1-1 sang Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.",
    "signature": "export const THEME_IDS: readonly ThemeId[]; export function listThemes(): readonly ThemeSpec[];",
    "exampleCode": "import { listThemes, contrastRatio } from 'fastgeneralchemistry/themes';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst all = listThemes();\nconst rows = all.map((t) => ({\n  id: t.id,\n  name: t.meta.name,\n  mode: t.meta.mode,\n  printSafe: t.meta.printSafe ? 'Có' : 'Không',\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n}));\n\nreturn {\n  swatches: all,\n  metrics: [\n    { label: 'Tổng số Theme', value: String(all.length) },\n    { label: 'Theme sáng', value: String(all.filter((t) => t.meta.mode === 'light').length) },\n    { label: 'Theme tối', value: String(all.filter((t) => t.meta.mode === 'dark').length) },\n  ],\n  table: toTable(rows, { title: 'Bảng kiểm định 12 Theme chuẩn WCAG AA' }),\n  result: { count: all.length, ids: all.map((t) => t.id) },\n};"
  },
  "THEMES": {
    "title": "12 ThemeId Chuẩn (./themes)",
    "summary": "Danh sách đầy đủ 12 ThemeId thống nhất ánh xạ 1-1 sang Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.",
    "signature": "export const THEME_IDS: readonly ThemeId[]; export function listThemes(): readonly ThemeSpec[];",
    "exampleCode": "import { listThemes, contrastRatio } from 'fastgeneralchemistry/themes';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst all = listThemes();\nconst rows = all.map((t) => ({\n  id: t.id,\n  name: t.meta.name,\n  mode: t.meta.mode,\n  printSafe: t.meta.printSafe ? 'Có' : 'Không',\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n}));\n\nreturn {\n  swatches: all,\n  metrics: [\n    { label: 'Tổng số Theme', value: String(all.length) },\n    { label: 'Theme sáng', value: String(all.filter((t) => t.meta.mode === 'light').length) },\n    { label: 'Theme tối', value: String(all.filter((t) => t.meta.mode === 'dark').length) },\n  ],\n  table: toTable(rows, { title: 'Bảng kiểm định 12 Theme chuẩn WCAG AA' }),\n  result: { count: all.length, ids: all.map((t) => t.id) },\n};"
  },
  "listThemes": {
    "title": "12 ThemeId Chuẩn (./themes)",
    "summary": "Danh sách đầy đủ 12 ThemeId thống nhất ánh xạ 1-1 sang Slidekit-Studio, Remotion-Studio và MDX-Book-Studio.",
    "signature": "export const THEME_IDS: readonly ThemeId[]; export function listThemes(): readonly ThemeSpec[];",
    "exampleCode": "import { listThemes, contrastRatio } from 'fastgeneralchemistry/themes';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst all = listThemes();\nconst rows = all.map((t) => ({\n  id: t.id,\n  name: t.meta.name,\n  mode: t.meta.mode,\n  printSafe: t.meta.printSafe ? 'Có' : 'Không',\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n}));\n\nreturn {\n  swatches: all,\n  metrics: [\n    { label: 'Tổng số Theme', value: String(all.length) },\n    { label: 'Theme sáng', value: String(all.filter((t) => t.meta.mode === 'light').length) },\n    { label: 'Theme tối', value: String(all.filter((t) => t.meta.mode === 'dark').length) },\n  ],\n  table: toTable(rows, { title: 'Bảng kiểm định 12 Theme chuẩn WCAG AA' }),\n  result: { count: all.length, ids: all.map((t) => t.id) },\n};"
  },
  "getTheme": {
    "title": "getTheme(id), resolveTheme(id?) & isThemeId(val)",
    "summary": "Truy xuất ThemeSpec bất biến theo mã ThemeId và kiểm tra type guard isThemeId.",
    "signature": "function getTheme(id: ThemeId): ThemeSpec; function resolveTheme(id?: ThemeId): ThemeSpec;",
    "exampleCode": "import { getTheme, resolveTheme, isThemeId } from 'fastgeneralchemistry/themes';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst blueprint = getTheme('blueprint-cad');\nconst fallback = resolveTheme();\nconst scene = buildBohrAtomScene('Cu', { theme: blueprint.id });\n\nreturn {\n  scene,\n  swatches: [fallback, blueprint],\n  metrics: [\n    { label: 'isThemeId(\"blueprint-cad\")', value: String(isThemeId('blueprint-cad')) },\n    { label: 'isThemeId(\"fake\")', value: String(isThemeId('fake')) },\n    { label: 'Mặc định', value: fallback.id },\n  ],\n  result: { blueprint, fallback },\n};"
  },
  "resolveTheme": {
    "title": "getTheme(id), resolveTheme(id?) & isThemeId(val)",
    "summary": "Truy xuất ThemeSpec bất biến theo mã ThemeId và kiểm tra type guard isThemeId.",
    "signature": "function getTheme(id: ThemeId): ThemeSpec; function resolveTheme(id?: ThemeId): ThemeSpec;",
    "exampleCode": "import { getTheme, resolveTheme, isThemeId } from 'fastgeneralchemistry/themes';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst blueprint = getTheme('blueprint-cad');\nconst fallback = resolveTheme();\nconst scene = buildBohrAtomScene('Cu', { theme: blueprint.id });\n\nreturn {\n  scene,\n  swatches: [fallback, blueprint],\n  metrics: [\n    { label: 'isThemeId(\"blueprint-cad\")', value: String(isThemeId('blueprint-cad')) },\n    { label: 'isThemeId(\"fake\")', value: String(isThemeId('fake')) },\n    { label: 'Mặc định', value: fallback.id },\n  ],\n  result: { blueprint, fallback },\n};"
  },
  "isThemeId": {
    "title": "getTheme(id), resolveTheme(id?) & isThemeId(val)",
    "summary": "Truy xuất ThemeSpec bất biến theo mã ThemeId và kiểm tra type guard isThemeId.",
    "signature": "function getTheme(id: ThemeId): ThemeSpec; function resolveTheme(id?: ThemeId): ThemeSpec;",
    "exampleCode": "import { getTheme, resolveTheme, isThemeId } from 'fastgeneralchemistry/themes';\nimport { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst blueprint = getTheme('blueprint-cad');\nconst fallback = resolveTheme();\nconst scene = buildBohrAtomScene('Cu', { theme: blueprint.id });\n\nreturn {\n  scene,\n  swatches: [fallback, blueprint],\n  metrics: [\n    { label: 'isThemeId(\"blueprint-cad\")', value: String(isThemeId('blueprint-cad')) },\n    { label: 'isThemeId(\"fake\")', value: String(isThemeId('fake')) },\n    { label: 'Mặc định', value: fallback.id },\n  ],\n  result: { blueprint, fallback },\n};"
  },
  "contrastRatio": {
    "title": "contrastRatio(fg, bg) & isWcagAA(fg, bg)",
    "summary": "Tính độ chói tương đối và tỷ lệ tương phản màu theo tiêu chuẩn WCAG 2.1 (đạt AA >= 4.5).",
    "signature": "function contrastRatio(foregroundHex: string, backgroundHex: string): number",
    "exampleCode": "import { contrastRatio, relativeLuminance, isWcagAA, getTheme } from 'fastgeneralchemistry/themes';\n\nconst sgk = getTheme('sgk-vietnam');\nconst chalk = getTheme('chalkboard-atelier');\nconst r1 = contrastRatio(sgk.slots.ink, sgk.slots.canvas);\nconst r2 = contrastRatio(chalk.slots.ink, chalk.slots.canvas);\n\nreturn {\n  swatches: [sgk, chalk],\n  metrics: [\n    { label: 'SGK Việt Nam contrast', value: `${r1}:1 (AA: ${isWcagAA(sgk.slots.ink, sgk.slots.canvas)})` },\n    { label: 'Chalkboard contrast', value: `${r2}:1 (AA: ${isWcagAA(chalk.slots.ink, chalk.slots.canvas)})` },\n    { label: 'Luminance #0F172A', value: relativeLuminance('#0F172A').toFixed(4) },\n  ],\n  result: { sgkRatio: r1, chalkRatio: r2 },\n};"
  },
  "relativeLuminance": {
    "title": "contrastRatio(fg, bg) & isWcagAA(fg, bg)",
    "summary": "Tính độ chói tương đối và tỷ lệ tương phản màu theo tiêu chuẩn WCAG 2.1 (đạt AA >= 4.5).",
    "signature": "function contrastRatio(foregroundHex: string, backgroundHex: string): number",
    "exampleCode": "import { contrastRatio, relativeLuminance, isWcagAA, getTheme } from 'fastgeneralchemistry/themes';\n\nconst sgk = getTheme('sgk-vietnam');\nconst chalk = getTheme('chalkboard-atelier');\nconst r1 = contrastRatio(sgk.slots.ink, sgk.slots.canvas);\nconst r2 = contrastRatio(chalk.slots.ink, chalk.slots.canvas);\n\nreturn {\n  swatches: [sgk, chalk],\n  metrics: [\n    { label: 'SGK Việt Nam contrast', value: `${r1}:1 (AA: ${isWcagAA(sgk.slots.ink, sgk.slots.canvas)})` },\n    { label: 'Chalkboard contrast', value: `${r2}:1 (AA: ${isWcagAA(chalk.slots.ink, chalk.slots.canvas)})` },\n    { label: 'Luminance #0F172A', value: relativeLuminance('#0F172A').toFixed(4) },\n  ],\n  result: { sgkRatio: r1, chalkRatio: r2 },\n};"
  },
  "isWcagAA": {
    "title": "contrastRatio(fg, bg) & isWcagAA(fg, bg)",
    "summary": "Tính độ chói tương đối và tỷ lệ tương phản màu theo tiêu chuẩn WCAG 2.1 (đạt AA >= 4.5).",
    "signature": "function contrastRatio(foregroundHex: string, backgroundHex: string): number",
    "exampleCode": "import { contrastRatio, relativeLuminance, isWcagAA, getTheme } from 'fastgeneralchemistry/themes';\n\nconst sgk = getTheme('sgk-vietnam');\nconst chalk = getTheme('chalkboard-atelier');\nconst r1 = contrastRatio(sgk.slots.ink, sgk.slots.canvas);\nconst r2 = contrastRatio(chalk.slots.ink, chalk.slots.canvas);\n\nreturn {\n  swatches: [sgk, chalk],\n  metrics: [\n    { label: 'SGK Việt Nam contrast', value: `${r1}:1 (AA: ${isWcagAA(sgk.slots.ink, sgk.slots.canvas)})` },\n    { label: 'Chalkboard contrast', value: `${r2}:1 (AA: ${isWcagAA(chalk.slots.ink, chalk.slots.canvas)})` },\n    { label: 'Luminance #0F172A', value: relativeLuminance('#0F172A').toFixed(4) },\n  ],\n  result: { sgkRatio: r1, chalkRatio: r2 },\n};"
  },
  "createSceneBuilder": {
    "title": "createSceneBuilder(options) & buildScene(layers, options)",
    "summary": "Bộ dựng SceneIR bất biến theo phong cách fluent với hệ trục tọa độ, lưới, layers tách bước và nhãn KaTeX.",
    "signature": "function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
    "exampleCode": "import { createSceneBuilder } from 'fastgeneralchemistry/ir';\n\nconst pts = Array.from({ length: 41 }, (_, i) => {\n  const t = i * 0.5;\n  return [t, Number((1.0 * Math.exp(-0.18 * t)).toFixed(4))];\n});\n\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 20], y: [0, 1.1] })\n  .addPolyline({ id: 'decay_curve', points: pts, stroke: '#0369A1', width: 2.6 })\n  .addText({ id: 'lbl_rate', at: [8, 0.72], text: 'Phản ứng bậc 1: [A] = [A]₀·e^(-kt)', latex: '[A]_t = [A]_0 e^{-kt}', color: '#C2410C', fontWeight: 'bold' })\n  .build();\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lớp (layers)', value: String(scene.layers.length) },\n    { label: 'Số nhãn KaTeX', value: String(scene.latexLabels.length) },\n  ],\n  result: { version: scene.version, layers: scene.layers.map((l) => l.id) },\n};"
  },
  "buildScene": {
    "title": "createSceneBuilder(options) & buildScene(layers, options)",
    "summary": "Bộ dựng SceneIR bất biến theo phong cách fluent với hệ trục tọa độ, lưới, layers tách bước và nhãn KaTeX.",
    "signature": "function createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
    "exampleCode": "import { createSceneBuilder } from 'fastgeneralchemistry/ir';\n\nconst pts = Array.from({ length: 41 }, (_, i) => {\n  const t = i * 0.5;\n  return [t, Number((1.0 * Math.exp(-0.18 * t)).toFixed(4))];\n});\n\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', showAxes: true, grid: true })\n  .setViewport({ x: [0, 20], y: [0, 1.1] })\n  .addPolyline({ id: 'decay_curve', points: pts, stroke: '#0369A1', width: 2.6 })\n  .addText({ id: 'lbl_rate', at: [8, 0.72], text: 'Phản ứng bậc 1: [A] = [A]₀·e^(-kt)', latex: '[A]_t = [A]_0 e^{-kt}', color: '#C2410C', fontWeight: 'bold' })\n  .build();\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lớp (layers)', value: String(scene.layers.length) },\n    { label: 'Số nhãn KaTeX', value: String(scene.latexLabels.length) },\n  ],\n  result: { version: scene.version, layers: scene.layers.map((l) => l.id) },\n};"
  },
  "fitViewport": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "toViewportPoint": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "niceTicks": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "axesLayer": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "legendLayer": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "hitTestScene": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "getSceneLatexLabels": {
    "title": "Bộ hàm tiện ích SceneIR bắt buộc",
    "summary": "Đầy đủ 7 hàm tiện ích đồ họa chuẩn guide-003: tính khung nhìn, chiếu tọa độ, chia vạch đẹp, lớp trục, chú giải, hit-test và trích xuất KaTeX.",
    "signature": "fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, hitTestScene, getSceneLatexLabels",
    "exampleCode": "import { fitViewport, toViewportPoint, niceTicks, axesLayer, legendLayer, buildScene, hitTestScene, getSceneLatexLabels } from 'fastgeneralchemistry/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 560, height: 320 });\nconst ticks = niceTicks(0, 100, 6);\nconst pt = toViewportPoint([5, 50], vp);\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'nordic-textbook', { xLabel: 'Thời gian (s)', yLabel: 'Hiệu suất (%)' }),\n    {\n      id: 'data',\n      label: 'Đường cong mẫu',\n      primitives: [\n        { kind: 'circle', id: 'p_mid', center: [5, 50], radius: 0.35, fill: '#D97706' },\n        { kind: 'text', id: 'lbl', at: [5.4, 56], text: 'H = 50% tại t = 5s', latex: 'H = 50\\%' },\n      ],\n    },\n    legendLayer([{ label: 'Hiệu suất H(%)', color: '#D97706' }], vp, 'nordic-textbook'),\n  ],\n  { width: 560, height: 320, theme: 'nordic-textbook', bounds: vp.bounds },\n);\nconst hits = hitTestScene(scene, pt[0], pt[1], 18);\nconst latex = getSceneLatexLabels(scene);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Vạch chia y', value: ticks.join(', ') },\n    { label: 'Tọa độ pixel [5,50]', value: `(${pt[0]}, ${pt[1]})` },\n    { label: 'HitTest trúng', value: String(hits.length) },\n    { label: 'Nhãn KaTeX', value: String(latex.length) },\n  ],\n  result: { ticks, pt, hits, latex },\n};"
  },
  "buildBohrAtomScene": {
    "title": "buildBohrAtomScene(element, options?)",
    "summary": "Dựng sơ đồ lớp vỏ nguyên tử Bohr (hạt nhân +Z, các lớp K/L/M/N, electron phân bố đều) tách 4 layers độc lập.",
    "signature": "function buildBohrAtomScene(atomicNumberOrSymbol: number | string, options?: { charge?: number; theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildBohrAtomScene('Mg', { theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Nguyên tố', value: 'Mg (Z = 12)' },\n    { label: 'Số lớp SceneIR', value: String(scene.layers.length) },\n    { label: 'Các lớp', value: scene.layers.map((l) => l.id).join(' → ') },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};"
  },
  "buildOrbitalBoxScene": {
    "title": "buildOrbitalBoxScene(element, options?)",
    "summary": "Dựng sơ đồ ô lượng tử (AO) với mũi tên spin lên/xuống tuân thủ nguyên lý Pauli và quy tắc Hund.",
    "signature": "function buildOrbitalBoxScene(atomicNumberOrSymbol: number | string, options?: { charge?: number; theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildOrbitalBoxScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildOrbitalBoxScene('O', { theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Nguyên tố', value: 'O (Z = 8)' },\n    { label: 'Layers', value: scene.layers.map((l) => l.id).join(', ') },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};"
  },
  "buildMoleculeGeometryScene": {
    "title": "buildMoleculeGeometryScene(formula, options?)",
    "summary": "Dựng công thức cấu tạo & hình học phân tử 2D (VSEPR), cặp electron tự do, mũi tên lưỡng cực và liên kết hydrogen (···).",
    "signature": "function buildMoleculeGeometryScene(formula: string, options?: { showHydrogenBond?: boolean; theme?: ThemeId }): SceneIR",
    "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildMoleculeGeometryScene('H2O', { showHydrogenBond: true, theme: 'sgk-vietnam' });\nreturn {\n  scene,\n  metrics: [\n    { label: 'Phân tử', value: 'H2O (chữ V, 104.5°)' },\n    { label: 'Liên kết Hydrogen', value: 'Đang hiển thị (δ⁺···δ⁻)' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};"
  },
  "buildEnergyProfileScene": {
    "title": "buildEnergyProfileScene(spec, options?)",
    "summary": "Dựng giản đồ năng lượng phản ứng hóa học tách lớp (đường không xúc tác Ea, đường có xúc tác Ea’, mũi tên ΔrH°₂₉₈).",
    "signature": "function buildEnergyProfileScene(spec: { deltaHKj, eaUncatalyzedKj, eaCatalyzedKj?, title? }, options?): SceneIR",
    "exampleCode": "import { buildEnergyProfileScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildEnergyProfileScene(\n  {\n    title: 'Phân hủy H2O2 (tỏa nhiệt, xúc tác MnO2)',\n    reactantsLabel: '2H2O2(aq)',\n    productsLabel: '2H2O(l) + O2(g)',\n    deltaHKj: -196,\n    eaUncatalyzedKj: 75,\n    eaCatalyzedKj: 49,\n  },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'ΔrH°₂₉₈', value: '-196 kJ (Tỏa nhiệt)' },\n    { label: 'Giảm Ea nhờ xúc tác', value: '75 → 49 kJ/mol' },\n  ],\n  result: { layers: scene.layers.map((l) => l.id), latexLabels: scene.latexLabels },\n};"
  },
  "buildKineticsEquilibriumScene": {
    "title": "buildKineticsEquilibriumScene(spec, options?)",
    "summary": "Dựng đồ thị động hóa học nồng độ – thời gian tiến tới trạng thái cân bằng hóa học (v_t = v_n).",
    "signature": "function buildKineticsEquilibriumScene(spec: { reactantLabel, productLabel, initialReactantM, equilibriumReactantM, equilibriumProductM }, options?): SceneIR",
    "exampleCode": "import { buildKineticsEquilibriumScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildKineticsEquilibriumScene({\n  reactantLabel: 'N2O4',\n  productLabel: 'NO2',\n  initialReactantM: 1.0,\n  equilibriumReactantM: 0.35,\n  equilibriumProductM: 1.3,\n  rateConstant: 0.32,\n});\n\nreturn {\n  scene,\n  metrics: [\n    { label: '[N2O4] cân bằng', value: '0.35 M' },\n    { label: '[NO2] cân bằng', value: '1.30 M' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label) },\n};"
  },
  "buildTitrationCurveScene": {
    "title": "buildTitrationCurveScene(spec, options?)",
    "summary": "Dựng đồ thị đường cong chuẩn độ pH theo thể tích dung dịch chuẩn, đánh dấu điểm tương đương, vùng đệm pH = pKa và vùng đổi màu chỉ thị.",
    "signature": "function buildTitrationCurveScene(spec, options?): SceneIR",
    "exampleCode": "import { buildTitrationCurveScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildTitrationCurveScene(\n  {\n    analyteFormula: 'HCl',\n    analyteKind: 'strong-acid',\n    analyteMolarity: 0.1,\n    analyteVolumeMl: 25,\n    titrantMolarity: 0.1,\n  },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Hệ chuẩn độ', value: '25 mL HCl 0.1 M + NaOH 0.1 M' },\n    { label: 'Điểm tương đương', value: 'V = 25 mL, pH = 7.00' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};"
  },
  "buildGalvaniCellScene": {
    "title": "buildGalvaniCellScene(spec?, options?)",
    "summary": "Dựng sơ đồ Pin Galvani 2 bán pin tách 4 layers: cốc điện li, điện cực & cầu muối, mạch ngoài vôn kế & dòng e⁻, bán phản ứng.",
    "signature": "function buildGalvaniCellScene(spec?: { anodeCouple?, cathodeCouple?, anodeConcentrationM?, cathodeConcentrationM? }, options?): SceneIR",
    "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildGalvaniCellScene(\n  { anodeCouple: 'Fe2+/Fe', cathodeCouple: 'Ag+/Ag', anodeConcentrationM: 1.0, cathodeConcentrationM: 1.0 },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Cặp pin', value: 'Fe – Ag' },\n    { label: 'E°_pin', value: '1.24 V' },\n    { label: 'Số lớp trình chiếu', value: String(scene.layers.length) },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};"
  },
  "buildElectrolyticCellScene": {
    "title": "buildElectrolyticCellScene(spec, options?)",
    "summary": "Dựng sơ đồ bình điện phân / mạ điện với nguồn DC, sự di chuyển cation/anion, bọt khí thoát ra và công thức Faraday.",
    "signature": "function buildElectrolyticCellScene(spec: { mode, electrolyte, currentA, timeSeconds, electrodeType? }, options?): SceneIR",
    "exampleCode": "import { buildElectrolyticCellScene } from 'fastgeneralchemistry/ir';\n\nconst scene = buildElectrolyticCellScene(\n  { mode: 'aqueous', electrolyte: 'CuSO4', electrodeType: 'active', currentA: 3.5, timeSeconds: 3600 },\n  { theme: 'sgk-vietnam' },\n);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Ứng dụng', value: 'Mạ đồng / Tinh luyện đồng (dương cực tan)' },\n    { label: 'Dòng điện & thời gian', value: '3.5 A trong 3600 s' },\n  ],\n  result: { layers: scene.layers.map((l) => l.label), latexLabels: scene.latexLabels },\n};"
  },
  "SvgDriver": {
    "title": "SvgDriver & renderSvg(scene, options?)",
    "summary": "Driver xuất SceneIR thành chuỗi SVG sạch chuẩn XML (có <g data-layer=\"...\">, không chứa script inline).",
    "signature": "function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
    "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\nimport { SvgDriver, renderSvg } from 'fastgeneralchemistry/svg';\n\nconst scene = buildGalvaniCellScene({ anodeCouple: 'Zn2+/Zn', cathodeCouple: 'Cu2+/Cu' }, { theme: 'cinema-dark' });\nconst driver = new SvgDriver({ responsive: true, title: 'Pin Galvani Zn-Cu' });\nconst svg = driver.render(scene);\nconst rawLen = renderSvg(scene).length;\n\nreturn {\n  scene,\n  svg,\n  metrics: [\n    { label: 'Độ dài chuỗi SVG', value: String(rawLen), unit: 'chars' },\n    { label: 'Chứa data-layer', value: String(svg.includes('data-layer=')) },\n    { label: 'An toàn (không script)', value: String(!svg.includes('<script')) },\n  ],\n  result: { svgLength: svg.length, theme: scene.theme },\n};"
  },
  "renderSvg": {
    "title": "SvgDriver & renderSvg(scene, options?)",
    "summary": "Driver xuất SceneIR thành chuỗi SVG sạch chuẩn XML (có <g data-layer=\"...\">, không chứa script inline).",
    "signature": "function renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
    "exampleCode": "import { buildGalvaniCellScene } from 'fastgeneralchemistry/ir';\nimport { SvgDriver, renderSvg } from 'fastgeneralchemistry/svg';\n\nconst scene = buildGalvaniCellScene({ anodeCouple: 'Zn2+/Zn', cathodeCouple: 'Cu2+/Cu' }, { theme: 'cinema-dark' });\nconst driver = new SvgDriver({ responsive: true, title: 'Pin Galvani Zn-Cu' });\nconst svg = driver.render(scene);\nconst rawLen = renderSvg(scene).length;\n\nreturn {\n  scene,\n  svg,\n  metrics: [\n    { label: 'Độ dài chuỗi SVG', value: String(rawLen), unit: 'chars' },\n    { label: 'Chứa data-layer', value: String(svg.includes('data-layer=')) },\n    { label: 'An toàn (không script)', value: String(!svg.includes('<script')) },\n  ],\n  result: { svgLength: svg.length, theme: scene.theme },\n};"
  },
  "CanvasDriver": {
    "title": "CanvasDriver & renderCanvas(scene, ctx, options?)",
    "summary": "Driver vẽ trực tiếp SceneIR lên Canvas 2D theo hợp đồng cấu trúc Canvas2DLike (không phụ thuộc DOM toàn cục).",
    "signature": "function renderCanvas(scene: SceneIR, ctx: Canvas2DLike, options?: CanvasRenderOptions): void",
    "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\nimport { CanvasDriver, renderCanvas } from 'fastgeneralchemistry/canvas';\n\nconst scene = buildBohrAtomScene('Fe', { theme: 'blueprint-cad' });\nconst driver = new CanvasDriver({ pixelRatio: 1 });\n\nlet ops = 0;\nconst counterCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, scale() {}, clearRect() { ops++; }, fillRect() { ops++; }, strokeRect() { ops++; },\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, fill() { ops++; }, stroke() { ops++; },\n  setLineDash() {}, fillText() { ops++; },\n};\ndriver.render(scene, counterCtx);\nrenderCanvas(scene, counterCtx);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lệnh vẽ Canvas', value: String(ops / 2) },\n    { label: 'Theme', value: scene.theme },\n    { label: 'Gợi ý', value: 'Mở tab Canvas để xem kết xuất trực tiếp' },\n  ],\n  result: { drawCallsPerRender: ops / 2, driverKind: driver.kind },\n};"
  },
  "renderCanvas": {
    "title": "CanvasDriver & renderCanvas(scene, ctx, options?)",
    "summary": "Driver vẽ trực tiếp SceneIR lên Canvas 2D theo hợp đồng cấu trúc Canvas2DLike (không phụ thuộc DOM toàn cục).",
    "signature": "function renderCanvas(scene: SceneIR, ctx: Canvas2DLike, options?: CanvasRenderOptions): void",
    "exampleCode": "import { buildBohrAtomScene } from 'fastgeneralchemistry/ir';\nimport { CanvasDriver, renderCanvas } from 'fastgeneralchemistry/canvas';\n\nconst scene = buildBohrAtomScene('Fe', { theme: 'blueprint-cad' });\nconst driver = new CanvasDriver({ pixelRatio: 1 });\n\nlet ops = 0;\nconst counterCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, scale() {}, clearRect() { ops++; }, fillRect() { ops++; }, strokeRect() { ops++; },\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, fill() { ops++; }, stroke() { ops++; },\n  setLineDash() {}, fillText() { ops++; },\n};\ndriver.render(scene, counterCtx);\nrenderCanvas(scene, counterCtx);\n\nreturn {\n  scene,\n  metrics: [\n    { label: 'Số lệnh vẽ Canvas', value: String(ops / 2) },\n    { label: 'Theme', value: scene.theme },\n    { label: 'Gợi ý', value: 'Mở tab Canvas để xem kết xuất trực tiếp' },\n  ],\n  result: { drawCallsPerRender: ops / 2, driverKind: driver.kind },\n};"
  },
  "encodeJson": {
    "title": "encodeJson(target, pretty?) & decodeJson(json)",
    "summary": "Tuần tự hóa dữ liệu kèm phong bì chuẩn schemaVersion 2.0, tự bảo toàn kiểu BigInt (BigRat) và số đặc biệt NaN/Infinity.",
    "signature": "function encodeJson<T>(target: T, pretty?: boolean): string; function decodeJson<T>(json: string): Readonly<T>;",
    "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { encodeJson, decodeJson } from 'fastgeneralchemistry/serialization';\n\nconst fe3o4 = computeOxidationStates('Fe3O4');\nconst encoded = encodeJson({ feOxidation: fe3o4.exactStates.Fe, limit: Number.POSITIVE_INFINITY }, true);\nconst decoded = decodeJson(encoded);\n\nreturn {\n  metrics: [\n    { label: 'Fe exact num (bigint)', value: `${decoded.feOxidation.num.toString()}/${decoded.feOxidation.den.toString()}` },\n    { label: 'Infinity bảo toàn', value: String(decoded.limit === Number.POSITIVE_INFINITY) },\n  ],\n  result: { decoded, encodedPreviewLength: encoded.length },\n};"
  },
  "decodeJson": {
    "title": "encodeJson(target, pretty?) & decodeJson(json)",
    "summary": "Tuần tự hóa dữ liệu kèm phong bì chuẩn schemaVersion 2.0, tự bảo toàn kiểu BigInt (BigRat) và số đặc biệt NaN/Infinity.",
    "signature": "function encodeJson<T>(target: T, pretty?: boolean): string; function decodeJson<T>(json: string): Readonly<T>;",
    "exampleCode": "import { computeOxidationStates } from 'fastgeneralchemistry';\nimport { encodeJson, decodeJson } from 'fastgeneralchemistry/serialization';\n\nconst fe3o4 = computeOxidationStates('Fe3O4');\nconst encoded = encodeJson({ feOxidation: fe3o4.exactStates.Fe, limit: Number.POSITIVE_INFINITY }, true);\nconst decoded = decodeJson(encoded);\n\nreturn {\n  metrics: [\n    { label: 'Fe exact num (bigint)', value: `${decoded.feOxidation.num.toString()}/${decoded.feOxidation.den.toString()}` },\n    { label: 'Infinity bảo toàn', value: String(decoded.limit === Number.POSITIVE_INFINITY) },\n  ],\n  result: { decoded, encodedPreviewLength: encoded.length },\n};"
  },
  "toTable": {
    "title": "toTable(rows, options?) & toCsv(table)",
    "summary": "Đóng gói mảng kết quả hóa học thành TableData bất biến và xuất chuỗi CSV chuẩn RFC 4180.",
    "signature": "function toTable(rows, options?): TableData; function toCsv(table: TableData): string;",
    "exampleCode": "import { listElements } from 'fastgeneralchemistry';\nimport { toTable, toCsv } from 'fastgeneralchemistry/serialization';\n\nconst halogens = listElements({ group: 17 }).map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  name: e.nameVi,\n  mass: e.atomicMass,\n  chi: e.electronegativity,\n}));\nconst table = toTable(halogens, { title: 'Nhóm VIIA — Halogen' });\nconst csv = toCsv(table);\n\nreturn {\n  table,\n  metrics: [\n    { label: 'Số dòng', value: String(table.rows.length) },\n    { label: 'Độ dài CSV', value: String(csv.length), unit: 'bytes' },\n  ],\n  result: { csv },\n};"
  },
  "toCsv": {
    "title": "toTable(rows, options?) & toCsv(table)",
    "summary": "Đóng gói mảng kết quả hóa học thành TableData bất biến và xuất chuỗi CSV chuẩn RFC 4180.",
    "signature": "function toTable(rows, options?): TableData; function toCsv(table: TableData): string;",
    "exampleCode": "import { listElements } from 'fastgeneralchemistry';\nimport { toTable, toCsv } from 'fastgeneralchemistry/serialization';\n\nconst halogens = listElements({ group: 17 }).map((e) => ({\n  Z: e.atomicNumber,\n  symbol: e.symbol,\n  name: e.nameVi,\n  mass: e.atomicMass,\n  chi: e.electronegativity,\n}));\nconst table = toTable(halogens, { title: 'Nhóm VIIA — Halogen' });\nconst csv = toCsv(table);\n\nreturn {\n  table,\n  metrics: [\n    { label: 'Số dòng', value: String(table.rows.length) },\n    { label: 'Độ dài CSV', value: String(csv.length), unit: 'bytes' },\n  ],\n  result: { csv },\n};"
  },
  "FASTGENERALCHEMISTRY_ERROR_CODES": {
    "title": "12 ErrorCode Chuẩn",
    "summary": "Danh sách đúng 12 mã lỗi chuẩn của hệ sinh thái js-compute-packages (INVALID_OPTION .. IO_ERROR).",
    "signature": "export const FASTGENERALCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
    "exampleCode": "import { FASTGENERALCHEMISTRY_ERROR_CODES, isFastGeneralChemistryErrorCode } from 'fastgeneralchemistry/errors';\nimport { toTable } from 'fastgeneralchemistry/serialization';\n\nconst rows = FASTGENERALCHEMISTRY_ERROR_CODES.map((code, idx) => ({\n  index: idx + 1,\n  code,\n  valid: isFastGeneralChemistryErrorCode(code),\n}));\n\nreturn {\n  metrics: [\n    { label: 'Tổng số ErrorCode', value: String(FASTGENERALCHEMISTRY_ERROR_CODES.length) },\n    { label: 'Check INVALID_ID', value: String(isFastGeneralChemistryErrorCode('INVALID_ID')) },\n  ],\n  table: toTable(rows, { title: '12 Mã lỗi chuẩn của fastgeneralchemistry' }),\n  result: FASTGENERALCHEMISTRY_ERROR_CODES,\n};"
  },
  "FastGeneralChemistryError": {
    "title": "FastGeneralChemistryError & Type Guards",
    "summary": "Lớp lỗi bất biến có định dạng thông báo \"[CODE] operation: message\" kèm trường details đã đóng băng.",
    "signature": "class FastGeneralChemistryError extends Error { readonly code: ErrorCode; readonly operation: string; readonly details?: ErrorDetails }",
    "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { FastGeneralChemistryError, createError, isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\n\nlet caught = null;\ntry {\n  getElementData(999);\n} catch (err) {\n  if (isFastGeneralChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message, details: err.details };\n  }\n}\nconst manual = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\n\nreturn {\n  metrics: [\n    { label: 'Bắt lỗi getElementData(999)', value: caught.code },\n    { label: 'Operation', value: caught.operation },\n    { label: 'Manual instanceof', value: String(manual instanceof FastGeneralChemistryError) },\n  ],\n  result: { caught, manualMessage: manual.message },\n};"
  },
  "createError": {
    "title": "FastGeneralChemistryError & Type Guards",
    "summary": "Lớp lỗi bất biến có định dạng thông báo \"[CODE] operation: message\" kèm trường details đã đóng băng.",
    "signature": "class FastGeneralChemistryError extends Error { readonly code: ErrorCode; readonly operation: string; readonly details?: ErrorDetails }",
    "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { FastGeneralChemistryError, createError, isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\n\nlet caught = null;\ntry {\n  getElementData(999);\n} catch (err) {\n  if (isFastGeneralChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message, details: err.details };\n  }\n}\nconst manual = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\n\nreturn {\n  metrics: [\n    { label: 'Bắt lỗi getElementData(999)', value: caught.code },\n    { label: 'Operation', value: caught.operation },\n    { label: 'Manual instanceof', value: String(manual instanceof FastGeneralChemistryError) },\n  ],\n  result: { caught, manualMessage: manual.message },\n};"
  },
  "isFastGeneralChemistryError": {
    "title": "FastGeneralChemistryError & Type Guards",
    "summary": "Lớp lỗi bất biến có định dạng thông báo \"[CODE] operation: message\" kèm trường details đã đóng băng.",
    "signature": "class FastGeneralChemistryError extends Error { readonly code: ErrorCode; readonly operation: string; readonly details?: ErrorDetails }",
    "exampleCode": "import { getElementData } from 'fastgeneralchemistry';\nimport { FastGeneralChemistryError, createError, isFastGeneralChemistryError } from 'fastgeneralchemistry/errors';\n\nlet caught = null;\ntry {\n  getElementData(999);\n} catch (err) {\n  if (isFastGeneralChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message, details: err.details };\n  }\n}\nconst manual = createError('PARSE_ERROR', 'demo', 'Công thức rỗng');\n\nreturn {\n  metrics: [\n    { label: 'Bắt lỗi getElementData(999)', value: caught.code },\n    { label: 'Operation', value: caught.operation },\n    { label: 'Manual instanceof', value: String(manual instanceof FastGeneralChemistryError) },\n  ],\n  result: { caught, manualMessage: manual.message },\n};"
  },
  "BaseEntity": {
    "title": "Hợp đồng kiểu lõi (./types)",
    "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
    "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
    "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};"
  },
  "MathValue": {
    "title": "Hợp đồng kiểu lõi (./types)",
    "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
    "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
    "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};"
  },
  "BigRat": {
    "title": "Hợp đồng kiểu lõi (./types)",
    "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
    "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
    "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};"
  },
  "GlobalSetupOptions": {
    "title": "Hợp đồng kiểu lõi (./types)",
    "summary": "Các kiểu nền tảng dùng chung toàn hệ sinh thái js-compute-packages: thực thể có id, số học hữu tỷ BigRat và cấu hình.",
    "signature": "interface BaseEntity<K> { readonly kind: K; readonly id: Identifier } | interface BigRat { readonly num: bigint; readonly den: bigint }",
    "exampleCode": "import { defaultContext, computeOxidationStates } from 'fastgeneralchemistry';\n\nconst ox = computeOxidationStates('Fe3O4');\nconst bigRatSample = ox.exactStates.Fe;\n\nreturn {\n  metrics: [\n    { label: 'Context kind', value: defaultContext.kind },\n    { label: 'BigRat Fe (Fe3O4)', value: `${bigRatSample.num}/${bigRatSample.den}` },\n    { label: 'Tương thích strict TS', value: '100% readonly' },\n  ],\n  result: { context: defaultContext, bigRat: bigRatSample },\n};"
  },
  "ElementEntity": {
    "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
    "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
    "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
    "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};"
  },
  "MoleculeEntity": {
    "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
    "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
    "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
    "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};"
  },
  "BalancedRedoxResult": {
    "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
    "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
    "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
    "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};"
  },
  "GalvaniCellResult": {
    "title": "Hợp đồng thực thể & kết quả Hóa học Đại cương",
    "summary": "Tập hợp đầy đủ 8 kiểu Entity và hơn 15 kiểu Payload kết quả tính toán bất biến của hóa học đại cương.",
    "signature": "type DomainEntity = ElementEntity | ElectronConfigEntity | MoleculeEntity | ChemicalEquationEntity | ReactionThermodynamicsEntity | AqueousSolutionEntity | ElectrochemicalCellEntity | ElectrolyticCellEntity",
    "exampleCode": "import { createElement, createMolecule, computeGalvaniCell } from 'fastgeneralchemistry';\n\nconst el = createElement('el_cu', 'Cu');\nconst mol = createMolecule('mol_cuso4', 'CuSO4');\nconst pin = computeGalvaniCell({ preset: 'zn-cu' });\n\nreturn {\n  metrics: [\n    { label: 'ElementEntity.kind', value: el.kind },\n    { label: 'MoleculeEntity.kind', value: mol.kind },\n    { label: 'GalvaniCellResult.kind', value: pin.kind },\n  ],\n  result: { kinds: [el.kind, mol.kind, pin.kind], allFrozen: [Object.isFrozen(el), Object.isFrozen(mol), Object.isFrozen(pin)] },\n};"
  },
  "SceneIR": {
    "title": "Hợp đồng đồ họa & giao diện (./types)",
    "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
    "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
    "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};"
  },
  "SceneLayer": {
    "title": "Hợp đồng đồ họa & giao diện (./types)",
    "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
    "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
    "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};"
  },
  "ScenePrimitive": {
    "title": "Hợp đồng đồ họa & giao diện (./types)",
    "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
    "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
    "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};"
  },
  "ThemeSpec": {
    "title": "Hợp đồng đồ họa & giao diện (./types)",
    "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
    "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
    "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};"
  },
  "Canvas2DLike": {
    "title": "Hợp đồng đồ họa & giao diện (./types)",
    "summary": "Hợp đồng trung gian giữa lớp Compute – IR – Driver và tầng giao diện @webdocs/scene-renderer.",
    "signature": "interface SceneIR { readonly kind: \"scene-ir\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; readonly latexLabels: readonly LatexLabel[] }",
    "exampleCode": "import { buildMoleculeGeometryScene } from 'fastgeneralchemistry/ir';\nimport { getTheme } from 'fastgeneralchemistry/themes';\n\nconst scene = buildMoleculeGeometryScene('CO2', { theme: 'ams-classic' });\nconst theme = getTheme(scene.theme);\n\nreturn {\n  scene,\n  swatches: [theme],\n  metrics: [\n    { label: 'SceneIR.version', value: scene.version },\n    { label: 'ThemeSpec.id', value: theme.id },\n    { label: 'Viewport size', value: `${scene.width} × ${scene.height}` },\n  ],\n  result: { kind: scene.kind, version: scene.version, theme: theme.id },\n};"
  },
  "defineTheme": {
    "title": "defineTheme (fastgeneralchemistry/themes)",
    "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
    "signature": "defineTheme(id: string, spec: ThemeSpec): ThemeSpec",
    "exampleCode": "import { defineTheme, getTheme } from 'fastgeneralchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };"
  },
  "withTheme": {
    "title": "withTheme (fastgeneralchemistry/themes)",
    "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
    "signature": "withTheme<T>(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T",
    "exampleCode": "import { withTheme } from 'fastgeneralchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;"
  },
  "resolveContrastSafeColor": {
    "title": "resolveContrastSafeColor (fastgeneralchemistry/themes)",
    "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
    "signature": "resolveContrastSafeColor(preferred: string, fallback: string, background: string, minRatio?: number): string",
    "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastgeneralchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };"
  },
  "toThemeCssVars": {
    "title": "toThemeCssVars (fastgeneralchemistry/themes)",
    "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
    "signature": "toThemeCssVars(themeOrId?: ThemeId | ThemeSpec | string): Readonly<Record<string, string>>",
    "exampleCode": "import { toThemeCssVars } from 'fastgeneralchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };"
  },
  "isFastGeneralChemistryErrorCode": {
    "title": "isFastGeneralChemistryErrorCode (fastgeneralchemistry/errors)",
    "summary": "Kiểm tra một chuỗi bất kỳ có thuộc 12 mã lỗi chuẩn của fastgeneralchemistry hay không.",
    "signature": "isFastGeneralChemistryErrorCode(value: unknown): value is FastGeneralChemistryErrorCode",
    "exampleCode": "import { isFastGeneralChemistryErrorCode } from 'fastgeneralchemistry/errors';\n\nreturn {\n  validOption: isFastGeneralChemistryErrorCode('INVALID_OPTION'),\n  unknownCode: isFastGeneralChemistryErrorCode('RANDOM_ERR'),\n};"
  }
};
