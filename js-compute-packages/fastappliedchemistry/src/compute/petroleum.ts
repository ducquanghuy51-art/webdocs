import { FastAppliedChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { makeMathValue } from '../internal/utils/math.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  CrudeOilFeed,
  DistillationFraction,
  FractionalDistillationResult,
  FuelBlendComponent,
  OctaneBiofuelOptions,
  OctaneBiofuelResult,
  RefiningProcessInput,
  RefiningProcessResult,
  RefiningProcessType,
} from '../types/index.js';

interface FractionSpec {
  readonly id: string;
  readonly name: string;
  readonly boilingRangeC: readonly [number, number];
  readonly carbonRange: string;
  readonly trayLevel: number;
  readonly baseWeightLight: number;
  readonly baseWeightHeavy: number;
  readonly primaryUses: string;
}

const DISTILLATION_SPECS: readonly FractionSpec[] = [
  {
    id: 'refinery-gas',
    name: 'Khí đồng hành & LPG',
    boilingRangeC: [0, 40],
    carbonRange: 'C1 – C4',
    trayLevel: 7,
    baseWeightLight: 5,
    baseWeightHeavy: 2,
    primaryUses: 'Nhiên liệu khí LPG, nguyên liệu hóa dầu',
  },
  {
    id: 'gasoline',
    name: 'Xăng (Naphtha / Gasoline)',
    boilingRangeC: [40, 180],
    carbonRange: 'C5 – C10',
    trayLevel: 6,
    baseWeightLight: 26,
    baseWeightHeavy: 11,
    primaryUses: 'Nhiên liệu động cơ ô tô, xe máy; nguyên liệu reforming',
  },
  {
    id: 'kerosene',
    name: 'Dầu hỏa (Kerosene / Jet A1)',
    boilingRangeC: [180, 250],
    carbonRange: 'C10 – C16',
    trayLevel: 5,
    baseWeightLight: 15,
    baseWeightHeavy: 10,
    primaryUses: 'Nhiên liệu máy bay phản lực, đèn sưởi',
  },
  {
    id: 'diesel',
    name: 'Dầu Diesel (Gasoil)',
    boilingRangeC: [250, 350],
    carbonRange: 'C14 – C20',
    trayLevel: 4,
    baseWeightLight: 22,
    baseWeightHeavy: 19,
    primaryUses: 'Nhiên liệu động cơ diesel xe tải, tàu thủy, máy phát điện',
  },
  {
    id: 'lubricating-oil',
    name: 'Dầu nhờn (Lubricating Oil)',
    boilingRangeC: [350, 450],
    carbonRange: 'C20 – C35',
    trayLevel: 3,
    baseWeightLight: 14,
    baseWeightHeavy: 18,
    primaryUses: 'Dầu bôi trơn động cơ, sáp parafin, nguyên liệu cracking',
  },
  {
    id: 'mazut',
    name: 'Dầu Mazut (Fuel Oil)',
    boilingRangeC: [450, 500],
    carbonRange: 'C35 – C50',
    trayLevel: 2,
    baseWeightLight: 11,
    baseWeightHeavy: 22,
    primaryUses: 'Nhiên liệu lò hơi công nghiệp, tàu biển, cracking xúc tác',
  },
  {
    id: 'bitumen',
    name: 'Nhựa đường (Bitumen / Cặn)',
    boilingRangeC: [500, 620],
    carbonRange: '> C50',
    trayLevel: 1,
    baseWeightLight: 7,
    baseWeightHeavy: 18,
    primaryUses: 'Rải nhựa đường, vật liệu chống thấm',
  },
];

/**
 * Simulates atmospheric & vacuum fractional distillation of crude oil across
 * 7 boiling-point trays from refinery gas (<40°C) down to bitumen (>500°C).
 */
