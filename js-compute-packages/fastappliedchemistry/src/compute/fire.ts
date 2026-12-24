import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { makeMathValue } from '../internal/utils/math.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  CombustibleFuel,
  CombustionExplosionOptions,
  CombustionExplosionResult,
  ExplosionZone,
  ExtinguishingAgent,
  FireClass,
  FireClassificationInput,
  FireClassificationResult,
  FireTriangleInput,
  FireTriangleResult,
  HazardWarning,
} from '../types/index.js';

/**
 * Analyzes the Fire Triangle (Fuel, Oxidizer, Heat) and explosive concentration band (LEL–UEL).
 */
export function analyzeFireTriangle(input: FireTriangleInput): FireTriangleResult {
  const raw = assertPlainObject(input, 'analyzeFireTriangle', 'input');
  rejectUnknownKeys(
    raw,
    [
      'fuel',
      'fuelConcentrationPct',
      'oxygenPct',
      'ambientTempC',
      'ignitionSourceTempC',
      'hasSpark',
    ],
    'analyzeFireTriangle'
  );
  assertEntityKind(input.fuel, 'combustible-fuel', 'analyzeFireTriangle', 'fuel');

  const conc = validateRange(
    input.fuelConcentrationPct,
    0,
    100,
    'analyzeFireTriangle',
    'fuelConcentrationPct'
  );
  const o2 = validateRange(input.oxygenPct, 0, 100, 'analyzeFireTriangle', 'oxygenPct');
  const ambientTempC = validateFinite(
    input.ambientTempC,
    'analyzeFireTriangle',
    'ambientTempC'
  );
  const sourceTemp =
    input.ignitionSourceTempC !== undefined
      ? validateFinite(
          input.ignitionSourceTempC,
          'analyzeFireTriangle',
          'ignitionSourceTempC'
        )
      : ambientTempC;
  const hasSpark = Boolean(input.hasSpark);

  const { fuel } = input;
  const zone: ExplosionZone =
    conc < fuel.lelPct
      ? 'below-lel-lean'
      : conc <= fuel.uelPct
        ? 'explosive-range'
        : 'above-uel-rich';

  const hasFuel = conc > 0;
  const hasOxidizer = o2 >= 14.0; // Minimum limiting oxygen concentration ~14% for typical hydrocarbons
  const aboveFlashPoint = ambientTempC >= fuel.flashPointC;
  const reachesAutoIgnition =
    ambientTempC >= fuel.autoIgnitionC || sourceTemp >= fuel.autoIgnitionC;
  const hasHeat = reachesAutoIgnition || (aboveFlashPoint && (hasSpark || sourceTemp >= fuel.flashPointC + 120));

  const ignitionPossible = hasFuel && hasOxidizer && hasHeat && zone !== 'below-lel-lean';
  const explosionRisk = ignitionPossible && zone === 'explosive-range';
  const safetyMarginToLelPct = Number((fuel.lelPct - conc).toFixed(2));

  const explanation = explosionRisk
    ? `Nguy cơ cháy nổ CAO: nồng độ ${fuel.formula} (${conc}%) nằm trong khoảng nổ LEL–UEL (${fuel.lelPct}%–${fuel.uelPct}%), O₂ = ${o2}% (≥ 14%) và có đủ nguồn nhiệt/tia lửa.`
    : !hasOxidizer
      ? `Chưa đủ chất oxi hóa: O₂ = ${o2}% thấp hơn ngưỡng duy trì cháy (~14%).`
      : zone === 'below-lel-lean'
        ? `Hỗn hợp quá nghèo nhiên liệu (${conc}% < LEL ${fuel.lelPct}%), chưa đạt giới hạn cháy nổ.`
        : zone === 'above-uel-rich'
          ? `Hỗn hợp quá giàu nhiên liệu (${conc}% > UEL ${fuel.uelPct}%), nhưng cực kỳ nguy hiểm nếu bị pha loãng bởi không khí.`
          : `Nồng độ nằm trong dải LEL–UEL nhưng chưa đủ nguồn nhiệt đạt điểm chớp cháy (${fuel.flashPointC}°C) hoặc nhiệt độ tự bốc cháy (${fuel.autoIgnitionC}°C).`;

  const preventionMeasures: string[] = [
    `Thông gió cưỡng bức giữ nồng độ ${fuel.formula} dưới 25% LEL (< ${(fuel.lelPct * 0.25).toFixed(2)}%).`,
    'Loại bỏ tuyệt đối tia lửa điện, tĩnh điện và nguồn nhiệt mở.',
    'Khi cần trơ hóa bình kín, nạp N₂ hoặc CO₂ đưa nồng độ O₂ xuống dưới 12%.',
  ];

  return deepFreeze({
    kind: 'fire-triangle-analysis',
    fuelId: fuel.id,
    fuelName: fuel.name,
    hasFuel,
    hasOxidizer,
    hasHeat,
    ignitionPossible,
    explosionRisk,
    zone,
    lelPct: fuel.lelPct,
    uelPct: fuel.uelPct,
    fuelConcentrationPct: conc,
    flashPointC: fuel.flashPointC,
    autoIgnitionC: fuel.autoIgnitionC,
    oxygenPct: o2,
    safetyMarginToLelPct,
    explanation,
    preventionMeasures,
  });
}

