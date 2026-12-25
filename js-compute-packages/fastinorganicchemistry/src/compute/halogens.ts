import { HALOGEN_DATA } from '../core/data.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { roundTo, validateNonEmptyString } from '../internal/validation/index.js';
import type { HalogenElementRecord, Payload } from '../types/index.js';

export type HalogenSymbol = 'F2' | 'Cl2' | 'Br2' | 'I2';
export type HalideIon = 'F-' | 'Cl-' | 'Br-' | 'I-';

export type HalogenTrendsResult = Payload<
  'HalogenTrendsResult',
  {
    readonly elements: readonly HalogenElementRecord[];
    readonly oxidizingOrder: readonly HalogenSymbol[];
    readonly boilingPointTrendVi: string;
    readonly oxidizingTrendVi: string;
    readonly colorTrendVi: string;
  }
>;

export function analyzeHalogenTrends(): HalogenTrendsResult {
  return deepFreeze({
    kind: 'HalogenTrendsResult',
    elements: HALOGEN_DATA,
    oxidizingOrder: ['F2', 'Cl2', 'Br2', 'I2'],
    boilingPointTrendVi:
      'Nhiệt độ nóng chảy và nhiệt độ sôi tăng dần từ F2 (-188.1°C) đến I2 (184.3°C) do khối lượng phân tử và tương tác van der Waals tăng.',
    oxidizingTrendVi:
      'Tính oxi hóa giảm dần từ F2 (E° = +2.87 V) > Cl2 (+1.36 V) > Br2 (+1.07 V) > I2 (+0.54 V) do bán kính nguyên tử tăng và độ âm điện giảm.',
    colorTrendVi:
      'Màu sắc đậm dần và trạng thái chuyển từ khí (F2 lục nhạt, Cl2 vàng lục) → lỏng (Br2 nâu đỏ) → rắn (I2 đen tím).',
  });
}

export type HalogenReactionTarget = 'H2' | 'H2O' | 'NaOH_cold' | 'NaOH_hot' | 'Ca(OH)2';

export type HalogenReactionResult = Payload<
  'HalogenReactionResult',
  {
    readonly halogen: HalogenSymbol;
    readonly target: HalogenReactionTarget;
    readonly equation: string;
    readonly condition: string;
    readonly productNoteVi: string;
    readonly isDisproportionation: boolean;
  }
>;

