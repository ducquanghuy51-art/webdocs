// MWE cho từng API runtime còn lại của fastnuclearquantum: [tóm tắt, snippet].
const P = 'fastnuclearquantum';
const root = (names) => `import { ${names} } from '${P}';\n`;
const from = (sub, names) => `import { ${names} } from '${P}/${sub}';\n`;
const CTX = `const ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\n`;
const NUC = (v, sym, z, a) => `const ${v} = createNucleus('${v}', { symbol: '${sym}', atomicNumberZ: ${z}, massNumberA: ${a} });\n`;
const DT = NUC('d', 'H', 1, 2) + NUC('t', 'H', 1, 3) + NUC('he', 'He', 2, 4) + NUC('n', 'n', 0, 1);
const DT_REACTION = DT + `const fusion = createNuclearReaction('dt', { reactants: [d, t], products: [he, n], reactionType: 'fusion' });\n`;
const PHOTOCELL = `const cell = createPhotocell('cs', { material: 'Cs', workFunctionEv: 1.9 });\n`;
const IODINE = `const iodine = createRadioactiveSample('i131', { isotope: 'I-131', atomicNumberZ: 53, massNumberA: 131, halfLifeS: 8.02 * 86400, initialMassG: 2 });\n`;

const entries = {
  isWcagAA: ['Kiểm tra màu vạch quang phổ trên nền tối.', from('themes', 'isWcagAA') + `return { balmerRedOnBlack: isWcagAA('#ff4d4d', '#0b0f19'), violetOnBlack: isWcagAA('#4c1d95', '#0b0f19') };`],
  isThemeId: ['Lọc id theme cho sơ đồ mức năng lượng.', from('themes', 'isThemeId') + `return ['obsidian-glass', 'quantum-dark'].filter((id) => isThemeId(id));`],
  renderCanvas: ['Vẽ quỹ đạo Bohr lên Canvas 2D.', from('ir', 'buildBohrEnergyScene') + from('canvas', 'renderCanvas') + CTX + `const scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 4, transitions: [[4, 2]] });\nreturn { summary: renderCanvas(scene, ctx), scene };`],
  CanvasDriver: ['Driver Canvas cho đường cong phân rã.', root('createRadioactiveSample') + from('ir', 'buildRadioactiveDecayScene') + from('canvas', 'CanvasDriver') + CTX + IODINE + `const scene = buildRadioactiveDecayScene({ sample: iodine, maxHalfLives: 4 });\nreturn { summary: new CanvasDriver({ scale: 2 }).render(scene, ctx), scene };`],
  fitViewport: ['Khớp trục số khối – năng lượng liên kết.', from('ir', 'fitViewport') + `return fitViewport({ x: [0, 240], y: [0, 10] }, { width: 640, height: 360 });`],
  toViewportPoint: ['Đổi đỉnh Fe-56 sang pixel.', from('ir', 'fitViewport, toViewportPoint') + `const viewport = fitViewport({ x: [0, 240], y: [0, 10] }, { width: 640, height: 360 });\nreturn { fe56: toViewportPoint([56, 8.79], viewport), u235: toViewportPoint([235, 7.59], viewport) };`],
  niceTicks: ['Chia trục thời gian theo ngày.', from('ir', 'niceTicks') + `return { days: niceTicks(0, 40, 5), massGram: niceTicks(0, 2, 4) };`],
  axesLayer: ['Lớp trục tần số – động năng cực đại.', from('ir', 'axesLayer, fitViewport, buildScene') + from('svg', 'renderSvg') + `const viewport = fitViewport({ x: [0, 15], y: [-3, 5] }, { width: 500, height: 320 });\nconst axes = axesLayer(viewport, 'sgk-vietnam', { xLabel: 'f (10^14 Hz)', yLabel: 'Wđ max (eV)', grid: true });\nreturn renderSvg(buildScene([axes], { width: 500, height: 320 }));`],
  legendLayer: ['Chú giải hạt nhân mẹ và con.', from('ir', 'legendLayer, buildScene') + from('svg', 'renderSvg') + `const legend = legendLayer([{ label: 'Mẹ N(t)', color: '#1d4ed8' }, { label: 'Con N(t)', color: '#b45309' }], 'nordic-textbook', { x: 24, y: 24 });\nreturn renderSvg(buildScene([legend]));`],
  createSceneBuilder: ['Tự vẽ ba mức năng lượng.', from('ir', 'createSceneBuilder') + from('svg', 'renderSvg') + `const builder = createSceneBuilder({ width: 400, height: 300 }).setViewport({ x: [0, 10], y: [-14, 1] });\n[-13.6, -3.4, -1.51].forEach((e, i) => builder\n  .addLine({ id: 'level' + i, from: [2, e], to: [8, e] })\n  .addText({ id: 'label' + i, at: [8.3, e], text: 'n=' + (i + 1) }));\nreturn renderSvg(builder.build());`],
  getSceneLatexLabels: ['Lấy nhãn LaTeX của sơ đồ Bohr.', from('ir', 'buildBohrEnergyScene, getSceneLatexLabels') + `return { labels: getSceneLatexLabels(buildBohrEnergyScene({ maxLevelN: 3 })).map((l) => l.latex) };`],
  hitTestScene: ['Chọn hạt nhân dưới con trỏ.', from('ir', 'createSceneBuilder, hitTestScene, fitViewport, toViewportPoint') + `const bounds = { x: [0, 10], y: [0, 10] };\nconst scene = createSceneBuilder({ width: 400, height: 400 }).setViewport(bounds)\n  .addCircle({ id: 'fe56', center: [4, 6], radiusPx: 8 })\n  .build();\nconst [top, right, bottom, left] = scene.viewport.padding;\nconst viewport = fitViewport(bounds, { width: 400, height: 400 }, { top, right, bottom, left });\nreturn hitTestScene(scene, toViewportPoint([4, 6], viewport), 10);`],
  buildRadioactiveDecayScene: ['Đồ thị phân rã C-14 kèm hạt nhân con.', root('createRadioactiveSample') + from('ir', 'buildRadioactiveDecayScene') + `const c14 = createRadioactiveSample('c14', { isotope: 'C-14', atomicNumberZ: 6, massNumberA: 14, halfLifeS: 5730 * 31557600, initialMassG: 1 });\nreturn buildRadioactiveDecayScene({ sample: c14, maxHalfLives: 3, showDaughterCurve: true });`],
  buildNuclearReactionScene: ['Sơ đồ phản ứng nhiệt hạch D–T.', root('createNucleus, createNuclearReaction') + from('ir', 'buildNuclearReactionScene') + DT_REACTION + `return buildNuclearReactionScene({ reaction: fusion, kineticProjectileMeV: 2, angleCDeg: 30 });`],
  buildBindingEnergyCurveScene: ['Đường cong năng lượng liên kết riêng.', from('ir', 'buildBindingEnergyCurveScene') + `return buildBindingEnergyCurveScene({ width: 720, height: 400, theme: 'ams-classic' });`],
  buildScene: ['Dựng cảnh trực tiếp từ một tế bào quang điện.', root('createPhotocell') + from('ir', 'buildScene') + PHOTOCELL + `return buildScene(cell, { width: 600, height: 400 });`],
  encodeJson: ['Mã hóa phôtôn thành JSON.', root('createPhoton') + from('serialization', 'encodeJson') + `return { json: encodeJson(createPhoton('uv', { wavelengthNm: 254 }), true) };`],
  decodeJson: ['Khôi phục hạt nhân đã lưu.', root('createNucleus') + from('serialization', 'encodeJson, decodeJson') + NUC('ra', 'Ra', 88, 226) + `const restored = decodeJson(encodeJson(ra));\nreturn { kind: restored.kind, symbol: restored.symbol, massNumberA: restored.massNumberA };`],
  createTable: ['Bảng giới hạn quang điện.', from('serialization', 'createTable') + `return createTable(\n  [{ key: 'metal', label: 'Kim loại' }, { key: 'lambda', label: 'λ0 (nm)' }],\n  [{ metal: 'Cs', lambda: 660 }, { metal: 'Na', lambda: 500 }, { metal: 'Zn', lambda: 350 }],\n  'Giới hạn quang điện',\n);`],
  toCsv: ['Xuất bảng chu kỳ bán rã ra CSV.', from('serialization', 'createTable, toCsv') + `const table = createTable([{ key: 'isotope', label: 'Đồng vị' }, { key: 'days', label: 'T (ngày)' }], [{ isotope: 'I-131', days: 8.02 }, { isotope: 'P-32', days: 14.3 }]);\nreturn { csv: toCsv(table) };`],
  spectralTable: ['Bảng vạch dãy Balmer.', root('computeSpectralSeries') + from('serialization', 'spectralTable') + `return spectralTable(computeSpectralSeries(1, 'Balmer', 6));`],
  decayScheduleTable: ['Lịch phân rã iốt-131 qua 4 chu kỳ.', root('createRadioactiveSample') + from('serialization', 'decayScheduleTable') + IODINE + `return decayScheduleTable(iodine, 4);`],
  nuclideComparisonTable: ['So sánh He-4, Fe-56, U-235.', root('createNucleus') + from('serialization', 'nuclideComparisonTable') + NUC('he', 'He', 2, 4) + NUC('fe', 'Fe', 26, 56) + NUC('u', 'U', 92, 235) + `return nuclideComparisonTable([he, fe, u]);`],
  renderSvg: ['Xuất sơ đồ quang điện ra SVG.', root('createPhotocell, createPhoton') + from('ir', 'buildPhotoelectricScene') + from('svg', 'renderSvg') + PHOTOCELL + `const scene = buildPhotoelectricScene({ photocell: cell, photon: createPhoton('p', { wavelengthNm: 400 }), mode: 'apparatus' });\nreturn renderSvg(scene, { title: 'Tế bào quang điện' });`],
  SvgDriver: ['Driver SVG cho đường cong Wlk/A.', from('ir', 'buildBindingEnergyCurveScene') + from('svg', 'SvgDriver') + `return new SvgDriver({ themeId: 'swiss-editorial' }).renderToString(buildBindingEnergyCurveScene());`],
  PHYSICS_CONSTANTS: ['Đọc hằng số Planck và hằng số khối.', root('PHYSICS_CONSTANTS') + `return { h: PHYSICS_CONSTANTS.h, c: PHYSICS_CONSTANTS.c, uMeV: PHYSICS_CONSTANTS.u_MeV };`],
  NUCLIDE_PRESETS: ['Liệt kê các đồng vị có sẵn.', root('NUCLIDE_PRESETS') + `return Object.entries(NUCLIDE_PRESETS).slice(0, 4).map(([key, preset]) => ({ key, ...preset }));`],
  METAL_WORK_FUNCTIONS: ['Tra công thoát kim loại.', root('METAL_WORK_FUNCTIONS') + `return Object.entries(METAL_WORK_FUNCTIONS).slice(0, 4).map(([key, metal]) => ({ key, ...metal }));`],
  ELEMENT_SYMBOLS: ['Tra ký hiệu theo số hiệu nguyên tử.', root('ELEMENT_SYMBOLS') + `return { z26: ELEMENT_SYMBOLS[26], z92: ELEMENT_SYMBOLS[92], total: ELEMENT_SYMBOLS.length };`],
  BOHR_ORBIT_NAMES: ['Tên các quỹ đạo dừng K, L, M…', root('BOHR_ORBIT_NAMES') + `return BOHR_ORBIT_NAMES.slice(0, 6).map((name, i) => ({ n: i + 1, name }));`],
  convertEnergy: ['Đổi công thoát 4,5 eV sang jun.', root('convertEnergy') + `return convertEnergy(4.5, 'eV', 'J');`],
  convertLength: ['Đổi bán kính Bo sang nanômét.', root('convertLength') + `return convertLength(0.529, 'A', 'nm');`],
  convertActivity: ['Đổi 2 mCi sang MBq.', root('convertActivity') + `return convertActivity(2, 'mCi', 'MBq');`],
  convertTime: ['Đổi chu kỳ bán rã Co-60 sang ngày.', root('convertTime') + `return convertTime(5.27, 'year', 'day');`],
  convertMass: ['Đổi khối lượng prôtôn từ u sang MeV/c².', root('convertMass') + `return convertMass(1.007276, 'u', 'MeV_c2');`],
  classifySpectralRegion: ['Xếp ba bước sóng vào vùng phổ.', root('classifySpectralRegion') + `return [1e-10, 5.5e-7, 1e-5].map((m) => ({ wavelengthM: m, region: classifySpectralRegion(m) }));`],
  wavelengthToVisibleColor: ['Màu hiển thị của bốn vạch Balmer.', root('wavelengthToVisibleColor') + `return [656, 486, 434, 410].map((nm) => ({ nm, color: wavelengthToVisibleColor(nm) }));`],
  createPhoton: ['Phôtôn tia X 20 keV.', root('createPhoton') + `return createPhoton('x', { energyEv: 20000 });`],
  createAtomBohr: ['Ion He+ ở mức n = 3.', root('createAtomBohr') + `return createAtomBohr('heIon', { atomicNumberZ: 2, levelN: 3 });`],
  createNucleus: ['Hạt nhân urani-238.', root('createNucleus') + `return createNucleus('u238', { symbol: 'U', atomicNumberZ: 92, massNumberA: 238, restMassU: 238.0508 });`],
  createRadioactiveSample: ['Mẫu 10^20 hạt nhân Po-210.', root('createRadioactiveSample') + `return createRadioactiveSample('po', { isotope: 'Po-210', atomicNumberZ: 84, massNumberA: 210, halfLifeS: 138.4 * 86400, initialCountN0: 1e20 });`],
  createNuclearReaction: ['Phản ứng Rơ-dơ-pho đầu tiên.', root('createNucleus, createNuclearReaction') + NUC('a', 'He', 2, 4) + NUC('n14', 'N', 7, 14) + NUC('o17', 'O', 8, 17) + NUC('p', 'H', 1, 1) + `return createNuclearReaction('rutherford', { reactants: [a, n14], products: [o17, p], reactionType: 'transmutation' });`],
  computePhotoelectricEffect: ['Chiếu ánh sáng tím vào xêsi.', root('createPhotocell, createPhoton, computePhotoelectricEffect') + PHOTOCELL + `return computePhotoelectricEffect(cell, createPhoton('violet', { wavelengthNm: 405 }));`],
  computeElectronMotionInFields: ['Bán kính quỹ đạo quang êlectron trong từ trường.', root('computeElectronMotionInFields') + `return computeElectronMotionInFields(8e5, { magneticFieldT: 5e-4, angleDeg: 90 });`],
  computePhotocurrent: ['Dòng quang điện bão hòa.', root('createPhoton, computePhotocurrent') + `return computePhotocurrent(createPhoton('g', { wavelengthNm: 450 }), 0.002, 0.12);`],
  computeSpectralTransition: ['Vạch đỏ Hα khi êlectron từ M về L.', root('computeSpectralTransition') + `return computeSpectralTransition(1, 3, 2);`],
  computeSpectralSeries: ['Dãy Lyman của hiđrô.', root('computeSpectralSeries') + `return computeSpectralSeries(1, 'Lyman', 5);`],
  computeMaxSpectralLines: ['Số vạch phát ra từ mức n = 4.', root('computeMaxSpectralLines') + `return computeMaxSpectralLines(4);`],
  computeXRaySpectrum: ['Bước sóng ngắn nhất của ống Cu-lít-giơ.', root('computeXRaySpectrum') + `return computeXRaySpectrum(30000, 0.01);`],
  computeDeBroglie: ['Bước sóng êlectron gia tốc qua 100 V.', root('computeDeBroglie') + `return computeDeBroglie({ acceleratingVoltageV: 100 });`],
  computeHeisenbergUncertainty: ['Độ bất định động lượng khi giam trong nguyên tử.', root('computeHeisenbergUncertainty') + `return computeHeisenbergUncertainty({ deltaXM: 1e-10 });`],
  analyzeNuclearStructure: ['Bán kính và khối lượng riêng hạt nhân vàng.', root('createNucleus, analyzeNuclearStructure') + NUC('au', 'Au', 79, 197) + `return analyzeNuclearStructure(au);`],
  compareNuclearStability: ['Xếp hạng độ bền vững ba hạt nhân.', root('createNucleus, compareNuclearStability') + NUC('li', 'Li', 3, 7) + NUC('fe', 'Fe', 26, 56) + NUC('u', 'U', 92, 235) + `return compareNuclearStability([li, fe, u]);`],
  balanceNuclearReaction: ['Tìm hạt còn thiếu khi Be-9 bắt α.', root('createNucleus, balanceNuclearReaction') + NUC('a', 'He', 2, 4) + NUC('be', 'Be', 4, 9) + NUC('c', 'C', 6, 12) + `return balanceNuclearReaction([a, be], [c]);`],
  computeReactionEnergy: ['Năng lượng tỏa ra theo độ hụt khối.', root('computeReactionEnergy') + `return computeReactionEnergy({ reactantMassesU: [2.0141, 3.01605], productMassesU: [4.0026, 1.00866] });`],
  computeReactionKinematics: ['Động năng các hạt sản phẩm.', root('computeReactionKinematics') + `return computeReactionKinematics({ massProjectileU: 1.0073, massTargetU: 7.0144, massProductCU: 4.0015, massProductDU: 4.0015, kineticProjectileMeV: 1.6, qValueMeV: 17.4, angleCDeg: 90 });`],
  computeFissionFusionYield: ['Năng lượng từ 1 kg U-235.', root('computeFissionFusionYield') + `return computeFissionFusionYield({ energyPerEventMeV: 200, fuelMassG: 1000, molarMassGPerMol: 235, efficiency: 0.33 });`],
  computeRadiometricAge: ['Định tuổi mẫu gỗ bằng C-14.', root('computeRadiometricAge') + `return computeRadiometricAge({ halfLifeS: 5730 * 31557600, remainingFraction: 0.25 });`],
  computeDecayChain: ['Số phóng xạ α, β⁻ từ U-238 đến Pb-206.', root('createNucleus, computeDecayChain') + NUC('u', 'U', 92, 238) + NUC('pb', 'Pb', 82, 206) + `return computeDecayChain(u, pb);`],
  canTriggerPhotoelectric: ['Ánh sáng đỏ có bứt được êlectron khỏi xêsi?', root('createPhotocell, createPhoton, canTriggerPhotoelectric') + PHOTOCELL + `return canTriggerPhotoelectric(cell, createPhoton('red', { wavelengthNm: 700 }));`],
  isReactionBalanced: ['Phản ứng D–T có bảo toàn A và Z?', root('createNucleus, createNuclearReaction, isReactionBalanced') + DT_REACTION + `return isReactionBalanced(fusion);`],
  isExothermicReaction: ['Phản ứng D–T tỏa hay thu năng lượng?', root('createNucleus, createNuclearReaction, isExothermicReaction') + DT_REACTION + `return isExothermicReaction(fusion);`],
  isNucleusMoreStable: ['Fe-56 có bền hơn U-235?', root('createNucleus, isNucleusMoreStable') + NUC('fe', 'Fe', 26, 56) + NUC('u', 'U', 92, 235) + `return isNucleusMoreStable(fe, u);`],
};

export const FASTNUCLEARQUANTUM_API_MWES = Object.fromEntries(
  Object.entries(entries).map(([name, [summary, exampleCode]]) => [name, { summary, exampleCode }])
);