export function simulateFractionalDistillation(
  feed: CrudeOilFeed,
  options?: { readonly furnaceTempC?: number | undefined }
): FractionalDistillationResult {
  assertEntityKind(feed, 'crude-oil-feed', 'simulateFractionalDistillation', 'feed');
  let furnaceTempC = 370;
  if (options !== undefined) {
    const raw = assertPlainObject(options, 'simulateFractionalDistillation', 'options');
    rejectUnknownKeys(raw, ['furnaceTempC'], 'simulateFractionalDistillation');
    if (options.furnaceTempC !== undefined) {
      furnaceTempC = validateRange(
        options.furnaceTempC,
        300,
        450,
        'simulateFractionalDistillation',
        'furnaceTempC'
      );
    }
  }

  const crudeGrade =
    feed.apiGravity >= 31.1 ? 'light' : feed.apiGravity >= 22.3 ? 'medium' : 'heavy';
  const sulfurClass = feed.sulfurPct <= 0.5 ? 'sweet' : 'sour';

  // Interpolate yield profile by API gravity (15 -> heavy, 42 -> light)
  const t = Math.max(0, Math.min(1, (feed.apiGravity - 15) / (42 - 15)));
  const rawWeights = DISTILLATION_SPECS.map((spec) => {
    const override = feed.yieldsPct?.[spec.id];
    if (override !== undefined && Number.isFinite(override) && override >= 0) {
      return override;
    }
    return spec.baseWeightHeavy * (1 - t) + spec.baseWeightLight * t;
  });
  const totalWeight = rawWeights.reduce((acc, w) => acc + w, 0);
  if (totalWeight <= 0) {
    throw new FastAppliedChemistryError(
      'COMPUTATION_FAILED',
      'simulateFractionalDistillation',
      'Tổng tỉ lệ phần trăm phân đoạn phải lớn hơn 0.'
    );
  }

  const fractions: DistillationFraction[] = DISTILLATION_SPECS.map((spec, idx) => {
    const pct = (rawWeights[idx]! / totalWeight) * 100;
    const mass = (feed.massTonnes * pct) / 100;
    return {
      id: spec.id,
      name: spec.name,
      boilingRangeC: spec.boilingRangeC,
      carbonRange: spec.carbonRange,
      yieldPct: Number(pct.toFixed(2)),
      massTonnes: Number(mass.toFixed(2)),
      trayLevel: spec.trayLevel,
      primaryUses: spec.primaryUses,
    };
  });

  return deepFreeze({
    kind: 'fractional-distillation',
    feedName: feed.name,
    apiGravity: feed.apiGravity,
    crudeGrade,
    sulfurClass,
    totalMassTonnes: feed.massTonnes,
    furnaceTempC,
    fractions,
  });
}

/**
 * Models secondary petroleum chemical refining processes:
 * thermal cracking, catalytic cracking (FCC), catalytic reforming, and HDS.
 */