export function evaluateHalogenReaction(
  halogen: HalogenSymbol,
  target: HalogenReactionTarget,
): HalogenReactionResult {
  const op = 'evaluateHalogenReaction';
  const validHalogens: readonly HalogenSymbol[] = ['F2', 'Cl2', 'Br2', 'I2'];
  if (!validHalogens.includes(halogen)) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      `Unknown halogen "${String(halogen)}". Expected F2, Cl2, Br2, or I2.`,
      { field: 'halogen', received: halogen },
    );
  }

  if (target === 'H2') {
    const map: Record<HalogenSymbol, { eq: string; cond: string; note: string }> = {
      F2: { eq: 'H2 + F2 → 2HF', cond: 'Bóng tối, -252°C', note: 'Phản ứng nổ mạnh ngay cả trong bóng tối và nhiệt độ rất thấp.' },
      Cl2: { eq: 'H2 + Cl2 → 2HCl', cond: 'Ánh sáng (hν) hoặc đun nóng', note: 'Phản ứng nổ khi có ánh sáng trực tiếp hoặc tia lửa.' },
      Br2: { eq: 'H2 + Br2 → 2HBr', cond: 'Đun nóng (200–400°C)', note: 'Phản ứng xảy ra khi đun nóng, không nổ.' },
      I2: { eq: 'H2 + I2 ⇌ 2HI', cond: 'Đun nóng (350–500°C), xúc tác Pt', note: 'Phản ứng thuận nghịch, cần đun nóng và xúc tác.' },
    };
    const r = map[halogen];
    return deepFreeze({
      kind: 'HalogenReactionResult',
      halogen,
      target,
      equation: r.eq,
      condition: r.cond,
      productNoteVi: r.note,
      isDisproportionation: false,
    });
  }

  if (target === 'H2O') {
    const map: Record<HalogenSymbol, { eq: string; cond: string; note: string; disp: boolean }> = {
      F2: { eq: '2F2 + 2H2O → 4HF + O2↑', cond: 'Nhiệt độ thường', note: 'F2 oxi hóa mạnh nước giải phóng O2 (bốc cháy trong nước), không tự oxi hóa-khử.', disp: false },
      Cl2: { eq: 'Cl2 + H2O ⇌ HCl + HClO', cond: 'Nhiệt độ thường', note: 'Tạo nước chlorine chứa HClO có tính oxi hóa mạnh và tẩy màu.', disp: true },
      Br2: { eq: 'Br2 + H2O ⇌ HBr + HBrO', cond: 'Nhiệt độ thường', note: 'Phản ứng thuận nghịch yếu hơn Cl2 nhiều.', disp: true },
      I2: { eq: 'I2 + H2O ⇌ HI + HIO (rất kém)', cond: 'Nhiệt độ thường', note: 'I2 hầu như không phản ứng với nước.', disp: true },
    };
    const r = map[halogen];
    return deepFreeze({
      kind: 'HalogenReactionResult',
      halogen,
      target,
      equation: r.eq,
      condition: r.cond,
      productNoteVi: r.note,
      isDisproportionation: r.disp,
    });
  }

  if (target === 'NaOH_cold') {
    if (halogen === 'F2') {
      return deepFreeze({
        kind: 'HalogenReactionResult',
        halogen,
        target,
        equation: '2F2 + 2NaOH (loãng) → 2NaF + OF2↑ + H2O',
        condition: 'Dung dịch NaOH loãng, lạnh',
        productNoteVi: 'F2 không có số oxi hóa dương nên không tạo muối hypochlorite.',
        isDisproportionation: false,
      });
    }
    const sym = halogen.slice(0, -1);
    return deepFreeze({
      kind: 'HalogenReactionResult',
      halogen,
      target,
      equation: `${halogen} + 2NaOH → Na${sym} + Na${sym}O + H2O`,
      condition: 'Nhiệt độ thường',
      productNoteVi:
        halogen === 'Cl2'
          ? 'Tạo nước Javel (hỗn hợp NaCl + NaClO) có tính tẩy trắng và sát khuẩn.'
          : `Tạo hỗn hợp muối Na${sym} và Na${sym}O (tự oxi hóa – khử).`,
      isDisproportionation: true,
    });
  }

  if (target === 'NaOH_hot') {
    if (halogen === 'F2') {
      return deepFreeze({
        kind: 'HalogenReactionResult',
        halogen,
        target,
        equation: '2F2 + 4NaOH (đặc, nóng) → 4NaF + O2↑ + 2H2O',
        condition: 'Dung dịch NaOH đặc, đun nóng',
        productNoteVi: 'Giải phóng khí O2 do tính oxi hóa cực mạnh của F2.',
        isDisproportionation: false,
      });
    }
    const sym = halogen.slice(0, -1);
    return deepFreeze({
      kind: 'HalogenReactionResult',
      halogen,
      target,
      equation: `3${halogen} + 6NaOH → 5Na${sym} + Na${sym}O3 + 3H2O`,
      condition: 'Đun nóng (70–100°C)',
      productNoteVi: `Tạo muối halide (Na${sym}) và muối halate (Na${sym}O3, số oxi hóa +5).`,
      isDisproportionation: true,
    });
  }

  if (target === 'Ca(OH)2') {
    if (halogen === 'Cl2') {
      return deepFreeze({
        kind: 'HalogenReactionResult',
        halogen,
        target,
        equation: 'Cl2 + Ca(OH)2 (bột ẩm) → CaOCl2 + H2O',
        condition: '30°C (tạo clorua vôi)',
        productNoteVi: 'CaOCl2 là muối hỗn tạp (clorua vôi) có hàm lượng chlorine hoạt động cao, dùng khử trùng.',
        isDisproportionation: true,
      });
    }
    const sym = halogen.slice(0, -1);
    return deepFreeze({
      kind: 'HalogenReactionResult',
      halogen,
      target,
      equation:
        halogen === 'F2'
          ? '2F2 + 2Ca(OH)2 → 2CaF2↓ + O2↑ + 2H2O'
          : `2${halogen} + 2Ca(OH)2 → Ca${sym}2 + Ca(${sym}O)2 + 2H2O`,
      condition: 'Nhiệt độ thường',
      productNoteVi: halogen === 'F2' ? 'Tạo kết tủa CaF2 và giải phóng O2.' : 'Phản ứng tự oxi hóa – khử với kiềm thổ.',
      isDisproportionation: halogen !== 'F2',
    });
  }

  throw new FastInorganicChemistryError(
    'INVALID_OPTION',
    op,
    `Unsupported reaction target "${String(target)}".`,
    { field: 'target', received: target },
  );
}

export type HalogenDisplacementResult = Payload<
  'HalogenDisplacementResult',
  {
    readonly halogen: HalogenSymbol;
    readonly halideIon: HalideIon;
    readonly reactsInAqueous: boolean;
    readonly equation: string;
    readonly deltaEV: number;
    readonly observationVi: string;
  }
>;

