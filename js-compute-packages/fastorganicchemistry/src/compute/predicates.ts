import { assertPlainObject } from '../internal/validation/index.js';

export interface CisTransSpec {
  readonly leftGroupA: string;
  readonly leftGroupB: string;
  readonly rightGroupC: string;
  readonly rightGroupD: string;
}

export function hasCisTransIsomerism(spec: CisTransSpec): boolean {
  assertPlainObject(spec, 'hasCisTransIsomerism', 'spec');
  return spec.leftGroupA !== spec.leftGroupB && spec.rightGroupC !== spec.rightGroupD;
}

export function givesTollensTest(spec: {
  readonly hasAldehydeGroup?: boolean | undefined;
  readonly isFormateOrFormicAcid?: boolean | undefined;
  readonly isFructose?: boolean | undefined;
}): boolean {
  assertPlainObject(spec, 'givesTollensTest', 'spec');
  return Boolean(spec.hasAldehydeGroup || spec.isFormateOrFormicAcid || spec.isFructose);
}

export function givesIodoformTest(spec: {
  readonly hasMethylKetone?: boolean | undefined;
  readonly isEthanal?: boolean | undefined;
  readonly isEthanol?: boolean | undefined;
  readonly hasMethylSecondaryAlcohol?: boolean | undefined;
}): boolean {
  assertPlainObject(spec, 'givesIodoformTest', 'spec');
  return Boolean(
    spec.hasMethylKetone ||
      spec.isEthanal ||
      spec.isEthanol ||
      spec.hasMethylSecondaryAlcohol,
  );
}

export function givesBiuretReaction(peptideOrResidueCount: readonly string[] | number): boolean {
  const count =
    typeof peptideOrResidueCount === 'number'
      ? peptideOrResidueCount
      : peptideOrResidueCount.length;
  // Biuret reaction requires at least 2 peptide bonds (tripeptide or higher)
  return count >= 3;
}

export function dissolvesCuOH2(spec: {
  readonly vicinalOhCount?: number | undefined;
  readonly isCarboxylicAcid?: boolean | undefined;
  readonly isProteinOrTripeptide?: boolean | undefined;
}): boolean {
  assertPlainObject(spec, 'dissolvesCuOH2', 'spec');
  return Boolean(
    (spec.vicinalOhCount !== undefined && spec.vicinalOhCount >= 2) ||
      spec.isCarboxylicAcid ||
      spec.isProteinOrTripeptide,
  );
}