export function computeRefiningProcess(
  processType: RefiningProcessType,
  input: RefiningProcessInput
): RefiningProcessResult {
  const raw = assertPlainObject(input, 'computeRefiningProcess', 'input');
  rejectUnknownKeys(
    raw,
    [
      'feedMassTonnes',
      'feedCarbonLength',
      'sulfurPct',
      'initialOctane',
      'temperatureC',
      'catalyst',
    ],
    'computeRefiningProcess'
  );
  const mass = validatePositive(input.feedMassTonnes, 'computeRefiningProcess', 'feedMassTonnes');
  const initialOctane = input.initialOctane ?? 65;
  const sulfurPct = input.sulfurPct ?? 1.5;

  switch (processType) {
    case 'thermal-cracking': {
      const temp = input.temperatureC ?? 520;
      const dist = [
        { product: 'Khí cracking (C1–C4, alkene)', pct: 18 },
        { product: 'Xăng cracking nhiệt (RON ~75)', pct: 46 },
        { product: 'Dầu diesel nhẹ', pct: 22 },
        { product: 'Cặn nặng & cốc', pct: 14 },
      ];
      return deepFreeze({
        kind: 'refining-process',
        processType,
        processLabel: 'Cracking nhiệt (Thermal Cracking)',
        conditions: `${temp}°C, áp suất 20–70 atm, không xúc tác`,
        representativeReaction: 'C₁₆H₃₄ → C₈H₁₈ (alkane) + C₈H₁₆ (alkene)',
        feedMassTonnes: mass,
        gasolineYieldPct: makeMathValue(46, '%', 1),
        octaneGain: makeMathValue(10, 'RON', 1),
        resultingOctane: makeMathValue(Math.min(100, initialOctane + 10), 'RON', 1),
        sulfurRemovedPct: makeMathValue(5, '%', 1),
        h2ConsumedOrProducedKg: makeMathValue(0, 'kg H₂', 1),
        productDistribution: dist.map((d) => ({
          product: d.product,
          pct: d.pct,
          massTonnes: Number(((mass * d.pct) / 100).toFixed(2)),
        })),
      });
    }
    case 'catalytic-cracking': {
      const temp = input.temperatureC ?? 500;
      const cat = input.catalyst ?? 'Zeolite (Al₂O₃·SiO₂)';
      const dist = [
        { product: 'Khí hóa lỏng (C3–C4, giàu isobutane)', pct: 16 },
        { product: 'Xăng FCC phân nhánh (RON ~91)', pct: 56 },
        { product: 'Dầu tuần hoàn nhẹ (LCO)', pct: 18 },
        { product: 'Cặn & cốc bám xúc tác', pct: 10 },
      ];
      return deepFreeze({
        kind: 'refining-process',
        processType,
        processLabel: 'Cracking xúc tác tầng sôi (FCC)',
        conditions: `${temp}°C, 1–3 atm, xúc tác ${cat}`,
        representativeReaction: 'C₁₆H₃₄ —(zeolite, t°)→ iso-C₈H₁₈ + C₈H₁₆',
        feedMassTonnes: mass,
        gasolineYieldPct: makeMathValue(56, '%', 1),
        octaneGain: makeMathValue(26, 'RON', 1),
        resultingOctane: makeMathValue(Math.min(98, initialOctane + 26), 'RON', 1),
        sulfurRemovedPct: makeMathValue(18, '%', 1),
        h2ConsumedOrProducedKg: makeMathValue(0, 'kg H₂', 1),
        productDistribution: dist.map((d) => ({
          product: d.product,
          pct: d.pct,
          massTonnes: Number(((mass * d.pct) / 100).toFixed(2)),
        })),
      });
    }
    case 'catalytic-reforming': {
      const temp = input.temperatureC ?? 490;
      const cat = input.catalyst ?? 'Pt–Re / Al₂O₃';
      const h2ProducedKg = mass * 1000 * 0.025; // ~2.5 wt% H2 generated
      const dist = [
        { product: 'Reformate giàu Arene & iso-alkane (RON ~98)', pct: 82 },
        { product: 'Khí nhẹ (C1–C4)', pct: 15.5 },
        { product: 'Khí Hydrogen (H₂ tinh khiết cho HDS)', pct: 2.5 },
      ];
      return deepFreeze({
        kind: 'refining-process',
        processType,
        processLabel: 'Reforming xúc tác (Catalytic Reforming)',
        conditions: `${temp}°C, 10–35 atm, xúc tác ${cat}`,
        representativeReaction: 'n-C₇H₁₆ —(Pt/Al₂O₃, t°)→ C₆H₅CH₃ (Toluene) + 4H₂',
        feedMassTonnes: mass,
        gasolineYieldPct: makeMathValue(82, '%', 1),
        octaneGain: makeMathValue(33, 'RON', 1),
        resultingOctane: makeMathValue(Math.min(102, initialOctane + 33), 'RON', 1),
        sulfurRemovedPct: makeMathValue(0, '%', 1),
        h2ConsumedOrProducedKg: makeMathValue(h2ProducedKg, 'kg H₂ (sinh ra)', 1),
        productDistribution: dist.map((d) => ({
          product: d.product,
          pct: d.pct,
          massTonnes: Number(((mass * d.pct) / 100).toFixed(2)),
        })),
      });
    }
    case 'hydrodesulfurization': {
      const temp = input.temperatureC ?? 360;
      const cat = input.catalyst ?? 'Co–Mo / Al₂O₃';
      const removedRatio = 0.94;
      const sulfurMassKg = mass * 1000 * (sulfurPct / 100) * removedRatio;
      // 1 mol S (32g) needs ~2 mol H2 (4g) -> 4/32 = 0.125 kg H2 per kg S removed
      const h2ConsumedKg = -sulfurMassKg * 0.125;
      const cleanOilPct = Number((100 - sulfurPct * removedRatio).toFixed(2));
      const h2sPct = Number((sulfurPct * removedRatio).toFixed(2));
      return deepFreeze({
        kind: 'refining-process',
        processType,
        processLabel: 'Xử lý khử lưu huỳnh bằng Hydro (HDS)',
        conditions: `${temp}°C, 30–60 atm H₂, xúc tác ${cat}`,
        representativeReaction: 'R–S–R′ + 2H₂ —(Co–Mo/Al₂O₃, t°)→ R–H + R′–H + H₂S↑',
        feedMassTonnes: mass,
        gasolineYieldPct: makeMathValue(cleanOilPct, '% nhiên liệu sạch', 2),
        octaneGain: makeMathValue(0, 'RON', 1),
        resultingOctane: makeMathValue(initialOctane, 'RON', 1),
        sulfurRemovedPct: makeMathValue(removedRatio * 100, '% S loại bỏ', 1),
        h2ConsumedOrProducedKg: makeMathValue(h2ConsumedKg, 'kg H₂ (tiêu thụ)', 2),
        productDistribution: [
          {
            product: 'Nhiên liệu sạch đạt chuẩn Euro 5 (S < 10 ppm)',
            pct: cleanOilPct,
            massTonnes: Number(((mass * cleanOilPct) / 100).toFixed(2)),
          },
          {
            product: 'Khí H₂S (chuyển sang tháp Claus thu hồi lưu huỳnh)',
            pct: h2sPct,
            massTonnes: Number(((mass * h2sPct) / 100).toFixed(2)),
          },
        ],
      });
    }
    default:
      throw new FastAppliedChemistryError(
        'INVALID_OPTION',
        'computeRefiningProcess',
        `Quy trình chế biến dầu mỏ không hợp lệ: "${String(processType)}".`,
        { field: 'processType', received: processType }
      );
  }
}

