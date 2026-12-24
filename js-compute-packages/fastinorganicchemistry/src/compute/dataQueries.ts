import {
  FLAME_TEST_COLORS,
  INORGANIC_SUBSTANCES,
  SOLUBILITY_MATRIX,
  STANDARD_ELECTRODE_POTENTIALS,
} from '../core/data.js';
import { FastInorganicChemistryError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { roundTo, validateNonEmptyString } from '../internal/validation/index.js';
import type {
  ElectrodePotentialRecord,
  FlameColorRecord,
  Payload,
  SolubilityClass,
} from '../types/index.js';
import type { SubstanceReferenceRecord } from '../core/data.js';

export type SubstanceLookupResult = Payload<
  'SubstanceLookupResult',
  {
    readonly found: boolean;
    readonly substance: SubstanceReferenceRecord;
  }
>;

export function lookupSubstance(formulaOrName: string): SubstanceLookupResult {
  const op = 'lookupSubstance';
  const query = validateNonEmptyString(formulaOrName, op, 'formulaOrName').toLowerCase();
  const match = INORGANIC_SUBSTANCES.find(
    (s) => s.formula.toLowerCase() === query || s.name.toLowerCase() === query,
  );
  if (!match) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Substance "${formulaOrName}" not found in standard inorganic database.`,
      { field: 'formulaOrName', received: formulaOrName },
    );
  }
  return deepFreeze({
    kind: 'SubstanceLookupResult',
    found: true,
    substance: match,
  });
}

export type SolubilityResult = Payload<
  'SolubilityResult',
  {
    readonly cation: string;
    readonly anion: string;
    readonly compoundFormula: string;
    readonly solubility: SolubilityClass;
    readonly formsPrecipitate: boolean;
    readonly labelVi: string;
    readonly colorVi: string;
  }
>;

const PRECIPITATE_COLORS: Readonly<Record<string, string>> = {
  AgCl: 'Trắng',
  AgBr: 'Vàng nhạt',
  AgI: 'Vàng đậm',
  BaSO4: 'Trắng',
  CaCO3: 'Trắng',
  BaCO3: 'Trắng',
  'Cu(OH)2': 'Xanh lam',
  'Fe(OH)2': 'Trắng xanh',
  'Fe(OH)3': 'Nâu đỏ',
  'Al(OH)3': 'Keo trắng',
  CuS: 'Đen',
  FeS: 'Đen',
  PbS: 'Đen',
  Ag2S: 'Đen',
  PbI2: 'Vàng tươi',
};

function buildSaltFormula(cation: string, anion: string): string {
  const catBase = cation.replace(/\^?\d*[+-]$/, '');
  const aniBase = anion.replace(/\^?\d*[+-]$/, '');
  const catChargeMatch = /(\d*)\+$/.exec(cation);
  const aniChargeMatch = /(\d*)-$/.exec(anion);
  const cCh = catChargeMatch && catChargeMatch[1] ? Number(catChargeMatch[1]) : 1;
  const aCh = aniChargeMatch && aniChargeMatch[1] ? Number(aniChargeMatch[1]) : 1;
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(cCh, aCh);
  const catCount = aCh / g;
  const aniCount = cCh / g;
  const polyCat = catBase === 'NH4';
  const polyAni = ['NO3', 'SO4', 'CO3', 'PO4', 'OH'].includes(aniBase);
  const left = catCount > 1 ? (polyCat ? `(${catBase})${catCount}` : `${catBase}${catCount}`) : catBase;
  const right = aniCount > 1 ? (polyAni ? `(${aniBase})${aniCount}` : `${aniBase}${aniCount}`) : aniBase;
  return `${left}${right}`;
}

export function checkSolubility(cation: string, anion: string): SolubilityResult {
  const op = 'checkSolubility';
  const cat = validateNonEmptyString(cation, op, 'cation');
  const ani = validateNonEmptyString(anion, op, 'anion');

  const row = SOLUBILITY_MATRIX[cat];
  if (!row) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Cation "${cat}" is not in the solubility matrix.`,
      { field: 'cation', expected: Object.keys(SOLUBILITY_MATRIX).join(', '), received: cat },
    );
  }
  const sol = row[ani];
  if (!sol) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Anion "${ani}" is not in the solubility matrix.`,
      { field: 'anion', expected: Object.keys(row).join(', '), received: ani },
    );
  }

  const compoundFormula = buildSaltFormula(cat, ani);
  const labelMap: Record<SolubilityClass, string> = {
    soluble: 'Tan tốt trong nước',
    'slightly-soluble': 'Ít tan trong nước',
    insoluble: 'Không tan (tạo kết tủa)',
    decomposes: 'Không tồn tại / Bị thủy phân hoàn toàn trong nước',
  };

  return deepFreeze({
    kind: 'SolubilityResult',
    cation: cat,
    anion: ani,
    compoundFormula,
    solubility: sol,
    formsPrecipitate: sol === 'insoluble',
    labelVi: labelMap[sol],
    colorVi: PRECIPITATE_COLORS[compoundFormula] ?? (sol === 'insoluble' ? 'Trắng' : 'Dung dịch trong suốt'),
  });
}

export type FlameColorResult = Payload<
  'FlameColorResult',
  {
    readonly record: FlameColorRecord;
  }
>;

export function getFlameColor(elementOrIon: string): FlameColorResult {
  const op = 'getFlameColor';
  const q = validateNonEmptyString(elementOrIon, op, 'elementOrIon').toLowerCase();
  const match = FLAME_TEST_COLORS.find(
    (f) => f.symbol.toLowerCase() === q || f.ion.toLowerCase() === q || f.name.toLowerCase() === q,
  );
  if (!match) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `No flame test color found for "${elementOrIon}".`,
      { field: 'elementOrIon', expected: FLAME_TEST_COLORS.map((f) => f.symbol).join(', '), received: elementOrIon },
    );
  }
  return deepFreeze({
    kind: 'FlameColorResult',
    record: match,
  });
}

export type ReducingPowerComparison = Payload<
  'ReducingPowerComparison',
  {
    readonly orderedStrongestToWeakest: readonly ElectrodePotentialRecord[];
    readonly strongestReducer: string;
    readonly strongestOxidizerIon: string;
    readonly summaryVi: string;
  }
>;

export function compareReducingPower(metals: readonly string[]): ReducingPowerComparison {
  const op = 'compareReducingPower';
  if (!Array.isArray(metals) || metals.length < 2) {
    throw new FastInorganicChemistryError(
      'INVALID_INPUT',
      op,
      'Provide at least 2 metal symbols to compare reducing power.',
      { field: 'metals', expected: 'string[] with length >= 2' },
    );
  }

  const found: ElectrodePotentialRecord[] = [];
  for (const sym of metals) {
    const clean = validateNonEmptyString(sym, op, 'metals[]');
    const rec = STANDARD_ELECTRODE_POTENTIALS.find(
      (p) => p.metal.toLowerCase() === clean.toLowerCase() || p.couple.toLowerCase() === clean.toLowerCase(),
    );
    if (!rec) {
      throw new FastInorganicChemistryError(
        'NOT_FOUND',
        op,
        `Electrode potential record not found for "${clean}".`,
        { field: 'metals', received: clean },
      );
    }
    found.push(rec);
  }

  const sorted = [...found].sort((a, b) => a.potentialV - b.potentialV);
  const first = sorted[0]!;
  const last = sorted[sorted.length - 1]!;

  return deepFreeze({
    kind: 'ReducingPowerComparison',
    orderedStrongestToWeakest: sorted,
    strongestReducer: first.reduced,
    strongestOxidizerIon: last.oxidized,
    summaryVi: `Tính khử giảm dần: ${sorted.map((s) => s.reduced).join(' > ')} (E° tăng từ ${first.potentialV} V đến ${last.potentialV} V).`,
  });
}

export type RedoxSpontaneityResult = Payload<
  'RedoxSpontaneityResult',
  {
    readonly oxidizerCouple: ElectrodePotentialRecord;
    readonly reducerCouple: ElectrodePotentialRecord;
    readonly eCellStandardV: number;
    readonly spontaneous: boolean;
    readonly equation: string;
    readonly explanationVi: string;
  }
>;

export function predictRedoxSpontaneity(
  oxidizerMetalOrCouple: string,
  reducerMetalOrCouple: string,
): RedoxSpontaneityResult {
  const op = 'predictRedoxSpontaneity';
  const oxQ = validateNonEmptyString(oxidizerMetalOrCouple, op, 'oxidizerMetalOrCouple').toLowerCase();
  const redQ = validateNonEmptyString(reducerMetalOrCouple, op, 'reducerMetalOrCouple').toLowerCase();

  const ox = STANDARD_ELECTRODE_POTENTIALS.find(
    (p) => p.metal.toLowerCase() === oxQ || p.couple.toLowerCase() === oxQ || p.oxidized.toLowerCase() === oxQ,
  );
  const red = STANDARD_ELECTRODE_POTENTIALS.find(
    (p) => p.metal.toLowerCase() === redQ || p.couple.toLowerCase() === redQ || p.reduced.toLowerCase() === redQ,
  );

  if (!ox || !red) {
    throw new FastInorganicChemistryError(
      'NOT_FOUND',
      op,
      `Could not locate standard electrode couple for "${oxidizerMetalOrCouple}" or "${reducerMetalOrCouple}".`,
      { received: { oxidizerMetalOrCouple, reducerMetalOrCouple } },
    );
  }

  const eCell = roundTo(ox.potentialV - red.potentialV, 4);
  const spontaneous = eCell > 0;
  const equation = spontaneous
    ? `${red.reduced} + ${ox.oxidized} → ${red.oxidized} + ${ox.reduced}`
    : `Không tự diễn biến ở điều kiện chuẩn (${red.reduced} không khử được ${ox.oxidized})`;

  return deepFreeze({
    kind: 'RedoxSpontaneityResult',
    oxidizerCouple: ox,
    reducerCouple: red,
    eCellStandardV: eCell,
    spontaneous,
    equation,
    explanationVi: spontaneous
      ? `E°(pin) = E°(${ox.couple}) - E°(${red.couple}) = ${eCell} V > 0 ⇒ Phản ứng tự diễn biến theo quy tắc alpha.`
      : `E°(pin) = ${eCell} V ≤ 0 ⇒ Phản ứng không tự diễn biến ở điều kiện chuẩn.`,
  });
}