export function predictHalogenDisplacement(
  halogen: HalogenSymbol,
  halideIon: HalideIon,
): HalogenDisplacementResult {
  const op = 'predictHalogenDisplacement';
  const hRec = HALOGEN_DATA.find((h) => h.formula === halogen);
  const xRec = HALOGEN_DATA.find((h) => `${h.symbol}-` === halideIon);
  if (!hRec || !xRec) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      `Invalid halogen "${String(halogen)}" or halide ion "${String(halideIon)}".`,
      { received: { halogen, halideIon } },
    );
  }

  const deltaEV = roundTo(hRec.standardPotentialV - xRec.standardPotentialV, 3);

  if (halogen === 'F2') {
    return deepFreeze({
      kind: 'HalogenDisplacementResult',
      halogen,
      halideIon,
      reactsInAqueous: false,
      equation: '2F2 + 2H2O → 4HF + O2↑ (F2 phản ứng mãnh liệt với nước trước, không đẩy halogen trong dung dịch muối)',
      deltaEV,
      observationVi: 'Trong dung dịch nước, F2 ưu tiên oxi hóa H2O tạo O2 nên không dùng đẩy Cl-, Br-, I-.',
    });
  }

  const reacts = hRec.oxidizingRank < xRec.oxidizingRank;
  const equation = reacts
    ? `${halogen} + 2${halideIon} → 2${hRec.symbol}- + ${xRec.formula}`
    : `Không phản ứng (${halogen} có tính oxi hóa yếu hơn hoặc bằng ${xRec.formula})`;

  const observationVi = reacts
    ? xRec.formula === 'Br2'
      ? 'Dung dịch chuyển sang màu vàng nâu / cam của Br2.'
      : 'Dung dịch chuyển sang màu nâu sẫm / xuất hiện tinh thể tím đen I2, làm xanh hồ tinh bột.'
    : 'Không có hiện tượng đẩy halogen xảy ra.';

  return deepFreeze({
    kind: 'HalogenDisplacementResult',
    halogen,
    halideIon,
    reactsInAqueous: reacts,
    equation,
    deltaEV,
    observationVi,
  });
}

export type HydrogenHalidesAnalysis = Payload<
  'HydrogenHalidesAnalysis',
  {
    readonly acids: readonly {
      readonly formula: 'HF' | 'HCl' | 'HBr' | 'HI';
      readonly boilingPointC: number;
      readonly pKa: number;
      readonly bondEnergyKJmol: number;
      readonly acidStrengthVi: string;
      readonly specialPropertyVi: string;
    }[];
    readonly boilingPointAnomalyVi: string;
    readonly acidStrengthTrendVi: string;
    readonly glassEtchingEquation: string;
  }
>;

export function analyzeHydrogenHalides(): HydrogenHalidesAnalysis {
  return deepFreeze({
    kind: 'HydrogenHalidesAnalysis',
    acids: [
      {
        formula: 'HF',
        boilingPointC: 19.5,
        pKa: 3.17,
        bondEnergyKJmol: 565,
        acidStrengthVi: 'Acid yếu',
        specialPropertyVi: 'Ăn mòn thủy tinh (SiO2 + 4HF → SiF4↑ + 2H2O), có liên kết hydrogen liên phân tử mạnh.',
      },
      {
        formula: 'HCl',
        boilingPointC: -85.1,
        pKa: -6.3,
        bondEnergyKJmol: 431,
        acidStrengthVi: 'Acid mạnh',
        specialPropertyVi: 'Dễ tan trong nước, bốc khói trong không khí ẩm.',
      },
      {
        formula: 'HBr',
        boilingPointC: -66.8,
        pKa: -8.7,
        bondEnergyKJmol: 366,
        acidStrengthVi: 'Acid rất mạnh',
        specialPropertyVi: 'Tính khử mạnh hơn HCl, bị H2SO4 đặc oxi hóa thành Br2.',
      },
      {
        formula: 'HI',
        boilingPointC: -35.4,
        pKa: -9.3,
        bondEnergyKJmol: 299,
        acidStrengthVi: 'Acid mạnh nhất trong dãy HX',
        specialPropertyVi: 'Tính khử rất mạnh, khử H2SO4 đặc xuống H2S.',
      },
    ],
    boilingPointAnomalyVi:
      'HF có nhiệt độ sôi (+19.5°C) cao bất thường so với HCl (-85.1°C) do hình thành liên kết hydrogen liên phân tử; từ HCl → HBr → HI nhiệt độ sôi tăng dần do lực van der Waals tăng.',
    acidStrengthTrendVi:
      'Tính acid trong dung dịch nước tăng dần: HF (yếu) < HCl < HBr < HI do độ dài liên kết H–X tăng và năng lượng liên kết giảm.',
    glassEtchingEquation: 'SiO2 + 4HF → SiF4↑ + 2H2O',
  });
}

export type HalideConcH2SO4Result = Payload<
  'HalideConcH2SO4Result',
  {
    readonly halideIon: HalideIon;
    readonly isRedox: boolean;
    readonly sulfurProduct: string;
    readonly equation: string;
    readonly observationVi: string;
  }