const KNOWN_FUEL_PROPS: Record<
  string,
  { readonly octane: number; readonly density: number; readonly carbonFrac: number; readonly isBio: boolean }
> = {
  isooctane: { octane: 100, density: 0.692, carbonFrac: 0.841, isBio: false },
  heptane: { octane: 0, density: 0.684, carbonFrac: 0.839, isBio: false },
  'n-heptane': { octane: 0, density: 0.684, carbonFrac: 0.839, isBio: false },
  ron92: { octane: 92, density: 0.74, carbonFrac: 0.855, isBio: false },
  ron95: { octane: 95, density: 0.745, carbonFrac: 0.86, isBio: false },
  gasoline: { octane: 92, density: 0.74, carbonFrac: 0.855, isBio: false },
  ethanol: { octane: 108, density: 0.789, carbonFrac: 0.521, isBio: true },
  mtbe: { octane: 118, density: 0.74, carbonFrac: 0.681, isBio: false },
  biodiesel: { octane: 55, density: 0.88, carbonFrac: 0.77, isBio: true },
  toluene: { octane: 120, density: 0.867, carbonFrac: 0.912, isBio: false },
};

/**
 * Computes Research Octane Number (RON), biofuel classification (E5, E10, biodiesel),
 * and tailpipe CO2 emissions per liter and over a driving distance.
 */