function inferFireClassFromMaterial(material: string): FireClass {
  const m = material.toLowerCase();
  if (/(na\b|natri|k\b|kali|mg\b|magie|magnesium|al\b|nhôm|kim loại|titanium|lithium)/.test(m)) {
    return 'D';
  }
  if (/(dầu ăn|mỡ|chảo|bếp|cooking oil|grease)/.test(m)) {
    return 'F';
  }
  if (/(khí|gas|lpg|methane|ch4|propane|c3h8|butane|h2|hydrogen|acetylene)/.test(m)) {
    return 'C';
  }
  if (/(xăng|dầu|diesel|cồn|ethanol|acetone|dung môi|sơn|benzene|toluene|gasoline|kerosene)/.test(m)) {
    return 'B';
  }
  return 'A';
}

/**
 * Classifies standard fires (A, B, C, D, F/K), recommends extinguishing agents,
 * and warns about hazardous chemical reactions (e.g. water on Na/Mg or gasoline).
 */
export function classifyFireAndExtinguisher(
  input: FireClassificationInput
): FireClassificationResult {
  const raw = assertPlainObject(input, 'classifyFireAndExtinguisher', 'input');
  rejectUnknownKeys(
    raw,
    ['material', 'fireClass', 'proposedAgent', 'electricalHazard'],
    'classifyFireAndExtinguisher'
  );

  if (typeof input.material !== 'string' || input.material.trim().length === 0) {
    throw new FastAppliedChemistryError(
      'MISSING_FIELD',
      'classifyFireAndExtinguisher',
      'Cần cung cấp tên vật liệu cháy (material).',
      { field: 'material' }
    );
  }

  const fireClass: FireClass = input.fireClass ?? inferFireClassFromMaterial(input.material);
  const electrical = Boolean(input.electricalHazard);
  const warnings: HazardWarning[] = [];

  let classDescription = '';
  let recommendedAgents: ExtinguishingAgent[] = [];
  let forbiddenAgents: ExtinguishingAgent[] = [];

  switch (fireClass) {
    case 'A':
      classDescription = 'Đám cháy chất rắn thông thường (gỗ, giấy, vải, nhựa rắn) tạo than hồng.';
      recommendedAgents = electrical ? ['co2', 'dry-powder-abc'] : ['water', 'foam', 'dry-powder-abc'];
      forbiddenAgents = electrical ? ['water', 'foam'] : [];
      break;
    case 'B':
      classDescription = 'Đám cháy chất lỏng dễ cháy (xăng, dầu hỏa, cồn, dung môi hữu cơ).';
      recommendedAgents = ['foam', 'co2', 'dry-powder-abc'];
      forbiddenAgents = ['water'];
      warnings.push({
        severity: 'critical',
        agent: 'water',
        reason:
          'Xăng dầu nhẹ hơn nước và không tan trong nước: phun nước làm nhiên liệu nổi lên trên và cháy lan nhanh diện rộng.',
      });
      break;
    case 'C':
      classDescription = 'Đám cháy chất khí dễ cháy (methane, LPG propane/butane, hydrogen).';
      recommendedAgents = ['dry-powder-abc', 'co2'];
      forbiddenAgents = ['water', 'foam'];
      warnings.push({
        severity: 'warning',
        agent: 'water',
        reason:
          'Ưu tiên khóa van nguồn khí trước; chỉ dùng sương nước làm mát vỏ bình chứa, không dùng tia nước dập lửa khí.',
      });
      break;
    case 'D':
      classDescription = 'Đám cháy kim loại hoạt động mạnh (Na, K, Mg, Al bột, Li).';
      recommendedAgents = ['class-d-powder'];
      forbiddenAgents = ['water', 'foam', 'co2', 'wet-chemical'];
      warnings.push(
        {
          severity: 'critical',
          agent: 'water',
          reason:
            'Tuyệt đối CẤM dùng nước hoặc bọt chứa nước cho kim loại kiềm/Mg: phản ứng tỏa nhiệt cực mạnh và sinh khí H₂ gây nổ dữ dội.',
          reactionEquation: '2Na + 2H₂O → 2NaOH + H₂↑  |  Mg + H₂O (nóng) → MgO + H₂↑',
        },
        {
          severity: 'critical',
          agent: 'co2',
          reason:
            'Không dùng CO₂ dập cháy Mg/Na vì kim loại khử được CO₂, duy trì và làm bùng đám cháy mạnh hơn.',
          reactionEquation: '2Mg + CO₂ → 2MgO + C',
        }
      );
      break;
    case 'F':
      classDescription = 'Đám cháy dầu mỡ thực vật/động vật nhiệt độ cao trong thiết bị bếp (Class F/K).';
      recommendedAgents = ['wet-chemical', 'co2'];
      forbiddenAgents = ['water'];
      warnings.push({
        severity: 'critical',
        agent: 'water',
        reason:
          'Dầu ăn cháy ở > 320°C làm nước sôi bùng đột ngột (boilover), bắn dầu đang cháy gây bỏng nặng và cháy lan.',
      });
      break;
  }

  if (electrical) {
    if (!forbiddenAgents.includes('water')) forbiddenAgents.push('water');
    if (!forbiddenAgents.includes('foam')) forbiddenAgents.push('foam');
    warnings.push({
      severity: 'critical',
      agent: 'water',
      reason: 'Có thiết bị điện mang điện: nước và bọt dẫn điện gây nguy cơ điện giật chết người.',
    });
  }

  let proposedAgentSafe: boolean | null = null;
  if (input.proposedAgent !== undefined) {
    proposedAgentSafe =
      recommendedAgents.includes(input.proposedAgent) &&
      !forbiddenAgents.includes(input.proposedAgent);
  }

  return deepFreeze({
    kind: 'fire-classification',
    fireClass,
    classDescription,
    recommendedAgents,
    forbiddenAgents,
    proposedAgentSafe,
    warnings,
  });
}

