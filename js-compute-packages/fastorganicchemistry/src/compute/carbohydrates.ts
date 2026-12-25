import { FastOrganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { validatePositive, validateRange } from '../internal/validation/index.js';
import type { CarbohydrateAnalysisResult } from '../types/index.js';

export type CarbohydrateType =
  | 'glucose'
  | 'fructose'
  | 'saccharose'
  | 'maltose'
  | 'starch'
  | 'cellulose';

export interface CarbohydrateYieldOptions {
  readonly reaction: 'fermentation' | 'hydrolysis' | 'cellulose-trinitrate' | 'tollens-ag';
  readonly inputMassG: number;
  readonly efficiencyPercent?: number | undefined;
}

const CARB_DB: Readonly<
  Record<
    CarbohydrateType,
    Omit<CarbohydrateAnalysisResult, 'kind' | 'quantitativeYield'>
  >
> = {
  glucose: {
    name: 'Glucose',
    category: 'monosaccharide',
    formula: 'C6H12O6',
    molarMassUnit: 180,
    formsSummary: 'Mạch hở CH2OH-(CHOH)4-CHO cân bằng với dạng vòng 6 cạnh α-glucose và β-glucose (hemiacetal).',
    glycosidicBond: null,
    isReducingSugar: true,
    dissolvesCuOH2: true,
    tollensPositive: true,
    decolorizesBr2Water: true,
    iodineColorTest: 'Không đổi màu (âm tính)',
    schweizerSoluble: false,
  },
  fructose: {
    name: 'Fructose',
    category: 'monosaccharide',
    formula: 'C6H12O6',
    molarMassUnit: 180,
    formsSummary: 'Mạch hở CH2OH-(CHOH)3-CO-CH2OH và dạng vòng 5 cạnh (α/β-fructose); trong môi trường kiềm chuyển hóa thuận nghịch thành glucose.',
    glycosidicBond: null,
    isReducingSugar: true,
    dissolvesCuOH2: true,
    tollensPositive: true,
    decolorizesBr2Water: false,
    iodineColorTest: 'Không đổi màu (âm tính) — phân biệt glucose (mất màu Br2) và fructose (không mất màu Br2)',
    schweizerSoluble: false,
  },
  saccharose: {
    name: 'Saccharose (Sucrose)',
    category: 'disaccharide',
    formula: 'C12H22O11',
    molarMassUnit: 342,
    formsSummary: 'Gồm 1 đơn vị α-glucose và 1 đơn vị β-fructose, không còn nhóm -OH hemiacetal tự do nên không mở vòng.',
    glycosidicBond: 'α-1,2-glycoside (C1 của α-glucose liên kết C2 của β-fructose)',
    isReducingSugar: false,
    dissolvesCuOH2: true,
    tollensPositive: false,
    decolorizesBr2Water: false,
    iodineColorTest: 'Không đổi màu',
    schweizerSoluble: false,
  },
  maltose: {
    name: 'Maltose',
    category: 'disaccharide',
    formula: 'C12H22O11',
    molarMassUnit: 342,
    formsSummary: 'Gồm 2 đơn vị α-glucose; còn 1 nhóm -OH hemiacetal tự do nên có thể mở vòng tạo -CHO (có tính khử).',
    glycosidicBond: 'α-1,4-glycoside',
    isReducingSugar: true,
    dissolvesCuOH2: true,
    tollensPositive: true,
    decolorizesBr2Water: true,
    iodineColorTest: 'Không đổi màu',
    schweizerSoluble: false,
  },
  starch: {
    name: 'Tinh bột (Amylose & Amylopectin)',
    category: 'polysaccharide',
    formula: '(C6H10O5)n',
    molarMassUnit: 162,
    formsSummary: 'Amylose mạch xoắn không nhánh (α-1,4) và Amylopectin mạch phân nhánh (α-1,4 và α-1,6).',
    glycosidicBond: 'α-1,4-glycoside (amylose) và α-1,4 + α-1,6-glycoside (amylopectin)',
    isReducingSugar: false,
    dissolvesCuOH2: false,
    tollensPositive: false,
    decolorizesBr2Water: false,
    iodineColorTest: 'Xuất hiện màu xanh tím đặc trưng với dung dịch I2 (do cấu trúc xoắn amylose hấp phụ I2)',
    schweizerSoluble: false,
  },
  cellulose: {
    name: 'Cellulose',
    category: 'polysaccharide',
    formula: '[C6H7O2(OH)3]n',
    molarMassUnit: 162,
    formsSummary: 'Mạch không phân nhánh gồm các mắt xích β-glucose tạo bó sợi bền chắc nhờ liên kết hydrogen.',
    glycosidicBond: 'β-1,4-glycoside',
    isReducingSugar: false,
    dissolvesCuOH2: false,
    tollensPositive: false,
    decolorizesBr2Water: false,
    iodineColorTest: 'Không đổi màu',
    schweizerSoluble: true,
  },
};

export function analyzeCarbohydrate(
  type: CarbohydrateType,
  yieldOptions?: CarbohydrateYieldOptions,
): CarbohydrateAnalysisResult {
  const base = CARB_DB[type];
  if (!base) {
    throw new FastOrganicChemistryError(
      'NOT_FOUND',
      'analyzeCarbohydrate',
      `Unknown carbohydrate "${String(type)}".`,
    );
  }

  let quantitativeYield: CarbohydrateAnalysisResult['quantitativeYield'];
  if (yieldOptions) {
    const mIn = validatePositive(yieldOptions.inputMassG, 'analyzeCarbohydrate', 'inputMassG');
    const effPct = validateRange(
      yieldOptions.efficiencyPercent ?? 100,
      0,
      100,
      'analyzeCarbohydrate',
      'efficiencyPercent',
    );
    const eff = effPct / 100;

    if (yieldOptions.reaction === 'fermentation') {
      // C6H12O6 -> 2 C2H5OH + 2 CO2  (or from starch: 162 -> 92)
      const denom = type === 'starch' || type === 'cellulose' ? 162 : type === 'saccharose' || type === 'maltose' ? 342 : 180;
      const mult = type === 'saccharose' || type === 'maltose' ? 4 : 2;
      const productMassG = Number(((mIn / denom) * mult * 46 * eff).toFixed(3));
      quantitativeYield = {
        reaction: 'Lên men rượu tạo ethanol (C2H5OH)',
        inputMassG: mIn,
        efficiencyPercent: effPct,
        productName: 'Ethanol (C2H5OH)',
        productMassG,
      };
    } else if (yieldOptions.reaction === 'hydrolysis') {
      const denom = type === 'saccharose' || type === 'maltose' ? 342 : 162;
      const num = type === 'saccharose' || type === 'maltose' ? 360 : 180;
      const productMassG = Number(((mIn / denom) * num * eff).toFixed(3));
      quantitativeYield = {
        reaction: 'Thủy phân hoàn toàn tạo monosaccharide',
        inputMassG: mIn,
        efficiencyPercent: effPct,
        productName: type === 'saccharose' ? 'Glucose + Fructose' : 'Glucose (C6H12O6)',
        productMassG,
      };
    } else if (yieldOptions.reaction === 'cellulose-trinitrate') {
      // [C6H7O2(OH)3]n (162) + 3n HNO3 -> [C6H7O2(ONO2)3]n (297) + 3n H2O
      const productMassG = Number(((mIn / 162) * 297 * eff).toFixed(3));
      quantitativeYield = {
        reaction: 'Phản ứng của cellulose với HNO3 đặc / H2SO4 đặc',
        inputMassG: mIn,
        efficiencyPercent: effPct,
        productName: 'Cellulose trinitrate [C6H7O2(ONO2)3]n',
        productMassG,
      };
    } else {
      // Tollens Ag yield (1 mol glucose/fructose/maltose -> 2 mol Ag)
      const agMass = base.tollensPositive ? (mIn / base.molarMassUnit) * 2 * 108 * eff : 0;
      quantitativeYield = {
        reaction: 'Phản ứng tráng bạc với thuốc thử Tollens',
        inputMassG: mIn,
        efficiencyPercent: effPct,
        productName: 'Bạc kim loại (Ag)',
        productMassG: Number(agMass.toFixed(3)),
      };
    }
  }

  return deepFreeze({
    kind: 'carbohydrate-analysis-result',
    ...base,
    quantitativeYield,
  });
}