export function computeOctaneAndBiofuel(
  components: readonly FuelBlendComponent[],
  options?: OctaneBiofuelOptions
): OctaneBiofuelResult {
  if (!Array.isArray(components) || components.length === 0) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'computeOctaneAndBiofuel',
      'Cần ít nhất 1 thành phần nhiên liệu để tính chỉ số octane.',
      { field: 'components' }
    );
  }

  let volSum = 0;
  for (let i = 0; i < components.length; i += 1) {
    const c = components[i]!;
    volSum += validateRange(c.volumePct, 0, 100, 'computeOctaneAndBiofuel', `components[${i}].volumePct`);
  }
  if (Math.abs(volSum - 100) > 1.0) {
    throw new FastAppliedChemistryError(
      'INVALID_INPUT',
      'computeOctaneAndBiofuel',
      `Tổng phần trăm thể tích các cấu tử phải xấp xỉ 100% (hiện tại ${volSum.toFixed(2)}%).`,
      { field: 'volumePct', expected: '100', received: volSum }
    );
  }

  let ron = 0;
  let co2PerLiter = 0;
  let ethanolPct = 0;
  let hasBio = false;

  const normalizedComponents = components.map((c) => {
    const key = c.name.trim().toLowerCase();
    const preset = KNOWN_FUEL_PROPS[key];
    const octane = c.octaneNumber ?? preset?.octane ?? 90;
    const density = c.densityKgPerL ?? preset?.density ?? 0.74;
    const carbonFrac = c.carbonMassFraction ?? preset?.carbonFrac ?? 0.85;
    // 1 kg C -> 44/12 kg CO2 = 3.6667 kg CO2
    const compCo2PerL = density * carbonFrac * (44 / 12);
    const weight = c.volumePct / volSum;

    ron += octane * weight;
    co2PerLiter += compCo2PerL * weight;
    if (key.includes('ethanol') || key.includes('c2h5oh')) {
      ethanolPct += c.volumePct;
      hasBio = true;
    }
    if (preset?.isBio || key.includes('biodiesel')) {
      hasBio = true;
    }

    return {
      name: c.name,
      volumePct: Number(c.volumePct.toFixed(2)),
      octane: Number(octane.toFixed(1)),
      co2KgPerL: Number(compCo2PerL.toFixed(3)),
    };
  });

  const liters =
    options?.fuelVolumeLiters !== undefined
      ? validatePositive(options.fuelVolumeLiters, 'computeOctaneAndBiofuel', 'fuelVolumeLiters')
      : options?.distanceKm !== undefined
        ? (validatePositive(options.distanceKm, 'computeOctaneAndBiofuel', 'distanceKm') *
            (options.fuelConsumptionLPer100Km ?? 7.0)) /
          100
        : 10;

  const totalCo2Kg = co2PerLiter * liters;
  const pureGasolineCo2PerL = 0.74 * 0.855 * (44 / 12); // ~2.32 kg CO2/L
  const co2ReductionPct = ((pureGasolineCo2PerL - co2PerLiter) / pureGasolineCo2PerL) * 100;

  const blendLabel =
    Math.abs(ethanolPct - 5) <= 0.5
      ? `Xăng sinh học E5 (RON ${ron.toFixed(1)})`
      : Math.abs(ethanolPct - 10) <= 0.5
        ? `Xăng sinh học E10 (RON ${ron.toFixed(1)})`
        : hasBio
          ? `Nhiên liệu sinh học pha trộn (RON ${ron.toFixed(1)})`
          : `Hỗn hợp nhiên liệu khoáng (RON ${ron.toFixed(1)})`;

  const antiKnockGrade =
    ron >= 95
      ? 'Chống kích nổ cao (phù hợp động cơ tỉ số nén cao)'
      : ron >= 91
        ? 'Chống kích nổ tiêu chuẩn (động cơ phổ thông)'
        : 'Chống kích nổ thấp (dễ gây gõ máy ở tỉ số nén cao)';

  return deepFreeze({
    kind: 'octane-biofuel',
    blendLabel,
    isBiofuel: hasBio,
    ethanolPct: Number(ethanolPct.toFixed(2)),
    researchOctaneNumber: makeMathValue(ron, 'RON', 2),
    antiKnockGrade,
    co2PerLiterKg: makeMathValue(co2PerLiter, 'kg CO₂/L', 3),
    totalCo2Kg: makeMathValue(totalCo2Kg, `kg CO₂ (${liters.toFixed(1)} L)`, 2),
    co2ReductionVsPureGasolinePct: makeMathValue(co2ReductionPct, '%', 2),
    components: normalizedComponents,
  });
}