/**
 * Computes exothermic combustion energy, stoichiometric air requirement,
 * confined explosion peak pressure (ideal-gas isochoric estimate), and dust explosion factors.
 */
export function computeCombustionAndExplosion(
  fuel: CombustibleFuel,
  options: CombustionExplosionOptions
): CombustionExplosionResult {
  assertEntityKind(fuel, 'combustible-fuel', 'computeCombustionAndExplosion', 'fuel');
  const raw = assertPlainObject(options, 'computeCombustionAndExplosion', 'options');
  rejectUnknownKeys(
    raw,
    [
      'massGrams',
      'chamberVolumeLiters',
      'initialTempC',
      'initialPressureAtm',
      'particleDiameterMicron',
      'turbulenceFactor',
    ],
    'computeCombustionAndExplosion'
  );

  const massGrams = validatePositive(options.massGrams, 'computeCombustionAndExplosion', 'massGrams');
  const volumeL =
    options.chamberVolumeLiters !== undefined
      ? validatePositive(options.chamberVolumeLiters, 'computeCombustionAndExplosion', 'chamberVolumeLiters')
      : 100;
  const initialTempC =
    options.initialTempC !== undefined
      ? validateFinite(options.initialTempC, 'computeCombustionAndExplosion', 'initialTempC')
      : 25;
  const initialPressureAtm =
    options.initialPressureAtm !== undefined
      ? validatePositive(options.initialPressureAtm, 'computeCombustionAndExplosion', 'initialPressureAtm')
      : 1.0;

  const molesBurned = massGrams / fuel.molarMass;
  const heatReleasedKJ = molesBurned * Math.abs(fuel.enthalpyCombustionKJ);

  // CxHyOz + (x + y/4 - z/2) O2 -> x CO2 + (y/2) H2O
  const o2Stoich = Math.max(0.5, fuel.carbonAtoms + fuel.hydrogenAtoms / 4 - fuel.oxygenAtoms / 2);
  const co2Stoich = fuel.carbonAtoms;
  const h2oStoich = fuel.hydrogenAtoms / 2;

  const o2RequiredMol = molesBurned * o2Stoich;
  const airMol = o2RequiredMol / 0.21;
  const airVolumeSTP_L = airMol * 24.79; // 1 bar, 25°C (chuẩn THPT mới 24.79 L/mol)

  const n2InAirMol = airMol * 0.79;
  const productGasMol = molesBurned * (co2Stoich + h2oStoich) + n2InAirMol;

  // Constant-volume gas heat capacity approximation (~32 J/(mol·K) average for CO2/H2O/N2)
  const t0K = initialTempC + 273.15;
  const rGas = 0.082057; // L·atm/(mol·K)
  const initialAirMolInChamber = (initialPressureAtm * volumeL) / (rGas * t0K);
  const totalGasMolAfter = Math.max(productGasMol, initialAirMolInChamber + molesBurned * (co2Stoich + h2oStoich - o2Stoich));
  const avgCvKJPerMolK = 0.034;
  // Cap peak temperature physically around 2600 K due to dissociation/heat loss
  const rawPeakTempK = t0K + (heatReleasedKJ * 0.72) / (Math.max(0.1, totalGasMolAfter) * avgCvKJPerMolK);
  const estimatedPeakTempK = Math.min(2650, rawPeakTempK);

  const estimatedPeakPressureAtm = (totalGasMolAfter * rGas * estimatedPeakTempK) / volumeL;
  const overpressureBar = Math.max(0, (estimatedPeakPressureAtm - initialPressureAtm) * 1.01325);

  // Dust explosion severity index
  const particleMicron = options.particleDiameterMicron;
  const turbulence = options.turbulenceFactor ?? 1.0;
  let dustExplosionIndex = 'Không áp dụng (nhiên liệu khí/lỏng)';
  if (fuel.state === 'dust' || fuel.state === 'solid' || particleMicron !== undefined) {
    const d = particleMicron ?? 50;
    const score = (100 / Math.max(5, d)) * turbulence;
    dustExplosionIndex =
      score > 4
        ? 'St-3 (Nổ bụi cực mạnh — K_St > 300 bar·m/s)'
        : score > 2
          ? 'St-2 (Nổ bụi mạnh — K_St 200–300 bar·m/s)'
          : 'St-1 (Nổ bụi trung bình — K_St < 200 bar·m/s)';
  }

  const rateFactors: string[] = [
    `Nhiệt tỏa ra: ${heatReleasedKJ.toFixed(1)} kJ từ ${molesBurned.toFixed(3)} mol ${fuel.formula}.`,
    `Thể tích không khí cần thiết (25°C, 1 bar): ${airVolumeSTP_L.toFixed(1)} L.`,
    particleMicron !== undefined
      ? `Kích thước hạt bụi ${particleMicron} µm làm tăng diện tích tiếp xúc bề mặt, đẩy nhanh tốc độ cháy/nổ.`
      : 'Tốc độ cháy tăng theo nồng độ O₂, áp suất ban đầu, nhiệt độ và độ rối dòng khí.',
  ];

  const o2Label = Number.isInteger(o2Stoich) ? `${o2Stoich}` : `${o2Stoich.toFixed(2)}`;
  const h2oLabel = Number.isInteger(h2oStoich) ? `${h2oStoich}` : `${h2oStoich.toFixed(1)}`;
  const balancedEquation =
    co2Stoich > 0
      ? `${fuel.formula} + ${o2Label}O₂ → ${co2Stoich}CO₂ + ${h2oLabel}H₂O`
      : `${fuel.formula} + ${o2Label}O₂ → ${h2oLabel}H₂O`;

  return deepFreeze({
    kind: 'combustion-explosion',
    fuelName: fuel.name,
    formula: fuel.formula,
    balancedEquation,
    molesBurned: makeMathValue(molesBurned, 'mol', 3),
    heatReleasedKJ: makeMathValue(heatReleasedKJ, 'kJ', 2),
    o2RequiredMol: makeMathValue(o2RequiredMol, 'mol', 3),
    airVolumeSTP_L: makeMathValue(airVolumeSTP_L, 'L', 2),
    productGasMol: makeMathValue(productGasMol, 'mol', 3),
    estimatedPeakTempK: makeMathValue(estimatedPeakTempK, 'K', 1),
    estimatedPeakPressureAtm: makeMathValue(estimatedPeakPressureAtm, 'atm', 2),
    overpressureBar: makeMathValue(overpressureBar, 'bar', 2),
    dustExplosionIndex,
    rateFactors,
  });
}