>;

export function evaluateHalideWithConcH2SO4(halideIon: HalideIon): HalideConcH2SO4Result {
  const op = 'evaluateHalideWithConcH2SO4';
  const clean = validateNonEmptyString(halideIon, op, 'halideIon') as HalideIon;
  const map: Record<HalideIon, Omit<HalideConcH2SO4Result, 'kind' | 'halideIon'>> = {
    'F-': {
      isRedox: false,
      sulfurProduct: 'HSO4- (không đổi số oxi hóa +6)',
      equation: 'NaF (rắn) + H2SO4 (đặc) → NaHSO4 + HF↑',
      observationVi: 'Khí không màu HF thoát ra, ăn mòn thành ống nghiệm thủy tinh (phản ứng trao đổi).',
    },
    'Cl-': {
      isRedox: false,
      sulfurProduct: 'HSO4- (không đổi số oxi hóa +6)',
      equation: 'NaCl (rắn) + H2SO4 (đặc, t°) → NaHSO4 + HCl↑',
      observationVi: 'Khí không màu HCl mùi xốc bốc khói trắng trong không khí ẩm; Cl- không khử được H2SO4 đặc.',
    },
    'Br-': {
      isRedox: true,
      sulfurProduct: 'SO2 (+4)',
      equation: '2KBr + 2H2SO4 (đặc) → K2SO4 + Br2↑ + SO2↑ + 2H2O',
      observationVi: 'Xuất hiện hơi màu nâu đỏ của Br2 kèm khí SO2 mùi hắc (Br- khử S+6 xuống S+4).',
    },
    'I-': {
      isRedox: true,
      sulfurProduct: 'H2S (-2) (kèm S, SO2)',
      equation: '8KI + 5H2SO4 (đặc) → 4K2SO4 + 4I2↓ + H2S↑ + 4H2O',
      observationVi: 'Xuất hiện chất rắn/hơi tím đen I2 kèm khí H2S mùi trứng thối (I- có tính khử mạnh nhất).',
    },
  };

  const entry = map[clean];
  if (!entry) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      `Invalid halideIon "${halideIon}". Expected F-, Cl-, Br-, or I-.`,
      { field: 'halideIon', received: halideIon },
    );
  }

  return deepFreeze({
    kind: 'HalideConcH2SO4Result',
    halideIon: clean,
    ...entry,
  });
}

export type HalideAgNO3Result = Payload<
  'HalideAgNO3Result',
  {
    readonly halideIon: HalideIon;
    readonly precipitateFormula: string | null;
    readonly colorVi: string;
    readonly colorHex: string;
    readonly ionicEquation: string;
    readonly solubilityInNH3Vi: string;
  }
>;

export function identifyHalideWithAgNO3(halideIon: HalideIon): HalideAgNO3Result {
  const op = 'identifyHalideWithAgNO3';
  const map: Record<HalideIon, Omit<HalideAgNO3Result, 'kind' | 'halideIon'>> = {
    'F-': {
      precipitateFormula: null,
      colorVi: 'Không tạo kết tủa (AgF tan tốt trong nước)',
      colorHex: '#E2E8F0',
      ionicEquation: 'Ag+ + F- → Không kết tủa (AgF tan)',
      solubilityInNH3Vi: 'Không áp dụng do không kết tủa.',
    },
    'Cl-': {
      precipitateFormula: 'AgCl',
      colorVi: 'Kết tủa trắng',
      colorHex: '#F8FAFC',
      ionicEquation: 'Ag+ + Cl- → AgCl↓ (trắng)',
      solubilityInNH3Vi: 'Tan dễ dàng trong dung dịch NH3 loãng tạo phức [Ag(NH3)2]+.',
    },
    'Br-': {
      precipitateFormula: 'AgBr',
      colorVi: 'Kết tủa vàng nhạt',
      colorHex: '#FEF08A',
      ionicEquation: 'Ag+ + Br- → AgBr↓ (vàng nhạt)',
      solubilityInNH3Vi: 'Tan một phần trong dung dịch NH3 đặc.',
    },
    'I-': {
      precipitateFormula: 'AgI',
      colorVi: 'Kết tủa vàng đậm',
      colorHex: '#FACC15',
      ionicEquation: 'Ag+ + I- → AgI↓ (vàng đậm)',
      solubilityInNH3Vi: 'Hầu như không tan trong dung dịch NH3.',
    },
  };

  const entry = map[halideIon];
  if (!entry) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      `Invalid halideIon "${String(halideIon)}".`,
      { field: 'halideIon', received: halideIon },
    );
  }

  return deepFreeze({
    kind: 'HalideAgNO3Result',
    halideIon,
    ...entry,
  });
}
